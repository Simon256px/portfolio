---
title: "League of Legends : tu observes juste, tu conclus faux"
date: 2026-08-31
category: RÉFLEXION
excerpt: "Winrate collé à 50 %, neuf défaites d'affilée, coéquipiers qui semblent saboter, loser's queue, jeu qui retient : cinq observations exactes, cinq causes fausses. Le hasard de Poincaré explique ce qu'un cerveau humain prend pour une intention."
---

Une partie classée de *League of Legends* dure environ trente minutes. Mille parties, c'est cinq cents heures : vingt et un jours pleins, plus de trois mois d'un emploi à temps plein.

Garde ce chiffre dans un coin de la tête. Il ne prouve pas que le jeu est truqué. Il dit simplement ce qui est en jeu quand un joueur ouvre son historique à deux heures du matin, voit neuf défaites alignées en rouge et conclut que l'algorithme lui en veut.

Cinq plaintes reviennent sur tous les forums, dans toutes les langues, depuis dix ans :

1. ton taux de victoire reste collé à 50 % quoi que tu fasses ;
2. tes séries de défaites sont statistiquement anormales ;
3. il existe une « file des perdants » (*loser's queue*) qui te regroupe avec d'autres joueurs en série noire ;
4. tes coéquipiers te font perdre sans arrêt ;
5. le jeu est conçu pour te retenir plutôt que pour te faire progresser.

Je te les accorde toutes les cinq. Aucune de ces observations n'est une hallucination. Ton taux de victoire tourne vraiment autour de 50 %. Tu fais vraiment des séries de neuf défaites. Tes coéquipiers font vraiment basculer la majorité de tes parties. Et l'éditeur a vraiment intérêt à te voir relancer une partie.

Ce qui est faux, c'est la conclusion. Un système d'appariement honnête, qui ne cherche rien d'autre qu'à équilibrer deux équipes de cinq joueurs, produit exactement ces cinq symptômes sans qu'aucun ingénieur ait eu besoin de les coder.

## Le modèle : le hasard comme multitude de petites causes

Pour comprendre pourquoi un cerveau humain lit une intention là où il n'y a qu'un mécanisme statistique, je m'appuie sur **Henri Poincaré**, dans *Science et Méthode* (1908), chapitre « Le Hasard ».

Poincaré refuse de réduire le hasard à une simple ignorance paresseuse. Il identifie deux situations physiques très précises où des lois parfaitement déterministes produisent un résultat indiscernable du hasard : l'équilibre instable (un cône posé sur sa pointe, où un écart infime décide du côté de la chute) et la convergence d'un très grand nombre de petites causes indépendantes dont l'union produit un effet massif. « Ici encore, écrit Poincaré, nous n'avons que de petites causes, mais chacune d'elles ne produirait qu'un petit effet ; c'est par leur union et par leur nombre que leurs effets deviennent redoutables. »

Pourquoi ce modèle ici ? Parce que *League of Legends* est exactement un cône posé sur sa pointe, poussé par des centaines de petites causes. Dix joueurs humains, cent soixante-dix champions, des centaines de micro-décisions par minute, un système de classement caché (le MMR, hérité du système Elo) qui ajuste continuellement l'opposition pour que chaque rencontre démarre le plus près possible de l'équilibre instable : cinquante chances sur cent de chaque côté.

Ce que le modèle mesure, c'est la frontière entre le bruit mécanique et la malveillance. Tant que deux équipes sont équilibrées, l'issue d'une partie isolée dépend d'une avalanche de petites causes : un retard de deux secondes sur un objectif, un coéquipier fatigué, un match-up défavorable, un critique chanceux. Mais le joueur, lui, ne voit pas la loi des grands nombres. Il voit son écran. Comme l'écrivait déjà Lucrèce dans *De rerum natura* (II, 1058) : *« sponte sua forte offensando »* — « en s'entrechoquant par hasard, d'elles-mêmes ».

### Où le modèle s'arrête

Le modèle de Poincaré suppose que les petites causes restent indépendantes d'un tirage à l'autre. Dans une partie classée, c'est faux dès que l'humain entre dans la boucle.

Un joueur qui vient de perdre quatre parties ne joue plus comme à la première : il s'agace, force des combats perdants, écrit dans le chat, joue plus vite et moins bien. L'issue de la partie $n$ contamine donc la partie $n+1$. De plus, l'appariement à cinq contre cinq n'est pas un duel d'échecs : les rôles, les duos, les séries de victoires et les changements de patch introduisent des corrélations que le modèle pur du hasard indépendant ne capture pas. Enfin, le modèle ne disculpe pas l'économie du jeu : l'appariement peut être honnête pendant que la boutique, le passe de combat et les coffres payants, eux, exploitent délibérément les biais psychologiques du joueur.

## Table de réfutation : cinq symptômes, cinq mécanismes

Voici la méthode que j'utilise pour ne pas mélanger le vrai et le faux : séparer, pour chaque plainte, ce que tu observes réellement, la cause que tu lui prêtes, le mécanisme réel et le calcul qui tranche.

| Symptôme observé | Cause fantasmée | Mécanisme réel | Test chiffré |
|---|---|---|---|
| Winrate collé à 50 % | L'algorithme te bride à 50 % | L'appariement ajuste l'adversaire à ton niveau estimé ; le winrate n'est pas le niveau, c'est l'écart entre ton niveau réel et ton estimation | +400 LP en 1 000 parties = **51 %** de winrate |
| 9 défaites d'affilée | Sabotage ciblé ou malchance « impossible » | Variance binomiale normale sur un volume élevé de parties | Probabilité sur 1 000 parties à $p = 0{,}5$ : **62,4 %** |
| *Loser's queue* | File secrète qui rassemble les perdants | Biais d'observation + contagion du *tilt* (autocorrélation comportementale) | Riot dément en fév. 2024 ; aucun brevet Riot d'EOMM |
| Coéquipiers qui sabotent | Le système te donne les pires alliés | Tu ne représentes qu'un cinquième de ton équipe ; biais égocentrique d'attribution | 4 alliés sur 5 ; 4 fois plus d'erreurs visibles chez eux que chez toi |
| Le jeu te retient | L'appariement est manipulé pour l'engagement | L'engagement vient des récompenses variables (rangs, paliers, cosmétiques) et du *near-miss*, pas du trucage des matchs | Client fin 2026 (patch 26.24) : toujours aucun MMR chiffré affiché |

Reprenons les calculs un par un. C'est là que l'intuition humaine se trompe le plus lourdement.

## 1. Pourquoi ta progression disparaît de ton winrate

Suppose un système simple où chaque victoire rapporte $Delta = 20$ points de ligue (LP) et chaque défaite en retire $20$. Sur $N$ parties jouées avec un taux de victoire $w$, ton gain net de LP vaut :

$$Delta	ext{LP} = N cdot Delta cdot (2w - 1)$$

Retourne la formule pour lire ton taux de victoire en fonction de ta montée :

$$w = 0{,}50 + rac{Delta	ext{LP}}{2 N Delta}$$

Faisons le calcul concret. Tu joues $N = 1,000$ parties dans la saison et tu montes de quatre divisions complètes, soit $Delta	ext{LP} = 400$ LP (par exemple d'Or IV à Platine IV). C'est une progression massive. Quel est ton taux de victoire affiché sur la saison ?

$$w = 0{,}50 + rac{400}{2 	imes 1,000 	imes 20} = 0{,}50 + 0{,}01 = 51 %$$

Cinquante et un pour cent. Tu as gravi quatre divisions entières, tu bats des adversaires nettement plus forts qu'au début de l'année, et le chiffre en haut de ton profil affiche un 51 % qui ressemble à du surplace.

Pire : regarde l'incertitude statistique. Pour une proportion proche de $0{,}50$, la marge d'erreur à 95 % vaut $1{,}96 	imes sqrt{0{,}25 / N} = 0{,}98 / sqrt{N}$. Sur 100 parties, ta marge d'erreur est de $pm 9{,}8$ points : un vrai joueur à 53 % peut parfaitement afficher 46 % sur un échantillon de cent parties. Pour distinguer de manière fiable un 53 % d'un 50 % (marge de $pm 3$ points), il faut $N = (0{,}98 / 0{,}03)^2 approx 1,067$ parties — soit plus de **530 heures de jeu**.

Le chiffre que tu consultes après chaque défaite n'est pas truqué. Il est structurellement trop bruité pour mesurer ce que tu lui demandes de mesurer.

## 2. Les neuf défaites d'affilée sont prévues par la loi binomiale

« Neuf défaites de suite, c'est une chance sur 512 ! » Exact — pour une séquence précise de neuf parties choisies à l'avance.

Mais tu ne joues pas neuf parties. Tu en joues mille. Dans une suite de $1,000$ lancers de pièce équilibrée ($p = 0{,}5$), combien y a-t-il de fenêtres possibles pour qu'une série de neuf piles apparaisse quelque part ? Presque un millier. La probabilité exacte de rencontrer au moins une série de neuf défaites consécutives sur $1,000$ parties à 50 % dépasse **62 %** (calcul par récurrence de chaîne de Markov sur les longueurs de série). Sur $2,000$ parties, elle frôle **86 %**.

Ce qui serait anormal, ce serait de jouer mille parties sans jamais connaître de série noire. Comme le rappelle Cicéron dans *De divinatione* (II, 121) : *« Quid est enim sors ? Idem propemodum quod micare, quod talos iacere, quod tesseras, quibus in rebus temeritas et casus, non ratio nec consilium valet »* — « Qu'est-ce en effet que le sort ? À peu près la même chose que jouer à la mourre, jeter les osselets ou les dés : affaires où règnent le hasard et la fortune, non la raison ni le dessein. »

## 3. La *loser's queue* et la contagion humaine

En février 2024, les développeurs de Riot Games ont démenti publiquement l'existence d'une *loser's queue* dans *League of Legends*. Beaucoup de joueurs n'y croient pas parce qu'ils ont lu qu'Activision avait déposé en 2017 le brevet US 9,789,406 (appariement favorisant l'achat cosmétique) et que des chercheurs d'Electronic Arts avaient publié la même année l'article « EOMM: An Engagement Optimized Matchmaking Framework » (WWW 2017).

Les deux documents existent. Mais prouver qu'une technique existe chez un concurrent ne prouve pas qu'elle tourne sur les serveurs classés de Riot. Dans ses notes techniques (« /dev: Matchmaking Real Talk » en 2018, « /dev: Matchmaking in 2024 » et le déploiement progressif de TrueSkill 2 testé sur les files annexes avant les classées), Riot montre que l'objectif du matchmaker reste de rapprocher la probabilité de victoire attendue de chaque équipe de 50 %.

Alors pourquoi la *loser's queue* semble-t-elle si réelle quand tu vérifies l'historique de tes alliés sur un site tiers ? Deux raisons simples. D'abord, tu ne vérifies l'historique de tes alliés qu'après une défaite cuisante, jamais après une victoire facile : c'est un biais de sélection pur. Ensuite, un joueur qui perd trois parties de suite s'énerve et relance immédiatement ; il joue moins bien, perd la quatrième et la cinquième, et croise d'autres joueurs qui font exactement la même chose à la même heure. Ce n'est pas le serveur qui crée la file des perdants : c'est le *tilt*.

## 4. Tes coéquipiers te font perdre, quatre fois sur cinq

Dans une équipe de cinq joueurs, quatre ne sont pas toi. Si chaque joueur commet en moyenne le même nombre d'erreurs décisives par partie, **80 % des erreurs de ton équipe** viennent mécaniquement de quelqu'un d'autre.

Ajoute le biais égocentrique d'attribution documenté par Michael Ross et Fiore Sicoly dès 1979 (*Journal of Personality and Social Psychology*) : nous retenons nos propres efforts et nous sous-estimons ceux de nos partenaires, parce que nous avons un accès direct à nos intentions alors que nous ne voyons que les ratés des autres. Si tu perds ta voie, tu sais que ton adversaire a eu de la chance ou que ton jungler n'est pas venu. Si ton allié perd la sienne, tu conclus qu'il sabote.

À l'inverse, si tu ne fais jamais d'erreur stupide et que tu ne quittes jamais la partie, il n'y a que **quatre** places pour un joueur instable dans ton équipe, contre **cinq** dans l'équipe adverse. Sur un grand nombre de parties, le chaos des coéquipiers joue mathématiquement en ta faveur.

## 5. Le piège réel n'est pas dans l'appariement

C'est ici que le joueur a raison sur le fond tout en se trompant de cible. *League of Legends* est un jeu gratuit financé par la rétention et les cosmétiques. L'industrie du jeu-service n'a pas besoin de truquer le matchmaker pour te retenir : l'architecture autour du match suffit largement.

Regarde ce que le client te montre et ce qu'il te cache. En décembre 2026 (patch 26.24), Riot n'affiche toujours pas ton MMR réel. Il te montre un rang divisé en paliers (Fer, Bronze, Argent, Or, Platine, Émeraude…), des divisions à 100 LP, des récompenses saisonnières, des passes de combat à durée limitée. Ce découpage crée en permanence l'effet *near-miss* étudié par Luke Clark dans les jeux de hasard : être à 88 LP d'une promotion déclenche le même circuit d'attente qu'un presque-gain au casino, et pousse à relancer une partie de plus.

Dans la transcription d'Élucid (*La société de consommation a transformé l'individu et le monde*, Anthony Galluzzo, mise en ligne le 25 juin 2022), l'auteur rappelle que les dispositifs marchands modernes ne forcent pas l'utilisateur par la contrainte brute : ils organisent un environnement où la répétition du geste devient la réponse spontanée à la frustration. C'est exactement ce que fait un système de rangs opaques.

## Trois échelles pour lire le même match

1. **L'échelle de la partie (30 minutes).** Tout est dominé par la variance de Poincaré : une erreur à la 28e minute décide de tout. À cette échelle, ton winrate ne veut rien dire et la colère semble rationnelle.
2. **L'échelle de la saison (500 heures).** La loi des grands nombres écrase le bruit. Le rang converge vers ton niveau réel, tandis que ton winrate reste collé autour de 50–52 %. C'est l'échelle où les 500 heures prennent leur vrai sens : un coût d'opportunité massif en temps de vie, comme je l'analyse ailleurs sur le temps capté par les écrans ([4 heures ou 12 000 ans](/journal/4-heures-ou-12000-ans/)).
3. **L'échelle industrielle (le modèle économique).** L'éditeur n'a pas à manipuler la probabilité de victoire ; il lui suffit de garder le MMR opaque, de multiplier les paliers visibles et de vendre des tirages cosmétiques. Le même mécanisme d'opacité algorithmique vaut pour les recommandations sociales ([Pour cent des recommandations](/journal/pour-cent-des-recommandations/)) et pour les systèmes automatisés qui servent leur propre métrique plutôt que l'usager ([Working as intended](/journal/working-as-intended-qui-tient-la-laisse/)).

## Deux objections tirées de la bibliothèque

La première objection vient de **Gregory Bateson**, dans *Steps to an Ecology of Mind* (1972). Bateson montre qu'un système vivant pris dans une boucle de rétroaction (*feedback*) ne se comporte jamais comme une suite de tirages indépendants : il produit de la **schismogenèse**, une escalade symétrique ou complémentaire où la réaction de chaque acteur amplifie l'état précédent. Appliqué à *League of Legends*, cela signifie que mon modèle de Poincaré sous-estime la dynamique psychologique réelle : deux joueurs frustrés qui se répondent dans le chat créent une boucle d'effondrement collectif qui n'a rien d'un lancer de pièce indépendant. L'objection est juste. Elle ne réhabilite pas la théorie du complot serveur, mais elle confirme que la série de défaites possède bien une cause interne amplifiée — simplement humaine, pas algorithmique.

La seconde objection vient de **Stephen Jay Gould**, dans *The Mismeasure of Man* (1981). Gould critique la **réification** : la manie qui consiste à condenser une activité humaine multidimensionnelle en un chiffre unique, puis à traiter ce chiffre comme une essence réelle. Un joueur qui réduit son plaisir, sa tactique, sa coopération et ses cinq cents heures de jeu à un entier caché (le MMR) ou à un badge de division tombe exactement dans ce piège. Même si Riot affichait le MMR demain, le problème de fond demeurerait : accepter de laisser un nombre décider si ta soirée a été réussie. Comme l'écrivait Sénèque (*De brevitate vitae*, I, 3) : *« Non exiguum temporis habemus, sed multum perdidimus »* — « Ce n'est pas que nous ayons peu de temps, mais nous en avons beaucoup perdu. »

## À quoi ressemblerait la réussite

Un jeu compétitif honnête envers le temps de ses joueurs satisferait quatre critères simples :

- **Afficher le MMR brut** à côté du rang cosmétique, avec son intervalle d'incertitude, pour que le joueur voie immédiatement que vingt parties ne prouvent rien.
- **Séparer totalement la compétition des tirages payants** (zéro coffre aléatoire, achat direct uniquement, conformément aux recommandations répétées des associations européennes de consommateurs).
- **Introduire une friction anti-tilt** optionnelle mais visible : un rappel neutre après trois défaites consécutives (« 3 défaites en 1 h 40 — pause conseillée »), plutôt qu'un bouton « Rejouer » placé au même pixel.
- **Publier un audit indépendant annuel** des distributions de séries de défaites et des écarts de MMR entre équipes, afin que la confiance repose sur des données vérifiables plutôt que sur la parole d'un développeur.

Tant que ces quatre conditions manquent, l'arbitrage reste individuel. Jouer pour apprendre une compétence précise et couper après deux défaites de suite transforme le jeu en discipline. Jouer pour « rattraper ses LP » à une heure du matin transforme cinq cents heures en tapis roulant.

## Trois tests pour plus tard

Je conserve trois prévisions datées, à relire fin 2027 :

1. **Au 31 décembre 2027, le client de *League of Legends* n'affiche toujours pas de MMR chiffré aux joueurs : 85 %.** Riot a toujours préféré montrer le rang cosmétique et les LP.
2. **D'ici fin 2027, aucune preuve publique (document interne, décision de justice, publication de Riot) ne montre un appariement classé de *League* optimisé pour l'engagement plutôt que pour l'équilibre : 90 %.**
3. **D'ici fin 2027, un règlement européen encadrant spécifiquement les tirages payants dans les jeux vidéo est définitivement adopté : 15 %.** Un texte peut être proposé ; son adoption définitive par le Parlement et le Conseil prend en général plus longtemps.

## Sources

### Bibliothèque personnelle
- Henri Poincaré, *Science et Méthode* (1908), livre I, chapitre IV (« Le Hasard »).
- Gregory Bateson, *Steps to an Ecology of Mind* (1972), parties II et IV (schismogenèse et cybernétique du soi).
- Stephen Jay Gould, *The Mismeasure of Man* (1981), introduction et critique de la réification.
- Lucrèce, *De rerum natura*, II, 1058 ; Cicéron, *De divinatione*, II, 121 ; Sénèque, *De brevitate vitae*, I, 3.

### Transcriptions et entretiens
- Élucid, entretien avec Anthony Galluzzo, *La société de consommation a transformé l'individu et le monde* (mise en ligne le 25 juin 2022).

### Sources primaires et web
- Riot Games, « /dev: Matchmaking Real Talk » (2018) ; « /dev: Matchmaking in 2024 » (2024) ; notes de suivi TrueSkill 2 et client patch 26.24 (décembre 2026).
- Démenti de la *loser's queue* par Riot Games (février 2024) : Gamepressure ; Automaton.
- Brevet Activision US 9,789,406 B2 (Google Patents, 2017) et Chen et al., « EOMM: An Engagement Optimized Matchmaking Framework », *WWW 2017*.
- Michael Ross & Fiore Sicoly, « Egocentric Biases in Availability and Attribution », *Journal of Personality and Social Psychology*, 37(3), 1979.
- Luke Clark et al., « Gambling Near-Misses Enhance Motivation to Gamble and Recruit Win-Related Brain Circuitry », *Neuron*, 61(3), 2009.
