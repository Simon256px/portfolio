---
title: "Tuto : cinq ans de plus pour le PC dont Windows 11 ne veut pas"
date: 2026-08-28
category: TUTO
excerpt: "Sur les petites lectures dispersées, un SSD est 100 à 200 fois plus rapide qu'un disque dur mécanique. Face à l'obsolescence prescriptive de Windows 11, voici le diagnostic physique, le calcul carbone et le protocole concret pour gagner cinq ans."
---

Un ordinateur portable de 2016 ou 2017 qui met deux minutes à démarrer n'est presque jamais « trop vieux ». Il souffre de deux goulets précis : un disque dur mécanique qui tourne encore sur un plateau en métal, et un système d'exploitation qui a décidé de ne plus le supporter.

Depuis octobre 2025, Windows 10 a officiellement quitté son cycle de support gratuit classique. Sous pression, Microsoft a ouvert un programme de mises à jour de sécurité étendues (ESU) pour les particuliers — prolongé en Europe jusqu'au **12 octobre 2027** —, mais le cap reste inchangé : les PC dépourvus de puce TPM 2.0 ou d'un processeur validé sont exclus de Windows 11. Canalys estimait dès décembre 2023 à **240 millions** le nombre de PC fonctionnels potentiellement poussés vers la benne par cette seule barrière logicielle.

Voici comment diagnostiquer ta machine en dix minutes, comprendre par la physique pourquoi un seul composant change tout, et lui offrir cinq ans de vie utile pour une cinquantaine d'euros — parfois zéro.

## Le modèle : l'auto-accroissement du système technique

Avant d'ouvrir le capot, il faut nommer le phénomène. J'utilise le modèle de **Jacques Ellul** dans *La Technique ou l'Enjeu du siècle* (*The Technological Society*, 1954) : **l'auto-accroissement autonome de la technique**.

Ellul écrit : *« In our technological society, technique is the totality of methods rationally arrived at and having absolute efficiency (for a given stage of development) in every field of human activity. »* Surtout, il montre que le système technique s'accroît selon sa propre logique interne, sans attendre que le besoin humain le réclame : une couche logicielle nouvelle exige un matériel nouveau, qui rend obsolète une machine parfaitement capable d'accomplir les tâches de son propriétaire (écrire, naviguer, gérer des fichiers, regarder une vidéo, coder).

Pourquoi ce modèle dans un tutoriel ? Parce qu'il évite la culpabilité absurde du consommateur qui croit son PC « cassé » alors qu'il subit une obsolescence prescriptive. Ta machine ne s'est pas dégradée entre 2018 et 2026 : ce sont les exigences de la couche logicielle qui ont enflé autour d'elle.

### Où le modèle s'arrête

Ellul présente souvent le système technique comme un bloc autonome presque impossible à infléchir par l'individu. C'est là que le modèle s'arrête : en informatique personnelle, la couche logicielle n'est pas verrouillée par une loi de la nature. Remplacer un disque mécanique par un SSD SATA et remplacer Windows par une distribution Linux légère prouve qu'un particulier peut sortir du cycle de renouvellement forcé en une après-midi, avec un tournevis cruciforme et une clé USB.

## La physique qui décide de tout : pourquoi un SSD change le ressenti

Ne regarde pas les débits séquentiels affichés sur les boîtes (« 550 Mo/s » contre « 120 Mo/s »). Quand tu allumes ton PC ou que tu ouvres un navigateur, le système ne lit pas un gros fichier d'un seul bloc : il lit des milliers de petits fichiers de 4 Ko éparpillés partout sur le disque.

Faisons le calcul physique exact pour un disque dur mécanique de portable tournant à **5 400 tours par minute** :

- Une rotation complète dure $rac{60}{5,400} = 11{,}11 	ext{millisecondes}$. En moyenne, le secteur recherché se trouve à une demi-rotation : **5,56 ms** de latence rotationnelle.
- Ajoute le temps de déplacement mécanique de la tête de lecture vers la bonne piste (*seek time*) : environ **8 à 10 ms**.
- Temps d'accès moyen par petite lecture aléatoire : **~14,5 ms**, soit environ **69 opérations par seconde** ($rac{1,000}{14{,}5}$). À 4 Ko par lecture, cela donne **~0,28 Mo/s**.

