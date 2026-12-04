---
title: "Mes stacks web préférées (sobres et résilientes)"
date: 2026-07-20
category: ÉCO WEB
excerpt: "Trois combos pour construire des sites légers qui tiennent debout tout seuls, la mesure de ce blog (76 Ko par article), et ce que j'ai appris quand l'éditeur de ma propre stack a été racheté."
---

En juillet 2025, la page d'accueil médiane pesait **2,9 Mo sur ordinateur et 2,6 Mo sur mobile**, dont environ 650 Ko de JavaScript, et elle a encore grossi de 8 % en un an (HTTP Archive, *Web Almanac 2025*, chapitre « Page Weight »). La tendance ne ralentit pas : frameworks obèses, polices sur mesure, scripts de pistage en pagaille. Faire un site sobre est devenu un choix conscient. Voici les trois stacks vers lesquelles je reviens quand je veux un site léger et résilient, et ce qu'elles valent vraiment.

## Le principe avant les outils

Une règle guide tout le reste : **le meilleur octet est celui qu'on n'envoie pas**. La sobriété n'est pas une techno magique, c'est une discipline : servir du HTML déjà prêt plutôt que le fabriquer à chaque visite, n'ajouter du JavaScript que s'il est indispensable, et mesurer au lieu de croire.

Guillaume d'Ockham l'avait formulé pour la pensée bien avant nous : *pluralitas non est ponenda sine necessitate*, « on ne doit pas multiplier les choses sans nécessité ». Une dépendance, un script ou un service en plus, c'est une chose de plus à faire tourner, à mettre à jour et, on le verra plus bas, à voir disparaître.

## Pourquoi un site léger compte vraiment

À court terme, un réseau consomme surtout parce qu'il est allumé, et presque autant qu'on y fasse passer un octet de plus ou de moins ; à long terme, c'est la croissance du trafic qui oblige à l'agrandir. L'essentiel se joue ailleurs.

Frédéric Bordage, fondateur de GreenIT.fr, le dit nettement dans *Sobriété numérique* : les analyses de cycle de vie des services les plus courants, sites web compris, montrent qu'en France les impacts viennent **surtout des équipements des utilisateurs, et notamment de leur fabrication**. Pour un smartphone, l'électricité consommée pendant toute sa vie ne représente que 20 % de son bilan énergétique ; les 80 % restants partent dans sa fabrication.

Le lien avec un site web ? Bordage rappelle que la plupart de nos appareils sont remplacés non parce qu'ils sont cassés, mais parce qu'ils deviennent trop lents face à des logiciels toujours plus lourds : c'est l'**obésiciel**. Une page de 2,6 Mo qui rame sur un téléphone de cinq ans pousse à en racheter un. Une page légère le garde utile. Le vrai gain d'un site sobre est là : **il ne fait pas vieillir le matériel des autres**.

## Stack 1 — Le statique blindé

