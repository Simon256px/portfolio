// Contact : copier l'adresse e-mail en un clic + envoi du formulaire /api/contact.
const copyBtn = document.getElementById("copy-email-btn");
copyBtn?.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  if (!email) return;
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "COPIÉ ✓";
    setTimeout(() => { copyBtn.textContent = "COPIER"; }, 2000);
  } catch {}
});

const form = document.getElementById("contact-form");
if (form instanceof HTMLFormElement) {
  const startedAt = Date.now();
  const statusEl = document.getElementById("form-status");
  const submitBtn = form.querySelector('button[type="submit"]');
  const lang = form.dataset.lang === "en" ? "en" : "fr";

  const copy = lang === "en"
    ? {
        sending: "Sending…",
        idle: "Send message",
        ok: "Message sent. I will reply within 24h.",
        rateLimit: "Too many messages sent. Please try again later.",
        invalid: "Please check your name, email, and message (at least 5 characters).",
        generic: "Could not send your message. You can also write directly to hello@simoncourtois.com.",
      }
    : {
        sending: "Envoi…",
        idle: "Envoyer le message",
        ok: "Message envoyé. Je vous réponds sous 24 h.",
        rateLimit: "Trop de messages envoyés. Réessayez un peu plus tard.",
        invalid: "Vérifiez votre nom, votre e-mail et votre message (5 caractères minimum).",
        generic: "Envoi impossible pour le moment. Vous pouvez aussi écrire à hello@simoncourtois.com.",
      };

  function setStatus(kind, text) {
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.className = "form__status " + (kind === "ok" ? "is-ok" : "is-err");
    statusEl.textContent = text;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    const payload = {
      site: form.dataset.site || "simoncourtois",
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      subject: String(fd.get("subject") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      website: String(fd.get("website") || ""),
      startedAt,
    };

    if (submitBtn instanceof HTMLButtonElement) {
      submitBtn.disabled = true;
      submitBtn.textContent = copy.sending;
    }
    if (statusEl) statusEl.hidden = true;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        form.reset();
        setStatus("ok", copy.ok);
      } else if (res.status === 429) {
        setStatus("err", copy.rateLimit);
      } else if (res.status === 400) {
        setStatus("err", copy.invalid);
      } else {
        setStatus("err", copy.generic);
      }
    } catch {
      setStatus("err", copy.generic);
    } finally {
      if (submitBtn instanceof HTMLButtonElement) {
        submitBtn.disabled = false;
        submitBtn.textContent = copy.idle;
      }
    }
  });
}
