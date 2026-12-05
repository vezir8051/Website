// Mobile-Menü
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".main-nav a").forEach((a) =>
    a.addEventListener("click", () => header.classList.remove("open"))
  );
}

// Warum wir: Karte kippt leicht, wenn die nächste Karte darüber schiebt
const cards = [...document.querySelectorAll(".stack-card")];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function updateStack() {
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next || reduce) return;
    const a = card.getBoundingClientRect();
    const b = next.getBoundingClientRect();
    // 0 = nächste Karte noch weit weg, 1 = liegt ganz darüber
    const p = Math.min(Math.max((a.bottom - b.top) / a.height, 0), 1);
    card.style.transform = `rotate(${-1.2 * p}deg) scale(${1 - 0.04 * p})`;
  });
}
window.addEventListener("scroll", updateStack, { passive: true });
window.addEventListener("resize", updateStack);
updateStack();

// Leistungen-Slider: Pfeile blättern eine Karte weiter (am Ende zurück zum Anfang)
const track = document.querySelector(".svc-track");
if (track) {
  const step = () => {
    const card = track.querySelector(".svc-card");
    return card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16);
  };
  const go = (dir) => {
    const max = track.scrollWidth - track.clientWidth - 2;
    if (dir > 0 && track.scrollLeft >= max) return track.scrollTo({ left: 0, behavior: "smooth" });
    if (dir < 0 && track.scrollLeft <= 2) return track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
    track.scrollBy({ left: dir * step(), behavior: "smooth" });
  };
  document.querySelectorAll(".slider-btn").forEach((b) =>
    b.addEventListener("click", () => go(Number(b.dataset.dir)))
  );
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  });
}

// FAQ: immer nur eine Frage offen
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) =>
  item.addEventListener("toggle", () => {
    if (item.open) faqItems.forEach((o) => { if (o !== item) o.open = false; });
  })
);

// Kontaktformular
const form = document.getElementById("anfrage-form");
if (form) {
  const status = form.querySelector(".form-status");
  const btn = form.querySelector('button[type="submit"]');
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    status.textContent = "";
    let ok = true;
    form.querySelectorAll("[required]").forEach((f) => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!/^\d{4}$/.test(form.plz.value.trim())) { form.plz.classList.add("invalid"); ok = false; }
    if (!ok) {
      status.classList.add("err");
      status.textContent = "Bitte füllen Sie alle Pflichtfelder (*) korrekt aus.";
      return;
    }
    btn.disabled = true;
    try {
      const res = await fetch("/api/anfrage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.classList.add("ok");
      status.textContent = "Vielen Dank. Wir haben Ihre Anfrage erhalten und melden uns bei Ihnen.";
    } catch {
      status.classList.add("err");
      status.textContent = "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.";
    } finally {
      btn.disabled = false;
    }
  });
  form.addEventListener("input", (e) => e.target.classList.remove("invalid"));
}
