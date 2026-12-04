---
title: "Pourquoi j'ai créé un agrégateur d'actualité scientifique"
date: 2026-07-23
category: SCIENCE
excerpt: "La recherche publique française publie énormément, mais en ordre dispersé. CNRS//FLUX réunit ses actualités au même endroit, et m'a appris une chose inattendue : une bonne partie de ses flux sont morts sans que personne ne s'en aperçoive."
---

J'aime la science. Pas la science spectacle ni le titre sur une découverte « qui va tout changer », mais celle qui avance par petits pas dans des labos dont personne n'entend parler. Cette science-là n'est pas absente : elle est **mal distribuée**.

C'est de ce constat qu'est né [CNRS//FLUX](https://flux.simoncourtois.com/).

## Le problème n'est pas le manque d'information

On répète que la science n'est pas assez visible, et on imagine un désert. C'est l'inverse : **l'information existe, en quantité, et elle est publique**. Le CNRS, l'Inserm, le CEA, le CERN, l'IRD, l'IPGP, Gustave Roussy, Météo-France, l'Observatoire de Paris, Paris-Saclay publient tous leurs actualités, chacun sur son site, avec son design, sa navigation et son rythme. Pour suivre l'ensemble, il faudrait ouvrir des dizaines d'onglets chaque semaine. Personne ne le fait. Moi non plus.

Herbert Simon, économiste et prix Nobel, l'avait formulé dès 1971 : dans un monde riche en information, ce qui devient rare, c'est ce que l'information consomme, c'est-à-dire **l'attention** de ceux qui la reçoivent. « Une abondance d'information crée une pauvreté d'attention. »

C'est le modèle de ce projet. Une information éparpillée sur trente sites coûte trente fois l'effort de la trouver ; au-delà d'un certain coût, elle devient invisible, même publique. Un agrégateur ne crée aucune information : il **baisse le prix de l'attention**.

## Ce que fait CNRS//FLUX

L'idée est volontairement simple : tout mettre au même endroit.

Toutes les 30 minutes, l'outil collecte les flux RSS de vingt organismes et médias (22 flux en décembre 2026, le décompte à jour est affiché en haut du site). Chaque article est nettoyé, rangé et indexé, puis consultable dans une seule interface, avec une recherche plein texte et des filtres par organisme, par source et par thème.

Côté institutions : CNRS Le Journal, Inserm, CEA, CERN, ESA, IRD, IPGP, Gustave Roussy, Météo-France, Observatoire de Paris, Université Paris-Saclay. Côté médias : The Conversation et Futura, et six médias indépendants dont j'ai vérifié la structure et l'actionnariat dans leurs mentions légales : Reporterre, Vert, Bon Pote, Splann!, l'AFIS et Sciences Humaines. J'y ai aussi branché ce journal-ci, et je le dis : c'est un choix, comme tous les autres.

## Ce que j'ai appris : des flux morts qui répondent « OK »

C'est la découverte la plus importante du projet, et je ne l'attendais pas.

Au départ, je collectais **27 flux du CNRS** : l'actualité nationale, ses dix instituts et ses délégations régionales. Ces dernières m'enthousiasmaient le plus, parce que mises bout à bout elles racontaient **la recherche qui se fait près de chez toi**. « Un labo à trente kilomètres travaille là-dessus » pèse plus que « des chercheurs ont découvert que ».

En vérifiant les sources une par une en octobre 2026, j'ai compris que ces 27 flux étaient **morts**. Pas en panne : morts en silence. Leur serveur répond « 200 OK », avec une date de dernière modification… du jour même. Mais leur contenu est figé. Je l'ai revérifié le 3 décembre 2026 :

| Flux | Le serveur annonce | Article le plus récent |
|---|---|---|
| CNRS, actualité nationale | modifié aujourd'hui | un article de test (mars 2026) ; sinon janvier 2023 |
| Délégation Hauts-de-France | modifié aujourd'hui | 3 janvier 2022 |
| Institut écologie et environnement | modifié aujourd'hui | 26 janvier 2022 |
| CNRS Le Journal | modifié aujourd'hui | 2 décembre 2026, **vivant** |

Les sites du CNRS publient toujours leurs actualités, mais dans une page de liste qui n'a plus de flux : la demander au format RSS renvoie une erreur. Seul *CNRS Le Journal* publie encore un flux vivant. J'ai donc désactivé les 27 autres, et le filtre régional a disparu de l'interface, faute de source pour le nourrir.

Le CNRS n'est pas seul :

- **Flux figés** : Inria (depuis septembre 2024), Sorbonne Université (depuis octobre 2023), et le site institutionnel de Météo-France (depuis septembre 2025 ; le site grand public, lui, publie toujours).
- **Aucun flux public exploitable** : le CNES, l'Institut Pasteur, l'INRAE, l'IFREMER, le BRGM, l'ANSES et l'Institut Curie.

Au total, **neuf grands établissements de recherche** sont hors radar pour qui veut suivre leurs actualités sans aller sur leur site, plus l'essentiel du CNRS.

Deux leçons :

1. **Un flux qui répond n'est pas un flux vivant.** Le seul test fiable, c'est la date du dernier article. Pour l'instant, je fais ce contrôle à la main ; l'automatiser est la prochaine étape du collecteur.
2. **Le RSS disparaît sans bruit.** C'est une technologie ouverte et gratuite, vieille de plus de vingt-cinq ans, et c'est encore la façon la plus simple de rendre une information réutilisable par d'autres. Personne ne décide de l'abandonner : il meurt à la refonte d'un site, parce que personne ne vérifie qu'il marche encore.

## À quoi ressemblerait la réussite

Ce n'est pas un chantier. Les sites du CNRS tournent sous Drupal, un logiciel qui sait produire le flux RSS d'une liste d'actualités en quelques réglages. La réussite tiendrait en trois gestes :

- **Un flux par liste d'actualités**, à côté de chaque page « actualités » d'un organisme public, national comme régional.
- **Un contrôle à chaque refonte** : le flux contient-il l'article publié ce matin ? C'est une ligne dans une liste de vérifications.
- **Un annuaire public des flux** de la recherche française, tenu par les organismes eux-mêmes, que n'importe quel outil comme le mien pourrait lire.

Si tu travailles dans l'un de ces organismes, la demande est simple à faire à ton service communication : « Notre page d'actualités a-t-elle un flux RSS qui se met à jour ? »

## Sous le capot

Le projet est **entièrement écrit pour Deno** :

- **Deno 2** comme moteur, **Fresh 2** pour le rendu serveur avec des îlots interactifs, **Hono** pour l'API, **Deno KV** pour le stockage, `Deno.cron()` pour la collecte planifiée. Il tourne sur mon propre serveur, derrière nginx, et se redéploie tout seul quand je pousse une modification.
- **Collecte polie.** Chaque flux est demandé avec un GET conditionnel (`ETag` / `Last-Modified`) : si rien n'a changé, rien n'est transféré. Les flux figés du CNRS montrent la limite de la politesse : un serveur qui annonce une modification à chaque visite oblige à tout retélécharger.
- **Déduplication atomique.** La clé d'un article est une empreinte SHA-256 de son identifiant ou de son lien : un communiqué qui remonte dans trois flux n'apparaît qu'une fois.
- **Thèmes communs.** Chaque flux a ses propres catégories ; une table de correspondance les ramène à onze thèmes partagés, ce qui rend le filtre thématique utilisable d'une source à l'autre.
- **Recherche insensible aux accents**, avec un score de pertinence.

L'interface assume une ambiance **terminal scientifique** : fond presque noir teinté de vert, IBM Plex Mono pour les données, Space Grotesk pour les titres. Polices hébergées sur le site, **aucune dépendance externe** côté navigateur : ça charge vite et ça ne trace personne.

Une limite à connaître : tout repose sur l'écosystème Deno, dont l'équipe a rejoint Cloudflare en octobre 2026. Comme le site tourne sur mon serveur et que les données tiennent dans un fichier, il ne dépend d'aucun service qui pourrait fermer ; j'en parle plus en détail dans [mes stacks web préférées](/journal/mes-stacks-web-preferees/).

## Il manque une source ? Propose-la

La liste n'est pas fermée, et je ne connais pas tout. Un institut, un labo, un observatoire, une revue que tu suis ?

**Ouvre une issue ou une pull request sur [le dépôt GitHub](https://github.com/simon256px/CNRS-flux).** Il suffit de l'adresse d'un flux RSS ou Atom **vivant** et du nom de l'organisme : le registre `collector/sources.ts` est conçu pour qu'un ajout tienne en quelques lignes, et le collecteur, l'API et les filtres s'adaptent seuls. Le code est sous licence MIT : forke-le, adapte-le à un autre pays ou à un autre domaine.

## Ce que je retiens

**Agréger, c'est éditorialiser.** Choisir les sources, définir les thèmes, écarter le contenu sponsorisé, ajouter son propre journal : ce sont des choix. Il n'existe pas de flux neutre, autant l'assumer et l'écrire.

**Le tri vaut la collecte.** Récupérer des centaines d'articles est facile ; les rendre navigables est le vrai travail.

**L'outil ne remplace pas la lecture.** Kant donnait pour devise aux Lumières *sapere aude*, « ose te servir de ton propre entendement ». CNRS//FLUX ne pense à la place de personne : il rend juste moins cher le premier pas, celui de trouver.

## Un test pour plus tard

Je note deux prévisions, à relire fin 2027 :

1. **Le CNRS republie au moins un flux RSS vivant pour une délégation régionale ou un institut d'ici le 31 décembre 2027 : 15 %.** Rien n'indique que le sujet soit à l'ordre du jour.
2. **Au moins deux des neuf organismes sans flux en publient un d'ici la même date : 25 %.** Chaque refonte de site est une occasion, dans un sens comme dans l'autre.

Je ne prétends pas régler la visibilité de la science. Mais avant de produire davantage de vulgarisation, il faudrait déjà rendre trouvable ce qui existe. La recherche publique communique beaucoup, et souvent très bien ; elle le fait juste dans des dizaines d'endroits à la fois, et de moins en moins dans un format que d'autres peuvent reprendre.

---

**Sources**

- Herbert Simon (1971), cité par Chris Anderson, *Free* (2009), chapitre sur l'économie de l'attention.
- Emmanuel Kant, *Beantwortung der Frage: Was ist Aufklärung?* (1784).
- Registre des sources de CNRS//FLUX, vérifications d'octobre 2026 : [collector/sources.ts](https://github.com/simon256px/CNRS-flux/blob/main/collector/sources.ts)
- Vérification des flux du CNRS le 3 décembre 2026 : `www.cnrs.fr/fr/rss.xml`, `www.hauts-de-france.cnrs.fr/fr/rss.xml`, `www.inee.cnrs.fr/fr/rss.xml`, `lejournal.cnrs.fr/rss` (en-têtes HTTP et date des articles).
