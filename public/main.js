{
  const nav = document.querySelector(".nav");
  const burger = nav.querySelector(".burger");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Menü schliessen" : "Menü öffnen");
  };
  burger.addEventListener("click", (e) => { e.stopPropagation(); setMenu(!nav.classList.contains("open")); });
  nav.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); burger.focus(); } });

  // Karte im blauen Band: Ablauf je Leistung (Inhalte aus den Leistungstexten)
  const DATA = [
    ["Reparatur", [["Ursache der Störung prüfen", "Bevor wir etwas ersetzen"], ["Reparaturmöglichkeiten erklären", "Mit voraussichtlichen Kosten"]]],
    ["Wartung", [["Zustand der Heizung prüfen", "Vor Ort bei Ihnen"], ["Nötige Wartungsarbeiten besprechen", "Umfang vor Beginn vereinbart"]]],
    ["Ersatz", [["Bestehende Anlage beurteilen", "Gemeinsam mit Ihnen"], ["Passende Lösung und nächste Schritte klären", "Abgestimmt auf Ihre Liegenschaft"]]],
    ["Notfall", [["Kontaktieren Sie uns", "Formular oder info@thermopartner.ch"], ["Dringlichkeit und Termin besprechen", "Wann wir bei Ihnen sein können"]]],
  ];
  const tabs = document.querySelector(".tabs");
  const rows = document.querySelector(".rows");
  if (tabs && rows) {
  const show = (i) => {
    tabs.querySelectorAll(".tab").forEach((t, j) => { t.setAttribute("aria-selected", i === j); t.tabIndex = i === j ? 0 : -1; });
    rows.replaceChildren(...DATA[i][1].map(([t, s], j) => {
      const li = document.getElementById(j ? "icon-next" : "icon-ok").content.firstElementChild.cloneNode(true);
      const small = document.createElement("small");
      small.textContent = s;
      li.querySelector("span").append(t, small);
      return li;
    }));
  };
  DATA.forEach(([name], i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab"; b.role = "tab"; b.textContent = name;
    b.setAttribute("aria-controls", "panel");
    b.addEventListener("click", () => show(i));
    b.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const n = (i + d + DATA.length) % DATA.length;
      show(n); tabs.children[n].focus();
    });
    tabs.append(b);
  });
  show(0);
  }

  const form = document.getElementById("anfrage-form");
  if (form) {
    // Klick auf «… anfragen» bei einer Leistung wählt sie im Formular vor
    document.querySelectorAll("[data-leistung]").forEach((a) =>
      a.addEventListener("click", () => { form.leistung.value = a.dataset.leistung; })
    );
    form.wunschtermin.min = new Date().toISOString().slice(0, 10);

    const status = form.querySelector(".form-status");
    const btn = form.querySelector("button");
    const say = (type, text) => { status.className = "form-status " + type; status.textContent = text; };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      // Prüfung über die HTML-Angaben (required, type=email, pattern)
      const bad = [...form.elements].filter((f) => f.name && !f.checkValidity());
      [...form.elements].forEach((f) => f.name && f.setAttribute("aria-invalid", bad.includes(f)));
      if (bad.length) {
        bad[0].focus();
        return say("err", "Bitte füllen Sie die markierten Felder aus. Die Postleitzahl hat vier Ziffern.");
      }
      btn.disabled = true;
      say("", "Wird gesendet …");
      try {
        const res = await fetch("/api/anfrage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        say("ok", "Vielen Dank. Wir haben Ihre Anfrage erhalten und melden uns bei Ihnen.");
      } catch (err) {
        console.error("Anfrage fehlgeschlagen:", err);
        say("err", "Die Anfrage konnte nicht gesendet werden. Bitte schreiben Sie uns an info@thermopartner.ch.");
      } finally {
        btn.disabled = false;
      }
    });
    form.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));
  }

  // Sanftes Einblenden beim Scrollen
  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add("in"));
  }
}