Un SSD SATA d'entrée de gamme n'a aucune pièce mobile : son temps d'accès est de l'ordre de **0,1 ms** (100 microsecondes), et sa mémoire flash traite des dizaines de requêtes en parallèle. Sur ces mêmes petites lectures aléatoires de 4 Ko, il dépasse couramment **30 à 50 Mo/s**.

$$rac{40 	ext{Mo/s}}{0{,}28 	ext{Mo/s}} approx mathbf{143}$$

Facteur **cent à deux cents**. Ce n'est pas une promesse marketing : c'est la différence entre un bras mécanique qui bouge dans l'air et un électron qui adresse une cellule mémoire. Et côté fiabilité, les relevés longue durée de Backblaze sur des centaines de milliers de disques confirment que les SSD affichent un taux de panne annuel inférieur aux disques mécaniques sur les cinq premières années.

## Le bilan euro et carbone : 50 € contre 183 kg de CO₂e

Selon les données de référence de l'**ADEME**, la fabrication d'un ordinateur portable neuf génère environ **183 kg de CO₂e**, contre seulement **7,6 kg de CO₂e** pour son usage électrique annuel en France. Autrement dit, **plus de 85 % de l'empreinte carbone d'un portable est déjà dépensée avant même que tu appuies sur le bouton d'allumage**.

Compare les deux options :

| Option | Coût financier (fin 2026) | Empreinte fabrication | Durée gagnée |
|---|---|---|---|
| **Remplacer le PC** par un portable neuf milieu de gamme | **600 à 800 €** | **~183 kg CO₂e** (ADEME) | 5 à 7 ans |
| **Upgrader le PC existant** (SSD SATA 500 Go + Linux) | **40 à 60 €** (malgré la hausse NAND 2026) | **~10 à 15 kg CO₂e** | 4 à 5 ans |

Même avec la forte remontée des prix de la mémoire NAND constatée en 2026 (sous l'effet de la demande des centres de données IA documentée par TrendForce), un SSD SATA 2,5 pouces de 500 Go reste dix à quinze fois moins cher qu'un ordinateur neuf — et divise l'empreinte carbone par plus de dix. Comme l'écrivait Victor Hugo dans *Notre-Dame de Paris* (1831, livre III) en reprenant Ovide : *« Tempus edax, homo edacior »* — « Le temps est vorace, l'homme l'est encore plus. » Nous détruisons nos machines bien plus vite que le temps ne les use.

## Le protocole en trois étapes : Mesurer, Ouvrir, Décider

Suis cet ordre exact. *« Festina lente »* — « Hâte-toi lentement », disait l'empereur Auguste rapporté par Suétone (*Vie d'Auguste*, 25, 4) : ne dépense pas un euro avant d'avoir posé le diagnostic.

### Étape 1 : Mesurer ce que tu as (5 minutes)

Sous Windows, ouvre le Gestionnaire des tâches (`Ctrl + Maj + Échap`), onglet **Performance** :

- **Stockage :** vérifie s'il est écrit **HDD** ou **SSD**. Si tu vois **HDD**, tu viens de trouver 80 % de la lenteur de ta machine.
- **Mémoire (RAM) :** 4 Go suffisent pour Linux léger ; 8 Go offrent un vrai confort moderne ; en dessous de 4 Go, il faudra une distribution ultra-légère.
- **Processeur :** un Intel Core i3/i5/i7 de 4e à 7e génération (2013–2017) reste parfaitement capable de faire tourner un navigateur moderne, LibreOffice et de la vidéo HD sous Linux.

### Étape 2 : Ouvrir et décider l'achat (0 à 60 €)

1. **Sauvegarde d'abord** tous tes fichiers personnels sur un disque externe ou une clé USB. Toujours.
2. **Si tu as un HDD :** achète un SSD SATA 2,5 pouces de 256 ou 500 Go (Crucial MX500/BX500, Samsung 870 EVO, Kingston A400) — vérifie simplement que ton PC dispose d'une trappe ou d'un capot dévissable (les guides iFixit te montrent le modèle exact en deux minutes).
3. **Si tu as 4 Go de RAM** et un emplacement libre : une barrette DDR3L ou DDR4 d'occasion de 4 Go coûte 10 à 15 € et évite au navigateur de saturer.
4. **Profite de l'ouverture** pour dépoussiérer le ventilateur à l'air sec : une machine de huit ans qui chauffe bride automatiquement la fréquence de son processeur, ce qui imite une panne matérielle.

