---
title: "Ton mot de passe : 4 heures ou 12 000 ans, et tu n'y es pour rien"
date: 2026-09-01
category: SÉCURITÉ
excerpt: "Un mot de passe aléatoire de huit caractères tombe en 4,6 heures en MD5 et tient plus de 12 000 ans en bcrypt sur la même carte graphique : facteur 23 millions. Ce qui décide de ta sécurité n'est pas le nombre de majuscules que tu tapes, mais l'architecture côté serveur que tu ne peux pas voir."
---

On te raconte une histoire confortable depuis vingt ans : si ton compte est piraté, c'est que ton mot de passe était trop faible. Ajoute une majuscule, un chiffre, un point d'exclamation, change-le tous les quatre-vingt-dix jours, et tu seras en sécurité.

C'est faux, et les mathématiques du matériel de 2026 le montrent en trois lignes.

Prends un mot de passe parfaitement aléatoire de **huit caractères** tirés parmi les 95 symboles imprimables d'un clavier (minuscules, majuscules, chiffres, ponctuation). Il existe $95^8 \approx 6,63 \times 10^{15}$ combinaisons possibles. En moyenne, un attaquant qui teste toutes les combinaisons par force brute tombe dessus à la moitié de l'espace, soit $3,32 \times 10^{15}$ essais.

Maintenant, regarde ce qui se passe quand la base de données du site fuit et que l'attaquant lance le calcul hors ligne sur une seule carte graphique grand public haut de gamme (une **RTX 5090**) :

- Si le site a stocké ton mot de passe avec une fonction de hachage rapide et obsolète comme **MD5** (~200 milliards de hachages par seconde sur une RTX 5090), le calcul prend **4,6 heures**. Sur un parc loué de 16 cartes, il tombe en **17 minutes**.
- Si le site a stocké *exactement le même mot de passe* avec une fonction lente conçue pour résister à la force brute comme **bcrypt à coût 10** — mesuré par **Hive Systems** dans son tableau 2026 à **138 675 hachages par seconde** sur un parc cloud de 16× RTX 5090 (soit ~8 667 hachages/s par carte) — une seule RTX 5090 met **environ 12 100 ans** en moyenne. Même le parc de 16 cartes met **758 ans** en moyenne (plus de 1 500 ans pour tout parcourir).

Même mot de passe. Même carte graphique. Facteur **23 millions** (entre 23 et 25 millions selon le pilote et la variante de MD5).

Et au moment où tu crées ton compte, **tu n'as aucun moyen de savoir** si le site derrière le formulaire utilise MD5, SHA-256 sans sel, bcrypt coût 10 ou Argon2id.

## Le modèle : caractéristique de travail et équivocation (Claude Shannon)

Pour sortir des slogans d'hygiène numérique, j'emprunte le modèle fondateur de **Claude Shannon** dans *Communication Theory of Secrecy Systems* (1949).

Shannon distingue deux grandeurs que tout le monde confond :

1. La **sécurité théorique**, mesurée par l'**équivocation** (*equivocation*) : à quel point l'adversaire reste incertain du secret s'il dispose d'un temps de calcul illimité. C'est ici que joue l'entropie de ton mot de passe ($95^8$, $95^{12}$, etc.).
2. La **sécurité pratique**, mesurée par la **caractéristique de travail** (*work characteristic*, ou *work factor*, notée $W(N)$) : la quantité réelle de travail — heures de calcul, électricité, coût matériel — que l'adversaire doit dépenser pour retrouver la clé.

La leçon de Shannon est implacable : **l'entropie que tu fournis ne vaut rien sans le *work factor* que le système impose à l'attaquant**. Un mot de passe de huit caractères a exactement la même équivocation dans les deux cas ; c'est le *work factor* du serveur — invisible pour toi — qui transforme 4,6 heures en 12 100 ans.

Mais le modèle de Shannon éclaire aussi une seconde faille, encore plus grave : **un attaquant n'attaque jamais un *work factor* élevé s'il peut le contourner**. S'il récupère ton mot de passe en clair dans une fuite ailleurs et le rejoue automatiquement sur mille autres sites (*credential stuffing*), le *work factor* cryptographique tombe à zéro.

### Où le modèle s'arrête

Le cadre de Shannon est mathématique. Il modélise un adversaire rationnel qui casse un chiffrement ou un hachage sur un canal bien défini.

