export const siteName = "Simon Courtois";
export const email = "hello@simoncourtois.com";
export const studioEmail = "hello@nocturea.com";
export const kofiUrl = "https://ko-fi.com/simon256px";

// Projets et réalisations affichés sur l'accueil.
export const projects = [
  {
    index: "01",
    name: "Nocturea",
    kind: "STUDIO INDÉPENDANT",
    year: "2026",
    url: "https://nocturea.com/",
    description:
      "Studio de design et de développement web sur mesure. Sites et identités visuelles conçus sans templates, de la première esquisse au déploiement.",
    stack: ["Sur mesure", "Design", "Déploiement"],
  },
  {
    index: "02",
    name: "CNRS//FLUX",
    kind: "OUTIL OPEN SOURCE",
    year: "2026",
    url: "https://flux.simoncourtois.com/",
    repo: "https://github.com/simon256px/CNRS-flux",
    description:
      "Agrégateur d'actualité scientifique collectant et indexant les flux RSS d'organismes de recherche et de revues spécialisées.",
    stack: ["Deno 2", "Fresh 2", "Hono", "Deno KV"],
  },
  {
    index: "03",
    name: "Apiculture",
    kind: "CARNET DE TERRAIN",
    year: "2026",
    url: "https://apiculture.simoncourtois.com/",
    description:
      "Notes, observations et repères pratiques consacrés à l'apiculture et au vivant.",
    stack: ["Édition", "Web statique"],
  },
  {
    index: "04",
    name: "simoncourtois.com",
    kind: "PORTFOLIO & JOURNAL",
    year: "2026",
    url: "/journal/",
    repo: "https://github.com/Simon256px/portfolio",
    description:
      "Ce site : architecture statique sans framework front-end, une seule police auto-hébergée, fond génératif sobre et essais de fond.",
    stack: ["Bun", "Vanilla JS", "SQLite"],
  },
];

// L'ordre de cet objet définit l'ordre d'affichage (page Contact et pied de page).
export const links = {
  github: { label: "GitHub", handle: "@simon256px", url: "https://github.com/simon256px" },
  youtube: { label: "YouTube", handle: "@simon256px", url: "https://www.youtube.com/@simon256px" },
  instagram: { label: "Instagram", handle: "@simon256px", url: "https://www.instagram.com/simon256px/" },
  x: { label: "X", long: "X — Twitter", handle: "@simon256px", url: "https://x.com/simon256px" },
};
