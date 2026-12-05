// Mobile-Menü
const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const setMenu = (open) => {
  header.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
};
toggle.addEventListener("click", () => setMenu(!header.classList.contains("open")));
document.querySelectorAll(".main-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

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
      say("err", "Die Anfrage konnte nicht gesendet werden. Bitte rufen Sie uns an: +41 78 783 38 34.");
    } finally {
      btn.disabled = false;
    }
  });
  form.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));
}
