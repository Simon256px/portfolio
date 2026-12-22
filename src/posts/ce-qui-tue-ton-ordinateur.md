---
title: "Ton ordinateur ne meurt pas de vieillesse, il meurt du logiciel"
date: 2026-08-18
category: LOGICIEL LIBRE
excerpt: "Ce n'est pas un simple complot industriel qui met à la casse des millions de PC encore rapides : c'est le couplage entre cybersécurité (TPM 2.0, fin des correctifs, sandboxing) et renouvellement matériel. Chiffres ADEME réconciliés et calcul carbone en France."
---

Un ordinateur portable de 2018 équipé d'un processeur Intel de 7e génération calcule aujourd'hui exactement à la même vitesse qu'à sa sortie d'usine. Son écran affiche les mêmes pixels. Son clavier répond pareil.

Pourtant, sur le papier, il est déjà condamné.

On raconte souvent cette histoire comme un dessin animé manichéen : des fabricants cupides qui ralentiraient volontairement nos machines pour vendre le modèle suivant. C'est trop simple, et c'est surtout incomplet. La réalité est plus coriace, et plus intéressante : **la cybersécurité est devenue le vrai moteur de l'obsolescence matérielle.**

## Le couplage invisible : sécurité réelle, déchet réel

Pourquoi Microsoft a-t-il exclu des centaines de millions de PC parfaitement fonctionnels de Windows 11 ? Officiellement, pour des raisons de sécurité matérielle : exigence d'une puce **TPM 2.0** (stockage matériel des clés de chiffrement), démarrage sécurisé UEFI, et processeurs disposant d'extensions matérielles pour l'isolation mémoire (VBS / HVCI) et les mitigations matérielles contre les failles spéculatives (Spectre, Meltdown).

Il y a là un fait technique qu'il serait malhonnête de balayer d'un revers de main : **le niveau de menace sur Internet en 2026 n'est pas celui de 2015.** Les rançongiciels, les navigateurs exécutant du code complexe dans des bacs à sable (*sandboxes*) isolés et la cryptographie moderne pèsent réellement sur le silicium. Un système d'exploitation qui ne reçoit plus de correctifs de sécurité devient, en quelques mois, une porte ouverte sur le réseau.

Le piège n'est donc pas que la sécurité soit imaginaire. Le piège, c'est le **couplage structurel** : dès qu'un éditeur lie le droit aux correctifs de sécurité à l'achat d'une génération récente de processeur, la sécurité cesse d'être un service de maintenance et devient un **accélérateur de renouvellement matériel**. Et comme les fabricants de PC et de puces vivent de ce renouvellement, personne dans la chaîne industrielle n'a intérêt à découpler les deux.

Les dates de fin de support dessinent ce cliquet avec une précision d'horloger :
- En décembre 2023, le cabinet **Canalys** estimait qu'environ **240 millions de PC** risquaient de finir en déchets électroniques à la fin du support standard de Windows 10 (14 octobre 2025), non pas parce qu'ils étaient en panne, mais parce qu'ils ne passaient pas le filtre matériel de Windows 11.
- Sous pression publique et européenne, Microsoft a ouvert un sursis pour les particuliers (*Extended Security Updates*, ESU) et l'a prolongé jusqu'au **12 octobre 2027** (mise à jour documentaire du 25 juin 2026).
- Mais la cadence ne ralentit pas pour autant : le **13 octobre 2026**, c'est déjà **Windows 11 version 24H2** (Home et Pro) qui est arrivé en fin de support, poussant la bascule vers les moutures suivantes.

*Debemur morti nos nostraque* — « Nous sommes dus à la mort, nous et nos œuvres » (Horace, *Art poétique*, v. 63). Sauf qu'en informatique, la mort arrive rarement par le condensateur grillé : elle arrive par l'arrêt des correctifs de sécurité.

## L'autre cliquet silencieux : navigateurs, sandboxing et obésiciel

Le couplage entre sécurité et matériel ne s'arrête pas à la puce TPM 2.0 de Windows 11. Il agit tous les jours dans ton navigateur web — l'application dans laquelle tu passes 80 % de ton temps.

