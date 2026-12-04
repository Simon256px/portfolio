---
title: "Ton VPN ne te protège pas du pistage — voilà ce qui marche"
date: 2026-08-20
category: SÉCURITÉ
excerpt: "Un VPN cache ton adresse, pas ton navigateur. Le pistage moderne lit ce que ton navigateur raconte de lui-même, et il suffit d'environ 33 bits pour distinguer une personne parmi huit milliards. J'ai mesuré le mien : unique parmi 353 194. Le paradoxe qui en sort : la plupart des gestes de protection te rendent plus facile à suivre, pas moins."
---

Le 4 décembre 2026, j'ai fait passer le test [Cover Your Tracks](https://coveryourtracks.eff.org/) de l'Electronic Frontier Foundation à l'un des navigateurs de mon PC. Verdict : il bloque les publicités et les traceurs invisibles, et pourtant **son empreinte est unique parmi les 353 194 navigateurs testés les 45 derniers jours**. Aucun cookie n'est nécessaire pour la reconnaître, et aucun VPN ne la masque.

J'en tire ici trois choses :

- **le pistage qui compte ne dépose rien sur ta machine** : il lit ce qu'elle annonce d'elle-même ;
- **ce qui te trahit, c'est la rareté** : la plupart des gestes de protection spontanés te rendent plus rare ;
- **le choix du navigateur décide de ce que tu peux bloquer**, et ce choix n'est pas neutre.