Mon réflexe par défaut pour un blog, un site vitrine ou une doc. Un générateur statique transforme des fichiers Markdown en HTML prêt à servir. Les plus connus : **Hugo** et **Zola** (un seul exécutable, compilation éclair), **Astro**, et **Build Awesome** (le nom d'Eleventy depuis mars 2026).

Ce blog, lui, est fait avec **Lume**, un générateur statique pour Deno. Chaque article est un fichier Markdown ; au moment du build, Lume produit le HTML, le flux RSS et calcule le temps de lecture. Rien n'est fabriqué au moment de la visite.

Pourquoi j'aime ça :

- **Rien ne calcule en permanence.** Le serveur ne fait que renvoyer des fichiers. C'est ce qui se fait de plus sobre.
- **Résilient par nature.** Pas de base de données à faire tomber pour lire un article, pas de processus qui plante sous la charge.
- **Rapide partout**, y compris sur une vieille machine ou une connexion faible, ce qui rejoint l'argument de Bordage.

## Stack 2 — Le sobre-dynamique (Deno + Deno KV)

Quand il faut un peu d'interactif, typiquement les *likes* de ce blog, je ne sors pas une usine à gaz. Ici, c'est un petit serveur **Deno** de 126 lignes qui sert les pages statiques et expose une mini-API ; les compteurs sont rangés dans **Deno KV**, une base clé-valeur intégrée au runtime.

Ce site tourne sur un **petit serveur privé derrière nginx**, et Deno KV y écrit dans un simple fichier SQLite. C'est moins à la mode, mais c'est exactement la propriété qui compte dans la section suivante.

Le bon dosage reste le même : statique pour 95 % du site, et du dynamique seulement pour les quelques fonctions qui en ont réellement besoin.

## Stack 3 — Le pragmatique moderne (Astro)

Pour un projet plus riche en interactions, **Astro** et son architecture en *îlots* restent mon compromis préféré : la page est du HTML statique, et seuls les composants réellement interactifs reçoivent du JavaScript. Le reste ne coûte rien au navigateur. On garde la légèreté du statique au lieu de charger un framework complet pour animer trois boutons.

Depuis le 16 janvier 2026, l'équipe d'Astro travaille chez Cloudflare. Le framework reste open source et continue de se déployer ailleurs que chez Cloudflare. Je le recommande toujours, en gardant un œil sur la suite.

## Ce qu'aucune stack ne règle : l'éditeur

Le 9 octobre 2026, Ryan Dahl a annoncé que **toute l'équipe de Deno rejoignait Cloudflare**. Les conséquences sont écrites dans l'annonce : Deno Deploy, l'hébergement maison, fonctionne encore six mois puis ferme (**avril 2027**) ; le runtime reçoit des correctifs de sécurité mensuels **pendant un an**, après quoi l'équipe arrête son développement. Deno reste open source, et d'autres peuvent le reprendre.

Pour moi, c'est la leçon la plus utile : **une stack résiliente, c'est aussi une stack qui survit à son éditeur**. Je m'en tire bien, pour deux raisons que je n'avais pas choisies pour ça :

- **Je ne dépendais pas de Deno Deploy.** Mon serveur est à moi ; la fermeture d'avril 2027 ne me touche pas.
- **Mes données sont dans un fichier SQLite**, un format lisible par n'importe quel langage. Si Deno s'arrête, je réécris 126 lignes, pas ma base.

En revanche, Lume dépend de Deno. Si personne ne reprend le runtime, il faudra migrer le générateur un jour : mes articles sont en Markdown, donc le contenu survivra ; seuls les gabarits seraient à refaire.

D'où trois questions à se poser avant de choisir une stack, plus importantes que les performances :

1. **Mes données sont-elles dans un format ouvert** (Markdown, SQLite, fichiers) que je peux emporter ?
2. **Le service peut-il fermer sans que mon site tombe ?** Un hébergement propriétaire « magique » est le premier point de rupture.
3. **Combien de projets différents doivent survivre pour que mon site continue de se construire ?** Moins il y en a, mieux c'est : c'est Ockham appliqué aux dépendances.

## Le front, là où tout se joue vraiment

La stack compte, mais l'essentiel des gains se fait dans le front. Mes réflexes :

- **Polices système** plutôt que des webfonts lourdes :

```
font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
```

- **Images en AVIF ou WebP**, dimensions fixées, chargement paresseux (`loading="lazy"`).
- **CSS moderne natif**, sans framework JavaScript pour ce qu'une feuille de style fait très bien.
- **Compression gzip ou Brotli** activée sur le serveur pour le HTML, le CSS et le JavaScript.
- Moins de **requêtes HTTP** et un **DOM plus simple** : ce sont précisément deux des trois critères d'EcoIndex.

## J'ai mesuré ce blog

Je l'ai fait le 3 décembre 2026, sur la page de cet article, en additionnant tout ce que le navigateur télécharge :

| Fichier | Poids envoyé | Poids si compressé (gzip) |
|---|---|---|
| Page HTML | 9,3 Ko | 4,1 Ko |
| Feuille de style | 28,9 Ko | 6,5 Ko |
| Police JetBrains Mono | 31,4 Ko | 31,4 Ko (déjà compressée) |
| JavaScript (4 petits fichiers) | 6,7 Ko | 3,4 Ko |
| **Total** | **76 Ko** | **45 Ko** |

Deux constats.

**C'est léger.** 76 Ko, c'est environ **28 fois moins** que la page médiane sur mobile (2,16 Mo toutes pages confondues, *Web Almanac 2025*).

**Mais je ne fais pas tout ce que je conseille.** Mon serveur n'active pas la compression : il envoie 76 Ko là où 45 suffiraient, soit **41 % de trop** pour une ligne de configuration nginx. Et la police de code représente à elle seule 41 % de la page, alors que je recommande les polices système. Je l'assume pour l'identité du site, mais c'est un choix, pas une fatalité. C'est exactement pour ça qu'on mesure : l'intention ne suffit pas.

## L'hébergement, l'autre angle mort

Je vérifie l'hébergeur dans l'annuaire de la **Green Web Foundation** et je privilégie ceux qui publient leurs données d'énergie (Infomaniak et d'autres acteurs européens jouent le jeu). Mais après ce qui précède, je regarde un deuxième critère : **est-ce que je peux partir facilement ?** Un serveur standard avec nginx se déplace en une soirée ; un service propriétaire, non.

