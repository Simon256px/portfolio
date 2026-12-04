---
title: "Jour du dépassement : pourquoi la France passe avant la Pologne"
date: 2026-08-14
category: SCIENCE
excerpt: "Le Jour du Dépassement 2026 tombe six jours plus tard qu'en 2025, et pourtant la situation s'est aggravée. J'ai croisé les dates de 82 pays avec leur électricité, leur revenu et leurs émissions : le mix électrique n'explique presque rien, la consommation explique presque tout, et la date elle-même est un chiffre à manier avec précaution."
---

Le Jour du Dépassement de la Terre 2026 est tombé le **30 juillet**. L'an dernier, les journaux annonçaient le 24 juillet : six jours de gagnés, en apparence. Global Footprint Network, l'organisation qui le calcule, dit l'inverse : une révision à la hausse de la quantité de carbone que les océans absorbent, et quelques ajustements plus petits, ont repoussé la date de **huit jours** ; la dégradation réelle l'a avancée de **deux jours**. Dans la série recalculée cette année, 2025 tombe le 1er août, et 2026 deux jours plus tôt.

Ce genre de piège m'a donné envie de reprendre les chiffres moi-même. J'ai croisé les dates des 82 pays publiées pour 2026 avec trois séries d'Our World in Data (part d'électricité bas carbone, revenu par habitant, émissions de CO2 de consommation) et avec la série mondiale depuis 1972. Une idée répandue n'y survit pas : **celle que le mix électrique d'un pays décide de sa date de dépassement.**

## Le modèle : les trois causes du dépassement

Le mot « dépassement » vient de loin. En 1992, dans *Beyond the Limits*, la suite du rapport au Club de Rome, Donella Meadows et ses coauteurs le définissent ainsi : dépasser, c'est aller au-delà des limites **par inadvertance**, sans le vouloir. Et ils en donnent les causes, « toujours les mêmes » :

1. **un changement rapide** ;
2. **une limite**, au-delà de laquelle ce changement ne devrait pas aller ;
3. **une difficulté de contrôle**, due à l'inattention, à des données fausses, à un retour d'information retardé, à une réponse lente ou à la simple inertie. Leur exemple : un conducteur qui roule trop vite pour que ses freins agissent à temps sur une route verglacée.

J'utilise ce modèle parce que chaque partie de l'article correspond à l'une de ces causes. La **limite**, c'est la biocapacité de la planète, ce qu'elle régénère en un an. Le **changement rapide**, c'est la consommation et la population, et les données disent laquelle des deux pèse. La **difficulté de contrôle**, c'est ce que cet article montre le mieux : on regarde souvent le mauvais indicateur (le mix électrique), et le bon indicateur arrive avec trois ans de retard et se réécrit chaque année.

Le modèle a sa limite : il décrit un système, pas les gens qui le composent. Il ne dit pas qui consomme, ni pourquoi. Pour ça, il faut les chiffres pays par pays.

## Le calcul que tu peux refaire en une ligne

La date de dépassement d'un pays, c'est le jour où l'humanité aurait épuisé la biocapacité annuelle de la planète si tout le monde vivait comme ses habitants. La conversion en « nombre de Terres » est une division :

```
Terres nécessaires = 365 / nombre de jours écoulés depuis le 1er janvier
```

La France dépasse le 24 avril, 113 jours après le 1er janvier : 365 / 113 = **3,2 Terres**. Le Honduras, le 27 novembre : 1,1 Terre.

Ça te permet de vérifier n'importe quelle date annoncée sans dépendre du chiffre mis en avant par le communiqué. Pour les cinq pays dont j'ai vérifié le nombre de Terres publié (France, Pologne, Suède, Danemark, Suisse), la formule retombe sur la valeur de Global Footprint Network au dixième près.

## L'Europe, dans un ordre qui ne ressemble pas à celui qu'on attend

Voici quatorze pays européens, avec la part d'électricité bas carbone (nucléaire et renouvelables) de chacun en 2024.

| Pays | Dépassement 2026 | Terres | Électricité bas carbone (2024) |
|---|---|---|---|
| Luxembourg | 17 février | 7,8 | 90,7 % |
| Danemark | 20 mars | 4,7 | 89,2 % |
| Finlande | 1er avril | 4,1 | 95,3 % |
| Autriche | 2 avril | 4,0 | 86,2 % |
| Suède | 4 avril | 3,9 | 98,8 % |
| Belgique | 11 avril | 3,7 | 76,3 % |
| Irlande | 14 avril | 3,5 | 46,5 % |
| **France** | **24 avril** | **3,2** | **94,9 %** |
| Pologne | 28 avril | 3,1 | 31,1 % |
| Italie | 3 mai | 3,0 | 50,2 % |
| Allemagne | 10 mai | 2,8 | 58,6 % |
| Suisse | 11 mai | 2,8 | 98,1 % |
| Royaume-Uni | 22 mai | 2,6 | 64,9 % |
| Espagne | 4 juin | 2,4 | 76,7 % |