Un VPN cache ton adresse au réseau local et à ton fournisseur d'accès ; il ne fait rien contre les traceurs, comme je l'explique dans [l'article sur le VPN](/journal/vpn-explique-5-minutes/). Cet article traite de ce qu'il laisse passer.

## Le modèle : 33 bits pour te nommer

Le **bit** est l'unité d'information de Claude Shannon. Dans *A Mathematical Theory of Communication* (1948), il précise que le mot, contraction de *binary digit*, lui a été suggéré par John W. Tukey. Un bit, c'est la réponse à une question à deux issues également probables. Une caractéristique que partage un navigateur sur deux apporte 1 bit ; un sur mille, environ 10 bits ; un sur un million, environ 20.

L'informaticien Arvind Narayanan en a tiré un repère, qui a donné son nom à son blog *33 Bits of Entropy* : il y avait alors 6,6 milliards d'humains, donc il suffisait de **32,6 bits** d'information sur une personne pour savoir qui elle est. Avec 8,2 milliards d'humains aujourd'hui, c'est à peine plus : **33 bits**. Chaque détail que ton navigateur révèle te rapproche de ce seuil.

Ce modèle sert ici parce qu'il transforme une question floue (« suis-je pistable ? ») en compte : **combien de bits ton navigateur donne, et parmi combien de gens tu te caches**. Ce nombre de gens, les chercheurs l'appellent l'**ensemble d'anonymat** : le groupe de navigateurs qui ont exactement la même empreinte que toi. Plus il est grand, mieux tu es caché.

Il s'arrête à deux endroits. D'abord, **les bits ne s'additionnent que si les caractéristiques sont indépendantes**, et elles ne le sont pas : ma carte graphique détermine à la fois son nom, son rendu WebGL et une partie de son rendu canvas. Ensuite, **être unique un jour ne suffit pas à pister** : il faut te reconnaître la fois suivante, alors que ton empreinte change à chaque mise à jour. Le modèle mesure la première condition, pas la seconde.

## Ce que dit ma mesure

Voici les principales lignes du rapport de Cover Your Tracks pour ce navigateur, avec l'information apportée par chacune :

| Caractéristique | Valeur | Information | Un navigateur sur… |
|---|---|---|---|
| User-Agent (nom et version du navigateur) | contient le nom de l'application | 17,4 bits | 176 597 |
| Rendu WebGL (empreinte graphique) | — | 12,6 bits | 6 196 |
| Carte graphique annoncée | RTX 4070 Ti SUPER | 11,3 bits | 2 559 |
| En-têtes Accept | langue fr, formats acceptés | 11,2 bits | 2 403 |
| Nombre de cœurs du processeur | 28 | 9,0 bits | 515 |
| Rendu canvas | — | 7,4 bits | 167 |
| Langue | fr | 6,6 bits | 97 |
| Fuseau horaire | Europe/Paris | 5,1 bits | 34 |
| Mémoire annoncée | 32 Go | 3,9 bits | 15 |
| Polices détectées | 33 polices courantes de Windows | 3,8 bits | 14 |
| Taille d'écran | 1920 × 1080 | 3,0 bits | 8 |

Trois choses ressortent.

**Une seule ligne suffit presque.** Ce navigateur est celui de l'application avec laquelle je travaille avec une IA ; il ajoute le nom de l'application à son User-Agent. Ce simple mot le place dans un groupe d'un navigateur sur 176 597. Rien de malveillant là-dedans, mais une démonstration parfaite : un logiciel rare est un logiciel reconnaissable.

**Le matériel parle autant que le logiciel.** La carte graphique, son rendu WebGL et le nombre de cœurs du processeur donnent à eux trois plus de 30 bits, si on les additionnait. Une machine de joueur bien équipée est rare, donc visible.

**Les bits ne s'additionnent pas.** La somme de toutes les lignes du rapport dépasse 100 bits ; le total annoncé est de **18,43 bits**. Ce total est un plafond : 2 puissance 18,43 vaut environ 353 000, la taille de l'échantillon. Être unique dans cet échantillon, c'est déjà avoir atteint le maximum mesurable. Et la plupart des lignes répètent la même information sous d'autres formes : c'est la première limite du modèle, mesurée.

Ce test ne vaut que pour ce navigateur-là. Je ne l'ai pas encore fait passer à mon navigateur de tous les jours, ni à un navigateur durci : c'est la comparaison que je te propose plus bas.

## Ce que disent les études

L'étude fondatrice est celle de Peter Eckersley, pour l'EFF, en 2010 : *How Unique Is Your Web Browser?*, sur **470 161 navigateurs** venus sur le site Panopticlick, l'ancêtre de Cover Your Tracks. **83,6 % avaient une empreinte unique**, et 94,2 % parmi ceux qui avaient Flash ou Java. L'empreinte portait au moins 18,1 bits : au mieux, un navigateur pris au hasard partageait la sienne avec un sur 286 777.

Deux précisions comptent. L'échantillon était fait de **visiteurs soucieux de leur vie privée**, venus exprès tester leur navigateur ; Eckersley le dit lui-même. Et sur les visiteurs revenus plusieurs fois, 37,4 % avaient vu leur empreinte changer ; une méthode simple a tenté de les relier à leur ancienne empreinte dans 65 % des cas, avec **99,1 % de réponses justes** quand elle tentait, et 0,86 % de faux positifs. Changer d'empreinte ne fait pas disparaître : la plupart du temps, ça fait seulement changer de nom sur la même fiche.

Le détail par caractéristique de 2010 a vieilli. Les plugins, qui apportaient 15,4 bits, le plus gros poste, ne disent presque plus rien : Flash et Java ont disparu, et ma mesure leur donne 0,6 bit. Ce sont le rendu graphique (canvas, WebGL) et le matériel qui ont pris le relais.

Les mesures plus récentes nuancent le chiffre de 83,6 %. En 2016, l'étude AmIUnique (Laperdrix et ses collègues) trouvait 89,4 % d'empreintes uniques, là encore chez des volontaires venus se tester. En 2018, l'étude *Hiding in the Crowd* (Gómez-Boix, Laperdrix, Baudry), menée à bien plus grande échelle, n'en trouvait que **33,6 %**, et **18,5 % sur mobile**. Un téléphone de série ressemble à des millions d'autres. Un PC configuré à la main, beaucoup moins.

## Le paradoxe : se cacher, c'est se distinguer

*Larvatus prodeo*, « j'avance masqué », notait Descartes dans ses *Cogitationes privatae* ; Alain Supiot et Georges Bataille reprennent la formule. Sur le web, le masque a un défaut : **un masque rare est une signature**. Presque tous les gestes de protection spontanés te rendent plus rare :

- **installer cinq extensions de confidentialité** : chacune modifie le comportement des pages, et la combinaison exacte des cinq est probablement unique ;
- **changer ton User-Agent** pour une valeur inventée : tu ne ressembles plus à personne, ce qui est le contraire du but ;
- **bloquer certaines polices, désactiver JavaScript à moitié, forcer un autre fuseau horaire** : autant de signaux qui, au lieu de te fondre dans la masse, te dessinent en creux ;
- **utiliser un logiciel peu répandu** : ma mesure le montre, un seul mot dans le User-Agent vaut 17 bits.

*Bene qui latuit, bene vixit*, « vivre caché, c'est vivre heureux » : ce vers d'Ovide était la devise de Descartes, selon la notice biographique de ses *Œuvres* (1842). Sur le web, vivre caché ne veut pas dire se distinguer par ses protections, mais **ressembler au plus grand nombre de gens possible**. C'est pour cela que les deux stratégies sérieuses vont dans des directions opposées.

## Deux stratégies contre l'empreinte

| Approche | Exemples | Principe | Ce que ça coûte |
|---|---|---|---|
| **Uniformité** | Tor Browser, Mullvad Browser | tous les utilisateurs présentent la *même* empreinte : polices figées, fenêtre arrondie à des tailles standard (*letterboxing*, actif par défaut sur Mullvad Browser) | des bandes autour des pages, quelques sites cassés ; sur Tor, la lenteur du réseau |
| **Randomisation** | Brave | un bruit différent est ajouté au rendu canvas, WebGL et audio pour chaque site et chaque session | confort normal, mais tu restes reconnaissable *pendant* une session sur un même site |
| **Partielle** | LibreWolf, Firefox avec `resistFingerprinting` | LibreWolf active cette protection par défaut, sans *letterboxing* | protection intermédiaire, quelques incompatibilités |

L'uniformité est la seule qui s'attaque à la rareté plutôt qu'au signal : si tous les utilisateurs de Mullvad Browser se ressemblent, savoir que tu en es un ne dit presque rien sur toi. Elle a deux conditions : **ne rien changer aux réglages** (sinon tu sors du groupe) et **que le groupe soit grand**. La randomisation de Brave est un compromis raisonnable au quotidien : ton empreinte change d'un site à l'autre, ce qui empêche de te suivre *entre* les sites.

## Ce que Chrome a retiré, et qui le décide

Pendant que l'empreinte prenait de l'importance, l'outil qui bloquait le mieux les traceurs a perdu ses moyens sur Chrome.

Le 22 avril 2025, Google [a annoncé](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps) qu'il garderait son approche actuelle des cookies tiers dans Chrome et ne proposerait pas d'écran de choix dédié : les cookies tiers restent. Le 17 octobre 2025, il [a retiré](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) dix des technologies de la *Privacy Sandbox*, le programme lancé en 2019 pour remplacer ces cookies.

Côté extensions, Chrome est passé à **Manifest V3**, un nouveau cadre pour les extensions. L'ancien laissait un bloqueur examiner chaque requête et décider en direct de la laisser passer (l'API `webRequest` en mode bloquant) ; le nouveau impose des **règles déclarées à l'avance**, que le navigateur applique lui-même. Selon [le calendrier de Google](https://developer.chrome.com/docs/extensions/mv3/mv2-sunset/), depuis Chrome 138 (juillet 2025) les extensions de l'ancien cadre, dont uBlock Origin, sont désactivées pour tous et ne peuvent plus être réactivées. En juin 2026, la presse spécialisée [annonçait](https://web.developpez.com/actu/384091/Google-Chrome-met-fin-a-toutes-les-solutions-de-contournement-utilisees-par-uBlock-Origin-et-amorce-la-phase-finale-de-la-transition-vers-Manifest-V3-Microsoft-Edge-et-Opera-devraient-suivre/) la fin des derniers contournements avec Chromium 150 et 151.

Les règles ont un plafond. Chrome [garantit](https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest) à chaque extension **30 000 règles statiques**, plus 30 000 règles modifiables en cours de route et 1 000 expressions régulières par type de règle. Au-delà, elle partage une réserve commune avec les autres extensions. uBlock Origin existe en version Manifest V3, uBlock Origin Lite, mais il ne peut plus décider requête par requête.

Firefox, lui, [continue de prendre en charge](https://blog.mozilla.org/en/firefox/firefox-manifest-v3-adblockers/) le blocage par `webRequest`, comme Mozilla l'a confirmé le 25 février 2025. **Le choix du navigateur est redevenu un choix de capacité, pas de goût.**

Pourquoi Google a-t-il fait ce choix ? Il invoque la sécurité et les performances. On peut soupçonner l'intérêt d'une entreprise qui vit de la publicité, mais aucun document public ne prouve que Manifest V3 vise à protéger ses revenus. Ce qui est établi, c'est un **mécanisme** : la même entreprise vend de la publicité ciblée et fixe ce que les bloqueurs peuvent faire dans le navigateur le plus utilisé au monde. C'est le même schéma que dans [l'article sur la mort logicielle des machines](/journal/ce-qui-tue-ton-ordinateur/) : ce que ton outil peut faire est décidé par quelqu'un d'autre, à une date qu'il choisit.

## Trois échelles

**Ton navigateur.** C'est l'échelle de ma mesure : une configuration, un nombre de bits, un ensemble d'anonymat. Tu peux la mesurer en une minute.

**La foule.** Ta protection dépend des autres : l'uniformité de Tor ou de Mullvad ne marche que si beaucoup de gens utilisent la même version avec les mêmes réglages. C'est un bien commun : chaque utilisateur de plus agrandit la foule où les autres se cachent, et chaque réglage personnel en fait sortir quelqu'un.

**Le marché.** Le navigateur dominant fixe les règles pour la majorité des gens qui ne changeront jamais leurs réglages. Une décision prise par Google sur les extensions ou les cookies vaut pour des centaines de millions de personnes d'un coup.

## À quoi ressemblerait la réussite

Dans le modèle de l'ensemble d'anonymat, la réussite a une forme claire : **que la configuration par défaut soit déjà protégée**, pour que ressembler à tout le monde suffise. Concrètement :

- un navigateur courant, sans aucune extension, obtiendrait à Cover Your Tracks un verdict « non unique » ;
- les informations qui ne servent à rien aux sites (nombre exact de cœurs, nom exact de la carte graphique) seraient arrondies ou masquées par défaut ;
- les bloqueurs garderaient la possibilité de décider requête par requête, quel que soit le navigateur.

Les téléphones s'en approchent déjà par accident : un modèle de série ressemble à des millions d'autres, d'où les 18,5 % d'empreintes uniques sur mobile en 2018.

## Mesure la tienne, ça prend une minute

Deux outils publics le font sans rien installer : [Cover Your Tracks](https://coveryourtracks.eff.org/), que l'EFF a lancé le 19 novembre 2020 pour succéder à Panopticlick, et [AmIUnique](https://amiunique.org/), issu d'un projet de recherche français.

Ne t'arrête pas au verdict général. Regarde trois choses :

- **le nombre de bits et la taille de l'échantillon.** S'il est écrit « unique », le nombre de bits est simplement le logarithme de l'échantillon : tu es au plafond ;
- **les lignes les plus lourdes dans ton cas.** C'est là que tu découvres ce qui te trahit (User-Agent, carte graphique, polices, langue) ; ça varie beaucoup d'une machine à l'autre ;
- **la différence entre deux navigateurs.** Fais le test avec ton navigateur habituel, puis avec un navigateur conçu pour l'uniformité. L'écart entre les deux est la seule mesure qui te concerne vraiment.

## Points faibles : ce que ces chiffres ne valent pas

**Ma mesure porte sur un navigateur inhabituel.** Celui de mon application d'IA s'annonce sous un nom rare ; un Chrome ou un Firefox ordinaire obtiendrait moins de bits sur la première ligne. Elle illustre le mécanisme, elle ne dit pas ce que vaut ton navigateur.

**L'échantillon de Cover Your Tracks n'est pas la population.** Ceux qui testent leur navigateur sur le site de l'EFF sont plus souvent des gens qui l'ont modifié ; un navigateur très courant peut y paraître plus rare qu'il ne l'est sur le web.

**Les grandes études datent.** Celle d'Eckersley a seize ans, *Hiding in the Crowd* huit. Les navigateurs ont réduit certaines fuites et en ont ouvert d'autres. Je les cite pour la structure du problème (beaucoup de détails anodins qui s'additionnent) et pour l'ordre de grandeur, pas pour une valeur actuelle.

**La protection parfaite n'existe pas.** Si tu es le seul de ton entourage à utiliser Tor Browser, l'uniformité de ton empreinte te protège du pistage publicitaire, pas de quelqu'un qui observe ton réseau. Le VPN et le navigateur durci répondent à des menaces différentes : empiler les outils sans savoir contre quoi on se défend, c'est surtout se rassurer.

## Ce qu'il faut en retenir

Quatre gestes, classés par ce qu'ils rapportent, et le premier vaut plus que les trois autres réunis :

1. **Change de navigateur, pas de réglages.** Firefox ou Brave gardent un blocage complet ; sur Chrome, aucun réglage ne rattrape ce que Manifest V3 a retiré. C'est le raisonnement de [mon article sur Linux](/journal/pourquoi-preferer-linux-a-windows/), un étage plus haut : quand l'outil décide de ce que tu as le droit de bloquer, il faut changer d'outil.
2. **Un seul bloqueur, le plus répandu, et rien d'autre.** Chaque extension ajoutée te rend plus rare.
3. **Laisse ta configuration tranquille.** Pas de User-Agent bricolé, pas de fenêtre à une taille exotique. Ressemble à tout le monde.
4. **Garde le VPN pour ce qu'il fait bien** : le wifi public et la curiosité de ton fournisseur d'accès.

**Contre le pistage, la discrétion ne s'obtient pas en ajoutant des couches, mais en se fondant dans la plus grande foule possible.**

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Au 31 décembre 2027, Chrome n'a pas bloqué les cookies tiers par défaut pour tous ses utilisateurs : 85 %.** Google a renoncé en 2025 et démonté la *Privacy Sandbox* ; rien n'annonce un retour.
2. **Au 31 décembre 2027, Firefox prend toujours en charge le blocage par `webRequest` : 90 %.** Mozilla en a fait un argument face à Chrome.
3. **En refaisant mon test avec mon navigateur de tous les jours, sans extension ajoutée, Cover Your Tracks le donne unique : 70 %.** Une machine de joueur avec une carte graphique haut de gamme et 28 cœurs est rare, même sans rien changer aux réglages.

---

**Sources**

- Mesure personnelle du 4 décembre 2026 : [Cover Your Tracks](https://coveryourtracks.eff.org/) (EFF), navigateur intégré de l'application d'IA que j'utilise, sur mon PC (Windows 11, RTX 4070 Ti SUPER), échantillon de 353 194 navigateurs sur 45 jours.
- Peter Eckersley, « How Unique Is Your Web Browser? », EFF, 2010 : [coveryourtracks.eff.org](https://coveryourtracks.eff.org/static/browser-uniqueness.pdf)
- EFF, « Introducing Cover Your Tracks! », 19 novembre 2020 : [eff.org](https://www.eff.org/deeplinks/2020/11/introducing-cover-your-tracks)
- Arvind Narayanan, blog *33 Bits of Entropy*, page « About » : [33bits.wordpress.com](https://33bits.wordpress.com/about/)
- Pierre Laperdrix, Walter Rudametkin, Benoit Baudry, « Beauty and the Beast » (AmIUnique), IEEE S&P 2016 ; Alejandro Gómez-Boix, Pierre Laperdrix, Benoit Baudry, « Hiding in the Crowd », WWW 2018 ; chiffres rapportés par [Wikipédia (en)](https://en.wikipedia.org/wiki/Device_fingerprint).
- Google, « Next steps for Privacy Sandbox and tracking protections in Chrome », 22 avril 2025 : [privacysandbox.google.com](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps) ; « Update on Plans for Privacy Sandbox Technologies », 17 octobre 2025 : [privacysandbox.google.com](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies)
- Google, calendrier de fin de Manifest V2 : [developer.chrome.com](https://developer.chrome.com/docs/extensions/mv3/mv2-sunset/) ; limites de `declarativeNetRequest` : [developer.chrome.com](https://developer.chrome.com/docs/extensions/reference/api/declarativeNetRequest)
- Developpez.com, 12 juin 2026 : [web.developpez.com](https://web.developpez.com/actu/384091/Google-Chrome-met-fin-a-toutes-les-solutions-de-contournement-utilisees-par-uBlock-Origin-et-amorce-la-phase-finale-de-la-transition-vers-Manifest-V3-Microsoft-Edge-et-Opera-devraient-suivre/)
- Mozilla, « Mozilla's approach to Manifest V3 », 25 février 2025 : [blog.mozilla.org](https://blog.mozilla.org/en/firefox/firefox-manifest-v3-adblockers/)
- Brave, « Fingerprint randomization », 5 mars 2020 : [brave.com](https://brave.com/privacy-updates/3-fingerprint-randomization/)
- Mullvad, « Hard facts » sur Mullvad Browser, 13 janvier 2026 : [mullvad.net](https://mullvad.net/en/browser/hard-facts) ; LibreWolf, réglages : [librewolf.net](https://librewolf.net/docs/settings/)
- Claude E. Shannon, *A Mathematical Theory of Communication* (1948), pour le bit et John W. Tukey.
- René Descartes, *Œuvres* (édition de 1842), notice biographique, pour *Bene qui latuit, bene vixit* ; Alain Supiot, *Homo juridicus* (2005), et Georges Bataille, *L'Expérience intérieure* (1943), pour *Larvatus prodeo*.
