---
title: "Mes stacks web préférées (sobres et résilientes)"
date: 2026-07-20
category: ÉCO WEB
excerpt: "Choisir une stack que tu pourras encore réparer en 2031 quand son éditeur aura été racheté. Leçons concrètes des rachats d'Astro et de Deno par Cloudflare en 2026, trois combos sobres, et l'autopsie octet par octet de ce blog (76 Ko)."
---

Quand tu construis des sites sur mesure en indépendant — comme je le fais au quotidien avec mon studio Nocturea —, tu finis par découvrir une vérité que les benchmarks de frameworks ne montrent jamais : **le vrai test d'une stack technique n'est pas la vitesse à laquelle tu livres le site le jour 1, c'est la facilité avec laquelle tu pourras encore le réparer en 2031 quand son éditeur aura été racheté, aura fermé son cloud ou aura triplé ses tarifs.**

L'année 2026 vient d'offrir une démonstration grandeur nature à ceux qui en doutaient encore.

## Le réveil de 2026 : Astro et Deno absorbés par Cloudflare

En moins de neuf mois, deux des briques les plus appréciées du web moderne ont changé de mains :
- Le **16 janvier 2026**, **Cloudflare** a annoncé le rachat d'**Astro**. Le framework continue, mais sa feuille de route appartient désormais à un géant de l'infrastructure cloud qui a un intérêt évident à optimiser l'outil pour sa propre plateforme.
- Le **9 octobre 2026**, Ryan Dahl a annoncé que toute l'équipe de **Deno** rejoignait à son tour **Cloudflare**. Cette fois, la conséquence était écrite noir sur blanc dans l'annonce : **Deno Deploy**, l'hébergement maison, ferme en **avril 2027**, et le runtime Deno ne recevra des correctifs de sécurité mensuels que jusqu'en **octobre 2027**, date à laquelle l'équipe d'origine arrête son développement.

Ce n'est pas un scandale, c'est la loi ordinaire de l'industrie logicielle. Les startups d'outillage web brûlent du capital-risque, cherchent un modèle économique, puis se font racheter par un fournisseur de cloud.

Le problème n'est pas que ça arrive. Le problème, c'est ce qui se passe sur tes sites le lendemain matin.

Ce blog tourne précisément avec **Lume** (un générateur statique écrit pour Deno) et un petit serveur Deno de **126 lignes** pour les compteurs. Pourtant, l'annonce du 9 octobre ne m'a pas empêché de dormir, pour deux raisons d'architecture très simples :
1. **Je ne dépendais pas de Deno Deploy.** Le site tourne sur mon propre serveur derrière nginx : la fermeture d'avril 2027 ne me touche pas.
2. **Mes données vivent dans des formats ouverts.** Les articles sont des fichiers Markdown ordinaires ; les compteurs sont dans un fichier **SQLite** lisible par Python, Go, Rust, Node ou un binaire `sqlite3`. Si aucun fork ne reprend Deno après octobre 2027, je réécris 126 lignes de serveur en un après-midi et je migre mes gabarits Lume vers Hugo, Zola ou Build Awesome. Le contenu, lui, ne bougera pas d'un octet.

D'où les **trois questions que je pose désormais avant de choisir une stack**, bien avant de regarder un benchmark :
1. Mes données sont-elles dans un format ouvert (Markdown, HTML, SQLite, fichiers plats) que je peux emporter demain sans permission ?
2. Si un hébergeur cloud ferme son produit dans six mois, mon site tombe-t-il ?
3. Combien de projets tiers doivent survivre en même temps pour que je puisse encore compiler une simple correction de faute d'orthographe en 2031 ?

