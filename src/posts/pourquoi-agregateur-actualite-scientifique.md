---
title: "Pourquoi j'ai créé un agrégateur d'actualité scientifique"
date: 2026-07-23
category: SCIENCE
excerpt: "La recherche publique française publie énormément, mais en ordre dispersé. CNRS//FLUX réunit ses actualités au même endroit, et m'a révélé une anomalie silencieuse : 27 flux RSS du CNRS répondent « 200 OK » tout en étant morts depuis des années."
---

# Pourquoi j'ai créé un agrégateur d'actualité scientifique

J'aime la science. Pas la science spectacle ni le titre racoleur sur une percée « qui va tout changer demain », mais celle qui avance par petites briques vérifiables dans des laboratoires dont presque personne n'entend parler. Cette science-là n'est pas absente en France : elle est **mal distribuée**.

C'est de ce constat très terre-à-terre qu'est né **CNRS//FLUX**.

On répète volontiers que la recherche publique manque de visibilité, et on imagine aussitôt un désert éditorial. C'est l'inverse : l'information existe, en volume considérable, financée par l'impôt et publiée gratuitement. Le CNRS, l'Inserm, le CEA, le CERN, l'ESA, l'IRD, l'IPGP, Gustave Roussy, Météo-France, l'Observatoire de Paris ou l'Université Paris-Saclay publient tous leurs actualités. Mais chacun le fait sur son propre site, avec sa propre ergonomie, ses propres catégories et son propre rythme. Suivre l'ensemble à la main exigerait d'ouvrir vingt ou trente onglets chaque semaine. Personne ne le fait. Moi non plus.

---

## Le modèle : la rupture avec l'opinion et la circulation de la preuve (Gaston Bachelard)

Pour comprendre pourquoi un simple tuyau technique comme un agrégateur RSS touche à un problème de fond, le cadre le plus éclairant de ma bibliothèque est celui de l'épistémologue **Gaston Bachelard**, dans *La Formation de l'esprit scientifique* (1938).

Bachelard ouvre son livre par un diagnostic sec : *« La science, dans son besoin d'achèvement comme dans son principe, s'oppose absolument à l'opinion. [...] L'opinion pense mal ; elle ne pense pas : elle traduit des besoins en connaissances ! »* Face aux phénomènes frappants, l'esprit va naturellement vers le spectaculaire, la formule rapide, l'utilité immédiate — ce que Bachelard appelle l'**obstacle épistémologique**. La connaissance scientifique, au contraire, ne se produit ni dans l'isolement ni dans le coup d'éclat : elle exige une organisation collective, une rectification permanente et une mise en circulation publique des résultats.

Pourquoi ce modèle ici ? Parce que dans l'écosystème numérique actuel, l'opinion circule gratuitement, sans friction et en flux continu sur les plateformes algorithmiques (voir [Pour cent des recommandations](/journal/pour-cent-des-recommandations/) et [Quitter X pour Mastodon](/journal/quitter-x-pour-mastodon/)). Pendant ce temps, la production de la recherche publique reste enfermée derrière trente silos web mal reliés entre eux. Si l'opinion est à zéro clic et la recherche publique à vingt onglets, le match est plié avant même d'avoir commencé. Un agrégateur ne fabrique pas la science : il **abaisse le coût matériel d'accès à la cité scientifique** afin que l'actualité des labos puisse soutenir la comparaison dans ton quotidien avec le bruit des réseaux.

*Sapere aude* — « Ose savoir / Ose te servir de ton propre entendement » (Horace, *Épîtres*, I, 2, 40, repris par Emmanuel Kant dans *Beantwortung der Frage: Was ist Aufklärung?*, 1784). CNRS//FLUX ne pense à la place de personne ; il rend juste moins cher le premier pas, celui de trouver.

**Où le modèle de Bachelard cesse de s'appliquer.** Bachelard analyse la construction interne de la preuve entre chercheurs, par expériences et rectifications conceptuelles. Un agrégateur d'actualités scientifiques ne collecte pas des articles de revues à comité de lecture ; il collecte surtout des communiqués d'instituts et des articles de vulgarisation. Lire dix communiqués de presse par semaine ne transforme personne en chercheur, et un flux RSS vivant ne remplace jamais la lecture critique d'une étude primaire. Le modèle éclaire l'**inégalité d'accès** entre opinion et recherche ; il ne prétend pas que l'agrégation suffise à produire l'esprit scientifique.