### Étape 3 : Choisir le bon Linux et tester sans rien casser

Avant d'installer quoi que ce soit, crée une clé USB bootable (avec Ventoy ou BalenaEtcher) et **démarre en session live**. En vingt minutes, sans toucher à ton disque, tu vérifies que le Wi-Fi, le son, le pavé tactile et la luminosité fonctionnent.

| Profil de ta machine | Distribution recommandée | RAM au démarrage | Pourquoi ce choix |
|---|---|---|---|
| **8 Go RAM + SSD** (PC 2015–2020) | **Linux Mint Cinnamon** | ~900 Mo | Interface très proche de Windows, pilotes simples, zéro surprise |
| **4 Go RAM + SSD** (PC 2012–2016) | **Linux Mint XFCE** ou **Lubuntu** | ~450–600 Mo | Fluide, léger, basé sur Ubuntu LTS (mises à jour 5 ans) |
| **2 Go RAM** (très vieux PC / netbook) | **antiX** | ~150–250 Mo | Conçu pour les machines très modestes, sans systemd |

Un point d'honnêteté : si ton travail dépend quotidiennement d'un logiciel strictement verrouillé sur Windows (suite Adobe complète, certains logiciels comptables ou jeux protégés par anti-triche noyau), ne bascule pas à l'aveugle. Dans ce cas, inscris-toi au programme ESU gratuit/étendu jusqu'au 12 octobre 2027 pour gagner du temps, ou garde un double démarrage.

### Les quatre vérifications pratiques qui évitent 90 % des blocages

Quand on installe un SSD et Linux pour la première fois, quatre petits détails font perdre une heure si personne ne te prévient :

1. **La touche de menu de démarrage (Boot Menu).** Juste après avoir appuyé sur le bouton d'allumage, tapote la touche dédiée pour choisir ta clé USB : généralement `F12` (Dell, Lenovo, Acer), `F9` ou `Échap` (HP), `F8` ou `Échap` (Asus).
2. **Le Secure Boot.** Linux Mint et Ubuntu/Lubuntu démarrent normalement avec Secure Boot activé, mais certains pilotes Wi-Fi (notamment Realtek ou Broadcom anciens) se bloquent tant qu'on ne l'a pas désactivé dans le BIOS/UEFI.
3. **Le mode SATA (AHCI contre RAID/RST).** Sur certains PC portables Intel de 2016–2020, le contrôleur de disque est réglé par défaut sur *Intel RST* au lieu de *AHCI*, ce qui rend le disque invisible à l'installeur Linux. Passer le réglage sur *AHCI* dans le BIOS règle le problème en dix secondes (pense à sauvegarder avant si tu gardes Windows en double démarrage).
4. **L'état de santé du disque (SMART).** Avant d'investir dans de la RAM ou de tout réinstaller sur un disque déjà présent, ouvre l'utilitaire « Disques » en session live Linux et consulte les données SMART : si le compteur de secteurs réalloués grimpe, le disque est en fin de vie et doit être remplacé sans attendre.

Ces quatre contrôles prennent quinze minutes et transforment une opération qui fait peur en procédure de routine reproductible sur n'importe quel PC familial.

## Trois échelles

1. **L'échelle du bureau (ton matériel).** Tu récupères une machine silencieuse qui démarre en vingt secondes au lieu de trois minutes, et tu comprends concrètement comment elle fonctionne ([Ce qui tue ton ordinateur](/journal/ce-qui-tue-ton-ordinateur/) et [Pourquoi préférer Linux à Windows](/journal/pourquoi-preferer-linux-a-windows/)).
2. **L'échelle du marché (les prix et l'obsolescence).** Les tensions sur la mémoire NAND en 2026 rappellent que le matériel neuf reste exposé aux cycles industriels ; réparer amortit ce choc.
3. **L'échelle matérielle et politique (les ressources).** Multiplier la durée de vie de millions de PC de 5 à 10 ans divise mécaniquement l'extraction minière et les déchets électroniques, exactement comme la mutualisation d'un OS libre à l'échelle des administrations ([Veille : EU OS](/journal/veille-eu-os/)).

