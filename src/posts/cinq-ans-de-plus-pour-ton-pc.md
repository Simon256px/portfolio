---
title: "Tuto : cinq ans de plus pour le PC dont Windows 11 ne veut pas"
date: 2026-08-28
category: TUTO
excerpt: "Sur les petites lectures dispersées qui font le ressenti d'une machine, un disque dur plafonne autour de 0,3 Mo/s et un SSD dépasse 40. Facteur cent à deux cents, et il se retrouve avec un simple calcul de physique. Le procédé pour rallonger la vie d'un PC tient en un diagnostic, un achat et une décision."
---

Voici les deux nombres qui décident de tout, et ce ne sont pas ceux qu'on cite d'habitude.

Sur les **lectures aléatoires de petits fichiers**, celles qu'un système enchaîne par milliers au démarrage et à l'ouverture d'une application, un disque dur délivre **quelques centaines de kilo-octets par seconde**, un SSD **plusieurs dizaines de mégaoctets**. Le rapport est de **cent à deux cents**.

Sur les gros fichiers copiés d'un bloc, le chiffre que tout le monde met en avant, l'écart entre un disque dur et un SSD SATA n'est que de **trois à cinq**. **On compare donc presque toujours sur le critère qui compte le moins.**

Ce tuto donne la marche à suivre pour [repousser la mort logicielle d'un ordinateur](/journal/ce-qui-tue-ton-ordinateur/), dans l'ordre où il faut la suivre.

## Le modèle : un disque dur est une platine

Je n'ai pas voulu croire ce facteur cent sur parole. Il se retrouve avec un peu de physique, et c'est le modèle de cet article : **le temps d'accès d'un disque dur est mécanique.**

Pour lire un petit bloc à un endroit quelconque, un disque dur doit faire deux choses. Déplacer sa tête de lecture vers la bonne piste (le temps de recherche, autour de 8 à 12 millisecondes en moyenne), puis attendre que le bon secteur passe sous la tête (en moyenne une demi-rotation du plateau). Un SSD n'a aucune pièce mobile : il adresse directement sa mémoire, en une centaine de microsecondes.

**Où le modèle s'arrête.** Il ignore les caches des disques et du système, qui évitent une partie des accès, et la file d'attente des commandes, qui permet à un SSD de traiter beaucoup de requêtes en parallèle (et donc d'élargir encore l'écart). Il ne dit rien non plus des performances réelles de ta machine : c'est un ordre de grandeur, pas une mesure.

### Une méthode : refaire le calcul soi-même

Voici la méthode que j'ajoute ici : **recalculer un chiffre de vulgarisation à partir de la physique**, au lieu de le recopier. Il suffit de la vitesse de rotation, qui est écrite sur l'étiquette du disque.

| | Disque de portable, 5 400 tours/min | Disque de bureau, 7 200 tours/min | SSD SATA |
|---|---|---|---|
| Une rotation | 60 / 5 400 = 11,1 ms | 60 / 7 200 = 8,3 ms | sans objet |
| Attente moyenne (demi-tour) | 5,6 ms | 4,2 ms | sans objet |
| Recherche de la piste | environ 12 ms | environ 8,5 ms | sans objet |
| **Temps par accès** | **environ 17,6 ms** | **environ 12,7 ms** | **environ 0,1 ms** |
| Accès par seconde | environ 57 | environ 79 | environ 10 000 |
| Débit en blocs de 4 Ko | **environ 0,23 Mo/s** | **environ 0,32 Mo/s** | **environ 41 Mo/s** |

Le rapport tombe entre **130 (disque de bureau) et 180 (disque de portable)**, un accès à la fois. C'est le même ordre de grandeur que les fourchettes publiées par les sites de vulgarisation, entre 0,1 et 1,7 Mo/s pour le disque dur et 50 à 250 Mo/s pour le SSD. La différence de rotation explique aussi pourquoi les vieux portables, avec leurs disques à 5 400 tours, sont les plus lents de tous, et ceux qui gagnent le plus à changer.

Pour les gros fichiers, la mécanique joue peu : un disque dur lit 100 à 200 Mo/s sur ses pistes extérieures, un SSD SATA plafonne vers 550 Mo/s à cause de son interface. D'où le facteur trois à cinq. Le facteur vingt à trente n'apparaît qu'avec les SSD NVMe, qui dépassent 3 000 Mo/s.

## Étape 0 : diagnostiquer avant d'acheter

La faute classique est d'acheter un composant parce qu'on a lu que c'était le bon. Commence par regarder ce qui bloque chez toi.

Ouvre le gestionnaire de tâches (`Ctrl + Maj + Échap`), onglet Performance, et travaille normalement pendant dix minutes. Tu cherches lequel des indicateurs sature.

| Ce que tu observes | Ce qui limite | Ce qu'il faut |
|---|---|---|
| Disque à 100 % d'activité pendant que le processeur est à 20-30 % | Le stockage | Un SSD |
| Mémoire au-dessus de 80 % en usage normal, disque qui s'agite | La RAM | Des barrettes |
| Processeur à 100 % de façon soutenue | Le processeur | Rien à faire, ou changer de machine |
| Tout est bas mais c'est lent quand même | Le logiciel | Voir les points faibles |

**Le troisième cas est rare en bureautique et sur le web.** Un processeur de 2015 suffit encore pour un navigateur, une suite bureautique et de la visio. Le premier cas, lui, domine sur les machines livrées avec un disque dur mécanique, et le calcul ci-dessus dit pourquoi.

## Le SSD, seul achat qui change vraiment quelque chose

C'est le levier numéro un, et de très loin. Quatre précisions pratiques.

**Le format.** Sur une machine d'avant 2016, ce sera très probablement du **SATA 2,5 pouces**, le même format que le disque dur qu'il remplace. Les SSD NVMe exigent un port M.2 que ta carte mère n'a peut-être pas. Ne paie pas pour du NVMe si le connecteur n'existe pas : **même un SATA d'entrée de gamme donne l'essentiel du gain**, puisque celui-ci vient de l'accès aléatoire et non du débit maximal.

**La capacité.** Prends au moins la place que tu utilises réellement, avec de la marge.

**Le prix, en 2026.** Il faut le savoir avant d'acheter : depuis la fin de 2025, la demande des centres de données pour l'IA a fait flamber les prix de la mémoire. Les prix contractuels de la DRAM et de la NAND ont doublé en quelques mois début 2026, et les SSD grand public ont suivi. Un petit SSD SATA reste sans commune mesure avec le prix d'une machine neuve, dont le prix monte aussi, mais compare quelques boutiques et regarde le reconditionné.

**La durée de vie.** L'objection « les SSD s'usent » ne tient plus en usage normal. Chez l'hébergeur Backblaze, qui publie les pannes de ses disques de démarrage, les SSD à âge égal tombaient en panne à un taux annuel de 1,05 %, contre 1,38 % pour les disques durs, soit environ un quart de pannes en moins. Backblaze précise lui-même que l'écart est trop faible pour être un critère de choix : le critère, c'est la vitesse.

Ce que ça change : le démarrage, l'ouverture des applications, la réactivité générale, la fin des blocages où tout se fige pendant que le disque gratte. Ce que ça ne change pas : la vitesse de calcul, l'encodage vidéo, les jeux limités par le processeur ou la carte graphique.

## La RAM, deuxième levier

Le symptôme est facile à reconnaître : la mémoire dépasse durablement 80 %, le système commence à écrire sur le disque ce qu'il ne peut plus garder en mémoire, et tout ralentit d'un coup. Sur un disque dur, c'est catastrophique pour la raison calculée plus haut ; sur un SSD, c'est supportable.

Deux règles simples. **En dessous de 8 Go, l'ajout se justifie presque toujours** pour un usage moderne avec un navigateur aux vingt onglets. Au-dessus de 16 Go, il ne se justifie que pour des machines virtuelles, de la retouche lourde ou des modèles d'IA en local.

Avant d'acheter, vérifie trois choses sur la fiche de ton modèle : le type (DDR3 ou DDR4, qui ne sont pas interchangeables), le nombre d'emplacements libres, et le maximum supporté par la carte mère. Un portable de 2014 plafonne parfois à 8 Go quoi que tu fasses. Avec la flambée de 2026, les barrettes d'occasion de génération ancienne sont souvent l'option la plus raisonnable.

## Est-ce que Windows 11 veut de ta machine ?

C'est là que se joue la décision, parce qu'un SSD dans un PC dont le système ne sera plus mis à jour ne règle qu'un demi-problème.

La configuration requise est bien plus restrictive que ce que la puissance exigerait :

- **Processeur** : Intel de 8ᵉ génération ou plus récent, AMD Ryzen 2000 ou plus récent, et il doit figurer sur la liste officielle de Microsoft, ce qui exclut des puces parfaitement capables ;
- **TPM 2.0**, obligatoire ;
- **démarrage sécurisé** (Secure Boot) et micrologiciel **UEFI** ;
- 4 Go de RAM, 64 Go de stockage, une carte graphique compatible DirectX 12.

Pour vérifier le point qui bloque le plus souvent, tape `tpm.msc` dans la boîte Exécuter (`Windows + R`) : la console t'indique si un module TPM est présent et dans quelle version. Beaucoup de machines en ont un, désactivé dans le micrologiciel sous un nom peu évident : « PTT » chez Intel, « fTPM » chez AMD. **Vérifie avant de conclure que ton PC est exclu** : ça se règle parfois en trois clics.

Garde l'échéance en tête. Le support de Windows 10 s'est arrêté le 14 octobre 2025. Le programme de mises à jour de sécurité étendues pour les particuliers devait s'arrêter le 13 octobre 2026 ; en juin 2026, Microsoft l'a prolongé jusqu'au **12 octobre 2027**. Dans l'Espace économique européen, il est gratuit, à condition de se connecter avec un compte Microsoft. Après cette date, une machine restée sous Windows 10 ne recevra plus de correctifs.

## Si Windows 11 ne veut pas : quelle distribution

La question devient celle qui fait [préférer Linux à Windows](/journal/pourquoi-preferer-linux-a-windows/) : non pas lequel est meilleur, mais qui décide de la date de mort de ta machine.

| Distribution | Ce qu'elle demande | Pour qui |
|---|---|---|
| **Linux Mint, édition Xfce** | 2 Go de RAM minimum (4 recommandés), 20 Go de disque (100 recommandés), processeur 64 bits | Quelqu'un qui vient de Windows |
| Lubuntu | Le projet ne publie plus de minimum officiel ; vise 2 Go pour un usage confortable | Habitué d'Ubuntu, matériel juste |
| antiX | Quelques centaines de Mo de RAM ; existe encore en 32 bits | Très vieux PC, recyclage extrême |

**Si tu ne veux pas réfléchir, prends Linux Mint Xfce.** C'est l'interface la plus proche de ce qu'un utilisateur de Windows connaît, la documentation en français est abondante, et 2 Go de RAM couvrent à peu près tout ce qui a été vendu depuis 2010. Un seul piège : les distributions grand public ne fonctionnent plus qu'en 64 bits. Une machine d'avant 2008 environ peut n'avoir qu'un processeur 32 bits, et il te faudra alors antiX ou équivalent.

Avant de t'engager, fais toujours la même chose : **teste en session live depuis une clé USB, sans rien installer.** Tu vérifies en vingt minutes que le wifi, le son, la webcam et l'imprimante fonctionnent. C'est le seul test qui compte.

## L'ordre des opérations

1. **Diagnostiquer** dix minutes au gestionnaire de tâches.
2. **Sauvegarder** sur un disque externe, sans exception, avant de toucher au matériel.
3. **Vérifier le TPM** avec `tpm.msc`, et le réactiver dans le micrologiciel s'il est simplement désactivé.
4. **Tester une distribution en clé USB live** si Windows 11 est hors d'atteinte.
5. **Acheter** le SSD, et la RAM seulement si le diagnostic la désigne.
6. **Installer** le système sur le SSD neuf, en gardant l'ancien disque intact quelques semaines.

Ce dernier point vaut de l'or : tant que tu n'as pas effacé l'ancien disque, tout est réversible. Le *Petit Robert* attribue à l'empereur Auguste la maxime *festina lente*, « hâte-toi lentement » : l'opération se fait en une soirée, le retour en arrière doit rester possible pendant des semaines.

## Trois échelles

**Ta machine.** Selon l'ADEME, fabriquer un ordinateur portable émet environ 103 kg de CO2. Le garder dix ans au lieu de cinq fait passer le poids annuel de cette fabrication d'environ 20,6 kg à 10,3 kg. Un SSD et une soirée suffisent souvent à rendre ces cinq ans de plus vivables.

**Un parc.** Une administration ou une école qui fait le même calcul sur des centaines de postes multiplie l'économie d'autant. La DINUM, qui passe ses propres postes sous Linux pour d'autres raisons, [de souveraineté](/journal/veille-eu-os/), montre qu'on peut changer de système sans changer de machine.

**Le monde.** Le cabinet Canalys estimait fin 2023 qu'environ 240 millions de PC risquaient d'être mis au rebut à cause des exigences de Windows 11. C'est la même décision logicielle, prise une fois, qui s'applique à des centaines de millions de machines en état de marche.

Victor Hugo l'écrit à propos de Notre-Dame de Paris : sur la vieille cathédrale, « à côté d'une ride on trouve toujours une cicatrice », et il cite *tempus edax, homo edacior*, « le temps ronge, l'homme ronge davantage ». Sur un ordinateur aussi, l'usure du temps est la ride ; la fin de support est la cicatrice.

## À quoi ressemblerait la réussite

Un tuto réussi se mesure, et sur ta propre machine. Avant de commencer, chronomètre deux choses : le temps entre l'appui sur le bouton et un bureau utilisable, et le temps d'ouverture de ton navigateur. Note l'activité du disque au repos dans le gestionnaire de tâches.

Après l'opération, la réussite ressemble à ceci : un démarrage divisé par deux ou plus, un navigateur qui s'ouvre en quelques secondes, un disque qui ne reste plus bloqué à 100 %, et un système qui recevra des correctifs de sécurité au-delà d'octobre 2027. Si un de ces chiffres ne bouge pas, le diagnostic de l'étape 0 s'est trompé de cible.

## Points faibles : ce que ce tuto ne règle pas

**Mes chiffres sont des ordres de grandeur.** Le calcul suppose des temps de recherche typiques et un accès à la fois ; ta machine peut faire mieux ou moins bien. Le facteur cent à deux cents est robuste dans son ordre de grandeur, ce n'est pas une mesure de ton PC.

**Certains portables sont soudés.** Une part croissante des machines vendues depuis 2018 a la RAM, et parfois le stockage, soudés à la carte mère. Dans ce cas, ce tuto ne s'applique pas, et le seul levier restant est le système.

**Un SSD ne répare pas un logiciel obèse.** Si le ralentissement vient d'un antivirus tiers, de dix programmes lancés au démarrage ou d'un navigateur saturé, tu vas payer du matériel pour masquer un problème qui se règle gratuitement.

**Changer de système a un coût réel.** Réapprendre des habitudes, trouver des équivalents logiciels, et accepter que certaines applications ou certains périphériques ne suivront pas. C'est un arbitrage, pas une évidence.

## Le vrai arbitrage

Le calcul tient en une comparaison. D'un côté, un SSD, éventuellement des barrettes de RAM, et une soirée. De l'autre, une machine neuve, son prix, et les 103 kg de CO2 de sa fabrication.

Ce n'est pas un choix serré. **Le seul cas où remplacer se justifie, c'est le troisième diagnostic** : un processeur réellement saturé en usage normal, sur une machine dont la RAM est soudée. Partout ailleurs, tu paierais un renouvellement pour un problème de stockage, que la mécanique d'un plateau qui tourne à 5 400 tours par minute explique entièrement.

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Microsoft prolonge encore le programme de mises à jour étendues de Windows 10 pour les particuliers au-delà du 12 octobre 2027 : 30 %.** Il l'a déjà fait une fois, sous la pression européenne, mais une troisième année coûterait cher.
2. **En décembre 2027, les prix contractuels de la mémoire NAND restent au-dessus de leur niveau de fin 2025 : 60 %.** Les fabricants annoncent une tension jusqu'en 2027.
3. **Le refus de mise à jour d'un PC compatible Windows 10 mais pas Windows 11 reste la règle officielle de Microsoft fin 2027 : 90 %.** Rien n'indique un assouplissement des exigences matérielles.

---

**Sources**

- Fourchettes de débit HDD et SSD : [AVG Signal](https://www.avg.com/fr/signal/ssd-hdd-which-is-best) ; calcul personnel à partir des vitesses de rotation.
- Backblaze, « Are SSDs Really More Reliable Than Hard Drives? » : [backblaze.com](https://www.backblaze.com/blog/are-ssds-really-more-reliable-than-hard-drives/)
- Prix de la mémoire en 2026 : [The Register, 2 février 2026](https://www.theregister.com/2026/02/02/dram_prices_expected_to_double/) ; [Tom's Hardware](https://www.tomshardware.com/pc-components/dram/the-ram-pricing-crisis-has-only-just-started-team-group-gm-warns-says-problem-will-get-worse-in-2026-as-dram-and-nand-prices-double-in-one-month) ; [TechSpot](https://www.techspot.com/news/110975-memory-shortage-driving-up-prices-ssds-gpus-hard.html)
- Configuration requise de Windows 11 : [Le Crabe Info](https://lecrabeinfo.net/guides/windows-11-quelle-est-la-configuration-minimale-requise/)
- Mises à jour étendues de Windows 10 : [Notebookcheck](https://www.notebookcheck.net/Windows-10-October-13-is-not-what-stops-your-security-updates.1409238.0.html) ; [TechRepublic](https://www.techrepublic.com/article/news-windows-10-esu-cheat-sheet/) ; [Help Net Security](https://www.helpnetsecurity.com/2025/09/25/windows-10-extended-security-updates-europe/)
- Linux Mint, notes de version (configuration requise) ; Lubuntu : [Wikipédia](https://en.wikipedia.org/wiki/Lubuntu) ; antiX, site du projet.
- ADEME, empreinte de fabrication d'un ordinateur portable (voir [ce qui tue ton ordinateur](/journal/ce-qui-tue-ton-ordinateur/)) ; Canalys, estimation de décembre 2023 sur les PC incompatibles avec Windows 11.
- *Le Petit Robert de la langue française* (*festina lente*) ; Victor Hugo, *Notre-Dame de Paris* (1831), livre III (*tempus edax, homo edacior*).
- Recherche personnelle du 4 décembre 2026 dans ma bibliothèque (environ 1 900 livres en texte).