Un navigateur moderne n'est plus un simple afficheur de documents HTML : c'est un petit système d'exploitation sécurisé. Pour empêcher qu'un site malveillant ne lise l'onglet de ta banque, Chrome, Firefox ou Edge isolent chaque domaine dans un processus séparé (*site isolation* et *sandboxing*), vérifient des certificats cryptographiques lourds, déploient des protections mémoire contre les attaques par canal auxiliaire et préparent les échanges de clés post-quantiques. Ajoute par-dessus des pages web qui pèsent désormais plus de 2 Mo en médiane avec des centaines de kilo-octets de JavaScript, et un ordinateur portable de 2017 équipé de 8 Go de RAM se met à souffler dès que tu ouvres dix onglets.

L'utilisateur conclut naturellement : « Mon PC est vieux, il rame, il est mort. » En réalité, son processeur n'a pas perdu un seul mégahertz. C'est l'empilement de deux phénomènes — une **hausse légitime du coût sécuritaire du web** et une **inflation paresseuse du poids des sites** — qui a fait grimper le plancher matériel exigé pour un usage banal. Quand les deux s'additionnent à la fin des correctifs de l'OS, le remplacement matériel semble inévitable, alors qu'une grande partie du problème se règle en changeant de système, en installant un bloqueur de scripts et en ajoutant une barrette de RAM ou un SSD.

## Le bilan carbone : ce que disent vraiment les chiffres ADEME

Avant de juger si ce cliquet sécuritaire est acceptable, il faut regarder ce que coûte écologiquement un remplacement prématuré.