## Deux objections tirées de la bibliothèque

La première objection vient de **Georges Friedmann**, dans *Où va le travail humain ?* (1963) : « Mais la machine n'est pas un but, c'est un outil comme la charrue. » Friedmann nuance le pessimisme d'Ellul : la technique n'aliène pas par essence, elle aliène quand l'usager cesse d'en maîtriser le fonctionnement et l'entretien. Changer soi-même son SSD et installer Linux est précisément un acte de réappropriation de l'outil.

La seconde objection vient de **Günther Anders**, dans *Die Antiquiertheit des Menschen* (1956/2002) : la **honte prométhéenne** (*prometheische Scham*) et la logique des *« must-Geräte »* (les appareils qu'il « faut » posséder pour ne pas sortir du rang). Même quand un vieux PC réparé suffit techniquement à 95 % des usages, la pression sociale et l'esthétique du neuf poussent à le remplacer. Il faut être lucide sur cette limite : ce tutoriel règle le problème technique, pas la pression sociale qui rend honteux un ordinateur épais de 2016. Comme le disait Horace (*Satires*, I, 1, 106) : *« Est modus in rebus »* — « Il y a une mesure en toutes choses. »

## À quoi ressemblerait la réussite

La réussite collective dépasserait le bricolage individuel sur trois points :

- **Des ordinateurs portables réellement réparables par défaut** (RAM et SSD non soudés, batterie vissée et non collée, pièces détachées disponibles sept ans minimum).
- **Une séparation légale entre mises à jour de sécurité et nouvelles fonctionnalités.** Un éditeur dominant ne devrait pas pouvoir rendre obsolète un parc de centaines de millions de PC par un relèvement arbitraire de prérequis matériels.
- **Des ateliers de réemploi et d'installation Linux accessibles localement** (médiathèques, recycleries, associations) pour que la bascule ne reste pas réservée à ceux qui savent déjà créer une clé USB bootable.

## Trois tests pour plus tard

Je conserve trois prévisions datées, à relire fin 2027 :

1. **Microsoft prolonge encore le programme de mises à jour étendues de Windows 10 pour les particuliers au-delà du 12 octobre 2027 : 30 %.** Il l'a déjà fait une fois, sous la pression européenne, mais une troisième année coûterait cher.
2. **En décembre 2027, les prix contractuels de la mémoire NAND restent au-dessus de leur niveau de fin 2025 : 60 %.** Les fabricants annoncent une tension jusqu'en 2027.
3. **Le refus de mise à jour d'un PC compatible Windows 10 mais pas Windows 11 reste la règle officielle de Microsoft fin 2027 : 90 %.** Rien n'indique un assouplissement des exigences matérielles.

## Sources

### Bibliothèque personnelle
- Jacques Ellul, *The Technological Society* (*La Technique ou l'Enjeu du siècle*, 1954), autonomie et auto-accroissement technique.
- Georges Friedmann, *Où va le travail humain ?* (1963), appropriation de la machine comme outil.
- Günther Anders, *Die Antiquiertheit des Menschen*, tome 1 (1956/2002), honte prométhéenne et *must-Geräte*.
- Suétone, *Vie d'Auguste*, 25, 4 (*festina lente*) ; Victor Hugo, *Notre-Dame de Paris* (1831, livre III, *tempus edax, homo edacior*) ; Horace, *Satires*, I, 1, 106.

### Sources primaires et web
- ADEME, empreinte carbone d'un ordinateur portable (183 kg CO₂e à la fabrication contre 7,6 kg CO₂e pour l'usage).
- Canalys, estimation de décembre 2023 sur les 240 millions de PC incompatibles avec Windows 11.
- Backblaze, *Are SSDs Really More Reliable Than Hard Drives?* (statistiques de fiabilité annuelle HDD vs SSD).
- Microsoft, programme Windows 10 Consumer ESU étendu au 12 octobre 2027 (Europe/EEE) ; prérequis Windows 11 (TPM 2.0).
- Marché de la mémoire NAND et SSD en 2026 : TrendForce (Q1–Q4 2026) ; The Register ; Tom's Hardware.
- Documentation officielle : Linux Mint (notes de version), Lubuntu, antiX.