Il ne modélise pas l'économie des éditeurs de logiciels, ni le droit, ni la psychologie humaine. Il ne dit pas pourquoi des entreprises stockent encore des mots de passe mal protégés en 2026 malgré des normes publiées depuis vingt ans, ni pourquoi les utilisateurs continuent de réutiliser le même mot de passe sur quinze sites. Pour comprendre cela, il faut sortir de la cryptographie et regarder le budget réel des attaquants et des défenseurs.

## Une méthode : le budget de calcul d'un attaquant en 2026

Au lieu de juger un mot de passe à sa « complexité visuelle », on peut classer les attaques réelles selon ce qu'elles coûtent réellement à l'adversaire en 2026.

| Scénario d'attaque | Hypothèse matérielle / méthode (2026) | Temps / coût pour 8 caractères aléatoires | Qui contrôle le paramètre ? |
|---|---|---|---|
| **1. Force brute hors ligne (MD5)** | 1× RTX 5090 (~200 GH/s) / 16× RTX 5090 | **4,6 heures** (17 min sur 16 cartes) | **Le serveur** (choix du hachage) |
| **2. Force brute hors ligne (bcrypt coût 10)** | 1× RTX 5090 (~8 667 H/s) / 16× RTX 5090 (Hive Systems 2026 : 138 675 H/s) | **~12 100 ans** (758 ans sur 16 cartes) | **Le serveur** (choix du hachage) |
| **3. Attaque en ligne sur formulaire** | Limitation d'essais (*rate limiting*) + MFA | Bloqué après 5 à 100 essais | **Le serveur** |
| **4. *Credential stuffing* (mot de passe réutilisé)** | Rejeu d'une fuite antérieure (cas 23andMe) | **Quasi nul** (millisecondes) | **L'utilisateur ET le serveur** (absence de MFA / détection) |

Regarde la colonne de droite. Dans trois scénarios sur quatre, **tu ne contrôles presque rien**. Même dans le quatrième — le *credential stuffing* — le serveur joue un rôle décisif.

Le cas **23andMe** en donne la preuve chiffrée. En 2023, des attaquants ont accédé par *credential stuffing* à environ **14 000 comptes** utilisateurs (0,1 % de la base) qui avaient réutilisé des mots de passe compromis ailleurs. Mais à cause d'une fonctionnalité de partage de profils génétiques (*DNA Relatives*) activée par défaut et insuffisamment cloisonnée, ces 14 000 comptes ont permis d'aspirer les données de **6,9 millions de personnes** — un multiplicateur de **×493** entre la faute initiale de quelques utilisateurs et le nombre de victimes finales.

Faisons le calcul économique de la sanction. En juin 2025, le régulateur britannique (ICO) a condamné 23andMe à une amende de **2,31 millions de livres sterling**. Rapporté à 6,9 millions de victimes mondiales, cela représente **0,33 livre par dossier génétique**. En juillet 2026, un accord avec 42 États américains dans le cadre de la procédure de faillite a porté le règlement américain à **18 millions de dollars** — soit **2,61 dollars par victime**. Même cumulées, ces sanctions restent bien inférieures au coût d'une refonte sécuritaire précoce pour beaucoup d'éditeurs.

## Les vrais chiffres du risque : Verizon DBIR 2026

Que disent les données de terrain sur la manière dont les systèmes tombent réellement ?

Le **Data Breach Investigations Report (DBIR) 2026** de Verizon, publié en mai 2026 sur plus de **22 000 brèches confirmées** dans 145 pays, confirme que la force brute cryptographique sur ton mot de passe est marginale dans le monde réel. Les principaux vecteurs d'accès initial mesurés par Verizon en 2026 sont :

- **L'exploitation de vulnérabilités logicielles non corrigées : 31 %** (en forte hausse par rapport aux 20 % de 2025, désormais premier vecteur unique).
- **Le phishing : 16 %.**
- **L'abus d'identifiants (*credential abuse*) : 13 %** — Verizon précise que ce chiffre aurait été de **16 %** à périmètre constant avant la création d'une catégorie séparée pour le *pretexting* (6 %).
- Au total, l'**élément humain** intervient dans **62 %** des brèches (contre 60 % en 2025).

