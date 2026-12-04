---
title: "League of Legends : tu observes juste, tu conclus faux"
date: 2026-08-31
category: RÉFLEXION
excerpt: "Le winrate collé à 50 %, les neuf défaites d'affilée, les coéquipiers qui semblent saboter, la loser's queue, le jeu qui retient : cinq plaintes, cinq observations exactes. Aucune n'a la cause qu'on lui prête. Un classement parfaitement juste produit les cinq symptômes sans que personne ait eu à les vouloir, et une formule simple montre pourquoi ta progression ne se voit pas dans ton winrate."
---

Une partie classée dure environ 30 minutes. **Mille parties, c'est 500 heures** : vingt et un jours pleins, plus de trois mois de travail à temps plein.

Garde ce chiffre de côté. Il ne prouve rien tout seul, et je le retire moi-même plus bas, mais il donne la mise.

Voici les cinq plaintes qu'on entend toujours :

1. le taux de victoire reste collé à 50 % quoi qu'on fasse ;
2. les séries de défaites sont anormales ;
3. il existe une « file des perdants » (*loser's queue*) ;
4. les coéquipiers semblent saboter ;
5. le jeu est conçu pour retenir plutôt que pour faire progresser.

**Je les accorde toutes les cinq.** Aucune n'est un fantasme, et les chiffres donnent raison au joueur plus souvent qu'on ne le lui dit. Mais aucune n'a la cause qu'on lui prête, et la cause commune aux cinq est plus dérangeante que le complot.

## Le modèle : un thermostat

Un classement comme celui de League of Legends fonctionne, dans son principe, comme le système Elo des échecs : chaque joueur a une **estimation de niveau** cachée (le MMR), elle monte quand il gagne, baisse quand il perd, et le jeu l'apparie avec des joueurs d'estimation proche.

C'est un **thermostat**. Sa sortie n'est pas ton winrate, c'est ton rang. Le winrate est le **signal d'erreur** : s'il s'écarte de 50 %, c'est que l'estimation est fausse, et le système la corrige jusqu'à ce qu'il y revienne. Un thermostat qui marche ramène toujours son signal d'erreur à zéro.

Pourquoi ce modèle ? Parce que les cinq plaintes portent sur des grandeurs que le joueur voit (winrate, séries, coéquipiers) et attribuent une intention à ce qu'il ne voit pas (le calcul). Un modèle de régulation sépare exactement ces deux couches : ce qui est mesuré, et ce qui est réglé.

### Où le modèle s'arrête

Le thermostat suppose un duel. League se joue à **cinq contre cinq** : le système apparie des équipes, avec des moyennes de niveau, des rôles, des files à deux, des champions qui n'ont pas la même difficulté. Il suppose aussi que chaque partie est indépendante de la précédente. C'est faux pour un humain : la fatigue et l'énervement (le *tilt*) font qu'une défaite rend la suivante plus probable. Enfin, les points affichés (LP) ne sont pas le MMR : leur gain varie selon l'écart entre les deux. Le modèle décrit la logique du système, pas son réglage exact.

### Une méthode : lire la progression au bon endroit

Le modèle donne une formule exacte, et c'est l'outil de cet article. Suppose que chaque victoire rapporte 20 LP et que chaque défaite en coûte 20. Sur N parties, avec un taux de victoire w, tu gagnes 20 × N × (2w − 1) LP. Donc :

**w − 0,5 = ΔLP ÷ (40 × N)**

Lis-la dans les deux sens.

- **Tu montes de quatre divisions (400 LP) en 1 000 parties.** C'est une progression énorme. Ton winrate sur la période : 50 % + 400 ÷ 40 000 = **51 %**.
- **Ton winrate est de 53 %.** Tu gagnes en moyenne 20 × 0,06 = **1,2 LP par partie**, soit environ **83 parties par division**.

J'ai vérifié par simulation : un joueur dont le vrai niveau monte de 200 points Elo en 1 000 parties, apparié à chaque fois à son estimation du moment, finit avec un winrate moyen de **51 %**, et le système le rattrape presque entièrement (estimation finale à 6 points de son vrai niveau).

Maintenant, la question statistique. Sur 100 parties, la marge d'erreur à 95 % sur un taux de victoire est de **± 9,8 points**. Pour la ramener à ± 3 points, il faut environ **1 070 parties**.

**Il te faut 83 parties pour monter d'une division, et un millier pour que ton winrate distingue un 53 % d'un 50 %.** Le chiffre que tu regardes après chaque partie n'est pas truqué. Il est braqué sur la mauvaise grandeur : **ta progression s'inscrit dans ton rang, presque pas dans ton winrate.**

## 1. Ton winrate ne bougera pas, et ce n'est pas une punition

Un appariement qui fonctionne te donne, à chaque partie, des adversaires de ta force. Si chaque match est un pile ou face, **ton taux de victoire à long terme vaut 50 % quel que soit ton niveau réel.**

C'est ce que Riot dit viser. Dans un article de développeurs de 2018, le studio écrit que la plupart des équipes ont [une probabilité de victoire attendue de 50 %, à un point près](https://nexus.leagueoflegends.com/en-us/2018/02/dev-matchmaking-real-talk/). En 2024, il annonce viser [environ 50 % pour les nouveaux joueurs](https://www.leagueoflegends.com/en-us/news/dev/dev-matchmaking-in-2024/), en reconnaissant qu'ils sont alors autour de 46 %, ce qui montre que les 50 % sont un objectif de placement, pas un résultat forcé.

La difficulté du dossier est là :

| L'hypothèse du complot | Ce que produit un système honnête |
|---|---|
| Le jeu te fait perdre pour te ramener à 50 % | Le jeu te donne des matchs à 50/50 |
| Ton winrate est l'objectif visé | Ton winrate est la **conséquence** |
| Si tu progresses, on te freine | Si tu progresses, ton rang monte jusqu'à ce que tu retrouves 50 % |

**Les deux hypothèses produisent la même observation.** L'expérience vécue ne permet pas de trancher, et c'est pour ça que la théorie ne mourra pas. Mais la formule ci-dessus tranche à ta place : ton 50 % n'est pas la preuve qu'on te bloque, c'est la preuve que le thermostat fonctionne.

Le cas du *smurf* se règle de la même façon. Un smurf est un joueur fort placé bas : il gagne jusqu'à ce que l'estimation le rattrape. **Son 70 % est le régime transitoire du système ; ton 50 % en est le régime permanent.** Deux endroits de la même courbe.

## 2. Tes séries de défaites sont celles du hasard

J'ai tiré vingt mille fois une suite de 1 000 parties à 50 %, sans aucun truquage. En moyenne, une telle carrière contient :

- **62 séries** d'au moins trois défaites d'affilée ;
- **16 séries** d'au moins cinq ;
- **4 séries** d'au moins sept ;
- et une plus longue série de **neuf défaites** (médiane). Dans 62 % des carrières simulées, elle atteint au moins neuf ; dans 38 %, au moins dix.

Neuf de suite, ce n'est pas une anomalie : **c'est l'événement attendu** d'une carrière de mille parties. Il dure une soirée entière, et il est inoubliable.

Et un détail devrait te faire tiquer : **personne ne parle de *winner's queue*.** Neuf victoires d'affilée sont exactement aussi probables. Quand elles arrivent, on ne dit pas que le système nous a portés, on dit qu'on était en forme.

Claude Bernard a nommé ce raisonnement en 1865, dans l'*Introduction à l'étude de la médecine expérimentale* : le ***post hoc, ergo propter hoc*** (« après cela, donc à cause de cela ») des médecins, auquel on se laisse très facilement entraîner, écrit-il, « surtout si le résultat de l'expérience ou de l'observation favorise une idée préconçue ». Une explication qui ne se déclenche que sur les défaites n'est pas une observation. **C'est une attribution.**

## 3. La loser's queue existe, mais pas là où tu la cherches

Ici, il faut être précis, parce que la moitié est vraie.

**Ce qui est documenté porte un numéro** : le brevet américain **US 9 789 406**, *System and method for driving microtransactions in multiplayer video games*, [déposé par Activision en 2015 et délivré le 17 octobre 2017](https://patents.google.com/patent/US9789406B2/en). Il décrit un système qui apparie un débutant avec un joueur mieux équipé pour lui donner envie d'acheter les mêmes objets, puis place l'acheteur dans une partie où l'objet brillera, pour renforcer le plaisir de l'achat et encourager les suivants. **L'appariement comme instrument de vente**, écrit et accordé.

Côté méthode, en février 2017, des chercheurs dont deux d'Electronic Arts publient [**EOMM: An Engagement Optimized Matchmaking Framework**](https://arxiv.org/abs/1702.06820) (conférence WWW 2017). Ils posent que l'appariement fondé sur l'équité n'est pas optimal pour l'engagement, et que l'appariement à niveau égal n'est qu'un cas particulier de leur cadre. Leur démonstration est une simulation construite sur des données réelles d'un jeu d'EA, en un contre un.

L'honnêteté coupe dans les deux sens. Activision a déclaré qu'il s'agissait d'[un brevet exploratoire, déposé par une équipe de R&D indépendante de ses studios, et jamais implémenté dans un jeu](https://www.gamespot.com/articles/activision-clarifies-its-patent-for-encouraging-mi/1100-6454147/). Et en février 2024, le concepteur principal du *gameplay* de League, Matt Leung-Harrison, a affirmé publiquement [qu'il n'existe pas de loser's queue et que l'appariement ne regarde que le MMR](https://www.gamepressure.com/newsroom/does-lol-have-losers-queue-devs-finally-explain-myth/z96919).

D'où l'état exact du dossier, en trois lignes à garder séparées :

| Ce qui existe | Statut |
|---|---|
| La **méthode** d'appariement optimisé pour l'engagement | publiée en 2017, simulation sur données d'EA |
| Le **brevet** d'appariement au service de la vente | délivré à Activision en 2017, déclaré non implémenté |
| Son **usage chez Riot** | aucune preuve, démenti par l'éditeur |

« Réel et documenté » s'applique à la technique, pas à son emploi dans League. Additionner les trois lignes parce qu'elles pointent dans la même direction est la faute qu'attend un contradicteur : il réfutera la troisième et fera disparaître les deux premières avec.

Le réflexe qui pousse à les additionner a un nom latin : ***cui bono*** ? « À qui profite ? », la question que Cicéron prête au juge Lucius Cassius. Hannah Arendt note, dans *Les Origines du totalitarisme*, que des siècles d'histoire européenne ont appris à juger chaque action politique par son *cui bono*. C'est une bonne question pour un crime. C'est une mauvaise question pour un système qui produit ses effets sans que personne les veuille.

Et voici l'argument qui règle la question mieux qu'un démenti : **tu n'as pas besoin de cette hypothèse.** Le winrate figé et les neuf défaites sont entièrement produits par un système honnête. Une explication superflue n'est pas seulement non prouvée : elle n'explique rien de plus que celle qu'elle remplace.

## 4. Tes coéquipiers te font perdre, quatre fois sur cinq, et sans le vouloir

La première moitié de la réponse te donne raison.

**Tu es un joueur sur dix dans la partie, et un sur cinq dans ton équipe.** Si les responsabilités se répartissaient au hasard entre les cinq, ta part serait d'une défaite sur cinq. **Dans environ 80 % de tes défaites, le principal responsable de ton côté n'est pas toi.** Sur 500 défaites, tu es le maillon faible dans une centaine.

Ce n'est pas un biais, c'est de l'arithmétique. Le dérapage est ailleurs : entre **« ce n'est pas ma faute »** et **« il l'a fait exprès »**. Et ce glissement-là est mesuré depuis 1979.

Michael Ross et Fiore Sicoly interrogent [37 couples mariés](https://psycnet.apa.org/doi/10.1037/0022-3514.37.3.322) sur leur part dans vingt activités du foyer : dans la plupart des couples, les deux parts additionnées dépassent le total, et ceux qui se rappellent le plus d'exemples de leurs propres contributions sont ceux qui surestiment le plus. Dans la même série d'études, ils interrogent **158 basketteurs universitaires** sur le tournant d'un match récent : la grande majorité le décrit comme déclenché par une action de **leur propre équipe**, très peu par l'adversaire.

L'explication tient à la mémoire, et elle produit deux effets qui se cumulent dans une partie classée.

**Tu compares tes intentions à ses résultats.** Tu sais pourquoi tu as tenté cette rotation : tu avais une raison. De lui, tu ne vois que le résultat. Sa faute ressemble à une décision, la tienne à une circonstance.

**Et tu cherches la cause dans ton camp.** L'excellence de l'équipe d'en face est l'explication que personne ne regarde.

Le sabotage réel existe : déconnexions, abandons, *griefing* volontaire sont attestés et sanctionnés. La question n'est pas « est-ce que ça existe » mais « à quelle fréquence », et cette fréquence, **tu ne peux pas l'estimer depuis ta chaise**, parce que ton échantillon est faussé à la source.

Dernier tour d'écrou : **tu es toi-même, environ une fois sur cinq, le coéquipier qui a fait perdre quelqu'un.** Ces parties-là, tu ne t'en souviens pas. C'est exactement ce que Ross et Sicoly ont mesuré.

## 5. Le jeu est conçu pour te retenir, mais le piège n'est pas où tu crois

Les faits commerciaux d'abord. Riot Games appartient [à Tencent à 100 % depuis décembre 2015](https://next.ink/15902/97761-tencent-rachete-parts-restantes-riot-editeur-league-of-legends/). En 2024, le skin *Immortalized Legend* d'Ahri dépasse [430 dollars pour le lot complet](https://www.pcgamesn.com/league-of-legends/lol-immortalized-legend-ahri-shop-line). En 2025, *Radiant Serpent* Sett n'est vendu que par tirages au sort, [garanti au bout de 80 tirages, soit environ 250 dollars](https://gameleap.com/articles/next-exalted-lol-skin-radiant-serpent-sett-how-to-get-it). Et la mission de première victoire du jour existe pour une raison simple : une récompense qui ne se déclenche qu'une fois par jour te fait revenir demain.

Tout ça est vrai. Mais ce n'est pas le mécanisme principal, et le principal ne coûte rien à personne.

**Première prémisse.** En psychologie expérimentale, depuis les travaux de Ferster et Skinner (*Schedules of Reinforcement*, 1957), on sait qu'un renforcement systématique produit un comportement qui s'éteint vite quand la récompense cesse, alors qu'un renforcement **intermittent et imprévisible** (le « ratio variable » : tu gagnes une fois sur N, sans savoir laquelle) produit un comportement très soutenu et parmi les plus résistants à l'extinction. C'est la forme des machines à sous.

**Seconde prémisse**, établie plus haut : un appariement juste te donne une victoire imprévisible environ une fois sur deux, indéfiniment.

**Un classement parfaitement équitable est donc un programme de renforcement intermittent.** Ce ne sont pas deux choses qui se ressemblent : c'est le même objet décrit dans deux vocabulaires.

L'argument est meilleur que celui de la triche pour trois raisons. Il ne suppose la mauvaise foi de personne. Il ne peut pas être démenti par un message de développeur, puisqu'il n'accuse pas. Et il tient même si l'entreprise est irréprochable : **plus l'appariement est juste, plus le piège est efficace.**

Une pièce de plus, documentée en 2009. Luke Clark et ses collègues placent des volontaires sous IRM devant une machine à sous simplifiée. [Les **quasi-victoires** sont jugées moins agréables qu'une défaite franche](https://pmc.ncbi.nlm.nih.gov/articles/PMC2658737/), activent pourtant des zones cérébrales qui répondent aussi aux gains, et **augmentent l'envie de rejouer**. Le détail décisif : l'effet sur l'envie de rejouer n'apparaît que lorsque **le participant a lui-même choisi** son coup, pas quand l'ordinateur l'a fait. Le sentiment de contrôle fait lire la quasi-victoire comme une compétence en train de s'acquérir.

Transpose. Le combat perdu à un joueur près, la partie où « si le jungler était venu ». **Ce ne sont pas des défaites, ce sont des quasi-victoires**, et là où le joueur de casino n'a qu'une illusion de contrôle, toi tu en as un vrai. Pour ce mécanisme, ça n'aide pas, ça amplifie.

Je maintiens une séparation : **un jeu peut être monétisé de façon agressive et avoir un appariement honnête.** Deux équipes, deux logiciels, deux décisions. Les confondre permet à l'éditeur de réfuter la seconde accusation et de laisser filer la première.

## Trois échelles

**La partie.** Dix joueurs, trente minutes. À cette échelle, tout est attribution : qui a fait perdre, quel combat a basculé. C'est l'échelle de Ross et Sicoly, et c'est la plus trompeuse, parce que ta mémoire choisit les preuves.

**La carrière.** Mille parties, cinq cents heures. À cette échelle, les séries de neuf défaites sont normales, le winrate ne bouge presque pas, et la seule mesure fiable de la progression est le rang. Chaque année, le rang affiché redescend au début de la saison classée, alors que le MMR caché, lui, n'est pas effacé (en avril 2026, Riot a dû faire exception en remettant aussi le MMR des rangs Maître et au-dessus à zéro, après [avoir reconnu des erreurs de réglage](https://www.pcgamesn.com/league-of-legends/lol-hard-reset-apex-ranks-2026)). **Le système efface ce que tu regardes et conserve ce que tu ne peux pas voir.**

**L'industrie.** À cette échelle, il y a des brevets, des articles de recherche sur l'engagement, un propriétaire qui vit des achats en jeu, et une recette qui se retrouve partout :

| Le dispositif | La récompense imprévisible | La jauge sans fin | Le contrôle |
|---|---|---|---|
| Machine à sous | le tirage | le crédit | appuyer soi-même |
| Fil infini | la vidéo qui vaut le coup | le fil n'a pas de fond | le geste du pouce |
| Gacha | le tirage rare | la collection | choisir quand tirer |
| Application de rencontre | le match | la pile de profils | le *swipe* |
| Application de trading | la variation du cours | le portefeuille | passer l'ordre |
| Classement compétitif | la victoire une fois sur deux | le rang, réinitialisé | jouer mieux |

Aucun de ces dispositifs n'a eu besoin d'être conçu méchamment. Un fil qui charge la suite est une bonne idée d'ergonomie ; un appariement équilibré est une exigence de justice. La recette se forme dès qu'un système est réactif et imprévisible, et dans un affrontement entre humains, l'imprévisibilité n'est pas un choix de conception, c'est la nature de la chose.

## Ce que les cinq observations ont en commun

Cinq observations exactes, et cinq fois la même erreur d'attribution : *quelqu'un me fait ça.*

Pourquoi toujours l'intention ? Parce que c'est la seule explication disponible depuis ta chaise. Tu vois des résultats et aucun mécanisme : le MMR est caché, le calcul des LP est opaque, et les seules quantités affichées sont celles qui contiennent le moins d'information.

C'est le mécanisme que je décris à propos [de l'absence d'adulte aux commandes](/journal/les-adultes-n-existent-pas-et-l-ia-non-plus/) : le problème n'est pas l'erreur, c'est l'absence de signal de retour. Et, comme pour [la farine du boulanger](/journal/la-farine-du-boulanger/), on ne t'a rien retiré : on t'a retiré la capacité de voir l'autre moitié de la transaction.

**On n'invente pas des complots parce qu'on est bête. On en invente quand on n'a aucun autre moyen de comprendre ce qui nous arrive.**

Et personne, chez Riot, n'a eu à décider que ta progression serait invisible dans ton winrate. Une équipe a cherché à rendre les matchs équilibrés. **C'est [un résultat sans auteur](/journal/argent-public-personne-ne-controle/)**, et ce sont les plus difficiles à corriger, parce qu'il n'y a personne à convaincre.

## À quoi ressemblerait la réussite

On saurait que le problème est réglé si :

- **le client affichait la progression au lieu du seul winrate** : l'évolution du MMR sur cent parties, avec sa marge d'erreur, plutôt qu'un pourcentage qui ne bouge pas ;
- **le joueur mesurait une erreur précise par semaine** (les morts avant 10 minutes, les vagues perdues, les objectifs manqués), une grandeur qu'une seule partie suffit à constater ;
- **les tirages payants étaient séparés du jeu classé** dans les esprits comme dans les règles : on peut critiquer l'un sans accuser l'autre ;
- **la question « qu'est-ce qu'on m'a promis ? » remplaçait la question « qui me fait ça ? ».**

## Points faibles : cinq objections, dont trois qui font mal

**L'argument du renforcement intermittent prouve beaucoup trop.** Il décrit aussi la pêche, la recherche scientifique, la drague, l'écriture et la création d'entreprise. Si le schéma de récompense suffisait à condamner une activité, il faudrait condamner presque tout ce que les humains font volontairement. **Le schéma seul n'est pas un verdict.**

**Les 500 heures ne valent rien toutes seules.** Personne ne dit d'un lecteur qu'il a « perdu » 500 heures dans des romans. Si le critère est « ça ne produit rien », tous les loisirs tombent. Je les ai posées en ouverture pour les retirer ici : c'est un préjugé moral déguisé en arithmétique.

**L'argument statistique se retourne.** Si 100 parties ne suffisent pas à prouver que tu progresses, elles ne suffisent pas non plus à prouver que le système triche, ni qu'il ne triche pas. Je ne peux pas conclure sur un appariement optimisé pour l'engagement depuis un fauteuil, et je ne conclus pas. Et si tes séries de défaites dépassent celles du hasard, le premier suspect est le *tilt*, pas le serveur.

**Deux transpositions sont fragiles.** L'étude sur les quasi-victoires porte sur un jeu de hasard sans compétence, alors que League en demande. Ross et Sicoly ont étudié des couples et des équipes de basket, pas des inconnus anonymes. Et le « un sur cinq » ignore que les rôles n'ont pas le même poids.

**Le vécu ne se remplace pas.** Les calculs sont vérifiables, la bibliographie aussi. Mais mille parties classées apprennent des choses qu'aucun tableur ne contient.

## Le vrai arbitrage

Il faut un critère qui sépare ce qui est légitime de ce qui ne l'est pas, et ni le temps passé, ni la productivité, ni le schéma de récompense ne conviennent, puisque les trois condamnent aussi le roman et la pêche.

Le voici : **est-ce que l'activité tient ce qu'elle promet ?**

Un roman promet une histoire et la donne. La guitare promet que tu sauras jouer : au bout de 500 heures, tu sais jouer, et **la progression n'est pas effacée en janvier.**

Un classement promet une progression, et c'est la seule chose qu'il ne peut pas montrer là où tu la cherches : le winrate revient à 50 % **parce que** le système est juste, et le rang redescend **parce que** la saison recommence. Ce n'est pas malgré l'honnêteté du système, c'est à cause d'elle. **Ce n'est pas du temps perdu, c'est du temps pris sous une promesse que l'affichage ne sait pas tenir.**

Trois positions restent tenables, et une ne marche pas.

**Jouer pour jouer**, pour la partie de ce soir, pour les amis en vocal. La promesse est « une bonne partie », et elle est tenue.

**T'entraîner**, et alors accepte le prix. Une étude exploratoire sur [913 joueurs de Challenger à Émeraude I](https://sportrxiv.org/index.php/server/preprint/view/479) (Bennett, Poulus et Novak) montre que les meilleurs jouent **plus souvent et plus régulièrement**, avec moins de jours sans partie et moins de variation d'un jour à l'autre. La signature d'un entraînement, pas d'une frénésie. Et prends un autre indicateur que le winrate : ton rang sur la durée, et l'erreur précise sur laquelle tu travailles cette semaine.

**Enchaîner les parties en espérant que le winrate bouge.** C'est la seule qui ne peut pas fonctionner : tu pousses sur un thermostat, et il aura raison.

Reste la manière de le dire à quelqu'un. Ne lui dis pas qu'il est fou : c'est faux, et [tu ne montrerais que ton propre affect](/journal/spinoza-a-l-epreuve-de-l-ia/). Demande-lui ce qu'on lui a promis.

**Tout ce qu'il observe est vrai. C'est l'explication qu'il en tire qui est fausse**, et une explication fausse a un coût précis : elle l'empêche d'agir sur la seule chose qui bouge encore.

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Au 31 décembre 2027, le client de League of Legends n'affiche toujours pas de MMR chiffré aux joueurs : 85 %.** Riot a toujours préféré montrer le rang.
2. **D'ici fin 2027, aucune preuve publique (document interne, décision de justice, publication de Riot) ne montre un appariement classé de League optimisé pour l'engagement plutôt que pour l'équilibre : 90 %.**
3. **D'ici fin 2027, un règlement européen encadrant spécifiquement les tirages payants dans les jeux vidéo est définitivement adopté : 15 %.** Un texte peut être proposé ; son adoption par le Parlement et le Conseil prend en général plus longtemps.

---

**Sources**

- Riot Games, [« /dev: Matchmaking Real Talk »](https://nexus.leagueoflegends.com/en-us/2018/02/dev-matchmaking-real-talk/) (2018) ; [« /dev: Matchmaking in 2024 »](https://www.leagueoflegends.com/en-us/news/dev/dev-matchmaking-in-2024/)
- Démenti de la loser's queue (février 2024) : [Gamepressure](https://www.gamepressure.com/newsroom/does-lol-have-losers-queue-devs-finally-explain-myth/z96919) ; [Automaton](https://automaton-media.com/articles/newsjp/20240215-282651/)
- Brevet US 9 789 406 : [Google Patents](https://patents.google.com/patent/US9789406B2/en) ; [Game Informer](https://gameinformer.com/b/news/archive/2017/10/17/activision-patent-encourages-microtransaction-spending-through-matchmaking) ; réponse d'Activision : [GameSpot](https://www.gamespot.com/articles/activision-clarifies-its-patent-for-encouraging-mi/1100-6454147/)
- Chen et al., [« EOMM: An Engagement Optimized Matchmaking Framework »](https://arxiv.org/abs/1702.06820), WWW 2017.
- Michael Ross et Fiore Sicoly, [« Egocentric Biases in Availability and Attribution »](https://psycnet.apa.org/doi/10.1037/0022-3514.37.3.322), *Journal of Personality and Social Psychology*, 37 (3), 1979.
- Luke Clark et al., [« Gambling Near-Misses Enhance Motivation to Gamble and Recruit Win-Related Brain Circuitry »](https://pmc.ncbi.nlm.nih.gov/articles/PMC2658737/), *Neuron*, 61 (3), 2009.
- Charles B. Ferster et B. F. Skinner, *Schedules of Reinforcement* (1957).
- Tencent et Riot : [Next](https://next.ink/15902/97761-tencent-rachete-parts-restantes-riot-editeur-league-of-legends/) ; prix des skins : [PCGamesN](https://www.pcgamesn.com/league-of-legends/lol-immortalized-legend-ahri-shop-line), [Gameleap](https://gameleap.com/articles/next-exalted-lol-skin-radiant-serpent-sett-how-to-get-it)
- Remise à zéro des rangs Maître et au-dessus (avril 2026) : [PCGamesN](https://www.pcgamesn.com/league-of-legends/lol-hard-reset-apex-ranks-2026)
- Bennett, Poulus et Novak, [« The practice behaviours of expert League of Legends players: An exploratory study »](https://sportrxiv.org/index.php/server/preprint/view/479) (SportRxiv).
- Claude Bernard, *Introduction à l'étude de la médecine expérimentale* (1865) (*post hoc, ergo propter hoc*) ; Hannah Arendt, *Les Origines du totalitarisme* (1951) (*cui bono*) ; Cicéron, *Pour Sextus Roscius d'Amérie*, 84.
- Calculs et simulations personnels (20 000 carrières de 1 000 parties ; 2 000 carrières d'un joueur qui progresse de 200 points Elo).
- Recherche personnelle du 4 décembre 2026 dans ma bibliothèque (environ 1 900 livres en texte).