*Pluralitas non est ponenda sine necessitate* — « Il ne faut pas multiplier les entités sans nécessité » (Guillaume d'Ockham, *Ordinatio*, I, dist. 27, q. 2). En développement web, chaque dépendance ajoutée sans besoin réel est une dette de maintenance que tu paieras avec intérêts dans trois ans.

## Pourquoi la sobriété est d'abord un choix de qualité (et d'écologie)

Avant de détailler les trois stacks vers lesquelles je reviens sans cesse, un rappel concret sur le poids du web.

Selon le **Web Almanac 2025** (HTTP Archive, données de juillet 2025), une page web médiane sur mobile pèse **2,16 Mo** (2 160 Ko). Ce gras n'est pas innocent : **Frédéric Bordage** (*Sobriété numérique*) rappelle que la fabrication des terminaux pèse environ **80 %** de l'empreinte d'un smartphone contre 20 % pour l'usage, et que l'« obésiciel » (des pages toujours plus lourdes en JavaScript et en polices) pousse les appareils modestes ou anciens vers la sortie prématurée.

Un site léger est donc trois choses à la fois :
- **Plus rapide** pour l'utilisateur sur un réseau moyen ou un téléphone de cinq ans ;
- **Plus sobre** en bande passante et en usure des terminaux ;
- **Plus facile à maintenir** dans cinq ans, parce que ce qui n'existe pas ne tombe pas en panne et n'a pas de faille de sécurité.

*Simplex sigillum veri* — « La simplicité est le sceau du vrai » (Herman Boerhaave, *Elementa chemiae*, 1732). Sur le web, c'est surtout le sceau de ce qui dure.

## Les trois stacks vers lesquelles je reviens

Je n'utilise pas une stack unique pour tout : je choisis la plus petite architecture qui répond au vrai besoin du projet.

### Stack 1 — Le statique blindé (HTML/CSS + générateur minimal)

**Pour quoi :** sites vitrines, portfolios, blogs éditoriaux, documentation, pages de présentation — c'est-à-dire 80 % des sites d'artisans, de studios et de PME qui n'ont besoin ni d'un CMS géant ni d'une base de données en temps réel.

**Les outils :** du HTML sémantique, du CSS natif (les variables CSS, Grid et Flexbox ont tué l'obligation d'importer un framework CSS lourd), zéro JavaScript par défaut, et un générateur statique sobre : **Eleventy** (qui a annoncé sa suite **Build Awesome** le 3 mars 2026), **Hugo** ou **Zola** (un seul binaire compilé, zéro `node_modules`), ou encore **Lume** tant que l'écosystème Deno reste maintenu.

**Pourquoi ça tient jusqu'en 2031 :** le résultat final est un dossier de fichiers HTML, CSS et images. Même si le générateur disparaît demain, le site reste en ligne indéfiniment sur n'importe quel serveur nginx ou Apache à 4 € par mois, et tes textes restent en Markdown pur.

### Stack 2 — Le sobre-dynamique (petit serveur + SQLite + nginx)

**Pour quoi :** dès qu'il faut un formulaire persistant, des compteurs, un espace membre léger, un annuaire ou un outil métier sans sortir l'artillerie lourde (PostgreSQL managé + Redis + microservices + ORM géant).

**Les outils :** un petit serveur HTTP écrit dans un langage ennuyeux et pérenne (**Go**, **Python**, ou **Node/Deno** selon le contexte), une base **SQLite** en mode WAL stockée sur le même disque (un seul fichier sauvegardé par une simple copie), du HTML rendu côté serveur avec un soupçon de HTMX ou de JavaScript vanille si une interaction le mérite, le tout derrière **nginx** avec compression activée.

**Pourquoi ça tient jusqu'en 2031 :** SQLite est la base de données la plus déployée au monde et sa compatibilité de format est garantie sur des décennies. Tu n'as pas de cluster à opérer, pas de facture cloud imprévisible, et le déménagement vers un autre hébergeur prend une soirée.

### Stack 3 — Le pragmatique moderne (Astro en mode statique d'abord)

**Pour quoi :** les sites sur mesure avec des composants d'interface riches, des mises en page travaillées et quelques îlots interactifs (calculateur, filtres, carrousel léger) sans envoyer 400 Ko de JavaScript au navigateur.

**Pourquoi Astro malgré le rachat par Cloudflare :** Astro a une qualité architecturale rare : il génère du HTML statique par défaut et n'hydrate en JavaScript que les composants qui en ont explicitement besoin (*islands architecture*). Tant que tu l'utilises en **export statique** ou avec un adaptateur Node standard hébergé sur ton propre serveur — sans te verrouiller dans les API propriétaires de Cloudflare Workers —, tu profites du confort de développement tout en gardant ta porte de sortie ouverte.

## Autopsie chiffrée de ce blog (et ce que j'avais raté)

*Quod non est in actis, non est in mundo* — « Ce qui n'est pas dans les actes n'est pas au monde » (adage juridique médiéval). Sans mesure directe, la sobriété web n'est qu'un discours marketing.

Le **3 décembre 2026**, j'ai téléchargé ressource par ressource une page d'article de ce blog et mesuré son poids réel, puis son poids avec une compression `gzip -9` :

| Ressource chargée | Poids réellement envoyé | Poids compressé (`gzip -9`) | Part du poids envoyé |
|---|---|---|---|
| Page HTML | 9,3 Ko | 4,1 Ko | 12,2 % |
| Feuille de style CSS | 28,9 Ko | 6,5 Ko | 38,0 % |
| Police JetBrains Mono (WOFF2) | 31,4 Ko | 31,4 Ko (déjà compressée) | **41,3 %** |
| JavaScript (4 petits fichiers) | 6,7 Ko | 3,4 Ko | 8,8 % |
| **Total** | **76,0 Ko** | **45,0 Ko** | **100 %** |

Regardons ce que racontent ces chiffres :
- **Par rapport au web médian (2 160 Ko, Web Almanac 2025) :** 2 160 ÷ 76 = **28,4 fois plus léger** tel quel, et **48 fois plus léger** une fois compressé (45 Ko).
- **Pour 100 000 pages vues par an :** ce blog transfère **7,6 Go** (ou **4,5 Go** compressé), contre **216 Go** pour une page médiane.
- **L'autocritique que seule la mesure expose :** le 3 décembre, mon serveur n'avait pas la compression activée sur les fichiers texte — j'envoyais **31 Ko de trop** à chaque chargement (**40,8 % de gaspillage**) à cause d'une ligne `gzip on;` manquante dans nginx. Et la seule police **JetBrains Mono** pèse **41,3 %** du poids total alors que je recommande souvent les polices système (`font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;`). Je garde cette police pour l'identité graphique du site, mais grâce à la mesure, je sais exactement ce que ce choix me coûte.

Quelle que soit la stack choisie, **80 % du gain de poids vient de quatre réflexes front-end** : polices système (ou une seule police WOFF2 sous-ensemblée), images en AVIF/WebP avec dimensions explicites et `loading="lazy"`, CSS natif plutôt que JavaScript pour la mise en page, et compression gzip/Brotli côté serveur.

## L'objection solide : Chris Anderson et le calcul de l'heure de développeur

Dans ma bibliothèque, le meilleur avocat du camp d'en face est **Chris Anderson**, dans *Free: The Future of a Radical Price* (2009). Sa thèse est économique : le coût marginal de la bande passante, du stockage et du calcul cloud tend vers zéro. Dans un monde d'abondance technique, la ressource chère n'est plus le kilo-octet transféré, c'est **l'heure de développeur**. Choisir un gros framework clé en main et un cloud intégré qui font gagner trois semaines de sortie est donc rationnel à court terme.

Anderson a raison pour une startup qui doit tester son produit avant d'être à court de trésorerie. Mais son calcul oublie deux factures différées qui n'apparaissent pas le premier mois :
1. **L'externalité reportée sur l'appareil de l'utilisateur**, dont on paie l'obésiciel en batterie et en renouvellement matériel.
2. **Le coût de sortie** le jour où l'éditeur ferme son offre hébergée ou change de propriétaire — exactement la facture que paient les équipes enfermées sur Deno Deploy entre octobre 2026 et avril 2027.

Pour un indépendant qui veut que les sites de ses clients tournent encore proprement dans cinq ans sans facture de refonte surprise, la sobriété n'est pas de l'austérité : c'est de l'assurance-vie technique.

## Mesurer, héberger, et ne pas tricher

Pour vérifier concrètement sans greenwashing :
- **EcoIndex** (GreenIT.fr) : note de A à G calculée sur le poids, la complexité du DOM et le nombre de requêtes.
- **Website Carbon Calculator** (Wholegrain Digital) et l'annuaire **Green Web Foundation** : utiles comme ordre de grandeur et pour vérifier la transparence énergétique de l'hébergeur.
- **Lighthouse / PageSpeed Insights** : un site sobre est presque toujours un site qui obtient 95–100 en performance sans acrobatie.
- **Le RGESN** (Référentiel général d'écoconception des services numériques, publié le **17 mai 2024** par l'Arcep, l'Arcom, l'ADEME, la DINUM, la CNIL et Inria) : 78 critères concrets qui couvrent tout le cycle de vie, pas seulement la page d'accueil.

Côté hébergement, je croise la transparence énergétique (acteurs européens comme Infomaniak qui publient leurs chiffres) avec la **réversibilité** : un serveur standard avec nginx se déménage en une soirée ; une plateforme propriétaire, non (voir aussi [Ce que consomme vraiment une IA locale](/journal/ce-que-consomme-vraiment-une-ia-locale/)).

## Un test pour plus tard

Je conserve ma prévision, à relire à l'échéance :

1. **D'ici octobre 2027 (date de fin du support annoncé par l'équipe d'origine), une fondation ou un fork reprend officiellement le développement du runtime Deno : 60 %.** Le projet est trop utilisé et trop propre pour disparaître sans reprise, mais maintenir un runtime complet exige une équipe financée dans la durée. Si c'est raté, Lume devra trouver une autre maison, et moi aussi — sans perdre une seule ligne de mes articles.

Commence statique, n'ajoute du dynamique que lorsqu'un vrai besoin l'exige, garde tes données dans des formats que tu peux emporter, héberge là d'où tu peux partir, et mesure avant et après. Un site web est riche de tout ce dont il peut se passer.

## Sources

- **Bibliothèque personnelle :** Chris Anderson, *Free: The Future of a Radical Price* (2009).
- **Citations classiques :** Guillaume d'Ockham, *Ordinatio*, I, dist. 27, q. 2 (*Pluralitas non est ponenda sine necessitate*) ; Herman Boerhaave, *Elementa chemiae* (1732, *Simplex sigillum veri*) ; adage juridique *Quod non est in actis, non est in mundo*.
- **Poids du web & sobriété :** HTTP Archive, *Web Almanac 2025*, chapitre « Page Weight » (juillet 2025) : `almanac.httparchive.org/en/2025/page-weight` ; Frédéric Bordage, *Sobriété numérique* ; Arcep / Arcom / ADEME, RGESN (78 critères), 17 mai 2024 : `arcep.fr`.
- **Écosystème 2026 :** Ryan Dahl, « Deno is joining Cloudflare », 9 octobre 2026 : `deno.com/blog/cloudflare` ; Cloudflare, « Astro is joining Cloudflare », 16 janvier 2026 : `blog.cloudflare.com/astro-joins-cloudflare` ; Eleventy, « Build Awesome », 3 mars 2026 : `11ty.dev/blog/build-awesome`.
- **Mesure directe de ce blog :** téléchargement ressource par ressource le 3 décembre 2026, compression `gzip -9`.