Deux références officielles de l'**ADEME** circulent en France et méritent d'être posées côte à côte pour éviter toute confusion :
- Dans sa brochure de référence *La face cachée du numérique*, l'ADEME chiffre un ordinateur portable de 2 kg à **600 kg de matières premières** mobilisées, **103 kg de CO₂e** pour la fabrication seule et **156 kg de CO₂e** sur l'ensemble du cycle de vie.
- Dans sa *Base Empreinte* / *Impact CO2* (chiffre que j'utilise dans mon tuto [Cinq ans de plus pour ton PC](/journal/cinq-ans-de-plus-pour-ton-pc/)), un portable standard 15 pouces monte autour de **183 kg de CO₂e** à la fabrication.

L'écart tient au périmètre et à la taille de la machine (écran, carte graphique, batterie), mais la conclusion ne change pas d'un iota : **entre les deux tiers et plus de 80 % de l'empreinte carbone d'un ordinateur portable sont déjà dépensés à l'usine, avant le premier allumage.**

Faisons le calcul complet pour la France en prenant le chiffre le plus prudent (**103 kg CO₂e** à la fabrication) et un portable consommant 35 W en usage actif, 4 heures par jour, 300 jours par an :
- Consommation électrique annuelle : 0,035 kW × 1 200 h = **42 kWh/an**.
- Intensité carbone de l'électricité en France : le **Bilan électrique 2025 de RTE** mesure **19,6 g de CO₂e/kWh** en émissions directes de production (environ **35 g/kWh** en cycle de vie complet ADEME).
- Empreinte d'usage annuelle en France : 42 × 0,035 = **1,47 kg de CO₂e/an**.

Regardons maintenant ce que donne l'amortissement de la fabrication selon la durée de vie :

| Durée de vie du portable | Fabrication amortie (base 103 kg) | Fabrication amortie (base 183 kg) | Usage France (1,47 kg/an) | Total annuel (fourchette ADEME) |
|---|---|---|---|---|
| **3 ans** (renouvellement rapide) | 34,3 kg/an | 61,0 kg/an | 1,5 kg/an | **35,8 à 62,5 kg CO₂e/an** |
| **5 ans** (moyenne actuelle) | 20,6 kg/an | 36,6 kg/an | 1,5 kg/an | **22,1 à 38,1 kg CO₂e/an** |
| **8 ans** (prolongé par logiciel léger) | 12,9 kg/an | 22,9 kg/an | 1,5 kg/an | **14,4 à 24,4 kg CO₂e/an** |
| **10 ans** | 10,3 kg/an | 18,3 kg/an | 1,5 kg/an | **11,8 à 19,8 kg CO₂e/an** |

Et faisons le calcul inverse, celui de la promesse commerciale classique : « le nouveau portable consomme 30 % d'électricité en moins ». Un gain de 30 % sur 1,47 kg CO₂e/an économise **0,44 kg de CO₂e par an**. Pour rembourser les 103 kg de fabrication d'un portable neuf (sans même parler des 183 kg de la Base Empreinte), il faudrait **234 ans** en France — et encore **23 ans** dans un pays à l'électricité dix fois plus carbonée (350 g/kWh). Remplacer un portable qui fonctionne au nom de son efficacité énergétique est une absurdité arithmétique.

## La matrice : qui fixe vraiment la date de mort de ton PC ?

| Cause de remplacement | Réalité matérielle ou logicielle ? | Qui tient le calendrier ? | Peut-on découpler ? |
|---|---|---|---|
| **Fin des correctifs OS** (Windows 10 / TPM 2.0) | Sécurité logicielle couplée au matériel | L'éditeur (Microsoft, Apple) | Oui : Linux maintenu 5–10 ans |
| **Alourdissement des navigateurs & web** | Sandboxing + obésiciel web | Éditeurs de navigateurs + sites | Partiellement : bloqueur, OS léger |
| **Batterie dégradée / disque dur lent** | Usure physique réelle | Le fabricant (colle vs vis) | Oui si remplaçable (SSD + batterie) |
| **Panne carte mère / écran** | Défaillance matérielle vraie | Hasard + qualité de conception | Rarement rentable après 7–8 ans |

Sur les quatre lignes, seule la dernière est une vraie mort de vieillesse. Les deux premières sont des décisions logicielles, et la première — la fin des mises à jour de sécurité — est celle qui déclenche la casse de masse.

## L'objection solide : Charles Babbage et la vraie limite du maintien

Dans ma bibliothèque, l'objection la plus sérieuse à l'allongement indéfini du matériel vient de **Charles Babbage**, dans *On the Economy of Machinery and Manufactures* (1832, chap. 19). Babbage montre que dans une manufacture, garder une vieille machine plus lente ou plus énergivore peut coûter plus cher — en heures perdues, en énergie et en défauts — que de la remplacer par une génération supérieure.

Transposée à l'informatique de 2026, l'objection de Babbage a deux vrais domaines de validité :
1. **Les machines fixes énergivores allumées en continu** (un vieux serveur ou une tour de 2012 qui tire 150 W au repos sur un réseau carboné) ou les postes de calcul intensif (IA locale, rendu vidéo) où le temps gagné compte réellement.
2. **La sécurité en entreprise critique** : un hôpital ou une administration ne peut pas laisser tourner des machines sans isolation matérielle moderne face à des attaquants professionnels sans augmenter son exposition.

Mais pour l'usage majoritaire d'un ordinateur portable personnel en Europe (écrire, naviguer, gérer ses papiers, coder, regarder des vidéos), l'argument de Babbage tombe à plat : un portable de 2018 consomme déjà peu, l'électricité française est bas carbone, et un noyau Linux à jour offre les correctifs de sécurité sans exiger de puce TPM 2.0 propriétaire. La sécurité ne justifie pas de jeter la machine ; elle justifie seulement de ne plus faire tourner un système abandonné dessus.

## Trois leviers pour casser le couplage

Pour que la cybersécurité cesse d'être une machine à produire des déchets électroniques, il faut agir à trois niveaux :

1. **À l'échelle de ton bureau (immédiat) :** découpler le matériel de l'éditeur. Quand Windows arrête le suivi de sécurité d'une machine saine, installer une distribution Linux maintenue à long terme (Debian, Ubuntu LTS, Linux Mint) et remplacer un vieux disque mécanique par un SSD prolonge la machine de quatre à cinq ans en toute sécurité. Le pas-à-pas complet est dans [Cinq ans de plus pour ton PC](/journal/cinq-ans-de-plus-pour-ton-pc/).
2. **À l'échelle de l'achat :** privilégier les machines réparables (RAM et SSD non soudés, batterie vissée, pilotes Linux propres — gamme professionnelle d'occasion ThinkPad/Latitude ou machines modulaires type Framework).
3. **À l'échelle européenne (la loi) :** le règlement écoconception **(UE) 2023/1670**, entré en application en juin 2025, impose au moins cinq ans de mises à jour logicielles aux **smartphones et tablettes**, mais laisse toujours les **ordinateurs portables** hors de son champ contraignant. Tant que la loi n'impose pas dix ans de correctifs de sécurité — ou la libération des pilotes et du micrologiciel à la fin du support commercial —, le fabricant encaissera la vente de remplacement sans jamais payer le coût écologique du déchet (voir aussi [Climat : une chute si lente qu'on l'oublie](/journal/climat-une-chute-si-lente-qu-on-l-oublie/)).

Sénèque écrivait (*De brevitate vitae*, I, 3) : *« Non exiguum temporis habemus, sed multum perdidimus »* — « Nous n'avons pas peu de temps, mais nous en perdons beaucoup. » Nos ordinateurs n'ont pas une vie courte : nous acceptons que leur calendrier de sécurité leur en coupe la moitié.

## Ce que ce calcul ne dit pas (et à quoi ressemblerait la réussite)

Deux nuances honnêtes sur les chiffres ci-dessus :
- **La fourchette ADEME (103 à 183 kg CO₂e à la fabrication)** recouvre des machines très différentes : un ultrabook sobre de 13 pouces n'a pas la même empreinte qu'une station de travail de 16 pouces avec carte graphique dédiée. L'ordre de grandeur — l'écrasante majorité de la facture payée à l'usine — reste intact dans tous les cas.
- **L'usage électrique compte davantage hors de France** : dans un pays où l'électricité est produite au charbon ou au gaz (350 à 500 g CO₂e/kWh), la part d'usage grimpe à 15–20 kg CO₂e/an, mais le remboursement carbone d'un portable neuf reste malgré tout supérieur à vingt ans.

À quoi ressemblerait une vraie sortie de ce piège ? À un **découplage légal et technique entre sécurité et achat neuf** : dix ans de correctifs de sécurité obligatoires sur tout ordinateur vendu en Europe (ou libération du micrologiciel et des pilotes dès l'arrêt du support commercial), des composants d'usure (batterie, SSD, RAM) vissés et remplaçables sans colle, et une mention lisible de la durée de support logiciel directement sur l'étiquette de vente.

## Trois tests pour plus tard

Je conserve mes trois prévisions, à relire fin 2027 :

1. **Microsoft n'ouvre pas de nouvelle année gratuite de mises à jour de sécurité de Windows 10 pour les particuliers après le 12 octobre 2027 : 75 %.** Le programme a déjà été repoussé une fois, sous pression ; une deuxième fois reste possible, mais Microsoft n'a rien annoncé au-delà.
2. **La part de Linux sur les ordinateurs de bureau dans le monde, selon Statcounter, dépasse 5 % en décembre 2027 : 55 %.** Le mouvement existe, mais la série reste trop instable pour en être sûr.
3. **Un texte européen ou français impose une durée minimale de mises à jour logicielles aux ordinateurs portables avant le 31 décembre 2027 : 15 %.** Rien n'est en cours d'adoption à ma connaissance.

## Sources

- **Bibliothèque personnelle :** Charles Babbage, *On the Economy of Machinery and Manufactures* (1832), chap. 19.
- **ADEME :** *La face cachée du numérique. Les clés pour agir* (103 kg CO₂e fabrication / 156 kg cycle de vie, 600 kg de matières premières pour un portable de 2 kg) ; *Base Empreinte* / *Impact CO2* (~183 kg CO₂e fabrication pour un portable 15 pouces).
- **RTE :** *Bilan électrique 2025* (19,6 g CO₂e/kWh en émissions directes de production en France).
- **Microsoft :** documentation officielle sur la fin du support de Windows 10, prolongation ESU particuliers jusqu'au 12 octobre 2027 (mise à jour du 25 juin 2026) et fin de support de Windows 11 24H2 Home/Pro au 13 octobre 2026 (`support.microsoft.com`).
- **Canalys :** estimation du 21 décembre 2023 (240 millions de PC exposés à la fin de support Windows 10).
- **Commission européenne :** règlement (UE) 2023/1670 sur l'écoconception des smartphones et tablettes (application juin 2025).
- **Citations classiques :** Horace, *Art poétique*, v. 63 ; Sénèque, *De brevitate vitae*, I, 3.
