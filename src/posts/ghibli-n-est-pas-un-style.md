---
title: "Ghibli n'est pas un style, c'est une quantité de travail"
date: 2026-08-30
category: RÉFLEXION
excerpt: "Princesse Mononoké compte 144 000 cellulos, et Miyazaki en aurait redessiné ou corrigé environ 80 000. Une image dans ce style coûtait des milliers de fois plus cher à faire qu'une image générée en 2025. Ce que la machine a copié, c'est la seule couche de Ghibli qui ne contient pas ce travail. Ce qu'elle a cassé, c'est autre chose : le fait que l'apparence prouvait le travail."
---

*Princesse Mononoké* compte **144 000 cellulos**. On estime que Hayao Miyazaki [en a redessiné ou corrigé environ 80 000](https://fr.wikipedia.org/wiki/Princesse_Mononok%C3%A9) de sa main, soit **plus de la moitié du film**.

Fais le calcul. La production a duré environ trois ans, de l'été 1994 à la sortie en juillet 1997. Sur trois ans, sans un seul jour de repos, 80 000 dessins font **73 dessins par jour**. En ne comptant que les jours ouvrés, on dépasse la centaine.

Il existe un vieux proverbe pour ça. Pline l'Ancien raconte que le peintre Apelle ne laissait passer aucun jour sans tracer au moins une ligne, et la formule est devenue proverbiale : ***nulla dies sine linea***, « pas un jour sans une ligne ». Walter Benjamin, dans *Sens unique* (1928), l'a corrigée d'un trait : « *Nulla dies sine linea* — mais bien des semaines. » Pour Miyazaki, ce serait plutôt soixante-dix lignes par jour, des années durant.

Garde ce nombre en tête.

Le 25 mars 2025, OpenAI ouvre la génération d'images de GPT-4o dans ChatGPT. En quelques jours, le web se couvre de photos converties « en style Ghibli ». [Sam Altman écrit que ses GPU sont en train de fondre](https://fortune.com/2025/03/28/sam-altman-chatgpt-gpus-melting-ai-images/) et change lui-même sa photo de profil. Et tout le monde ressort la même citation : Miyazaki aurait dit de l'IA que c'était « une insulte à la vie elle-même ».

Cette citation est authentique. Elle ne parle pas de ça.

## Ce que Miyazaki a vu en 2016

La scène vient d'un documentaire de la NHK, *Owaranai hito : Miyazaki Hayao* (« L'homme qui ne finit jamais »), [diffusé le 13 novembre 2016](https://www.animenewsnetwork.com/interest/2016-12-09/hayao-miyazaki-calls-ai-cg-animation-presentation-an-insult-to-life-itself/.109717). Miyazaki et le producteur Toshio Suzuki y reçoivent une démonstration de l'équipe d'intelligence artificielle de **Dwango**, en présence de Nobuo Kawakami, fondateur de Dwango et, à l'époque, producteur en formation chez Ghibli.

La technologie montrée **n'est pas un générateur d'images**. C'est un apprentissage automatique appliqué au mouvement : un modèle de corps humain à qui la machine a appris à se déplacer sans aucune notion de douleur ni de conservation de soi. À l'écran, une créature se traîne en prenant appui sur sa tête.

Et la raison que donne Miyazaki n'est ni artistique, ni économique, ni juridique. **Il parle d'un ami handicapé**, pour qui un simple geste de la main est difficile. Ce qu'il refuse, c'est de regarder un corps qui souffre traité comme une variable d'optimisation, par des gens qui trouvent ça intéressant.

Sortie de ce contexte, la phrase sert à condamner un outil qui n'existait pas et une pratique dont il n'était pas question. **C'est du bon matériau rhétorique et de la mauvaise information.** Le sujet mérite mieux, parce qu'il y a un vrai problème dessous, et ce n'est pas celui qu'on croit.

## Le modèle : le signal coûteux

Pour le voir, j'utilise un modèle d'économie : le **signal coûteux** de Michael Spence (« Job Market Signaling », 1973, qui lui a valu une part du prix Nobel d'économie 2001).

L'idée tient en trois phrases :

- quelqu'un veut montrer une qualité qu'on ne voit pas directement (sa compétence, son sérieux, son travail) ;
- il envoie un signal visible (un diplôme, une garantie, une finition) ;
- **ce signal n'informe que s'il coûte beaucoup plus cher à produire à celui qui n'a pas la qualité.** Si tout le monde peut l'envoyer au même prix, il ne sépare plus personne : il devient du bruit.

Spence appelle le premier cas un équilibre **séparateur** (le signal trie les gens) et le second un équilibre **mélangeant** (*pooling* : tout le monde envoie le même signal, et on ne peut plus rien en déduire).

Pourquoi ce modèle ici ? Parce que la question n'est pas « est-ce que ces images sont belles » ni « est-ce que c'est légal ». La question est : **qu'est-ce qu'une image dans ce style disait, avant 2025, et qu'elle ne dit plus ?** C'est exactement le genre de question que le modèle de Spence sait poser.

### Où le modèle s'arrête

Spence suppose deux choses qui ne tiennent qu'à moitié ici. D'abord, que celui qui reçoit le signal **cherche** la qualité cachée : un employeur veut savoir qui est compétent, mais un spectateur ne veut pas forcément savoir combien d'heures a coûté une image. Ensuite, que le signal est envoyé **pour** informer : personne chez Ghibli n'a dessiné 80 000 cellulos pour prouver quoi que ce soit, le travail était la fin, pas le signe. Le modèle décrit donc ce que l'image disait, pas pourquoi elle a été faite.

### Une méthode : le rapport de séparation

Le modèle donne un calcul simple : **diviser le coût de l'original par le coût de l'imitation.** Tant que ce rapport est proche de 1, l'apparence ne prouve rien (n'importe qui peut la produire). Quand il est très grand, l'apparence prouve le travail. Quand l'imitation devient presque gratuite, il s'effondre vers l'autre extrême : l'apparence redevient muette.

Avec les chiffres de *Mononoké* :

- **l'original** : un budget de [2,35 milliards de yens](https://en.wikipedia.org/wiki/Princess_Mononoke) pour 144 000 cellulos, soit **environ 16 300 yens par cellulo**, pour une image qui passe à l'écran une fraction de seconde ;
- **l'imitation** : au lancement de l'API d'OpenAI en 2025, une image de qualité moyenne en 1024 × 1024 coûtait [0,042 dollar](https://developers.openai.com/api/docs/models/gpt-image-1), soit **environ 6 yens** au cours de l'époque ;
- **le rapport** : 16 300 ÷ 6 ≈ **2 700**.

Le calcul est grossier : le budget d'un film paie bien plus que des dessins, et un cellulo n'est pas une illustration finie. L'inflation japonaise entre 1997 et 2025 est faible et ne change pas l'ordre de grandeur. Mais l'ordre de grandeur est le résultat : **produire l'apparence coûte désormais quelques milliers de fois moins cher que produire la chose.**

## Ce que « style Ghibli » désigne

Ce qu'on appelle « style Ghibli » est un ensemble de traits de surface : couleurs douces, ciels peints, visages ronds, herbes qui bougent, une certaine lumière. C'est réel, c'est reconnaissable, et c'est la couche la moins chère de l'édifice.

Ce qui fait un film Ghibli est en dessous : un homme qui reprend des dizaines de milliers de dessins parce qu'aucun n'est assez juste.

Schopenhauer a décrit cette différence en 1819, au livre III du *Monde comme volonté et comme représentation* (§ 49). L'artiste, dit-il, travaille à partir d'une vision qu'il ne sait pas toujours formuler. Les imitateurs, eux, « *imitatores, servum pecus* » (« imitateurs, troupeau servile », le mot est d'Horace, *Épîtres*, I, 19, 19), partent du **concept** : ils repèrent ce qui plaît dans les vraies œuvres, le rendent clair, le saisissent abstraitement, puis l'imitent. Et il ajoute une image qui a pris un sens étrange depuis : ces imitateurs ressemblent à **des machines qui hachent très fin et mélangent ce qu'on y met, sans jamais le digérer**, si bien qu'on retrouve encore les morceaux étrangers dans le mélange.