## Mesurer, sinon c'est du greenwashing

Sans mesure, une « démarche éco » n'est qu'une intention. Mes outils :

- **EcoIndex** (GreenIT.fr) : une note de A à G, calculée sur le poids de la page, la complexité du DOM et le nombre de requêtes. C'est la référence française.
- **Website Carbon Calculator** (Wholegrain Digital) : estime le CO₂ par visite et vérifie si l'hébergeur est vert. À lire comme un ordre de grandeur : son modèle répartit l'énergie au prorata des octets, ce que la section sur le réseau invite à nuancer.
- **Lighthouse / PageSpeed Insights** : la performance côté utilisateur. Un site rapide est presque toujours un site léger.

Pour aller plus loin, le **RGESN**, le référentiel général d'écoconception des services numériques, publié le 17 mai 2024 par l'Arcep et l'Arcom avec l'ADEME (avec le concours de la DINUM, de la CNIL et d'Inria). Ses **78 critères** couvrent tout le service, pas seulement la page d'accueil. Il n'est pas obligatoire, mais c'est la meilleure feuille de route qui existe en France.

## Un test pour plus tard

Je note ici une prévision, que je relirai à l'échéance : **d'ici octobre 2027, date de fin du support annoncé, une fondation ou un fork reprend officiellement le développement du runtime Deno : 60 %**. Le projet est très utilisé et open source, ce qui plaide pour une reprise ; mais reprendre un runtime entier demande une équipe payée, ce qui plaide contre. Si c'est raté, Lume devra trouver une autre maison, et moi aussi.

## Ma reco, en une phrase

Commence statique, n'ajoute du dynamique que quand un vrai besoin l'exige, garde tes données dans des formats que tu peux emporter, héberge là d'où tu peux partir, et mesure avant et après. Bordage cite Thoreau : « Un homme est riche de tout ce dont il peut se passer. » Un site aussi.

---

**Sources**

- HTTP Archive, *Web Almanac 2025*, chapitre « Page Weight » (données de juillet 2025) : [almanac.httparchive.org/en/2025/page-weight](https://almanac.httparchive.org/en/2025/page-weight)
- Frédéric Bordage, *Sobriété numérique*, chapitres sur l'analyse de cycle de vie, les terminaux et l'obésiciel.
- Guillaume d'Ockham, *pluralitas non est ponenda sine necessitate*, cité par Vera Nikolski, *Féminicène*.
- Ryan Dahl, « Deno is joining Cloudflare », 9 octobre 2026 : [deno.com/blog/cloudflare](https://deno.com/blog/cloudflare)
- Cloudflare, « Astro is joining Cloudflare », 16 janvier 2026 : [blog.cloudflare.com/astro-joins-cloudflare](https://blog.cloudflare.com/astro-joins-cloudflare/)
- Eleventy, « Build Awesome », 3 mars 2026 : [11ty.dev/blog/build-awesome](https://www.11ty.dev/blog/build-awesome/)
- Arcep, publication du RGESN, 17 mai 2024 : [arcep.fr](https://www.arcep.fr/actualites/actualites-et-communiques/detail/n/environnement-rgesn-170524.html)
- Mesure de ce blog : téléchargement de chaque fichier de la page le 3 décembre 2026, compression gzip niveau 9 pour la colonne de droite.
