---
title: "14 % des profs utilisent l'IA : le retard n'est pas l'outil"
date: 2026-10-06
category: "RÉFLEXION"
excerpt: "La France a déjà MIA Seconde et une IA d'État souveraine, mais 9 % de ses profs ont été formés à l'IA contre 38 % dans l'OCDE. Relu avec la zone proximale de développement de Vygotsky et l'étude turque de Bastani et al. (PNAS, 2025), le vrai problème n'est pas d'équiper l'école : c'est d'éviter que la machine ne fasse l'effort à la place de l'élève."
---

14 %.

C'est la part des enseignants français qui déclarent avoir utilisé l'intelligence artificielle dans leur travail, selon l'enquête internationale TALIS 2024 de l'OCDE. La moyenne des pays de l'OCDE s'établit à **36 %**, et l'éventail va de **75 %** aux Émirats arabes unis et à Singapour jusqu'à **14 %** en France — tout en bas du classement (OCDE, *Results from TALIS 2024* ; *Café pédagogique* ; Internationale de l'Éducation).

Le réflexe immédiat consiste à accuser les enseignants français de conservatisme, ou l'État français de manquer d'outils. Les deux diagnostics sont faux.

Les outils existent déjà, certains sont publics et gratuits. La France dispose de **MIA Seconde** — un outil adaptatif gratuit en mathématiques et en français déployé pour tous les élèves de seconde — et d'un **Assistant IA souverain de l'État** construit autour du modèle Albert et de Mistral AI (Vie publique, *Acteurs publics*, documentation Albert).

Ce qui manque n'est pas le logiciel. C'est le passage à l'échelle humaine : selon la même enquête TALIS 2024, seulement **9 %** des enseignants français ont reçu une formation à l'IA, contre **38 %** en moyenne dans l'OCDE. Un écart de un à quatre.

Le débat qu'il faut ouvrir maintenant n'est pas « pour ou contre l'IA à l'école ». Les élèves l'utilisent déjà chez eux, avec ou sans l'autorisation du ministère. La vraie question est : **qui apprend à s'en servir pour progresser, et qui s'en sert pour ne plus rien apprendre ?**

## Ce que l'IA fait vraiment à l'apprentissage : +48 % pendant l'exercice, −17 % à l'examen

Avant de distribuer des abonnements ou d'interdire les devoirs, il faut regarder ce que mesurent les expériences contrôlées.

En 2025, Hamsa Bastani et ses collègues (Wharton / Université de Pennsylvanie) ont publié dans *PNAS* (*Proceedings of the National Academy of Sciences*, 2025) une expérience randomisée menée auprès de près de mille lycéens en mathématiques en Turquie. Les élèves étaient répartis en trois groupes : un groupe témoin sans IA, un groupe disposant d'un accès libre à GPT-4 (« GPT Base »), et un groupe disposant d'une version bridée en mode tuteur socratique qui donne des indices sans jamais livrer la réponse finale (« GPT Tutor »).

Les résultats sont sans appel :
- Pendant les séances d'entraînement, les élèves avec **GPT Base** réussissent **+48 %** mieux les exercices que le groupe témoin ; ceux avec **GPT Tutor** réussissent **+127 %** mieux.
- Mais le jour de **l'examen sans IA**, les élèves qui s'étaient entraînés avec **GPT Base** obtiennent des résultats inférieurs de **−17 %** au groupe témoin. Ils avaient utilisé l'outil comme une béquille, et dès qu'on leur a retiré la béquille, ils avaient *moins* appris que s'ils n'avaient eu aucun outil.
- Les élèves du groupe **GPT Tutor**, eux, ne subissent pas cette chute : leurs résultats à l'examen sans IA restent au niveau du groupe témoin, sans dégradation.

Autre donnée cruciale : la qualité du modèle change tout. Le *Pedagogy Benchmark* (arXiv 2506.18710, 2025), qui évalue la capacité pédagogique réelle de 97 modèles de langage face à des erreurs d'élèves, mesure des scores allant de **28 % à 89 %**. L'écart entre un modèle de pointe bien réglé en tuteur et un modèle moyen n'est pas un détail d'ingénieur : c'est la différence entre un outil qui repère *pourquoi* un élève se trompe sur une fraction et un perroquet qui récite le corrigé.

J'ai décrit dans [« 1 069 mots »](/journal/1069-mots/) et dans [« Les adultes n'existent pas, et l'IA non plus »](/journal/les-adultes-n-existent-pas-et-l-ia-non-plus/) le même piège à l'âge adulte : dès qu'une machine rédige ou résout à ta place, tu confonds la fluidité du résultat avec ta propre maîtrise. Comme le rappelle la maxime médicale latine *« primum non nocere »* — « d'abord, ne pas nuire » (tradition hippocratique latine, reprise par Georges Canguilhem dans ses *Études d'histoire et de philosophie des sciences*) —, une IA grand public lâchée sans garde-fou dans un lycée fait reculer les élèves qu'elle devait aider.

## Le modèle : la Zone Proximale de Développement chez Lev Vygotsky

Pour comprendre pourquoi « GPT Base » détruit l'apprentissage alors qu'un tuteur guidé peut le soutenir, je m'appuie sur le concept forgé par le psychologue russe Lev Vygotsky dans *Pensée et Langage* (*Thought and Language*, 1934).

Vygotsky observe qu'évaluer un élève uniquement sur ce qu'il réussit seul manque l'essentiel du développement. Entre ce que l'élève sait déjà faire sans aide (où il s'ennuie et ne progresse pas) et ce qu'il ne peut pas faire même aidé (où il décroche), il existe une bande étroite qu'il appelle la **Zone Proximale de Développement (ZPD)** :

> « L'écart entre l'âge mental réel d'un enfant et le niveau qu'il atteint dans la résolution de problèmes avec assistance indique sa zone proximale de développement. »
> — Lev Vygotsky, *Thought and Language* (1934, éd. 1972)

Dans ce modèle, apprendre exige deux conditions simultanées :
1. **Un médiateur compétent** qui ajuste l'aide au millimètre — assez pour que l'élève ne reste pas bloqué, pas assez pour faire le travail à sa place ;
2. **Un retrait progressif de l'échafaudage** : ce que l'élève fait aujourd'hui avec aide, il doit pouvoir le faire seul demain, à mains nues.

Relis l'expérience turque de Bastani et al. avec la grille de Vygotsky : **GPT Base court-circuite la ZPD.** Il supprime la friction cognitive en donnant directement la solution, si bien que l'échafaudage ne se retire jamais et le muscle ne se construit pas. À l'inverse, un tuteur bien réglé, encadré par un professeur formé qui sait concevoir des épreuves sans écran, peut élargir la ZPD d'une classe entière de 34 élèves où le professeur n'a physiquement pas le temps de passer cinq minutes à côté de chaque table.

Le poète Virgile avait déjà formulé la loi de cet effort irréductible dans les *Géorgiques* (I, 145-146) : *« labor omnia vincit improbus »* — « un travail opiniâtre vient à bout de tout ». Si l'outil efface le *labor*, il efface l'apprentissage.

### Où le modèle s'arrête

Le cadre de Vygotsky éclaire la mécanique cognitive de l'élève, mais il a deux limites majeures face à l'école française de 2026.

Première limite : Vygotsky suppose un médiateur disponible et formé. Or l'Éducation nationale peine déjà à mettre un professeur devant chaque classe : à la session **2026 du CAPES externe**, **446 postes** sont restés vacants, dont **240 en mathématiques** — soit **17 %** des postes ouverts dans la discipline — malgré la réforme permettant de passer le concours dès la licence 3 (SNES-FSU, statistiques officielles 2026). On ne règle pas une pénurie humaine de professeurs de maths en les remplaçant par un chatbot.

Deuxième limite : Vygotsky ne dit rien de l'économie politique des outils numériques. Les éditeurs privés ont intérêt à vendre des assistants qui flattent l'utilisateur par des réponses immédiates, pas des tuteurs exigeants qui obligent l'élève à transpirer.

## L'objection de la bibliothèque : Cathy O'Neil et Evgeny Morozov

Deux livres de ma bibliothèque mettent en garde contre l'enthousiasme technocratique autour de « l'IA à l'école ».

La première objection vient de Cathy O'Neil dans *Weapons of Math Destruction* (2016). O'Neil analyse les algorithmes déployés à grande échelle dans l'éducation américaine — notamment les modèles de notation automatique des enseignants — et montre qu'ils réunissent trois traits destructeurs : **« opacité, échelle et nocivité »**. Quand un ministère déploie un outil algorithmique national sans évaluation indépendante, sans transparence sur ses biais et sans contrôle des enseignants, il aggrave les inégalités qu'il prétend corriger. Et c'est précisément le point noir actuel de **MIA Seconde** en France : l'outil est généralisé, mais aucune évaluation publique avec groupe de comparaison n'a encore démontré son effet réel sur le niveau des élèves.

La seconde objection vient d'Evgeny Morozov dans *To Save Everything, Click Here* (2013). Morozov nomme **« solutionnisme technologique »** la manie de répondre à des crises institutionnelles profondes (classes surchargées, métiers mal payés, formation continue indigente) par une application brillante qui évite de payer le coût politique et budgétaire des vraies réformes.

Les deux objections touchent juste. Elles ne disent pas qu'il faut bannir l'IA de l'école — les élèves des familles favorisées, eux, s'en servent déjà avec des tuteurs privés ou des parents qui savent prompter. Elles disent qu'un déploiement **sans formation des professeurs et sans évaluation indépendante** sera soit inutile, soit nuisible. *« Festina lente »* — « hâte-toi lentement » (devise attribuée à Auguste par Suétone, *Vie d'Auguste*, 25, 4).

## Matrice : quatre usages de l'IA face à la ZPD

Toutes les utilisations de l'IA à l'école ne se valent pas. Voici ce que donne leur passage au crible de la Zone Proximale de Développement :

| Usage de l'IA | Ce qui arrive à la ZPD | Effet mesuré sur l'apprentissage | Effet sur l'écart social | Condition pour que ça marche |
| --- | --- | --- | --- | --- |
| **1. Réponse directe (ChatGPT libre à la maison)** | **Court-circuitée** : la machine fait l'effort à la place de l'élève. | +48 % en exercice, **−17 % à l'examen** (Bastani et al., *PNAS* 2025). | **Aggrave l'écart** : seuls les élèves encadrés chez eux apprennent à vérifier et résister. | Aucune en libre accès non guidé : c'est le pire scénario. |
| **2. Tuteur socratique bridé (indices sans réponse)** | **Soutenue** : l'élève reste obligé de formuler chaque étape. | Maintien du niveau à l'examen sans chute ; gains forts si couplé au prof (études tutorat NBER 2020, VoxDev Nigeria). | **Réduit l'écart** si l'outil est public, gratuit et utilisé en classe accompagnée. | Modèle de haut niveau pédagogique (haut du *Pedagogy Benchmark*) + évaluation publique. |
| **3. Préparation et différenciation par le prof** | **Élargie** : le prof adapte un exercice à trois niveaux en dix minutes. | Gain de temps de préparation et retours plus fréquents aux élèves. | **Positif** si le temps gagné sert au suivi individuel des élèves en difficulté. | **Formation réelle des professeurs** (passer de 9 % à une majorité). |
| **4. Suppression des devoirs par peur de la triche** | **Réduite** : moins de pratique autonome, moins de mémorisation. | Baisse de l'entraînement écrit ; 49 % des profs estoniens ont déjà modifié leurs devoirs (étude juil. 2024). | **Très négatif** : les familles aisées compensent avec des cours privés. | Ne pas supprimer : basculer vers l'**examen à mains nues** en classe. |

Notons aussi le piège des « détails séduisants » documenté par la psychologie cognitive (Daniel Willingham ; méta-analyse de 58 études sur plus de 7 500 élèves) : rendre un cours ludique ou spectaculaire avec des images générées ne fait pas mieux apprendre si le décor distrait du cœur du concept. C'est la même leçon d'attention que j'ai développée dans [« Le nom de l'oiseau n'aveugle pas l'enfant : c'est l'écran »](/journal/le-nom-de-l-oiseau/). Et sur le terrain professionnel, la veille *l0g* (mise en ligne le 30 octobre 2026, *IA et apprentissage des juniors*) observe exactement la même fracture dans les entreprises : les juniors qui délèguent tout à l'IA plafonnent plus vite parce qu'ils sautent les marches qui construisaient leur jugement.

## Calcul personnel : combien coûterait vraiment la formation des enseignants ?

On entend souvent que former tous les professeurs français à l'IA coûterait trop cher ou prendrait dix ans. Faisons le calcul de coin de table avec les ordres de grandeur publics.

La France compte environ **850 000 enseignants** (premier et second degrés, public et privé sous contrat). Supposons qu'on offre à chacun une formation sérieuse, pratique, disciplinaire — **12 heures** (deux journées complètes, prises hors temps de cours ou remplacées, et **rémunérées** à hauteur d'environ **50 € brut chargé de l'heure**, soit 600 € par enseignant, encadrement et plateforme compris) :

- **850 000 enseignants × 600 € = 510 millions d'euros** (environ **0,51 milliard d'euros** en coût total unique, étalé sur deux ans, soit **255 millions d'euros par an**).

Rapporte ce chiffre aux masses financières existantes :
- Le budget annuel du ministère de l'Éducation nationale avoisine **64 milliards d'euros** : 255 millions par an représentent **0,4 %** du budget du ministère.
- La dépense intérieure d'éducation (DIE, DEPP) atteint **197,1 milliards d'euros** : la formation nationale de tous les enseignants pèse **0,13 %** de l'effort éducatif annuel.

Même si l'on doublait le volume à **24 heures** par enseignant (un milliard sur deux ans), cela resterait inférieur à **0,8 %** du budget annuel du ministère. Le blocage n'est pas financier. Il est organisationnel : il faut décider si ces heures sont prises sur le temps de classe (impopulaire auprès des parents) ou ajoutées et payées (refusé par Bercy). Tant que personne ne tranche cet arbitrage, on reste à **9 %** de profs formés.

## Une méthode : l'examen à mains nues

Pour ne pas supprimer les devoirs à la maison sans tomber dans la mascarade des dissertations générées par ChatGPT, une méthode simple suffit au collège et au lycée :

1. **Le travail à la maison reste ouvert** — l'élève peut chercher, s'entraîner avec un tuteur IA ou des livres —, mais il compte peu dans la note finale.
2. **La validation se fait en classe, à mains nues** : feuille blanche, stylo, ou oral de trois minutes où l'élève explique *pourquoi* il a choisi telle étape dans son devoir.
3. **Le cours se réorganise en trois temps** : diagnostic rapide (10 minutes) pour repérer ce que les élèves ne comprennent pas, explication humaine incarnée (raconter un problème plutôt que réciter un polycopié), puis pratique accompagnée.

L'élève comprend immédiatement l'intérêt de la ZPD : si l'IA fait ton devoir à ta place le mardi soir, tu te plantes devant la feuille blanche le jeudi matin. L'outil redevient ce qu'il doit être : un entraîneur, pas un prête-nom.

## Trois échelles

**1. L'élève et le professeur.** L'élève doit savoir que l'IA libre le fait reculer à l'examen (−17 %) et utiliser des consignes qui demandent des indices, pas des réponses. Le professeur n'a pas besoin de devenir ingénieur : maîtriser trois usages concrets (préparer des variantes d'exercices, tester les failles d'un sujet, pratiquer l'évaluation à mains nues) suffit pour reprendre l'initiative.

