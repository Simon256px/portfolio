// Journal : filtres par catégorie, recherche instantanée, tri, synchronisation d'URL, likes.
import { fetchCounts, paintCounts } from "/js/likes.js";

const container = document.getElementById("articles-container");
const rows = [...document.querySelectorAll(".article-row")];
const chips = [...document.querySelectorAll(".filters .chip[data-cat]")];
const input = document.getElementById("search");
const clearBtn = document.getElementById("search-clear");
const sortSelect = document.getElementById("sort-select");
const countEl = document.getElementById("result-count");
const empty = document.getElementById("no-result");

const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const totalStr = String(rows.length).padStart(2, "0");

let cat = "TOUS";
let query = "";
let sortMode = "date-desc";
let likeCounts = {};

// Lecture initiale depuis l'URL (?cat=...&q=...&sort=...).
const params = new URLSearchParams(location.search);
const urlCat = params.get("cat");
if (urlCat && chips.some((c) => c.dataset.cat === urlCat)) {
  cat = urlCat;
}
const urlQ = params.get("q");
if (urlQ && input) {
  input.value = urlQ;
  query = fold(urlQ.trim());
}
const urlSort = params.get("sort");
if (urlSort && sortSelect && [...sortSelect.options].some((o) => o.value === urlSort)) {
  sortMode = urlSort;
  sortSelect.value = urlSort;
}

function syncChips() {
  for (const c of chips) {
    const active = c.dataset.cat === cat;
    c.classList.toggle("active", active);
    c.setAttribute("aria-pressed", String(active));
  }
}

function syncUrl() {
  const next = new URLSearchParams();
  if (cat !== "TOUS") next.set("cat", cat);
  if (input?.value.trim()) next.set("q", input.value.trim());
  if (sortMode !== "date-desc") next.set("sort", sortMode);
  const qs = next.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

function sortRows() {
  if (!container) return;
  const sorted = [...rows].sort((a, b) => {
    if (sortMode === "likes-desc") {
      const la = likeCounts[a.dataset.slug] ?? 0;
      const lb = likeCounts[b.dataset.slug] ?? 0;
      return lb - la || b.dataset.date.localeCompare(a.dataset.date);
    }
    if (sortMode === "read-asc") {
      return Number(a.dataset.minutes) - Number(b.dataset.minutes) || b.dataset.date.localeCompare(a.dataset.date);
    }
    if (sortMode === "read-desc") {
      return Number(b.dataset.minutes) - Number(a.dataset.minutes) || b.dataset.date.localeCompare(a.dataset.date);
    }
    return b.dataset.date.localeCompare(a.dataset.date);
  });
  for (const r of sorted) container.insertBefore(r, empty);
}

function apply(updateUrl = true) {
  sortRows();
  let visible = 0;
  for (const row of container.querySelectorAll(".article-row")) {
    const okCat = cat === "TOUS" || row.dataset.cat === cat;
    const okSearch = query === "" || fold(row.dataset.search).includes(query);
    const show = okCat && okSearch;
    row.classList.toggle("hidden", !show);
    if (show) {
      visible++;
      const idx = row.querySelector(".idx");
      if (idx) idx.textContent = String(visible).padStart(2, "0");
    }
  }
  if (countEl) countEl.textContent = `${String(visible).padStart(2, "0")} / ${totalStr}`;
  if (empty) empty.style.display = visible === 0 ? "block" : "none";
  if (clearBtn) clearBtn.hidden = !(input && input.value.length > 0);
  if (updateUrl) syncUrl();
}

syncChips();
apply(false);

for (const chip of chips) {
  chip.addEventListener("click", () => {
    cat = chip.dataset.cat;
    syncChips();
    apply();
  });
}

let deb = 0;
input?.addEventListener("input", () => {
  if (clearBtn) clearBtn.hidden = input.value.length === 0;
  clearTimeout(deb);
  deb = setTimeout(() => {
    query = fold(input.value.trim());
    apply();
  }, 110);
});

clearBtn?.addEventListener("click", () => {
  if (!input) return;
  input.value = "";
  query = "";
  apply();
  input.focus();
});

sortSelect?.addEventListener("change", () => {
  sortMode = sortSelect.value;
  apply();
});

// Raccourci clavier "/" pour chercher, "Escape" pour effacer.
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== input && !e.metaKey && !e.ctrlKey && !e.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      e.preventDefault();
      input?.focus();
    }
  } else if (e.key === "Escape" && document.activeElement === input) {
    if (input.value) {
      input.value = "";
      query = "";
      apply();
    } else {
      input.blur();
    }
  }
});

try {
  likeCounts = await fetchCounts();
  paintCounts(likeCounts);
  if (sortMode === "likes-desc") apply(false);
} catch {
  paintCounts({});
}
