// Contact : copier l'adresse e-mail en un clic.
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
