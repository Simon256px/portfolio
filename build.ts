import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { email, kofiUrl, links, projects, studioEmail } from "./src/_data.ts";

const SITE_URL = "https://simoncourtois.com";
const SRC_DIR = join(import.meta.dir, "src");
const OUT_DIR = join(import.meta.dir, "_site");

const MONTHS_FR = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

const FIXED_DOTS: Record<string, string> = {
  "RÉFLEXION": "#D84122",
  "SÉCURITÉ": "#0284C6",
  "ÉCO WEB": "#6E9A52",
  "LOGICIEL LIBRE": "#B98A2F",
  "TUTO": "#A25788",
  "SCIENCE": "#1A629C",
  "VEILLE": "#C26D4A",
  "CREATIVE DEV": "#0284C6",
  "FRONT-END": "#D84122",
  "DESIGN": "#A25788",
  "CARNET": "#1A629C",
};
const DOT_PALETTE = ["#0284C6", "#D84122", "#A25788", "#1A629C", "#6E9A52", "#B98A2F", "#C26D4A"];

function esc(str: unknown): string {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escXml(str: unknown): string {
  return esc(str).replace(/'/g, "&apos;");
}

function dotColor(cat: string): string {
  const c = cat.toUpperCase();
  if (FIXED_DOTS[c]) return FIXED_DOTS[c];
  let h = 0;
  for (const ch of c) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return DOT_PALETTE[h % DOT_PALETTE.length];
}

function dmy(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getUTCDate())}.${p(d.getUTCMonth() + 1)}.${String(d.getUTCFullYear()).slice(-2)}`;
}

function dateLong(d: Date): string {
  return `${d.getUTCDate()} ${MONTHS_FR[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatNumber(n: number): string {
  return Number(n ?? 0).toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ");
}

function slugifyHeading(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "section";
}

function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

interface Post {
  basename: string;
  url: string;
  title: string;
  date: Date;
  category: string;
  excerpt: string;
  wordCount: number;
  readingTime: number;
  html: string;
  toc: { id: string; text: string; level: number }[];
}

function processMarkdownHtml(md: string): { html: string; toc: { id: string; text: string; level: number }[] } {
  let html = Bun.markdown.html(md);
  html = html.replace(/<table\b[\s\S]*?<\/table>/g, (m) => `<div class="table-scroll">${m}</div>`);
  const used = new Map<string, number>();
  const toc: { id: string; text: string; level: number }[] = [];
  html = html.replace(/<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi, (_full, tag: string, attrs: string, inner: string) => {
    const rawText = stripTags(inner);
    if (!rawText) return _full;
    const idMatch = attrs.match(/\bid="([^"]+)"/i);
    const base = idMatch ? idMatch[1] : slugifyHeading(rawText);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    const cleanAttrs = attrs.replace(/\s*\bid="[^"]*"/gi, "");
    const level = tag.toLowerCase() === "h3" ? 3 : 2;
    toc.push({ id, text: rawText, level });
    const anchor = `<a class="heading-anchor" href="#${esc(id)}" aria-label="Lien vers « ${esc(rawText)} »">#</a>`;
    return `<${tag}${cleanAttrs} id="${esc(id)}">${inner}${anchor}</${tag}>`;
  });
  return { html, toc };
}

function loadPosts(): Post[] {
  const postsDir = join(SRC_DIR, "posts");
  const files = readdirSync(postsDir).filter((f) => f.endsWith(".md"));
  const posts: Post[] = [];
  for (const file of files) {
    const raw = readFileSync(join(postsDir, file), "utf8");
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
    if (!m) throw new Error(`Frontmatter manquant dans ${file}`);
    const fm = Bun.YAML.parse(m[1]) as Record<string, unknown>;
    const body = m[2];
    const basename = file.replace(/\.md$/, "");
    const rawDate = fm.date instanceof Date ? fm.date : new Date(String(fm.date));
    const words = body.split(/\s+/).filter(Boolean).length;
    const { html, toc } = processMarkdownHtml(body);
    posts.push({
      basename,
      url: `/journal/${basename}/`,
      title: String(fm.title ?? basename),
      date: rawDate,
      category: String(fm.category ?? "CARNET"),
      excerpt: String(fm.excerpt ?? ""),
      wordCount: words,
      readingTime: Math.max(1, Math.round(words / 200)),
      html,
      toc,
    });
  }
  posts.sort((a, b) => b.date.getTime() - a.date.getTime());
  return posts;
}

interface LayoutOpts {
  title: string;
  description?: string;
  isPost?: boolean;
  nav?: "accueil" | "journal" | "contact";
  lang?: "fr" | "en";
  frUrl?: string;
  enUrl?: string;
  bgVariant?: string;
  bgBlur?: number;
  bgSpeed?: number;
  bgOpacity?: number;
  extraScript?: string;
  content: string;
}

function renderBase(opts: LayoutOpts): string {
  const lang = opts.lang ?? "fr";
  const isEn = lang === "en";
  const desc = opts.description || (isEn
    ? "Independent developer & designer — crafting lean, bespoke web experiences from first sketch to deployment."
    : "Développeur & designer indépendant — j'imagine, je dessine et je code des expériences web sobres et sur mesure, de l'esquisse au déploiement.");
  const pageTitle = opts.isPost ? `${opts.title} — Simon Courtois` : opts.title;
  const navActive = (name: string) => (opts.nav === name ? ' class="active" aria-current="page"' : "");
  const frUrl = opts.frUrl ?? (opts.nav === "journal" ? "/journal/" : opts.nav === "contact" ? "/contact/" : "/");
  const enUrl = opts.enUrl ?? (opts.nav === "journal" ? "/en/journal/" : opts.nav === "contact" ? "/en/contact/" : "/en/");
  const hreflangTags = !opts.isPost
    ? `<link rel="alternate" hreflang="fr" href="${SITE_URL}${frUrl}">\n<link rel="alternate" hreflang="en" href="${SITE_URL}${enUrl}">\n<link rel="alternate" hreflang="x-default" href="${SITE_URL}${frUrl}">\n`
    : "";
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0A0A0C">
${hreflangTags}<link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%2016%2016'%3E%3Crect%20width%3D'16'%20height%3D'16'%20fill%3D'%230A0A0C'%2F%3E%3Ccircle%20cx%3D'8'%20cy%3D'8'%20r%3D'4'%20fill%3D'%23D84122'%2F%3E%3C%2Fsvg%3E">
<link rel="preload" href="/fonts/jetbrains-mono-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="alternate" type="application/rss+xml" title="Journal — Simon Courtois" href="/feed.xml">
<link rel="stylesheet" href="/styles.css">
</head>
<body class="${opts.isPost ? "is-post" : ""}">
<a href="#main-content" class="skip-link">${isEn ? "Skip to content" : "Aller au contenu"}</a>
<div class="bg bg--${esc(opts.bgVariant ?? "journal")}" aria-hidden="true">
  <canvas id="bg-canvas" data-blur="${opts.bgBlur ?? 18}" data-speed="${opts.bgSpeed ?? 1}" data-opacity="${opts.bgOpacity ?? 0.6}"></canvas>
  <div class="veil-a"></div>
  <div class="veil-b"></div>
</div>
<div class="grain" aria-hidden="true"></div>
<header class="site-header" id="site-header">
  <a href="${isEn ? "/en/" : "/"}" class="brand">SC <span class="brand-sep">—</span> ©2026</a>
  <nav aria-label="${isEn ? "Main navigation" : "Navigation principale"}">
    <a href="${isEn ? "/en/" : "/"}"${navActive("accueil")}>${isEn ? "HOME" : "ACCUEIL"}</a>
    <a href="${isEn ? "/en/journal/" : "/journal/"}"${navActive("journal")}>JOURNAL</a>
    <a href="${isEn ? "/en/contact/" : "/contact/"}"${navActive("contact")}>CONTACT</a>
    <a href="https://nocturea.com/${isEn ? "en/" : ""}" target="_blank" rel="noopener">NOCTUREA ↗</a>
    <a href="https://apiculture.simoncourtois.com/" target="_blank" rel="noopener" class="nav-extra">APICULTURE ↗</a>
  </nav>
  <div class="right">
    <span class="lang-switch" aria-label="${isEn ? "Language" : "Langue"}">
      <a href="${frUrl}"${!isEn ? ' class="active" aria-current="true"' : ""} hreflang="fr" lang="fr">FR</a>
      <span class="lang-sep" aria-hidden="true">/</span>
      <a href="${enUrl}"${isEn ? ' class="active" aria-current="true"' : ""} hreflang="en" lang="en">EN</a>
    </span>
    <span class="clock">PARIS — <span class="js-clock">··:··:··</span></span>
  </div>
</header>
${opts.isPost ? '<div class="reading-progress" aria-hidden="true"><div class="reading-progress-bar" id="reading-progress"></div></div>\n' : ""}<main id="main-content">
${opts.content}
</main>
<footer class="site-footer">
  <div class="footer-left">
    <span>©2026 SIMON COURTOIS</span>
    <span class="footer-sep">·</span>
    <a href="/feed.xml">RSS</a>
    <span class="footer-sep">·</span>
    <a href="${esc(kofiUrl)}" target="_blank" rel="noopener">${isEn ? "SUPPORT ↗" : "SOUTENIR ↗"}</a>
  </div>
  <span class="socials">
    ${Object.values(links).map((n) => `<a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.label.toUpperCase())}</a>`).join("\n    ")}
  </span>
  <span class="top-link"><a href="#" id="to-top">${isEn ? "TOP ↑" : "HAUT ↑"}</a></span>
</footer>
<script type="module" src="/js/site.js"></script>
${opts.extraScript ? `<script type="module" src="${esc(opts.extraScript)}"></script>\n` : ""}</body>
</html>
`;
}

function renderHome(posts: Post[]): string {
  const featured = posts[0];
  const recents = posts.slice(0, 5);
  const cats = [...new Set(posts.map((p) => p.category))];
  const postsIndexJson = JSON.stringify(
    posts.map((p) => ({
      slug: p.basename,
      url: p.url,
      title: p.title,
      category: p.category,
      color: dotColor(p.category),
      minutes: p.readingTime,
      date: p.date.toISOString(),
    }))
  ).replace(/</g, "\\u003c");
  const content = `<section class="hero">
  <div class="hero-top fade d-15">
    <span>( 01 ) — ACCUEIL</span>
    <span>PORTFOLIO &amp; JOURNAL · 2026</span>
  </div>
  <div class="hero-middle">
    <h1 class="sr-only">Simon Courtois — développeur et designer indépendant</h1>
    <div class="title-wrap" aria-hidden="true">
      <canvas id="title-canvas"></canvas>
    </div>
    <div class="hint fade d-100">SOUFFLEZ SUR LES PARTICULES</div>
  </div>
  <div class="hero-bottom">
    <div class="avail fade d-45">
      <div class="avail-label"><span class="pulse-dot"></span>DISPONIBLE — FREELANCE &amp; STUDIO</div>
      <p>Développeur &amp; designer indépendant, fondateur de <a href="https://nocturea.com/" target="_blank" rel="noopener" class="inline-link">Nocturea</a>. J'imagine, je dessine et je code des sites sobres et sur mesure, de la première esquisse au déploiement.</p>
    </div>
    <div class="scroll-cue fade d-7">
      <span>( DÉFILER )</span>
      <span class="fil"></span>
    </div>
    <div class="hero-latest fade d-55">
      ${featured ? `<span class="hero-latest-label">DERNIER ESSAI · ${dmy(featured.date)}</span>
      <a href="${esc(featured.url)}" class="hero-latest-link">${esc(featured.title)} ↗</a>` : ""}
    </div>
  </div>
</section>

<section class="home-projects">
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="kicker">( 02 ) — TRAVAUX &amp; PROJETS</div>
        <h2>Ce que je construis</h2>
      </div>
      <a href="/contact/" class="btn-outline">PARLER D'UN PROJET ↗</a>
    </div>

    <div class="projects-grid">
      ${projects.map((proj) => `<article class="project-card">
        <div class="project-top">
          <span class="project-idx">${esc(proj.index)}</span>
          <span class="project-kind">${esc(proj.kind)}</span>
          <span class="project-year">${esc(proj.year)}</span>
        </div>
        <h3 class="project-name">
          <a href="${esc(proj.url)}"${proj.url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>
            ${esc(proj.name)} <span class="project-arrow">↗</span>
          </a>
        </h3>
        <p class="project-desc">${esc(proj.description)}</p>
        <div class="project-foot">
          <div class="project-tags">
            ${proj.stack.map((tag) => `<span>${esc(tag)}</span>`).join("\n            ")}
          </div>
          ${proj.repo ? `<a href="${esc(proj.repo)}" target="_blank" rel="noopener" class="project-repo">CODE ↗</a>` : ""}
        </div>
      </article>`).join("\n      ")}
    </div>

    <div class="principles-bar">
      <div class="principle">
        <span class="principle-num">01</span>
        <div>
          <h3>Sur mesure, sans template</h3>
          <p>Chaque interface part de son sujet, de sa typographie et de son rythme — jamais d'un thème préfabriqué.</p>
        </div>
      </div>
      <div class="principle">
        <span class="principle-num">02</span>
        <div>
          <h3>Sobre &amp; résilient</h3>
          <p>Zéro bloat, zéro traqueur : HTML sémantique, CSS natif et quelques kilo-octets de JS qui vieillissent bien.</p>
        </div>
      </div>
      <div class="principle">
        <span class="principle-num">03</span>
        <div>
          <h3>Un seul interlocuteur</h3>
          <p>Direction artistique, intégration, back-end et mise en production tenus d'un seul tenant.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="home-journal">
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="kicker">( 03 ) — JOURNAL</div>
        <h2>Journal</h2>
      </div>
      <a href="/journal/" class="btn-outline">TOUT VOIR — ( ${pad2(posts.length)} ) ↗</a>
    </div>

    ${featured ? `<a href="${esc(featured.url)}" class="featured-post">
      <div class="featured-meta">
        <span class="featured-badge">À LA UNE</span>
        <span class="cat"><span class="mono-dot" style="background:${dotColor(featured.category)}"></span>${esc(featured.category)}</span>
        <span>${dateLong(featured.date)}</span>
        <span>${featured.readingTime} MIN DE LECTURE</span>
      </div>
      <h3 class="featured-title">${esc(featured.title)}</h3>
      ${featured.excerpt ? `<p class="featured-excerpt">${esc(featured.excerpt)}</p>` : ""}
      <span class="featured-cta">LIRE L'ESSAI ↗</span>
    </a>` : ""}

    <div class="cols">
      <div>
        <div class="col-head"><span>RÉCENTS</span><span>( ${pad2(recents.length)} )</span></div>
        ${recents.map((p, i) => `<a href="${esc(p.url)}" class="mini-row">
          <span class="num">${pad2(i + 1)}</span>
          <span>
            <span class="title">${esc(p.title)}</span>
            <span class="meta">
              <span class="mono-dot" style="background:${dotColor(p.category)}"></span>${esc(p.category)} · ${p.readingTime} MIN
            </span>
          </span>
          <span class="side">${dmy(p.date)} ↗</span>
        </a>`).join("\n        ")}
      </div>
      <div>
        <div class="col-head"><span>LES PLUS AIMÉS</span><span>( ${pad2(recents.length)} )</span></div>
        <div id="top-liked">
          ${recents.map((p, i) => `<a href="${esc(p.url)}" class="mini-row">
            <span class="num">${pad2(i + 1)}</span>
            <span>
              <span class="title">${esc(p.title)}</span>
              <span class="meta">
                <span class="mono-dot" style="background:${dotColor(p.category)}"></span>${esc(p.category)} · ${p.readingTime} MIN
              </span>
            </span>
            <span class="side"><span class="likes" data-slug="${esc(p.basename)}">—</span> ♥</span>
          </a>`).join("\n          ")}
        </div>
      </div>
    </div>

    <div class="home-cats">
      <span class="home-cats-label">THÈMES DU JOURNAL :</span>
      ${cats.map((c) => `<a href="/journal/?cat=${encodeURIComponent(c)}" class="cat-pill">
        <span class="mono-dot" style="background:${dotColor(c)}"></span>${esc(c)} (${posts.filter((p) => p.category === c).length})
      </a>`).join("\n      ")}
    </div>
  </div>
</section>

<script type="application/json" id="posts-index">${postsIndexJson}</script>`;

  return renderBase({
    title: "Simon Courtois — Développeur & designer",
    description: "Développeur & designer indépendant, fondateur de Nocturea. J'imagine, je dessine et je code des expériences web sobres et sur mesure, de l'esquisse au déploiement.",
    nav: "accueil",
    bgVariant: "home",
    bgBlur: 16,
    bgSpeed: 1,
    bgOpacity: 0.92,
    extraScript: "/js/home.js",
    content,
  });
}

function renderJournal(posts: Post[]): string {
  const cats = [...new Set(posts.map((p) => p.category))];
  const totalMinutes = posts.reduce((acc, p) => acc + p.readingTime, 0);
  const totalHours = Math.round(totalMinutes / 60);
  const totalWords = posts.reduce((acc, p) => acc + p.wordCount, 0);
  const content = `<section class="page-head">
  <div class="wrap">
    <div class="kicker fade d-1">( 02 ) — JOURNAL</div>
    <div class="head fade d-25">
      <h1>Journal</h1>
      <div class="head-info">
        ( ${pad2(posts.length)} ) ESSAIS · ~${totalHours} H DE LECTURE<br>
        ${formatNumber(totalWords)} MOTS SUR LE CODE, LE WEB SOBRE,<br>
        LA SÉCURITÉ, LA SCIENCE &amp; LA PHILO
      </div>
    </div>

    <div class="journal-controls fade d-4">
      <div class="filters" role="group" aria-label="Filtrer par catégorie">
        <button type="button" class="chip active" data-cat="TOUS" aria-pressed="true">
          TOUS ( ${pad2(posts.length)} )
        </button>
        ${cats.map((c) => `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="false">
          <span class="mono-dot" style="background:${dotColor(c)}"></span>${esc(c)} ( ${pad2(posts.filter((p) => p.category === c).length)} )
        </button>`).join("\n        ")}
      </div>

      <div class="toolbar">
        <div class="search-wrap">
          <input type="search" id="search" class="search-input" placeholder="Rechercher un titre, un thème… ( / )" aria-label="Rechercher un article" autocomplete="off">
          <button type="button" id="search-clear" class="search-clear" aria-label="Effacer la recherche" hidden>×</button>
        </div>
        <div class="toolbar-right">
          <label class="sort-wrap">
            <span class="sort-label">TRI :</span>
            <select id="sort-select" class="sort-select" aria-label="Trier les articles">
              <option value="date-desc">Plus récents</option>
              <option value="likes-desc">Plus aimés</option>
              <option value="read-asc">Lecture courte</option>
              <option value="read-desc">Lecture longue</option>
            </select>
          </label>
          <span class="result-count" id="result-count">${pad2(posts.length)} / ${pad2(posts.length)}</span>
          <a href="/feed.xml" class="rss-link" title="Flux RSS du journal">RSS ↗</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="journal-list">
  <div class="wrap" id="articles-container">
    ${posts.map((p, i) => `<a
      href="${esc(p.url)}"
      class="article-row"
      data-slug="${esc(p.basename)}"
      data-cat="${esc(p.category)}"
      data-date="${p.date.toISOString()}"
      data-minutes="${p.readingTime}"
      data-search="${esc(`${p.title} ${p.excerpt} ${p.category}`)}"
    >
      <span class="left">
        <span class="idx">${pad2(i + 1)}</span>
        <span>${dmy(p.date)}</span>
      </span>
      <span class="article-body">
        <span class="title">${esc(p.title)}</span>
        ${p.excerpt ? `<span class="excerpt">${esc(p.excerpt)}</span>` : ""}
      </span>
      <span class="side">
        <span class="cat"><span class="mono-dot" style="background:${dotColor(p.category)}"></span>${esc(p.category)}</span>
        <span class="stats">${p.readingTime} MIN · <span class="likes" data-slug="${esc(p.basename)}">—</span> ♥</span>
        <span class="arrow">↗</span>
      </span>
    </a>`).join("\n    ")}
    <div class="no-result" id="no-result">
      AUCUN ARTICLE NE CORRESPOND — ESSAYE UN AUTRE MOT-CLÉ OU RÉINITIALISE LES FILTRES.
    </div>
  </div>
</section>`;

  return renderBase({
    title: "Journal — Simon Courtois",
    description: "Essais et notes sur le code, le web sobre, la sécurité, la science et la philosophie.",
    nav: "journal",
    bgVariant: "journal",
    bgBlur: 20,
    bgSpeed: 0.8,
    bgOpacity: 0.5,
    extraScript: "/js/journal.js",
    content,
  });
}

function renderPost(post: Post, idx: number, allPosts: Post[]): string {
  const newerPost = idx > 0 ? allPosts[idx - 1] : null;
  const olderPost = idx < allPosts.length - 1 ? allPosts[idx + 1] : null;
  const relatedPosts = allPosts.filter((p) => p.url !== post.url && p.category === post.category).slice(0, 3);
  const hasToc = post.toc.length >= 2;
  const tocItemsHtml = post.toc
    .map((item) => `<li class="${item.level === 3 ? "toc-item toc-item--sub" : "toc-item"}"><a href="#${esc(item.id)}" data-toc-target="${esc(item.id)}">${esc(item.text)}</a></li>`)
    .join("\n            ");
  const content = `<article class="post-article">
  <header class="post-hero">
    <div class="wrap">
      <div class="top-row fade d-1">
        <span>( 02 ) — JOURNAL · ESSAI ${pad2(allPosts.length - idx)}/${pad2(allPosts.length)}</span>
        <a href="/journal/">← TOUS LES ARTICLES</a>
      </div>
      <h1 class="fade d-22">${esc(post.title)}</h1>
      <div class="post-meta fade d-34">
        <a href="/journal/?cat=${encodeURIComponent(post.category)}" class="cat cat-link">
          <span class="mono-dot" style="background:${dotColor(post.category)}"></span>${esc(post.category)}
        </a>
        <time datetime="${post.date.toISOString().slice(0, 10)}">${dateLong(post.date)}</time>
        <span>${post.readingTime} MIN DE LECTURE</span>
        <span>${formatNumber(post.wordCount)} MOTS</span>
        <span><span class="likes" data-slug="${esc(post.basename)}">—</span> ♥</span>
      </div>
      ${post.excerpt ? `<p class="post-excerpt fade d-46">${esc(post.excerpt)}</p>` : ""}
    </div>
  </header>

  <section class="post-shell">
    <div class="post-grid">
      <div class="post-main">
        ${hasToc ? `<details class="toc-mobile" data-toc-wrap>
          <summary>SOMMAIRE DE L'ARTICLE</summary>
          <ol class="toc-list" data-toc-list>
            ${tocItemsHtml}
          </ol>
        </details>` : ""}

        <div class="prose">
          ${post.html}
        </div>

        <div class="post-actions">
          <div class="like-box">
            <span class="like-label">CET ARTICLE T'A PLU ?</span>
            <button type="button" class="like-btn" id="like-btn" data-slug="${esc(post.basename)}">
              <span class="heart">♥</span>
              <span><span id="like-word">J'AIME</span> — ( <span class="likes" data-slug="${esc(post.basename)}">0</span> )</span>
            </button>
          </div>
          <div class="share-box">
            <button type="button" class="btn-subtle" id="copy-link-btn">COPIER LE LIEN</button>
            <a href="${esc(kofiUrl)}" target="_blank" rel="noopener" class="btn-subtle">SOUTENIR ↗</a>
          </div>
        </div>

        ${(newerPost || olderPost) ? `<nav class="post-pager" aria-label="Navigation entre articles">
          <div class="pager-slot">
            ${newerPost ? `<a href="${esc(newerPost.url)}" class="pager-link">
              <span class="pager-dir">← ARTICLE PLUS RÉCENT</span>
              <span class="pager-title">${esc(newerPost.title)}</span>
            </a>` : ""}
          </div>
          <div class="pager-slot pager-slot--right">
            ${olderPost ? `<a href="${esc(olderPost.url)}" class="pager-link">
              <span class="pager-dir">ARTICLE PRÉCÉDENT →</span>
              <span class="pager-title">${esc(olderPost.title)}</span>
            </a>` : ""}
          </div>
        </nav>` : ""}

        ${relatedPosts.length > 0 ? `<section class="related-section" aria-label="À lire aussi">
          <div class="col-head">
            <span>DANS LA MÊME CATÉGORIE — ${esc(post.category)}</span>
            <a href="/journal/?cat=${encodeURIComponent(post.category)}">TOUT VOIR ↗</a>
          </div>
          <div class="related-list">
            ${relatedPosts.map((rp) => `<a href="${esc(rp.url)}" class="mini-row">
              <span class="num">${dmy(rp.date)}</span>
              <span>
                <span class="title">${esc(rp.title)}</span>
                <span class="meta">${rp.readingTime} MIN DE LECTURE</span>
              </span>
              <span class="side">LIRE ↗</span>
            </a>`).join("\n            ")}
          </div>
        </section>` : ""}
      </div>

      ${hasToc ? `<aside class="post-aside" data-toc-wrap aria-label="Sommaire de l'article">
        <div class="toc-sticky">
          <div class="toc-title">SOMMAIRE</div>
          <ol class="toc-list" data-toc-list>
            ${tocItemsHtml}
          </ol>
          <a href="#main-content" class="toc-top">↑ DÉBUT DE L'ARTICLE</a>
        </div>
      </aside>` : ""}
    </div>
  </section>
</article>`;

  return renderBase({
    title: post.title,
    description: post.excerpt || undefined,
    isPost: true,
    nav: "journal",
    bgVariant: "post",
    bgBlur: 22,
    bgSpeed: 0.7,
    bgOpacity: 0.38,
    extraScript: "/js/post.js",
    content,
  });
}

function renderContact(): string {
  const nets = Object.values(links);
  const content = `<section class="contact-hero">
  <div class="wrap">
    <div class="kicker fade d-1">( 03 ) — CONTACT</div>
    <h1 class="fade d-22">Travaillons<br>ensemble.</h1>
    <p class="lead fade d-34">Un site sur mesure, une refonte sobre, une identité visuelle ou simplement envie de parler code et typographie — ma porte est ouverte.</p>

    <div class="email-block fade d-46">
      <div class="email-label">EMAIL DIRECT — RÉPONSE SOUS 24 H</div>
      <div class="email-row">
        <a href="mailto:${esc(email)}" class="email-link">${esc(email)}<span>↗</span></a>
      </div>
      <div class="email-alt">
        Pour un projet studio via <a href="https://nocturea.com/" target="_blank" rel="noopener">Nocturea ↗</a> :
        <a href="mailto:${esc(studioEmail)}">${esc(studioEmail)}</a>
      </div>
    </div>

    <div class="info-grid fade d-58">
      <div>
        <div class="info-label">STATUT</div>
        <div class="info-value"><span class="pulse-dot"></span>DISPONIBLE — PROJETS &amp; MISSIONS</div>
      </div>
      <div>
        <div class="info-label">BASE</div>
        <div class="info-value">FRANCE — <span class="js-clock">··:··:··</span></div>
      </div>
      <div>
        <div class="info-label">CADRE</div>
        <div class="info-value">FREELANCE · STUDIO NOCTUREA</div>
      </div>
    </div>
  </div>
</section>

<section class="contact-form-section">
  <div class="wrap">
    <div class="col-head"><span>ÉCRIRE UN MESSAGE</span><span>( DIRECT )</span></div>
    <form class="form" id="contact-form" method="POST" action="/api/contact" data-site="simoncourtois" data-lang="fr">
      <input type="hidden" name="site" value="simoncourtois" />
      <div class="hp-field" aria-hidden="true">
        <label for="sc-website">Site web</label>
        <input id="sc-website" type="text" name="website" tabindex="-1" autocomplete="off" />
      </div>
      <div class="grid-2">
        <div class="field">
          <label for="sc-name">Nom</label>
          <input id="sc-name" type="text" name="name" required maxlength="120" autocomplete="name" placeholder="Votre nom ou pseudo" />
        </div>
        <div class="field">
          <label for="sc-email">Email</label>
          <input id="sc-email" type="email" name="email" required maxlength="254" autocomplete="email" placeholder="vous@domaine.fr" />
        </div>
      </div>
      <div class="field">
        <label for="sc-subject">Sujet <span class="field-opt">(optionnel)</span></label>
        <input id="sc-subject" type="text" name="subject" maxlength="200" placeholder="Projet web, mission freelance, question…" />
      </div>
      <div class="field">
        <label for="sc-message">Message</label>
        <textarea id="sc-message" name="message" required minlength="5" maxlength="5000" rows="5" placeholder="Votre message…"></textarea>
      </div>
      <p class="form__status" id="form-status" role="status" aria-live="polite" hidden></p>
      <div class="form__foot">
        <span class="form__note">Vos coordonnées servent uniquement à vous répondre.</span>
        <button type="submit" class="btn-solid">Envoyer le message</button>
      </div>
    </form>
  </div>
</section>

<section class="networks">
  <div class="wrap">
    <div class="col-head"><span>RÉSEAUX &amp; PROFILS</span><span>( ${pad2(nets.length)} )</span></div>
    ${nets.map((n, i) => `<a href="${esc(n.url)}" target="_blank" rel="noopener" class="net-row">
      <span class="num">${pad2(i + 1)}</span>
      <span class="name">${esc("long" in n && n.long ? n.long : n.label)}</span>
      <span class="handle">${esc(n.handle)}</span>
      <span class="arrow">↗</span>
    </a>`).join("\n    ")}
  </div>
</section>`;

  return renderBase({
    title: "Contact — Simon Courtois",
    description: "Un projet web sur mesure, une mission freelance ou envie d'échanger — ma porte est ouverte.",
    nav: "contact",
    bgVariant: "contact",
    bgBlur: 18,
    bgSpeed: 1,
    bgOpacity: 0.6,
    extraScript: "/js/contact.js",
    content,
  });
}

function render404(): string {
  const content = `<section class="error-page">
  <div class="wrap">
    <div class="kicker fade d-1">( 404 ) — INTROUVABLE</div>
    <h1 class="fade d-22">Page<br>envolée.</h1>
    <p class="lead fade d-34">Cette page n'existe pas, ou plus. Les particules l'ont peut-être dispersée.</p>
    <div class="error-actions fade d-46">
      <a href="/" class="btn-outline">RETOUR À L'ACCUEIL ↗</a>
      <a href="/journal/" class="btn-outline">EXPLORER LE JOURNAL ↗</a>
    </div>
  </div>
</section>`;
  return renderBase({
    title: "404 — Simon Courtois",
    bgVariant: "journal",
    bgBlur: 20,
    bgSpeed: 0.8,
    bgOpacity: 0.5,
    content,
  });
}

function renderRss(posts: Post[]): string {
  const items = posts.slice(0, 20).map((p) => {
    const fullUrl = `${SITE_URL}${p.url}`;
    return `    <item>
      <title>${escXml(p.title)}</title>
      <link>${escXml(fullUrl)}</link>
      <guid isPermaLink="true">${escXml(fullUrl)}</guid>
      <pubDate>${p.date.toUTCString()}</pubDate>
      <author>Simon Courtois</author>
      ${p.category ? `<category>${escXml(p.category)}</category>` : ""}
      <description>${escXml(p.excerpt)}</description>
    </item>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Journal — Simon Courtois</title>
    <link>${SITE_URL}/</link>
    <description>Essais et notes sur le code, le web sobre, la sécurité, la science et la philosophie.</description>
    <language>fr</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`;
}


const PROJECTS_EN = [
  {
    index: "01",
    name: "Nocturea",
    kind: "INDEPENDENT STUDIO",
    year: "2026",
    url: "https://nocturea.com/",
    description:
      "Bespoke web design and development studio. Websites and visual identities crafted without templates, from first sketch to deployment.",
    stack: ["Bespoke", "Design", "Deployment"],
  },
  {
    index: "02",
    name: "CNRS//FLUX",
    kind: "OPEN SOURCE TOOL",
    year: "2026",
    url: "https://flux.simoncourtois.com/?lang=en",
    repo: "https://github.com/simon256px/CNRS-flux",
    description:
      "Scientific news aggregator collecting and indexing RSS feeds from major research institutions and specialized journals.",
    stack: ["Bun 1.5", "Hono", "SQLite"],
  },
  {
    index: "03",
    name: "Apiculture",
    kind: "FIELD NOTEBOOK",
    year: "2026",
    url: "https://apiculture.simoncourtois.com/",
    description:
      "Field notes, observations, and practical references dedicated to beekeeping and the living world.",
    stack: ["Publishing", "Static web"],
  },
  {
    index: "04",
    name: "simoncourtois.com",
    kind: "PORTFOLIO & JOURNAL",
    year: "2026",
    url: "/en/journal/",
    repo: "https://github.com/Simon256px/portfolio",
    description:
      "This site: static architecture with zero front-end frameworks, a single self-hosted typeface, generative wind background, and long-form essays.",
    stack: ["Bun", "Vanilla JS", "SQLite"],
  },
];

const MONTHS_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function dateLongEn(d: Date): string {
  return `${MONTHS_EN[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

function formatNumberEn(n: number): string {
  return Number(n ?? 0).toLocaleString("en-US");
}


function renderHomeEn(posts: Post[]): string {
  const featured = posts[0];
  const recents = posts.slice(0, 5);
  const cats = [...new Set(posts.map((p) => p.category))];
  const postsIndexJson = JSON.stringify(
    posts.map((p) => ({
      slug: p.basename,
      url: p.url,
      title: p.title,
      category: p.category,
      color: dotColor(p.category),
      minutes: p.readingTime,
      date: p.date.toISOString(),
    }))
  ).replace(/</g, "\\u003c");
  const content = `<section class="hero">
  <div class="hero-top fade d-15">
    <span>( 01 ) — HOME</span>
    <span>PORTFOLIO &amp; JOURNAL · 2026</span>
  </div>
  <div class="hero-middle">
    <h1 class="sr-only">Simon Courtois — independent developer and designer</h1>
    <div class="title-wrap" aria-hidden="true">
      <canvas id="title-canvas"></canvas>
    </div>
    <div class="hint fade d-100">BLOW ON THE PARTICLES</div>
  </div>
  <div class="hero-bottom">
    <div class="avail fade d-45">
      <div class="avail-label"><span class="pulse-dot"></span>AVAILABLE — FREELANCE &amp; STUDIO</div>
      <p>Independent developer &amp; designer, founder of <a href="https://nocturea.com/" target="_blank" rel="noopener" class="inline-link">Nocturea</a>. I design and build lean, bespoke websites from the first sketch to deployment.</p>
    </div>
    <div class="scroll-cue fade d-7">
      <span>( SCROLL )</span>
      <span class="fil"></span>
    </div>
    <div class="hero-latest fade d-55">
      ${featured ? `<span class="hero-latest-label">LATEST ESSAY (FR) · ${dmy(featured.date)}</span>
      <a href="${esc(featured.url)}" class="hero-latest-link">${esc(featured.title)} ↗</a>` : ""}
    </div>
  </div>
</section>

<section class="home-projects">
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="kicker">( 02 ) — WORK &amp; PROJECTS</div>
        <h2>What I build</h2>
      </div>
      <a href="/en/contact/" class="btn-outline">START A PROJECT ↗</a>
    </div>

    <div class="projects-grid">
      ${PROJECTS_EN.map((proj) => `<article class="project-card">
        <div class="project-top">
          <span class="project-idx">${esc(proj.index)}</span>
          <span class="project-kind">${esc(proj.kind)}</span>
          <span class="project-year">${esc(proj.year)}</span>
        </div>
        <h3 class="project-name">
          <a href="${esc(proj.url)}"${proj.url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>
            ${esc(proj.name)} <span class="project-arrow">↗</span>
          </a>
        </h3>
        <p class="project-desc">${esc(proj.description)}</p>
        <div class="project-foot">
          <div class="project-tags">
            ${proj.stack.map((tag) => `<span>${esc(tag)}</span>`).join("\n            ")}
          </div>
          ${proj.repo ? `<a href="${esc(proj.repo)}" target="_blank" rel="noopener" class="project-repo">CODE ↗</a>` : ""}
        </div>
      </article>`).join("\n      ")}
    </div>

    <div class="principles-bar">
      <div class="principle">
        <span class="principle-num">01</span>
        <div>
          <h3>Bespoke, zero templates</h3>
          <p>Every interface starts from its subject, typography, and rhythm — never from a pre-made theme.</p>
        </div>
      </div>
      <div class="principle">
        <span class="principle-num">02</span>
        <div>
          <h3>Lean &amp; resilient</h3>
          <p>Zero bloat, zero trackers: semantic HTML, native CSS, and a few kilobytes of JS built to age well.</p>
        </div>
      </div>
      <div class="principle">
        <span class="principle-num">03</span>
        <div>
          <h3>One person end to end</h3>
          <p>Art direction, front-end, back-end, and production deployment handled under one roof.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="home-journal">
  <div class="wrap">
    <div class="section-head">
      <div>
        <div class="kicker">( 03 ) — JOURNAL · WRITTEN IN FRENCH</div>
        <h2>Journal</h2>
      </div>
      <a href="/en/journal/" class="btn-outline">VIEW ALL — ( ${pad2(posts.length)} ) ↗</a>
    </div>

    ${featured ? `<a href="${esc(featured.url)}" class="featured-post">
      <div class="featured-meta">
        <span class="featured-badge">FEATURED</span>
        <span class="cat"><span class="mono-dot" style="background:${dotColor(featured.category)}"></span>${esc(featured.category)}</span>
        <span>${dateLongEn(featured.date)}</span>
        <span>${featured.readingTime} MIN READ</span>
        <span class="lang-badge">FR</span>
      </div>
      <h3 class="featured-title">${esc(featured.title)}</h3>
      ${featured.excerpt ? `<p class="featured-excerpt">${esc(featured.excerpt)}</p>` : ""}
      <span class="featured-cta">READ ESSAY (FR) ↗</span>
    </a>` : ""}

    <div class="cols">
      <div>
        <div class="col-head"><span>RECENT</span><span>( ${pad2(recents.length)} )</span></div>
        ${recents.map((p, i) => `<a href="${esc(p.url)}" class="mini-row">
          <span class="num">${pad2(i + 1)}</span>
          <span>
            <span class="title">${esc(p.title)}<span class="lang-badge">FR</span></span>
            <span class="meta">
              <span class="mono-dot" style="background:${dotColor(p.category)}"></span>${esc(p.category)} · ${p.readingTime} MIN
            </span>
          </span>
          <span class="side">${dmy(p.date)} ↗</span>
        </a>`).join("\n        ")}
      </div>
      <div>
        <div class="col-head"><span>MOST LIKED</span><span>( ${pad2(recents.length)} )</span></div>
        <div id="top-liked">
          ${recents.map((p, i) => `<a href="${esc(p.url)}" class="mini-row">
            <span class="num">${pad2(i + 1)}</span>
            <span>
              <span class="title">${esc(p.title)}<span class="lang-badge">FR</span></span>
              <span class="meta">
                <span class="mono-dot" style="background:${dotColor(p.category)}"></span>${esc(p.category)} · ${p.readingTime} MIN
              </span>
            </span>
            <span class="side"><span class="likes" data-slug="${esc(p.basename)}">—</span> ♥</span>
          </a>`).join("\n          ")}
        </div>
      </div>
    </div>

    <div class="home-cats">
      <span class="home-cats-label">JOURNAL TOPICS:</span>
      ${cats.map((c) => `<a href="/en/journal/?cat=${encodeURIComponent(c)}" class="cat-pill">
        <span class="mono-dot" style="background:${dotColor(c)}"></span>${esc(c)} (${posts.filter((p) => p.category === c).length})
      </a>`).join("\n      ")}
    </div>
  </div>
</section>

<script type="application/json" id="posts-index">${postsIndexJson}</script>`;

  return renderBase({
    title: "Simon Courtois — Developer & Designer",
    description: "Independent developer & designer — crafting lean, bespoke web experiences from first sketch to deployment.",
    nav: "accueil",
    lang: "en",
    frUrl: "/",
    enUrl: "/en/",
    bgVariant: "home",
    bgBlur: 18,
    bgSpeed: 1,
    bgOpacity: 0.92,
    extraScript: "/js/home.js",
    content,
  });
}

function renderJournalEn(posts: Post[]): string {
  const cats = [...new Set(posts.map((p) => p.category))];
  const totalWords = posts.reduce((acc, p) => acc + p.wordCount, 0);
  const content = `<section class="journal-hero">
  <div class="wrap">
    <div class="kicker fade d-1">( 02 ) — JOURNAL · WRITTEN IN FRENCH</div>
    <div class="head-row">
      <h1 class="fade d-22">Journal<span class="count">( ${pad2(posts.length)} )</span></h1>
      <div class="meta-blurb fade d-34">
        ${formatNumberEn(totalWords)} WORDS ON CODE, LEAN WEB,<br>
        SECURITY, SCIENCE &amp; PHILOSOPHY · ARTICLES IN FRENCH
      </div>
    </div>

    <div class="journal-controls fade d-4">
      <div class="filters" role="group" aria-label="Filter by category">
        <button type="button" class="chip active" data-cat="TOUS" aria-pressed="true">
          ALL ( ${pad2(posts.length)} )
        </button>
        ${cats.map((c) => `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="false">
          <span class="mono-dot" style="background:${dotColor(c)}"></span>${esc(c)} ( ${pad2(posts.filter((p) => p.category === c).length)} )
        </button>`).join("\n        ")}
      </div>

      <div class="toolbar">
        <div class="search-wrap">
          <input type="search" id="search" class="search-input" placeholder="Search a title, topic… ( / )" aria-label="Search articles" autocomplete="off">
          <button type="button" id="search-clear" class="search-clear" aria-label="Clear search" hidden>×</button>
        </div>
        <div class="toolbar-right">
          <label class="sort-wrap">
            <span class="sort-label">SORT:</span>
            <select id="sort-select" class="sort-select" aria-label="Sort articles">
              <option value="date-desc">Most recent</option>
              <option value="likes-desc">Most liked</option>
              <option value="read-asc">Shortest read</option>
              <option value="read-desc">Longest read</option>
            </select>
          </label>
          <span class="result-count" id="result-count">${pad2(posts.length)} / ${pad2(posts.length)}</span>
          <a href="/feed.xml" class="rss-link" title="Journal RSS feed">RSS ↗</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="journal-list">
  <div class="wrap" id="articles-container">
    ${posts.map((p, i) => `<a
      href="${esc(p.url)}"
      class="article-row"
      data-slug="${esc(p.basename)}"
      data-cat="${esc(p.category)}"
      data-date="${p.date.toISOString()}"
      data-minutes="${p.readingTime}"
      data-search="${esc(`${p.title} ${p.excerpt} ${p.category}`)}"
    >
      <span class="left">
        <span class="idx">${pad2(i + 1)}</span>
        <span>${dmy(p.date)}</span>
      </span>
      <span class="article-body">
        <span class="title">${esc(p.title)}<span class="lang-badge">FR</span></span>
        ${p.excerpt ? `<span class="excerpt">${esc(p.excerpt)}</span>` : ""}
      </span>
      <span class="side">
        <span class="cat"><span class="mono-dot" style="background:${dotColor(p.category)}"></span>${esc(p.category)}</span>
        <span class="stats">${p.readingTime} MIN · <span class="likes" data-slug="${esc(p.basename)}">—</span> ♥</span>
        <span class="arrow">↗</span>
      </span>
    </a>`).join("\n    ")}
    <div class="no-result" id="no-result">
      NO MATCHING ARTICLES — TRY ANOTHER KEYWORD OR RESET FILTERS.
    </div>
  </div>
</section>`;

  return renderBase({
    title: "Journal — Simon Courtois",
    description: "Essays and notes in French on code, lean web, security, science, and philosophy.",
    nav: "journal",
    lang: "en",
    frUrl: "/journal/",
    enUrl: "/en/journal/",
    bgVariant: "journal",
    bgBlur: 20,
    bgSpeed: 0.8,
    bgOpacity: 0.5,
    extraScript: "/js/journal.js",
    content,
  });
}

function renderContactEn(): string {
  const nets = Object.values(links);
  const content = `<section class="contact-hero">
  <div class="wrap">
    <div class="kicker fade d-1">( 03 ) — CONTACT</div>
    <h1 class="fade d-22">Let's work<br>together.</h1>
    <p class="lead fade d-34">A bespoke website, a lean redesign, a visual identity, or simply a chat about code and typography — my door is open.</p>

    <div class="email-block fade d-46">
      <div class="email-label">DIRECT EMAIL — REPLY WITHIN 24H</div>
      <div class="email-row">
        <a href="mailto:${esc(email)}" class="email-link">${esc(email)}<span>↗</span></a>
      </div>
      <div class="email-alt">
        For a studio project via <a href="https://nocturea.com/" target="_blank" rel="noopener">Nocturea ↗</a>:
        <a href="mailto:${esc(studioEmail)}">${esc(studioEmail)}</a>
      </div>
    </div>

    <div class="info-grid fade d-58">
      <div>
        <div class="info-label">STATUS</div>
        <div class="info-value"><span class="pulse-dot"></span>AVAILABLE — PROJECTS &amp; FREELANCE</div>
      </div>
      <div>
        <div class="info-label">BASE</div>
        <div class="info-value">FRANCE — <span class="js-clock">··:··:··</span></div>
      </div>
      <div>
        <div class="info-label">SETUP</div>
        <div class="info-value">FREELANCE · NOCTUREA STUDIO</div>
      </div>
    </div>
  </div>
</section>

<section class="contact-form-section">
  <div class="wrap">
    <div class="col-head"><span>SEND A MESSAGE</span><span>( DIRECT )</span></div>
    <form class="form" id="contact-form" method="POST" action="/api/contact" data-site="simoncourtois" data-lang="en">
      <input type="hidden" name="site" value="simoncourtois" />
      <div class="hp-field" aria-hidden="true">
        <label for="sc-website-en">Website</label>
        <input id="sc-website-en" type="text" name="website" tabindex="-1" autocomplete="off" />
      </div>
      <div class="grid-2">
        <div class="field">
          <label for="sc-name-en">Name</label>
          <input id="sc-name-en" type="text" name="name" required maxlength="120" autocomplete="name" placeholder="Your name or handle" />
        </div>
        <div class="field">
          <label for="sc-email-en">Email</label>
          <input id="sc-email-en" type="email" name="email" required maxlength="254" autocomplete="email" placeholder="you@domain.com" />
        </div>
      </div>
      <div class="field">
        <label for="sc-subject-en">Subject <span class="field-opt">(optional)</span></label>
        <input id="sc-subject-en" type="text" name="subject" maxlength="200" placeholder="Web project, freelance mission, question…" />
      </div>
      <div class="field">
        <label for="sc-message-en">Message</label>
        <textarea id="sc-message-en" name="message" required minlength="5" maxlength="5000" rows="5" placeholder="Your message…"></textarea>
      </div>
      <p class="form__status" id="form-status" role="status" aria-live="polite" hidden></p>
      <div class="form__foot">
        <span class="form__note">Your details are used to reply and nothing else.</span>
        <button type="submit" class="btn-solid">Send message</button>
      </div>
    </form>
  </div>
</section>

<section class="networks">
  <div class="wrap">
    <div class="col-head"><span>NETWORKS &amp; PROFILES</span><span>( ${pad2(nets.length)} )</span></div>
    ${nets.map((n, i) => `<a href="${esc(n.url)}" target="_blank" rel="noopener" class="net-row">
      <span class="num">${pad2(i + 1)}</span>
      <span class="name">${esc("long" in n && n.long ? n.long : n.label)}</span>
      <span class="handle">${esc(n.handle)}</span>
      <span class="arrow">↗</span>
    </a>`).join("\n    ")}
  </div>
</section>`;

  return renderBase({
    title: "Contact — Simon Courtois",
    description: "A bespoke web project, freelance mission, or a conversation — my door is open.",
    nav: "contact",
    lang: "en",
    frUrl: "/contact/",
    enUrl: "/en/contact/",
    bgVariant: "contact",
    bgBlur: 18,
    bgSpeed: 1,
    bgOpacity: 0.6,
    extraScript: "/js/contact.js",
    content,
  });
}

function writeOut(relPath: string, content: string): void {
  const full = join(OUT_DIR, relPath);
  mkdirSync(join(full, ".."), { recursive: true });
  writeFileSync(full, content, "utf8");
}

const t0 = performance.now();
rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });

cpSync(join(SRC_DIR, "styles.css"), join(OUT_DIR, "styles.css"));
cpSync(join(SRC_DIR, "llms.txt"), join(OUT_DIR, "llms.txt"));
cpSync(join(SRC_DIR, "js"), join(OUT_DIR, "js"), { recursive: true });
cpSync(join(SRC_DIR, "fonts"), join(OUT_DIR, "fonts"), { recursive: true });

const posts = loadPosts();

writeOut("index.html", renderHome(posts));
writeOut("journal/index.html", renderJournal(posts));
writeOut("contact/index.html", renderContact());
writeOut("en/index.html", renderHomeEn(posts));
writeOut("en/journal/index.html", renderJournalEn(posts));
writeOut("en/contact/index.html", renderContactEn());
writeOut("404.html", render404());
writeOut("feed.xml", renderRss(posts));

for (let i = 0; i < posts.length; i++) {
  writeOut(`journal/${posts[i].basename}/index.html`, renderPost(posts[i], i, posts));
}

const ms = (performance.now() - t0).toFixed(1);
console.log(`Built ${posts.length} articles + 7 pages (FR/EN) + feed.xml into _site/ in ${ms} ms`);