Lis les deux dernières colonnes ensemble. La Suède produit une électricité bas carbone à 99 % et dépasse le 4 avril. L'Espagne, à 77 %, tient jusqu'au 4 juin. Le Danemark, pionnier de l'éolien, dépasse **cinq semaines et demie avant la Pologne**, dont l'électricité reste aux deux tiers fossile. Et la France, à 95 %, passe quatre jours avant elle.

## Ce que disent les corrélations

Une lecture à l'œil ne prouve rien. J'ai donc calculé, pour chaque variable, sa corrélation avec le nombre de Terres (en logarithme, parce que l'empreinte varie d'un facteur dix entre pays) : sur les 72 pays pour lesquels j'ai toutes les données, puis sur les 25 pays européens.

| Ce qu'on teste | Monde (72 pays) : r | Variance expliquée | Europe (25 pays) : r | Variance expliquée |
|---|---|---|---|---|
| Part d'électricité bas carbone | −0,14 | 2 % | +0,10 | 1 % |
| Revenu par habitant (log, parité de pouvoir d'achat) | +0,84 | 70 % | +0,74 | 54 % |
| CO2 territorial par habitant (log) | +0,85 | 72 % | +0,64 | 42 % |
| CO2 de consommation par habitant (log) | +0,88 | 77 % | +0,58 | 33 % |

Un r positif veut dire « plus de Terres », donc un dépassement plus tôt. Les corrélations de rang (Spearman) donnent les mêmes conclusions.

**Le mix électrique n'explique rien** : 2 % de la variance dans le monde, 1 % en Europe. **Le revenu et les émissions expliquent l'essentiel** : 70 à 77 % dans le monde. Plus un pays est riche, plus il consomme, plus il dépasse tôt.

Il reste une nuance, et elle est intéressante. *Ceteris paribus*, « toutes choses égales par ailleurs », comme l'écrivait encore le biologiste August Weismann dans ses leçons de 1902 : à **revenu égal**, une électricité plus propre est associée, dans le monde, à une empreinte un peu plus faible (corrélation partielle de −0,34, soit environ 12 % de ce que le revenu laisse inexpliqué). En Europe, même cet effet disparaît (+0,17). Le mix électrique joue donc un peu, à la marge, entre pays de même niveau de vie ; il ne décide jamais de l'ordre.

L'explication n'a rien de mystérieux. L'empreinte écologique compte tout : l'alimentation, les cultures, la pêche, le bois, les surfaces bâties, et surtout le carbone, qui en représente environ 60 % à l'échelle mondiale selon Global Footprint Network. Et ce carbone est compté **côté consommation**, importations comprises. L'électricité n'en est qu'une tranche. En France, le SDES et l'Insee estiment l'empreinte carbone 2024 à **8,2 tonnes de CO2e par habitant**, contre 5,9 tonnes d'émissions sur le territoire ; la moitié de l'empreinte vient des importations. Une électricité propre ne voit rien de cette moitié-là.

Une précaution : la forte corrélation avec le CO2 de consommation est en partie mécanique, puisque ce CO2 est une composante de l'empreinte. Le résultat le plus solide de ce tableau est donc négatif : **le mix électrique n'explique pas la date.**

## Le monde : ce que la population explique

Passons à l'échelle mondiale, sur la série recalculée de l'édition 2026 des comptes.

En 2000, le dépassement tombait le 23 septembre, soit **1,38 Terre**. En 2026, le 30 juillet, soit **1,74 Terre**. La demande rapportée à la capacité de la planète a augmenté de **26 %** en vingt-six ans.

Sur la même période, la population mondiale est passée de 6,17 milliards (ONU, via Our World in Data) à environ 8,3 milliards : près de 8,2 milliards mi-2024 selon l'ONU, plus environ 70 millions par an. Soit **+34 %**.

La demande a donc moins augmenté que la population : **par habitant, elle a reculé d'environ 6 %**, rapportée à la capacité de la planète. Si chaque habitant avait gardé le niveau de 2000, le dépassement 2026 serait tombé vers le **17 juillet**, deux semaines plus tôt. Les gains par personne ont freiné le mouvement, sans jamais l'inverser : ils ont été mangés par le nombre.

Une réserve qui compte : la biocapacité n'est pas constante, elle bouge avec les rendements agricoles et les révisions de méthode. Ce « −6 % par habitant » mélange donc une baisse de la demande individuelle et une hausse de la capacité. C'est une décomposition arithmétique, pas une mesure.

## Prolonger la courbe : quatre pentes, quatre avenirs

Reste la tentation de prolonger la courbe. J'ai calculé la pente de la série sur quatre fenêtres :

| Fenêtre | Pente | Date projetée en 2050 |
|---|---|---|
| 1972-2026 | −2,9 jours par an | 5 mai |
| 2000-2026 | −2,0 jours par an | 6 juin |
| 2015-2026 | −1,2 jour par an | 1er juillet |
| 2022-2026 | −0,7 jour par an | 14 juillet |

Selon la fenêtre choisie, 2050 tombe en mai ou à la mi-juillet : **plus de deux mois d'écart** pour la même série. La courbe ralentit nettement depuis une quinzaine d'années, mais les cinq dernières valeurs (2 août, 2 août, 1er août, 1er août, 30 juillet) sont trop proches pour dire si c'est un plateau ou une pause. Le creux de 2020, le 18 août, rappelle qu'un choc peut déplacer la date de deux semaines en un an, puis s'effacer.

C'est ici que la troisième cause de Meadows, la difficulté de contrôle, devient concrète. Trois raisons de se méfier de toute projection, y compris celle que te proposerait une IA à qui tu donnerais cette série :

- **Les données récentes sont déjà des estimations.** L'édition 2026 des comptes contient des données complètes jusqu'en 2023 ; 2024 et 2025 sont estimées, et 2026 est prolongée à partir de la tendance. Projeter sur des points eux-mêmes projetés, c'est empiler deux couches de modèle.
- **Le passé est réécrit chaque année.** Global Footprint Network recalcule toute la série depuis 1961 à chaque édition. L'organisation le dit elle-même : quelques points de pourcentage suffisent à déplacer la date de plusieurs jours, et l'ampleur du dépassement compte plus que la date précise.
- **Les chiffres qu'on compare ne sont pas toujours de la même édition.** Les « six jours de mieux » comparent l'édition 2026 à l'édition 2025. Et les dates par pays de 2026, dont celle de la France, ont été publiées en décembre 2025 à partir de l'**édition 2025** et décrivent la situation de 2024 ; la date mondiale du 30 juillet vient de l'**édition 2026**. Le 24 avril français et le 30 juillet mondial ne sortent pas du même modèle.

Un conducteur qui ne voit la route qu'avec trois ans de retard, et dont le rétroviseur se redessine chaque année : c'est presque mot pour mot la difficulté de contrôle décrite par Meadows.

## À quoi ressemblerait la réussite

Pour la France, la réussite se mesure simplement : une date qui recule, d'une édition à l'autre, **à méthode constante**, parce que l'empreinte de consommation baisse, importations comprises. Le but final serait une Terre : diviser l'empreinte par 3,2.

Le seul rythme mesuré dont on dispose est celui de l'empreinte carbone, qui forme l'essentiel de l'empreinte écologique : selon le SDES et l'Insee, elle a baissé de **32 % par habitant entre 1990 et 2024**, soit environ 1,1 % par an. Mon calcul : si toute l'empreinte suivait ce rythme, la diviser par 3,2 prendrait **un peu plus d'un siècle**. Pour y arriver en vingt-cinq ans, il faudrait baisser d'environ 4,5 % par an, quatre fois plus vite.

Concrètement, ça veut dire suivre les bons indicateurs, dans cet ordre :

1. **l'empreinte de consommation par habitant**, importations comprises, plutôt que les émissions sur le territoire ou la part d'électricité propre ;
2. **la comparaison à l'intérieur d'une même édition** des comptes, jamais d'une annonce à l'autre ;
3. **la durée de vie des objets**, parce que la fabrication pèse plus que leur usage, comme je le montrais pour [l'IA locale](/journal/ce-que-consomme-vraiment-une-ia-locale/).

## Points faibles : ce que mon propre calcul ne vaut pas

**Mes années ne coïncident pas tout à fait.** Les dates par pays décrivent 2024 ; mon électricité et mon revenu sont de 2024 ; le CO2 de consommation, de 2023 (dernière année disponible). C'est cohérent à un an près, ce qui suffit pour des ordres de grandeur, pas pour trois décimales.

**Il manque des pays.** Global Footprint Network écarte une vingtaine de pays pour qualité de données, dont la Norvège, les Pays-Bas, l'Islande et l'Estonie ; il m'en manque dix autres dans les séries d'Our World in Data. Surtout, les 13 pays qui ne dépassent pas du tout (le Bangladesh, par exemple) n'ont pas de date et sortent de l'échantillon : mes 72 pays sont tous des pays en dépassement, ce qui réduit l'écart entre les plus sobres et les plus gourmands.

**Une corrélation ne dit rien de la cause.** Le revenu est lié à presque tout : la surface de logement, les kilomètres parcourus, la viande dans l'assiette, les importations. Dire « c'est le revenu » revient surtout à dire « c'est la consommation ».

**L'indicateur lui-même est contesté.** L'empreinte écologique ramène des choses hétérogènes (forêts, poissons, carbone) à une seule unité, l'hectare global. C'est un choix de méthode défendable, pas une mesure physique, et sa composante carbone domine au point de masquer le reste.

## Ce qu'il faut en retenir

Au niveau d'un pays, la date de dépassement suit le niveau de consommation, pas le mix électrique : c'est pour ça que la France, avec l'une des électricités les plus propres d'Europe, dépasse quatre jours avant la Pologne. Au niveau mondial, la date avance moins vite que la population ne grandit, mais elle avance encore. Et la date elle-même est la sortie d'un modèle, réécrite chaque année.

Ça ne rend pas la décarbonation de l'électricité inutile : elle agit sur les émissions, qui comptent, et elle rend possible l'électrification du reste. Mais elle ne rachète pas la consommation. *Est modus in rebus*, « il y a une mesure en toute chose », disait Horace ; dans *Les Misérables*, Victor Hugo en fait un jeu de mots : « Il faut une limite, même aux rébus ». **Un pays peut produire une électricité presque entièrement propre et consommer comme quatre planètes. La Suède le fait déjà.**

Alors, la prochaine fois qu'un communiqué t'annonce des jours gagnés, fais le seul geste qui vaille : regarde l'édition des comptes. Si elle a changé, tu ne compares pas deux années, tu compares deux modèles. C'est pour ça que je préfère [lire les sources primaires](/journal/pourquoi-agregateur-actualite-scientifique/) plutôt que les titres.

## Trois tests pour plus tard

1. **La date de dépassement de la France pour 2027, publiée par Global Footprint Network, tombe entre le 15 avril et le 5 mai : 80 %.** Les dates par pays bougent peu d'une édition à l'autre, sauf révision de méthode.
2. **Le Jour du Dépassement mondial annoncé pour 2027 tombe avant le 30 juillet : 50 %.** La tendance récente est presque plate, et une révision de méthode peut déplacer la date de plusieurs jours dans un sens comme dans l'autre.
3. **Dans l'édition 2027 des comptes, la date recalculée de 2026 s'écarte d'au moins deux jours du 30 juillet : 60 %.** Cette année, 2025 a bougé de huit jours entre deux éditions.

Je les relirai à leur publication, en 2027.

---

**Sources**

- Global Footprint Network, calcul 2026 du Jour du Dépassement (date, révision océanique, données complètes jusqu'en 2023) : [overshoot.footprintnetwork.org](https://overshoot.footprintnetwork.org/2026-calculation/)
- Global Footprint Network, dates par pays pour 2026 (édition 2025 des comptes, 82 pays) et nombre de Terres : [overshoot.footprintnetwork.org](https://overshoot.footprintnetwork.org/newsroom/country-overshoot-days/)
- Global Footprint Network, série recalculée 1972-2026 (édition 2026) : [overshoot.footprintnetwork.org](https://overshoot.footprintnetwork.org/newsroom/past-earth-overshoot-days/)
- Global Footprint Network, « Why past Earth Overshoot Day dates keep changing » (2017, mis à jour en 2018) : [overshoot.footprintnetwork.org](https://overshoot.footprintnetwork.org/why-past-earth-overshoot-day-dates-keep-changing/)
- Global Footprint Network, part du carbone dans l'empreinte mondiale (environ 60 %) : [footprintnetwork.org](https://footprintnetwork.org/?p=6887)
- Our World in Data : part d'électricité bas carbone (Ember, Energy Institute), PIB par habitant en parité de pouvoir d'achat (Banque mondiale), CO2 de consommation et territorial par habitant (Global Carbon Project), population (ONU) : [ourworldindata.org](https://ourworldindata.org/)
- ONU, World Population Prospects 2024 : [un.org](https://www.un.org/development/desa/pd/world-population-prospects-2024)
- SDES et Insee, empreinte carbone de la France 1990-2024 : [statistiques.developpement-durable.gouv.fr](https://www.statistiques.developpement-durable.gouv.fr/lempreinte-carbone-de-la-france-de-1990-2024)
- Calculs personnels du 4 décembre 2026 : corrélations de Pearson et de Spearman, corrélations partielles, pentes par moindres carrés.
- Donella Meadows, Dennis Meadows et Jørgen Randers, *Beyond the Limits* (1992), p. 23-24.
- August Weismann, *Vorträge über Descendenztheorie* (1902), pour l'usage de *ceteris paribus*.
- Victor Hugo, *Les Misérables* (1862), pour *Est modus in rebus*.
