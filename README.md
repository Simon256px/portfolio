# simoncourtois.com

> Mon site perso et mon journal : statique, sobre, sans framework front.

Le code source de [simoncourtois.com](https://simoncourtois.com), construit avec
[Bun](https://bun.sh) 1.5 et **zéro dépendance npm**. Les pages sont générées à
l'avance par `build.ts` ; le seul morceau dynamique est une mini-API de
« j'aime » sur SQLite, servie par `serve.ts`.

## Sommaire

- [Démarrage](#démarrage)
- [Écrire un article](#écrire-un-article)
- [J'aime](#jaime)
- [Sobriété](#sobriété)
- [Structure](#structure)
- [Déploiement](#déploiement)
- [Soutenir](#soutenir)
- [Licence](#licence)

## Démarrage

Prérequis : [Bun](https://bun.sh) 1.5 ou plus (`bun --version`).

```sh
git clone https://github.com/Simon256px/portfolio.git
cd portfolio
bun run dev
```

| Commande             | Rôle                                                                  |
| -------------------- | --------------------------------------------------------------------- |
| `bun run dev`        | build puis serveur complet (site et API) sur http://localhost:8000    |
| `bun run build`      | build seul, dans `_site/`                                             |
| `bun run serve.ts`   | sert le site déjà construit, avec l'API (équivalent de `bun run start`) |

Il n'y a rien à installer : pas de `bun install`, le projet n'a aucune
dépendance. Le build s'appuie sur les API natives de Bun :
`Bun.markdown.html()` pour le Markdown et `Bun.YAML.parse()` pour le front
matter.

Le serveur lit ces variables d'environnement, toutes facultatives :

| Variable    | Rôle                                                                    |
| ----------- | ----------------------------------------------------------------------- |
| `HOST`      | adresse d'écoute (`0.0.0.0` par défaut)                                 |
| `PORT`      | port d'écoute (`8000` par défaut)                                       |
| `DATA_DIR`  | dossier de la base, `./data` par défaut                                 |
| `DB_PATH`   | chemin complet de la base SQLite (par défaut `DATA_DIR/likes.sqlite`)   |
| `LIKE_SALT` | sel des empreintes de « j'aime », pour renforcer l'anonymisation        |

## Écrire un article

Créer un fichier Markdown dans `src/posts/`, par exemple
`src/posts/mon-article.md` :

```markdown
---
title: "Le titre de l'article"
date: 2026-07-19
category: JEUX VIDÉO
excerpt: "Une ou deux phrases d'accroche affichées dans les listes."
---

Le contenu en Markdown : titres `##`, listes, `code`, liens…
```

Au prochain `git push` sur `main` :

- l'article apparaît dans le Journal, à l'adresse `/journal/mon-article/` ;
- il rejoint le flux RSS (`/feed.xml`) ;
- une nouvelle catégorie crée d'elle-même son filtre et sa couleur de pastille ;
- le temps de lecture est calculé tout seul ;
- la recherche l'indexe (titre, extrait, catégorie) ;
- une notification est publiée sur Discord (workflow `notify-discord.yml`).

Pour retirer un article, il suffit de supprimer son fichier.

## J'aime

| Méthode | Route        | Corps             | Réponse                   |
| ------- | ------------ | ----------------- | ------------------------- |
| `GET`   | `/api/likes` |                   | `{ counts: { slug: n } }` |
| `POST`  | `/api/like`  | `{ slug, liked }` | `{ count, liked }`        |

Un « j'aime » par visiteur : côté client via `localStorage`, côté serveur par
une empreinte `SHA-256(sel + IP + user-agent)`. Aucune IP stockée en clair, pas
de cookie, pas de compte. Les compteurs et les empreintes vivent dans une base
SQLite (`bun:sqlite`, mode WAL), créée toute seule au premier lancement. Les
articles les plus aimés remontent dans la colonne « Les plus aimés » de
l'accueil.

## Sobriété

- Site statique, aucun framework front, quelques kilo-octets de JavaScript natif
  par page.
- Une seule police auto-hébergée (JetBrains Mono variable) : aucune requête
  tierce.
- Animations canvas en basse résolution, en pause quand l'onglet est caché,
  figées si `prefers-reduced-motion` est actif.

## Structure

```
build.ts              générateur : Markdown -> HTML, pages, flux RSS, _site/
serve.ts              serveur Bun : fichiers statiques et API j'aime (bun:sqlite)
package.json          scripts build, start et dev (aucune dépendance)
src/
  _data.ts            e-mail et liens des réseaux
  posts/              les articles en Markdown
  js/                 animations, j'aime, recherche
  styles.css          tous les styles
  fonts/              JetBrains Mono variable
  llms.txt            copié tel quel à la racine du site
deploy/               service systemd, vhost nginx, script de déploiement
.github/workflows/    déploiement (deploy.yml) et notification Discord
```

## Déploiement

Le site tourne comme service Bun (`bun run serve.ts`) sur un VPS Fedora, derrière
nginx qui gère le HTTPS. À chaque push sur `main`, le workflow GitHub Actions
[`deploy.yml`](.github/workflows/deploy.yml) se connecte en SSH au serveur et
lance `deploy/deploy.sh` : récupération du code, `bun run build`, redémarrage du
service `portfolio`. La base de « j'aime » est hors dépôt et persiste d'un
déploiement à l'autre.

Un second workflow,
[`notify-discord.yml`](.github/workflows/notify-discord.yml), publie une
notification sur Discord quand un article est ajouté dans `src/posts/`.

La mise en place complète (Bun, systemd, SELinux, firewalld, certbot, secrets
GitHub) est décrite dans [deploy/README.md](deploy/README.md).

## Soutenir

Si mes articles ou mes projets vous sont utiles, vous pouvez me soutenir sur
[ko-fi.com/simon256px](https://ko-fi.com/simon256px).

## Licence

Distribué sous [licence MIT](LICENSE).
