// Article : barre de progression, sommaire actif, copie du lien/code, likes.
import { fetchCounts, paintCounts, sendLike } from "/js/likes.js";

// 1. Barre de progression de lecture.
const progressBar = document.getElementById("reading-progress");
const prose = document.querySelector(".prose");
if (progressBar && prose) {
  let raf = 0;
  const update = () => {
    raf = 0;
    const rect = prose.getBoundingClientRect();
    const total = Math.max(1, prose.offsetHeight - window.innerHeight * 0.65);
    const passed = Math.min(total, Math.max(0, -rect.top + window.innerHeight * 0.25));
    progressBar.style.transform = `scaleX(${(passed / total).toFixed(4)})`;
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
}

// 2. Mise en surbrillance de la section active dans le sommaire.
const tocLinks = [...document.querySelectorAll(".post-aside [data-toc-target]")];
if (tocLinks.length && prose) {
  const headings = tocLinks
    .map((a) => document.getElementById(a.dataset.tocTarget))
    .filter(Boolean);

  let activeId = headings[0]?.id ?? "";
  const paintToc = (id) => {
    if (!id) return;
    activeId = id;
    for (const a of tocLinks) {
      a.classList.toggle("is-active", a.dataset.tocTarget === id);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) paintToc(visible[0].target.id);
    },
    { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
  );
  for (const h of headings) io.observe(h);
  paintToc(activeId);
}

// 3. Bouton « Copier » sur les blocs de code.
for (const pre of document.querySelectorAll(".prose pre")) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "code-copy-btn";
  btn.textContent = "COPIER";
  btn.addEventListener("click", async () => {
    const code = pre.querySelector("code")?.textContent ?? pre.textContent ?? "";
    try {
      await navigator.clipboard.writeText(code.trimEnd());
      btn.textContent = "COPIÉ ✓";
      setTimeout(() => { btn.textContent = "COPIER"; }, 1800);
    } catch {
      btn.textContent = "ERREUR";
      setTimeout(() => { btn.textContent = "COPIER"; }, 1800);
    }
  });
  pre.appendChild(btn);
}

// 4. Copier le lien de l'article.
const copyLinkBtn = document.getElementById("copy-link-btn");
copyLinkBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    const orig = copyLinkBtn.textContent;
    copyLinkBtn.textContent = "LIEN COPIÉ ✓";
    setTimeout(() => { copyLinkBtn.textContent = orig; }, 2000);
  } catch {}
});

// 5. Bouton « J'aime » (API Deno KV).
const btn = document.getElementById("like-btn");
const word = document.getElementById("like-word");
const slug = btn?.dataset.slug;
const KEY = "sc-liked:" + slug;

let liked = localStorage.getItem(KEY) === "1";

function paintLike() {
  if (!btn || !word) return;
  btn.classList.toggle("liked", liked);
  word.textContent = liked ? "AIMÉ" : "J'AIME";
}

if (btn && slug) {
  paintLike();
  btn.addEventListener("click", async () => {
    btn.disabled = true;
    try {
      const data = await sendLike(slug, !liked);
      liked = data.liked;
      localStorage.setItem(KEY, liked ? "1" : "0");
      for (const el of document.querySelectorAll(`.likes[data-slug="${slug}"]`)) {
        el.textContent = String(data.count);
      }
    } catch {
      // API indisponible : on ne change rien.
    } finally {
      btn.disabled = false;
      paintLike();
    }
  });
}

try {
  paintCounts(await fetchCounts());
} catch {
  paintCounts({});
}