---

## Ce que fait CNRS//FLUX — et ce qu'il assume

Le principe est volontairement sobre : tout réunir au même endroit, sans algorithme de recommandation caché.

Toutes les **30 minutes**, le collecteur interroge les flux RSS d'une vingtaine d'organismes et de médias (22 flux actifs en décembre 2026 ; le décompte exact s'affiche en haut du site). Chaque article est nettoyé, dédupliqué, rangé dans un jeu de thèmes communs et indexé pour une recherche plein texte instantanée, avec filtres par organisme, par source et par thème.

Trois familles de sources cohabitent :
- **11 institutions scientifiques et publiques :** CNRS Le Journal, Inserm, CEA, CERN, ESA, IRD, IPGP, Gustave Roussy, Météo-France, Observatoire de Paris, Université Paris-Saclay.
- **2 médias de vulgarisation généralistes :** The Conversation et Futura.
- **6 médias indépendants** dont j'ai vérifié la structure juridique et l'actionnariat dans leurs mentions légales : Reporterre, Vert, Bon Pote, Splann!, l'AFIS et Sciences Humaines.

J'y ai aussi branché ce journal-ci, et je l'écris noir sur blanc : agréger, c'est déjà **éditorialiser**. Choisir des sources, écarter les contenus sponsorisés, normaliser des thèmes : il n'existe pas de flux neutre. La seule honnêteté consiste à publier la liste des critères et des sources plutôt que de prétendre à une neutralité imaginaire.

---

## Autopsie en direct : des flux morts qui répondent « 200 OK »

C'est la découverte la plus inattendue du projet, et elle en dit long sur l'état de l'infrastructure web publique.

Au lancement, je collectais **27 flux du CNRS** : l'actualité nationale, ses dix instituts thématiques et ses délégations régionales. Les délégations régionales m'enthousiasmaient particulièrement : mises bout à bout, elles racontaient la recherche qui se fait à trente kilomètres de chez toi, pas dans un laboratoire abstrait.

En vérifiant les sources une par une en octobre 2026, puis de nouveau le 3 décembre et encore en direct le **22 décembre 2026**, j'ai constaté que ces 27 flux étaient **morts en silence**. Pas en erreur 404 : leur serveur renvoie un code HTTP `200 OK` accompagné d'un en-tête `Last-Modified` daté du **jour même** — tout en servant un fichier XML figé depuis des années.

Voici le relevé exact vérifié le **22 décembre 2026** (confirmant mes relevés d'octobre et du 3 décembre 2026) :

| Flux RSS testé | Statut HTTP & en-tête `Last-Modified` (22/12/2026) | Date (`<pubDate>`) de l'article le plus récent | État réel |
|---|---|---|---|
| `www.cnrs.fr/fr/rss.xml` (national) | `200 OK` — `22 Dec 2026 12:47 GMT` | 16 mars 2026 (article de test ; sinon janv. 2023) | Mort |
| `www.hauts-de-france.cnrs.fr/fr/rss.xml` | `200 OK` — `22 Dec 2026 12:49 GMT` | **3 janvier 2022** | Mort |
| `www.inee.cnrs.fr/fr/rss.xml` (écologie) | `200 OK` — `22 Dec 2026 12:48 GMT` | **26 janvier 2022** | Mort |
| `lejournal.cnrs.fr/rss` (CNRS Le Journal) | `200 OK` — `22 Dec 2026 12:35 GMT` | **22 décembre 2026** | Vivant |

Les sites web du CNRS continuent pourtant de publier leurs actualités normalement — simplement dans des pages HTML qui n'alimentent plus leurs flux RSS. Seul **CNRS Le Journal** publie encore un flux vivant. J'ai donc dû désactiver les 27 autres flux, et le filtre régional a disparu de l'interface faute de matière pour le nourrir.

Le CNRS n'est pas un cas isolé dans la recherche publique française :
- **Flux figés :** Inria (figé depuis septembre 2024), Sorbonne Université (depuis octobre 2023), et le site institutionnel de Météo-France (depuis septembre 2025 ; le site grand public publie toujours).
- **Aucun flux public exploitable :** CNES, Institut Pasteur, INRAE, IFREMER, BRGM, ANSES et Institut Curie.

Au total, **neuf grands établissements de recherche** restent hors radar pour quiconque veut suivre leurs publications sans ouvrir leurs sites un par un — en plus de l'essentiel du CNRS.

*Qui tacet consentire videtur* — « Qui ne dit mot semble consentir » (Boniface VIII, *Sexte*, V, 12, règle 43). Sur le web, un serveur qui renvoie `200 OK` avec un contenu vieux de quatre ans trompe silencieusement tous les outils qui lui font confiance.

---

## Trois échelles où se joue la visibilité scientifique

### 1. L'échelle du lecteur : le coût attentionnel caché

Suivre 20 organismes de recherche à la main, ne serait-ce que deux fois par semaine à raison de 90 secondes par site (ouvrir l'onglet, accepter ou fermer le bandeau cookies, parcourir la page d'actualités), représente **60 minutes par semaine** de pure navigation mécanique — avant même d'avoir lu un seul article. Un agrégateur ramène cette friction à quelques minutes sur une seule page.

### 2. L'échelle technique : le gaspillage des faux `Last-Modified`

Faisons le calcul personnel de ce que coûte un flux mort qui ment sur sa date de modification. Un collecteur poli comme CNRS//FLUX utilise des requêtes HTTP conditionnelles (`ETag` / `Last-Modified`) : si le serveur répond `304 Not Modified`, aucun contenu n'est transféré. Mais quand un serveur annonce une date `Last-Modified` rafraîchie à chaque visite sur un flux figé depuis 2022, il force chaque client à tout retélécharger.

Pour un seul agrégateur interrogeant 27 flux toutes les 30 minutes :
- 48 vérifications par jour × 27 flux = **1 296 téléchargements complets inutiles par jour** ;
- sur une année pleine : **473 040 téléchargements redondants** pour zéro nouvel article, multipliés par tous les lecteurs RSS et robots qui continuent d'interroger ces URL.

La règle de surveillance est donc simple : **un code `200 OK` ne prouve rien ; seule la fraîcheur du dernier `<pubDate>` prouve qu'un flux est vivant.**

### 3. L'échelle de l'infrastructure web : la mort silencieuse du RSS

Le RSS est une technologie ouverte, libre, vieille de plus de vingt-cinq ans, et sans intermédiaire. Personne dans un organisme public ne prend un matin la décision idéologique de « tuer le RSS ». Le **mécanisme** est beaucoup plus banal : lors d'une refonte de site web, le prestataire migre les pages d'actualités, personne ne coche la case RSS dans la recette de mise en production, et l'ancienne URL reste en place, figée pour toujours.

*Verba volant, scripta manent* — « Les paroles s'envolent, les écrits restent » (proverbe latin classique). Encore faut-il que les écrits restent reliés à des tuyaux qui fonctionnent.

---

## L'objection solide : Noam Chomsky et le biais des sources institutionnelles

Dans ma bibliothèque, l'objection la plus sérieuse à un projet comme CNRS//FLUX vient de **Noam Chomsky** et Edward Herman, dans *Manufacturing Consent* (1988). Le troisième filtre de leur *propaganda model* porte précisément sur le *sourcing* : la dépendance structurelle des médias envers l'information fournie clé en main par les institutions publiques, les grandes entreprises et leurs services de communication (*« the reliance of the media on information provided by government, business, and "experts" funded and approved by these primary sources »*).

Appliquée à CNRS//FLUX, l'objection pique juste : en agrégeant les flux officiels du CNRS, du CEA, de l'Inserm ou de l'ESA, est-ce que je ne me contente pas de relayer leur communication institutionnelle — celle qui met en avant les succès, les inaugurations et les budgets obtenus, mais parle beaucoup moins des conflits d'intérêts, des précarités de laboratoire ou des échecs ?

L'objection est fondée. C'est exactement pour y répondre que CNRS//FLUX ne se limite pas aux communiqués institutionnels : l'outil les met côte à côte avec **six médias indépendants** (Reporterre, Vert, Bon Pote, Splann!, l'AFIS et Sciences Humaines) qui enquêtent, critiquent et contextualisent, et qui n'ont pas les mêmes financeurs ni les mêmes angles. L'agrégateur ne prétend pas supprimer le biais de chaque source ; il rend les sources **confrontables dans le même écran**.

---

## Sous le capot : un outil léger qui m'appartient

CNRS//FLUX tourne sur mon propre serveur, derrière nginx, avec une pile volontairement minimaliste :
- **Bun 1.5** comme moteur, **Hono** pour l'API et le rendu serveur (`hono/jsx`), **`bun:sqlite`** en mode WAL pour le stockage dans un simple fichier SQLite, et `Bun.cron` pour la collecte toutes les 30 minutes.
- **Déduplication atomique** par empreinte SHA-256 de l'identifiant ou du lien : un communiqué repris par trois flux n'apparaît qu'une seule fois.
- **Onze thèmes normalisés** via une table de correspondance, pour que le filtre thématique fonctionne de façon cohérente d'un organisme à l'autre.
- **Recherche plein texte insensible aux accents** avec score de pertinence.
- **Zéro traceur et zéro dépendance externe côté navigateur** : polices auto-hébergées (IBM Plex Mono et Space Grotesk), chargement rapide et aucun appel tiers.

Une limite technique assumée : la pile repose sur Bun, un runtime récent porté par une seule entreprise, ce qui pose la question que je détaille dans [Mes stacks web préférées](/journal/mes-stacks-web-preferees/). Parce que l'application tourne sur mon propre serveur et que ses données vivent dans un fichier SQLite ouvert, aucune fermeture de cloud propriétaire ne peut éteindre le site du jour au lendemain, et un éventuel changement de runtime ne toucherait pas aux données.

---

## À quoi ressemblerait la réussite

Remettre la recherche publique française sur la carte des flux ouverts n'est pas un grand chantier national coûteux. Les sites du CNRS tournent sous Drupal, un CMS qui sait exposer un flux RSS nativement en quelques clics. La réussite tiendrait en trois gestes simples :

1. **Un flux RSS vivant à côté de chaque page « Actualités »** de chaque organisme public de recherche — au niveau national, par institut et par délégation régionale.
2. **Une ligne dans la checklist de recette à chaque refonte de site :** le flux RSS contient-il bien l'article publié ce matin, avec un en-tête `Last-Modified` qui reflète réellement la dernière publication ?
3. **Un annuaire public et maintenu (en OPML ou JSON) des flux de la recherche française**, hébergé par les organismes eux-mêmes, que n'importe quel lecteur, journaliste, enseignant ou agrégateur indépendant pourrait brancher librement.

Si tu travailles dans l'un de ces organismes, la question à poser à ton service communication tient en une phrase : *« Notre page d'actualités a-t-elle un flux RSS qui se met vraiment à jour ? »*

---

## Un test pour plus tard

Je note deux prévisions, à relire fin 2027 :

1. **Le CNRS republie au moins un flux RSS vivant pour une délégation régionale ou un institut d'ici le 31 décembre 2027 : 15 %.** Rien n'indique aujourd'hui que la maintenance des flux syndiqués soit à l'ordre du jour.
2. **Au moins deux des neuf organismes actuellement sans flux exploitable en publient un d'ici le 31 décembre 2027 : 25 %.** Chaque refonte de site est une occasion — dans un sens comme dans l'autre.

Avant de produire toujours plus de vulgarisation sur des plateformes privées qui filtrent tout, commençons par rendre trouvable ce que la recherche publique finance et publie déjà (voir aussi [1069 mots](/journal/1069-mots/)).

---

## Sources

- **Bibliothèque personnelle :** Gaston Bachelard, *La Formation de l'esprit scientifique*, Vrin (1938), chapitre I sur la notion d'obstacle épistémologique et l'opposition entre science et opinion.
- **Bibliothèque personnelle :** Noam Chomsky et Edward S. Herman, *Manufacturing Consent: The Political Economy of the Mass Media* (1988), chapitre 1 (« A Propaganda Model », filtre n° 3 sur les sources institutionnelles).
- **Citations classiques :** Horace, *Épîtres*, I, 2, 40 / Emmanuel Kant, *Beantwortung der Frage: Was ist Aufklärung?* (1784) (*Sapere aude*) ; Boniface VIII, *Sexte*, V, 12, règle 43 (*Qui tacet consentire videtur*).
- **Registre des sources de CNRS//FLUX :** vérifications d'octobre 2026 (`collector/sources.ts`).
- **Vérification directe des flux RSS du CNRS** (3 décembre 2026 et revérification HTTP en direct le 22 décembre 2026) : `www.cnrs.fr/fr/rss.xml`, `www.hauts-de-france.cnrs.fr/fr/rss.xml`, `www.inee.cnrs.fr/fr/rss.xml`, `lejournal.cnrs.fr/rss`.