Tu vois le décalage complet entre le discours public et la réalité statistique. On passe des années à t'apprendre à mettre un « @ » dans ton mot de passe, alors que près d'un tiers des intrusions passent par un logiciel serveur que l'éditeur n'a pas mis à jour, et qu'un autre tiers passe par des identifiants volés ou hameçonnés qu'aucune majuscule n'arrête.

*Nemo dat quod non habet*, écrivait le juriste romain Ulpien (*Digeste*, 50, 17, 54) : « Nul ne peut donner ce qu'il n'a pas. » Tu ne peux pas donner à un service la sécurité d'architecture qu'il n'a pas construite.

## Longueur contre complexité : ce que disent le NIST et la CNIL

Même les régulateurs ont fini par enterrer les vieilles règles absurdes.

En **juillet 2025**, le NIST américain a publié la révision **SP 800-63B-4** de ses recommandations d'authentification. Elle interdit explicitement d'imposer des règles de composition arbitraires (obliger une majuscule + un chiffre + un caractère spécial) et interdit d'imposer des rotations périodiques sans signe de compromission — parce que ces règles poussent les humains à créer des motifs prévisibles (« Printemps2026! »). Le NIST exige en revanche la vérification contre les listes de mots de passe déjà compromis, la **longueur** (minimum 8 caractères, 15 recommandés quand le mot de passe est le seul facteur), et le stockage avec une fonction de dérivation lente et salée (PBKDF2, bcrypt, scrypt ou Argon2id). En France, la **CNIL** dit l'essentiel de la même chose depuis sa délibération n° 2022-100 du 21 juillet 2022.

Pourquoi la longueur bat-elle toujours la complexité ? Un mot de passe de 8 caractères avec majuscules et symboles ($95^8$) est pénible à retenir et ne pèse que ~52 bits d'entropie. Une phrase de quatre mots aléatoires en minuscules tirés d'un dictionnaire de 7 776 mots (méthode Diceware) fait ~25 caractères faciles à taper et dépasse $7\,776^4 \approx 3,66 \times 10^{15}$ combinaisons — et avec cinq mots, on monte à $2,84 \times 10^{19}$, soit plus de **quatre mille fois plus** que les 8 caractères complexes.

## L'objection la plus forte : Jacques Ellul et l'illusion techniciste

On pourrait croire qu'il suffit de généraliser Argon2id et les *passkeys* pour clore le dossier. C'est ici qu'il faut écouter **Jacques Ellul** dans *The Technological Society* (1954).

Ellul montre que notre réflexe moderne est de croire qu'à chaque faille d'un système technique répond une couche technique supérieure — en oubliant que la technique est portée par des organisations qui optimisent d'abord leur vitesse, leur croissance et leur coût. Si un éditeur gagne six mois de mise sur le marché en bâclant son authentification et risque, au pire, une amende de 0,33 livre par victime trois ans plus tard, la norme Argon2id existe sur le papier mais reste ignorée dans le code en production.