**2. L'établissement.** Ouvrir le débat dans chaque conseil pédagogique dès cette année sur trois questions claires : quels usages de l'IA sont autorisés à la maison, comment évaluer en classe sans écran, et comment accompagner les élèves qui n'ont ni ordinateur ni aide familiale le soir.

**3. Le ministère.** Trois décisions nettes : publier une évaluation scientifique indépendante de **MIA Seconde** avec groupe témoin ; financer un vrai plan de formation rémunérée pour passer de 9 % à une majorité d'enseignants formés ; ouvrir à titre expérimental une IA générative publique réglée en mode tuteur socratique (sur base souveraine type Albert/Mistral, à condition qu'elle atteigne le haut du *Pedagogy Benchmark*), pour ne pas laisser les meilleurs tuteurs aux seules familles qui paient 20 € par mois.

## À quoi ressemblerait la réussite

- Une part d'enseignants formés à l'IA en France qui dépasse **50 %** en trois ans, sur temps dédié et rémunéré, au lieu de stagner à 9 %.
- Des évaluations publiques et indépendantes pour chaque outil numérique déployé par le ministère (MIA Seconde en tête), avec arrêt immédiat de ce qui ne fait pas progresser les élèves.
- Des classes où l'IA publique en mode tuteur réduit l'écart entre les élèves aidés chez eux et ceux qui ne le sont pas, vérifié par des examens à mains nues.
- Un recrutement enseignant redressé (fin des 17 % de postes vacants au CAPES de mathématiques), parce qu'aucun algorithme ne remplace un professeur présent devant trente élèves.

