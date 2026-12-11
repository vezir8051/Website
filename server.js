const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, "public");
// Ordner für Anfragen. Auf Railway ein Volume hier einhängen, sonst gehen Daten beim Neustart verloren.
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
// Passwort für die Liste der Anfragen (/api/anfragen?key=...). Ohne ADMIN_KEY ist die Liste gesperrt.
const ADMIN_KEY = process.env.ADMIN_KEY || "";

// Umbau-Modus: Besucher sehen nur umbau.html. Ausschalten mit MAINTENANCE=0.
const MAINTENANCE = process.env.MAINTENANCE !== "0";
// Vorschau für uns: einmal /?vorschau=<PREVIEW_KEY> öffnen, dann zeigt dieser Browser 30 Tage die echte Seite.
// Eigenes Passwort, damit der Vorschau-Link nicht auch die Anfragen-Liste öffnet. Ohne PREVIEW_KEY gilt ADMIN_KEY.
const PREVIEW_KEY = process.env.PREVIEW_KEY || ADMIN_KEY;
const PREVIEW_TOKEN = PREVIEW_KEY ? crypto.createHash("sha256").update("vorschau:" + PREVIEW_KEY).digest("hex") : "";
// Was auch im Umbau-Modus öffentlich bleibt
const OPEN_PATHS = ["/umbau.html", "/datenschutz.html", "/styles.css", "/main.js", "/robots.txt", "/sitemap.xml"];
const OPEN_DIRS = ["/assets/", "/fonts/"];

function hasPreview(req) {
  if (!PREVIEW_TOKEN) return false;
  const cookies = req.headers.cookie || "";
  return cookies.split(";").some((c) => c.trim() === `vorschau=${PREVIEW_TOKEN}`);
}

function serveUmbau(res) {
  fs.readFile(path.join(PUBLIC, "umbau.html"), (err, data) => {
    if (err) {
      res.writeHead(503, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Website im Umbau");
    }
    // 503 + Retry-After: Suchmaschinen merken sich die Umbau-Seite nicht als echte Startseite
    res.writeHead(503, { "Content-Type": "text/html; charset=utf-8", "Retry-After": "86400", "Cache-Control": "no-store" });
    res.end(data);
  });
}

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const FIELDS = ["name", "email", "telefon", "plz", "leistung", "wunschtermin", "liegenschaft", "nachricht"];
const REQUIRED = ["name", "email", "plz", "leistung", "liegenschaft", "nachricht"];

// Einfache Sperre gegen Spam: max. 5 Anfragen pro IP in 10 Minuten
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

function send(res, code, obj) {
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}

function handleAnfrage(req, res) {
  const ip = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  if (limited(ip)) return send(res, 429, { ok: false, error: "Zu viele Anfragen" });

  let body = "";
  req.on("data", (chunk) => {
    body += chunk;
    if (body.length > 20000) req.destroy();
  });
  req.on("end", () => {
    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return send(res, 400, { ok: false, error: "Ungültige Daten" });
    }
    // Honeypot-Feld: Bots füllen es aus, Menschen nicht
    if (data.website) return send(res, 200, { ok: true });

    const entry = { zeit: new Date().toISOString() };
    for (const f of FIELDS) entry[f] = String(data[f] || "").trim().slice(0, 4000);
    const missing = REQUIRED.filter((f) => !entry[f]);
    if (missing.length || !/^\S+@\S+\.\S+$/.test(entry.email) || !/^\d{4}$/.test(entry.plz)) {
      return send(res, 400, { ok: false, error: "Pflichtfelder fehlen" });
    }

    fs.mkdir(DATA_DIR, { recursive: true }, (err) => {
      if (err) return send(res, 500, { ok: false });
      fs.appendFile(path.join(DATA_DIR, "anfragen.jsonl"), JSON.stringify(entry) + "\n", (err2) => {
        if (err2) return send(res, 500, { ok: false });
        console.log(`Neue Anfrage: ${entry.name}, ${entry.plz}, ${entry.leistung}`);
        send(res, 200, { ok: true });
      });
    });
  });
}

function handleListe(req, res, url) {
  if (!ADMIN_KEY || url.searchParams.get("key") !== ADMIN_KEY) return send(res, 403, { ok: false });
  fs.readFile(path.join(DATA_DIR, "anfragen.jsonl"), "utf8", (err, txt) => {
    const list = err ? [] : txt.trim().split("\n").filter(Boolean).map((l) => JSON.parse(l));
    send(res, 200, list.reverse());
  });
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    if (req.method === "POST" && url.pathname === "/api/anfrage") return handleAnfrage(req, res);
    if (req.method === "GET" && url.pathname === "/api/anfragen") return handleListe(req, res, url);

    if (MAINTENANCE) {
      const key = url.searchParams.get("vorschau");
      if (key !== null) {
        if (PREVIEW_TOKEN && key === PREVIEW_KEY) {
          res.writeHead(302, {
            Location: "/",
            "Set-Cookie": `vorschau=${PREVIEW_TOKEN}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
          });
        } else {
          res.writeHead(302, { Location: "/" });
        }
        return res.end();
      }
      const open = OPEN_PATHS.includes(url.pathname) || OPEN_DIRS.some((d) => url.pathname.startsWith(d));
      if (!open && !hasPreview(req)) return serveUmbau(res);
    }

    let urlPath = decodeURIComponent(url.pathname);
    if (urlPath.endsWith("/")) urlPath += "index.html";
    const file = path.normalize(path.join(PUBLIC, urlPath));
    if (!file.startsWith(PUBLIC)) {
      res.writeHead(403);
      return res.end();
    }
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Nicht gefunden");
      }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
      res.end(data);
    });
  })
  .listen(PORT, () => console.log(`ThermoPartner läuft auf Port ${PORT}${MAINTENANCE ? " (Umbau-Modus)" : ""}`));