Le « style » est précisément ce qui se laisse saisir en concept. **Ghibli n'est pas un style, c'est une quantité de travail.** Et la génération d'images copie la seule partie qui ne contient pas ce travail.

C'est là que la plupart des critiques se trompent de grief. Ce qui a été pris n'est pas le style : aucun droit ne le protège, et c'est heureux, on y revient. Ce qui a été détruit, c'est **la valeur informative de l'image**. Pendant trente ans, « ça ressemble à du Ghibli » voulait dire quelque chose de précis : quelqu'un y a passé un temps déraisonnable. L'apparence était une preuve de travail. Avec un rapport de séparation qui passe de plusieurs milliers à presque rien, elle ne l'est plus.

Le générateur n'a volé aucun dessin. **Il a rendu impossible de savoir, en regardant, si quelqu'un a travaillé.** C'est un cousin du mécanisme de [la farine du boulanger](/journal/la-farine-du-boulanger/) : on ne t'enlève pas une chose, on t'enlève la capacité de voir l'autre moitié de la transaction.

## Le Japon a déjà écrit la bonne frontière

Le fait qui manque à la plupart des commentaires : le pays de Ghibli a l'une des lois les plus ouvertes du monde sur l'entraînement des modèles.

Le code japonais du droit d'auteur contient un **article 30-4** qui autorise l'exploitation d'œuvres protégées quand le but n'est pas d'en « jouir », c'est-à-dire de les regarder, lire ou écouter pour elles-mêmes. Selon [le document de l'Agence japonaise pour les affaires culturelles](https://www.bunka.go.jp/english/policy/copyright/pdf/94055801_01.pdf) (*General Understanding on AI and Copyright in Japan*, 2024), entraîner un modèle sur des œuvres protégées relève en principe de cet article, sans autorisation.

Le même document est net sur un second point : **le style n'est pas protégé.** Le droit d'auteur protège l'expression créative, pas l'idée ; produire une image « dans le style de » n'est pas une contrefaçon tant qu'on reste au niveau du style.

Mais il pose deux limites :

- l'article 30-4 **ne s'applique plus** quand l'entraînement vise à produire des contenus qui reprennent l'expression créative des œuvres utilisées. Entraîner pour analyser : libre. Entraîner pour refaire : hors de l'exception ;
- un ensemble d'œuvres d'un même créateur peut partager des **expressions créatives communes**, qui dépassent le simple style et redeviennent protégeables.

Le Japon a donc écrit la seule distinction sérieuse du dossier : **entre apprendre d'une œuvre et viser à la refaire.**

Compare avec la règle qu'OpenAI s'est donnée en mars 2025 : la société [bloquait les générations « dans le style d'artistes vivants individuels »](https://techcrunch.com/2025/03/26/openais-viral-studio-ghibli-moment-highlights-ai-copyright-concerns) mais autorisait les « styles de studio plus larges ». Lis la règle à l'envers : plus il y a de personnes derrière une esthétique, moins elle est protégée. Un studio entier est plus copiable qu'un dessinateur seul, alors que c'est là que se trouve le plus de travail. Et le style du studio en question porte la marque d'un homme bien vivant.

C'est le réflexe que je défends [pour les licences de modèles](/journal/open-weight-ou-open-source/) : ne lis pas l'annonce, lis la règle. Celle-ci dit précisément ce qu'on considère comme appropriable.

## Trois échelles

**Le dessin.** Un cellulo coûte environ 16 300 yens et dure à l'écran une fraction de seconde. À cette échelle, le travail est invisible une fois fini ; seule l'accumulation le rend perceptible, comme une texture. C'est cette texture que le générateur reproduit sans l'accumulation.

**Le studio.** À l'échelle de Ghibli, la question n'est pas l'IA mais la succession. Le 21 septembre 2023, le studio [cède 42,3 % de son capital à la chaîne Nippon TV](https://unseen-japan.com/studio-ghibli-surprise-acquisition-by-nippon-tv/), qui en prend le contrôle. Le communiqué commun dit pourquoi : Miyazaki a 82 ans, le producteur Suzuki 75, et il n'y a pas de successeur. Goro Miyazaki, le fils, a refusé, jugeant qu'il serait difficile de diriger seul le studio. **La méthode reposait sur un homme et ne se transmettait pas.** Le rachat a eu lieu dix-huit mois avant la vague d'images.

**Le pays et le marché.** À l'échelle du Japon, l'affaire devient une négociation entre industries. Le 28 octobre 2025, la **CODA**, l'association japonaise pour la distribution des contenus à l'étranger, écrit à OpenAI [à la demande de ses membres, parmi lesquels Ghibli, Bandai Namco, Square Enix, Aniplex, Kadokawa et Shueisha](https://www.gamesradar.com/games/studio-ghibli-square-enix-bandai-namco-and-more-japanese-companies-demand-openai-avoid-unauthorized-use-of-their-ip-there-is-no-system-allowing-one-to-avoid-liability), pour demander que leurs œuvres ne servent pas à entraîner Sora 2 sans autorisation. L'argument est spécifiquement japonais : en droit japonais, l'usage requiert en principe une **autorisation préalable**, et aucun mécanisme ne permet d'échapper à sa responsabilité par un retrait après coup. Le système d'*opt-out* proposé par OpenAI, où l'ayant droit doit se signaler pour être exclu, ne répond donc pas à la question.

Ce n'est pas une querelle d'artistes contre les machines. C'est une industrie qui négocie ses conditions avec une autre, et Kadokawa ou Bandai Namco ne sont pas des ateliers d'aquarelle.

La suite est instructive. Le 24 mars 2026, OpenAI [annonce l'arrêt de l'application Sora](https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app). Les raisons rapportées par la presse sont le coût de calcul et un recentrage ; **aucun document ne relie cet arrêt à la lettre de la CODA.** C'est un mécanisme possible parmi d'autres, pas un fait établi.

Quant à Ghibli lui-même, sa seule déclaration publique de mars 2025 a été un démenti. Le 27 mars, une [fausse mise en demeure](https://www.thequint.com/news/webqoof/studio-ghibli-cease-and-desist-ghibli-art-app-trend-social-media-fact-check) visant une application de retouche photo circule sous son nom, avec des coordonnées d'avocats inventées ; le lendemain, le studio dit à la NHK qu'il n'a envoyé aucun courrier de ce genre. Rien d'autre.

## Le coût humain de la méthode

La version romantique de cet article serait fausse, et voici pourquoi.

Virgile a une formule célèbre dans les *Géorgiques* (I, 145-146) : « ***labor omnia vicit / improbus*** et *duris urgens in rebus egestas* », « le travail acharné a vaincu tous les obstacles, avec le besoin pressant dans la dureté des choses ». Jérémie Pinguet, dans *L'indispensable sur le travail*, insiste sur l'ambiguïté de l'adjectif : ***improbus***, c'est l'acharné, mais aussi le démesuré, le méchant. Le travail qui vainc tout est aussi celui qui ne connaît pas de limite.

[L'enquête de la JAniCA](https://soranews24.com/2019/11/14/how-many-hours-a-month-do-anime-artists-work-in-japan-survey-finds-crazy-number-unhappy-workers/), l'association des animateurs japonais, menée de novembre à décembre 2018 et publiée en 2019, donne une moyenne de **230 heures de travail par mois** pour les professionnels qui ont répondu : une fois et demie la durée légale française (151,67 heures). Le nombre de jours de repos le plus souvent déclaré est de [quatre par mois](https://nlab.itmedia.co.jp/cont/articles/3297651/). Le revenu annuel moyen est d'environ 4,4 millions de yens. Chez Ghibli, l'annonce de recrutement de 2017 pour le dernier film de Miyazaki proposait aux débutants [20 万円 (200 000 yens) ou plus par mois](https://ddnavi.com/article/d380017/a/), avec un contrat de trois ans et une formation payée, ce que la presse japonaise jugeait plutôt correct pour le secteur.

**Défendre l'artisanat, c'est aussi défendre des conditions de travail que peu de gens accepteraient pour eux-mêmes.** Ça n'annule pas l'argument, mais ça interdit de le tenir sur le ton de la carte postale.

## À quoi ressemblerait la réussite

On saurait que le problème est réglé si :

- **la provenance d'une image se lit sans effort.** Les images de GPT-4o portent déjà des métadonnées C2PA qui indiquent leur origine ; la réussite, c'est qu'un réseau social les affiche par défaut au lieu de les effacer à l'envoi ;
- **la frontière japonaise devient la règle commune** : apprendre d'une œuvre est libre, viser à refaire son expression demande une autorisation ;
- **le travail visible n'a plus besoin de l'apparence pour se prouver** : un film, un livre, une illustration peuvent dire comment ils ont été faits, et ce récit est vérifiable ;
- **les 230 heures baissent**, parce qu'un artisanat qui épuise ceux qui le pratiquent ne mérite pas d'être défendu tel quel.

## Points faibles : quatre objections

**La thèse de la « preuve de travail » est peut-être de la nostalgie.** Le lien entre l'apparence d'une image et son coût était déjà distendu bien avant 2025 : sous-traitance de l'intervallage à l'étranger depuis des décennies, filtres, éléments réutilisés. Et la plupart des spectateurs n'ont jamais su faire la différence. C'est la limite du modèle de Spence : un signal que personne ne lit ne sépare rien.

**Je prends le cas extrême.** Les chiffres de *Mononoké* sont ceux d'un film exceptionnel, pas la méthode ordinaire du studio ; c'est d'ailleurs le premier film de Ghibli à employer des images de synthèse. Illustrer une règle par son cas le plus spectaculaire est un procédé à surveiller.

**Protéger le style serait une catastrophe.** Tout artiste apprend en imitant. Un droit sur « l'esthétique Ghibli » aurait interdit Ghibli, qui doit beaucoup à Paul Grimault et au *Roi et l'Oiseau*. La distinction de Schopenhauer entre génie et imitateurs est elle-même une idée romantique : les grands artistes ont commencé par être des imitateurs. Sur ce point, le droit japonais a raison et l'indignation a tort.

**Et j'écris avec des outils génératifs.** La position extérieure n'existe pas, et l'article n'en revendique aucune.

## Le vrai arbitrage

La bonne question n'est pas « faut-il protéger le style ». Non : ce serait fermer la porte par laquelle tout le monde est entré, Miyazaki compris.

La bonne question est : **que fait-on quand une image cesse de porter l'information de sa propre fabrication ?**

La réponse n'est pas un droit de plus, c'est une **provenance**. Une image générée n'a rien d'illégitime. Une image générée qu'on ne peut pas distinguer d'un objet qui a coûté trois ans de vie, si. Le rapport de séparation ne remontera pas : il faut donc que l'information passe par un autre canal que l'apparence.

Quant à la frontière juridique, elle est déjà écrite : **entraîner pour analyser est libre, entraîner pour refaire ne l'est pas.** C'est la distinction de l'article 30-4, et elle vient du pays qu'on croyait victime.

Si tu te sens indigné en lisant ça, ou au contraire enthousiaste devant ce que la machine sait faire, [c'est le même affect](/journal/spinoza-a-l-epreuve-de-l-ia/), né de la même image incertaine de l'avenir. Les 80 000 dessins, eux, ont réellement été faits.

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Au 31 décembre 2027, le studio Ghibli n'a publié aucune position officielle propre sur l'IA générative, en dehors des démarches collectives de la CODA : 75 %.** Le studio n'a parlé qu'une fois, pour démentir un faux.
2. **Au 31 décembre 2027, le texte de l'article 30-4 du code japonais du droit d'auteur n'a pas été modifié : 85 %.** Le gouvernement a préféré jusqu'ici préciser l'interprétation plutôt que réécrire la loi.
3. **D'ici fin 2027, un accord de licence est annoncé publiquement entre OpenAI et au moins un membre de la CODA : 20 %.** La lettre de 2025 ouvre une négociation, mais rien n'indique qu'elle avance.

---

**Sources**

- *Princesse Mononoké*, cellulos, budget, calendrier : [Wikipédia (fr)](https://fr.wikipedia.org/wiki/Princesse_Mononok%C3%A9) ; [Wikipédia (en)](https://en.wikipedia.org/wiki/Princess_Mononoke) ; [TheWrap](https://www.thewrap.com/princess-mononoke-hayao-miyazaki-20th-anniversary-trivia)
- Lancement de la génération d'images de GPT-4o (25 mars 2025, métadonnées C2PA) : [OpenAI](https://openai.com/index/introducing-4o-image-generation/) ; Sam Altman et les GPU : [Fortune](https://fortune.com/2025/03/28/sam-altman-chatgpt-gpus-melting-ai-images/)
- Démonstration de Dwango et documentaire de la NHK : [Anime News Network](https://www.animenewsnetwork.com/interest/2016-12-09/hayao-miyazaki-calls-ai-cg-animation-presentation-an-insult-to-life-itself/.109717) ; [Quartz](https://qz.com/859454/the-director-of-spirited-away-says-animation-made-by-artificial-intelligence-is-an-insult-to-life-itself)
- Michael Spence, « Job Market Signaling », *Quarterly Journal of Economics*, 87 (3), 1973.
- Prix de l'API d'images d'OpenAI : [OpenAI, GPT Image 1](https://developers.openai.com/api/docs/models/gpt-image-1)
- Droit japonais : Agence pour les affaires culturelles, [*General Understanding on AI and Copyright in Japan*](https://www.bunka.go.jp/english/policy/copyright/pdf/94055801_01.pdf) (2024)
- Règle d'OpenAI sur les styles : [TechCrunch](https://techcrunch.com/2025/03/26/openais-viral-studio-ghibli-moment-highlights-ai-copyright-concerns)
- Rachat par Nippon TV : [Unseen Japan](https://unseen-japan.com/studio-ghibli-surprise-acquisition-by-nippon-tv/)
- Lettre de la CODA : [GamesRadar](https://www.gamesradar.com/games/studio-ghibli-square-enix-bandai-namco-and-more-japanese-companies-demand-openai-avoid-unauthorized-use-of-their-ip-there-is-no-system-allowing-one-to-avoid-liability) ; [PC Gamer](https://www.pcgamer.com/software/ai/square-enix-bandai-and-other-japanese-studios-demand-openai-stop-using-their-content-without-permission-drop-a-not-too-subtle-hint-about-legal-trouble-if-it-doesnt)
- Arrêt de l'application Sora : [Axios](https://www.axios.com/2026/03/24/openai-discontinue-sora-video-app) ; [CBS News](https://www.cbsnews.com/news/sora-ai-openai-discontinues)
- Fausse mise en demeure : [The Quint](https://www.thequint.com/news/webqoof/studio-ghibli-cease-and-desist-ghibli-art-app-trend-social-media-fact-check) ; [Anime Corner](https://animecorner.me/studio-ghibli-denies-issuing-a-warning-after-fake-letter-circulates-online-due-to-ai-generated-ghibli-style-trend/)
- Enquête JAniCA 2019 : [SoraNews24](https://soranews24.com/2019/11/14/how-many-hours-a-month-do-anime-artists-work-in-japan-survey-finds-crazy-number-unhappy-workers/) ; [ITmedia](https://nlab.itmedia.co.jp/cont/articles/3297651/) ; [rapport JAniCA](https://www.janica.jp/survey/survey2019Report.pdf)
- Recrutement Ghibli de 2017 : [Da Vinci News](https://ddnavi.com/article/d380017/a/)
- Pline l'Ancien, *Histoire naturelle*, XXXV, 84 (Apelle) ; Walter Benjamin, *Sens unique* (1928), « La technique de l'écrivain en treize thèses », thèse IX.
- Arthur Schopenhauer, *Le Monde comme volonté et comme représentation* (1819), livre III, § 49 ; Horace, *Épîtres*, I, 19, 19.
- Virgile, *Géorgiques*, I, 145-146, commenté par Jérémie Pinguet, *L'indispensable sur le travail*.
- Recherche personnelle du 4 décembre 2026 dans ma bibliothèque (environ 1 900 livres en texte).