## Le vrai arbitrage

L'arbitrage n'oppose pas les « modernes » qui veulent mettre de l'IA partout aux « anciens » qui veulent tout interdire.

Il oppose deux chemins : équiper les élèves d'outils grand public sans former les professeurs — ce qui produit le groupe turc (+48 % en exercice, −17 % à l'examen) et creuse les inégalités sociales —, ou investir 0,4 % du budget de l'Éducation nationale pour former les humains qui tiennent la classe, évaluer les outils existants et rendre l'examen à mains nues incontournable.

Le retard français n'est pas l'outil. Le retard français, c'est de croire qu'un logiciel suffit à faire une école.

## Trois tests, à relire fin 2027

Je conserve mes trois tests datés et falsifiables :

1. **Évaluation de MIA Seconde.** Le ministère publie avant fin 2027 une évaluation des effets de MIA Seconde sur les résultats des élèves, avec un groupe de comparaison. **Probabilité : 25 %.** Sans elle, on continuera à déployer sans savoir.
2. **Tuteur public expérimental.** Une IA générative publique, réglée en mode tuteur, est ouverte aux élèves du secondaire, au moins à titre expérimental dans une académie, avant fin 2027. **Probabilité : 35 %.**
3. **Formation des enseignants.** Le ministère publie un chiffre du nombre d'enseignants formés à l'IA, et ce chiffre dépasse un tiers des enseignants. **Probabilité : 20 %.** S'il ne publie aucun chiffre, le test est raté aussi.