L'objection d'Ellul est redoutable parce qu'elle évite le piège du *caveat emptor* (« Que l'acheteur soit vigilant », vieille maxime du droit romain et de la *common law*). Faire porter la charge de la vigilance sur le consommateur arrange parfaitement les éditeurs : cela transforme un défaut industriel en faute morale individuelle. On retrouve ici la même structure de responsabilité diluée que dans [Tout le monde a raison, et personne n'est en charge du total](/journal/personne-n-est-en-charge-du-total/) et les absurdités de parcours décrites dans [Trois personnes pour changer un mail](/journal/trois-personnes-pour-changer-un-mail/).

On retourne même le vieil adage du droit romain (*Digeste*, 22, 6, 9) : *Ignorantia juris non excusat* (« Nul n'est censé ignorer la loi »). Aujourd'hui, on exige de l'utilisateur qu'il connaisse la cryptographie, pendant qu'on tolère que des éditeurs ignorent les recommandations de la CNIL jusqu'au jour de la fuite.

## Trois échelles : ce qui dépend de toi, et ce qui n'en dépend pas

Pour savoir où mettre ton énergie sans te mentir, sépare les trois échelles :

- **À ton échelle (utilisateur) :** tu ne peux pas corriger le hachage d'un site, mais tu peux supprimer le seul vecteur que tu contrôles — la réutilisation. Un **gestionnaire de mots de passe** générant une chaîne unique et longue par service (16 caractères aléatoires ou plus), couplé à une **authentification multifacteur (MFA)** par application ou clé matérielle (plutôt que par SMS), coupe court au *credential stuffing*. Pour le reste de ta surface d'exposition numérique, voir aussi [Ce qui protège vraiment du pistage](/journal/ce-qui-protege-vraiment-du-pistage/) et [VPN expliqué en 5 minutes](/journal/vpn-explique-5-minutes/).
- **À l'échelle de l'éditeur (architecture) :** hachage lent et salé (Argon2id ou bcrypt à coût suffisant), limitation stricte des essais en ligne, blocage des mots de passe présents dans les fuites connues, cloisonnement des données pour qu'un compte compromis n'expose pas 493 voisins.
- **À l'échelle réglementaire et économique :** tant que les amendes restent symboliques au regard du chiffre d'affaires et qu'aucune transparence n'est exigée sur l'architecture de stockage, la sécurité restera un centre de coût que les entreprises compressent.

## À quoi ressemblerait la réussite

On saurait que la sécurité des mots de passe est sortie du théâtre de la culpabilisation individuelle si trois conditions étaient réunies :

1. **Responsabilité stricte sur le stockage non conforme.** Tout éditeur victime d'une fuite avec mots de passe en clair ou hachage rapide non salé (MD5, SHA-1) encourrait une sanction proportionnelle au nombre de comptes exposés, sans avoir à prouver d'autre négligence.
2. **Activation par défaut du MFA ou des *passkeys* sur tout service manipulant des données sensibles** (santé, banque, impôts, messagerie principale), sans dépendre de la vigilance de l'utilisateur.
3. **Fin officielle des règles contre-productives.** Disparition complète des formulaires qui plafonnent la longueur à 12 caractères, refusent les espaces ou forcent le changement tous les 90 jours — en contradiction directe avec le NIST SP 800-63B-4 et la CNIL.

## Trois tests pour plus tard

Je conserve mes trois prévisions datées, à relire fin 2027 :

1. Le DBIR 2027 de Verizon classe l'abus d'identifiants sous 20 % des vecteurs d'accès initial : **70 %.** (Il était à 13 % dans l'édition 2026 avec la nouvelle méthode de classement.)
2. Le tableau 2027 de Hive Systems garde bcrypt à coût 10 comme hypothèse de stockage : **70 %.** (C'est l'hypothèse des éditions 2025 et 2026.)
3. D'ici fin 2027, la CNIL publie au moins une sanction qui reproche explicitement un stockage de mots de passe non conforme (en clair ou avec une fonction de hachage inadaptée) : **75 %.**

## Sources

- **Bibliothèque personnelle :** Claude E. Shannon, « Communication Theory of Secrecy Systems », *Bell System Technical Journal*, vol. 28, n° 4, octobre 1949 ; Jacques Ellul, *The Technological Society* (1954).
- **Textes latins :** Ulpien, *Digeste*, 50, 17, 54 (*Nemo dat quod non habet*) ; *Digeste*, 22, 6, 9 (*Ignorantia juris non excusat*) ; maxime juridique *Caveat emptor*.
- **Sources primaires vérifiées (au 22 décembre 2026) :**
  - Hive Systems, *The 2026 Password Table: Are Your Passwords in the Green?*, 2026 (parc cloud de 16× RTX 5090 mesuré à 138 675 hachages/s en bcrypt coût 10).
  - Verizon, *2026 Data Breach Investigations Report (DBIR)*, mai 2026 (> 22 000 brèches confirmées dans 145 pays ; exploitation de vulnérabilités 31 %, phishing 16 %, abus d'identifiants 13 % ou 16 % avant séparation du *pretexting* à 6 %, élément humain 62 %).
  - Affaire 23andMe : ICO (Information Commissioner's Office, Royaume-Uni), amende de 2,31 M£ (juin 2025) ; accord avec 42 États américains de 18 M$ (juillet 2026) ; 14 000 comptes compromis par *credential stuffing* ayant exposé 6,9 millions d'utilisateurs.
  - NIST, *SP 800-63B-4: Digital Identity Guidelines — Authentication and Authenticator Management*, juillet 2025.
  - CNIL, délibération n° 2022-100 du 21 juillet 2022 portant adoption d'une recommandation relative aux mots de passe.