## Sources

**Bibliothèque personnelle (*savoir-vids&books*)**
- Lev Vygotsky, *Thought and Language* (*Myshlenie i rech'*, 1934, éd. commentée par Jerry Fodor, 1972) — Zone Proximale de Développement (ZPD) et rôle de l'instruction.
- Cathy O'Neil, *Weapons of Math Destruction* (2016) — opacité, échelle et nocivité des modèles algorithmiques dans l'éducation.
- Evgeny Morozov, *To Save Everything, Click Here* (2013) — critique du solutionnisme technologique.

**Entretiens et veille**
- Veille *l0g*, « IA et apprentissage des juniors », mise en ligne le 30 octobre 2026.

**Sources primaires et études**
- OCDE, *Results from TALIS 2024* (14 % d'enseignants français utilisant l'IA vs 36 % OCDE et 75 % Émirats/Singapour ; 9 % formés en France vs 38 % OCDE ; repris par *Café pédagogique* et Internationale de l'Éducation).
- Hamsa Bastani, Osbert Bastani, Alp Sungu, Haosen Ge, Özge Kabakcı et Rei Mariman, « Generative AI without guardrails can harm learning: Evidence from high school mathematics », *PNAS*, 2025 (DOI : 10.1073/pnas.2422633122 — +48 % en exercice, −17 % à l'examen pour GPT Base).
- *Pedagogy Benchmark*, arXiv 2506.18710 (2025) — évaluation de 97 modèles de langage (scores de 28 % à 89 %).
- Andre Nickow, Philip Oreopoulos et Vincent Quan, « The Impressive Effects of Tutoring on PreK-12 Learning », NBER, 2020 ; étude nigériane sur le tutorat IA, *VoxDev*.
- MIA Seconde (CIDJ, Ekole) ; Assistant IA de l'État / Albert (Vie publique, *Acteurs publics*, documentation Albert).
- SNES-FSU et devenirenseignant.gouv.fr, données statistiques du CAPES externe session 2026 (446 postes vacants, dont 240 en mathématiques, soit 17 %).
- Daniel Willingham, *Why Don't Students Like School?* ; méta-analyse sur les détails séduisants (58 études, >7 500 élèves, *ScienceDaily*) ; *Slate* et étude estonienne de juillet 2024 (49 % des professeurs ayant modifié leurs devoirs).
- Citations latines : tradition hippocratique latine reprise par Georges Canguilhem (*primum non nocere*) ; Virgile, *Géorgiques*, I, 145-146 (*labor omnia vincit improbus*) ; Suétone, *Vie d'Auguste*, 25, 4 (*festina lente*).
