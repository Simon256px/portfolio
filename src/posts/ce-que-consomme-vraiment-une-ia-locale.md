---
title: "IA locale : ce qu'elle consomme vraiment, chiffres en main"
date: 2026-08-13
category: ÉCO WEB
excerpt: "Une requête à une IA locale consomme plus d'énergie qu'une requête à un data center. En France, l'écart de carbone devient presque nul, l'avantage sur l'eau n'est pas celui qu'on croit, et le vrai poids est ailleurs : dans la fabrication de la machine. Le calcul complet, avec mes propres mesures."
---

Une IA qui tourne sur ton PC pollue-t-elle plus ou moins qu'une IA dans un data center ? La question paraît simple ; elle ne l'est pas, parce qu'elle mélange quatre choses différentes. Voici la réponse courte, que la suite démontre :

- **par requête, le local consomme plus d'énergie**, de deux à plusieurs dizaines de fois selon le modèle et la façon de compter ;
- **en France, l'écart de carbone devient presque nul**, grâce à une électricité très peu carbonée ;
- **l'eau n'est pas un avantage clair du local**, contrairement à une idée répandue ;
- **le vrai poids est ailleurs** : dans la fabrication de la machine, qui pèse plus que des décennies de requêtes.

## Le modèle : une requête en quatre facteurs

Pour ne pas mélanger ces quatre choses, j'utilise une décomposition inspirée de l'identité de Kaya, du nom du chercheur japonais Yoichi Kaya, qui a écrit au début des années 1990 les émissions d'un pays comme un produit de facteurs (population, richesse par habitant, énergie par unité de richesse, carbone par unité d'énergie), méthode reprise depuis par le GIEC. Appliquée à l'IA, elle donne :

> **Carbone par an = nombre de requêtes × énergie par requête × carbone par kWh + fabrication de la machine ÷ années d'usage**

Ce modèle sert ici parce que chaque facteur dépend d'un acteur différent : l'énergie par requête dépend de la **technique** (le modèle, la machine), le carbone par kWh de la **géographie** (le réseau électrique), le nombre de requêtes de **ton comportement**, et la fabrication de **ton achat**. On voit alors d'où vient chaque écart, au lieu d'opposer deux chiffres globaux.

Il a deux limites, que je garde en tête jusqu'au bout. Il ne compte que le carbone : l'eau et les métaux demandent leur propre calcul (fait plus bas pour l'eau). Et ses facteurs ne sont pas indépendants : quand l'énergie par requête baisse, le nombre de requêtes a tendance à monter, j'y reviens.

## Facteur 1 : l'énergie par requête

**Le data center.** Google a publié le 21 août 2025 l'énergie d'une requête texte médiane à Gemini : **0,24 Wh**, en comptant les puces, les processeurs, la mémoire, le refroidissement et les machines tenues au repos pour absorber les pics. En ne comptant que les puces de calcul actives, on tombe à 0,10 Wh, un chiffre que Google qualifie lui-même de scénario « optimiste, au mieux ». Google ne dit pas combien de mots contient cette requête médiane.

**Un PC entier, mesuré à la prise.** Brian Peiris a publié en février 2026 des relevés faits avec un wattmètre branché à la prise d'un PC équipé d'une RTX 4070 Ti (12 Go) et d'un vieux processeur i7-4790K. Sa consigne : traduire en français 900 mots d'un texte du domaine public. Son PC consomme 46 W au repos. En multipliant la puissance relevée par la durée de chaque traduction, on obtient :

| Modèle (PC entier, à la prise) | Puissance | Durée | Énergie |
|---|---|---|---|
| granite3.3:2b | 265 W | 7 s | 0,53 Wh |
| gemma3n:e4b | 246 W | 20 s | 1,33 Wh |
| qwen3:8b | 280 W | 24 s | 1,88 Wh |
| glm-4.7-flash (Q4) | 130 W | 295 s | 10,6 Wh |

Le dernier cas est instructif : ce modèle ne tient pas dans les 12 Go de la carte, qui ne travaille alors qu'à 50 % pendant que le processeur prend le relais. La requête dure cinq minutes et coûte vingt fois plus que le petit modèle.

**Ma carte, mesurée de l'intérieur.** J'ai refait la même expérience le 4 décembre 2026 sur ma machine (RTX 4070 Ti SUPER, 16 Go) : traduire en français les 900 premiers mots du chapitre 1 de *La Richesse des nations* d'Adam Smith, deux essais par modèle. Je n'ai pas de wattmètre : j'ai relevé la puissance de la carte graphique seule, plusieurs fois par seconde, et j'ai retiré sa consommation au repos pour garder l'énergie due à la requête.

| Modèle et réglage (carte seule) | Durée | Résultat | Énergie de la requête |
|---|---|---|---|
| gpt-oss:20b, réflexion faible | 10 à 19 s | traduction complète | 0,53 Wh |
| qwen3.5:9b, sans réflexion | 14 s | traduction complète | 0,78 Wh |
| gemma4:12b, sans réflexion | 20 s | traduction complète | 1,23 Wh |
| ministral-3:14b | 20 à 24 s | traduction complète | 1,26 Wh |
| qwen3.5:9b, réflexion activée (réglage par défaut) | 85 s | **aucune traduction** | 5,1 Wh |
| gpt-oss:20b, réflexion élevée | 4 min 38 s | **une fois aucune traduction, une fois une réponse qui tourne en boucle sur 16 000 mots** | 15,4 Wh |

Les deux essais d'une même ligne donnent la même énergie à 7 % près.

Trois leçons sortent de ce tableau.

**Un bon réglage tient entre 0,5 et 1,3 Wh pour la carte seule**, pour une requête assez lourde (900 mots à lire, 900 à écrire). Le plus sobre est aussi le plus gros : gpt-oss:20b n'active qu'une petite partie de ses paramètres à chaque mot, comme je l'expliquais dans le [tuto](/journal/tuto-stack-ia-locale/).

**La réflexion mal choisie multiplie la facture par sept à trente, pour rien.** Avec la réflexion activée, qwen3.5:9b a écrit environ 5 000 mots de raisonnement sur la manière de traduire, a rempli toute sa mémoire de travail (8 192 jetons) et n'a jamais rendu la traduction. En réflexion élevée, avec quatre fois plus de mémoire de travail, gpt-oss:20b a tourné presque cinq minutes ; une fois il n'a rien rendu, l'autre fois il a produit une réponse qui se répète sur 16 000 mots. Pour une tâche qui ne demande pas de raisonner, la réflexion est un gaspillage pur.

**Les chiffres de Brian Peiris sont plus élevés que les miens, et c'est normal** : il mesure le PC entier à la prise, repos compris, avec un processeur de 2014 ; je mesure la carte seule, sans son repos. Les deux bornent la réalité : une bonne requête locale coûte entre 0,5 et 2 Wh selon ce qu'on compte. Elle coûte donc **deux à huit fois** les 0,24 Wh de la requête médiane de Google, sachant qu'une traduction de 900 mots est sans doute plus lourde que cette médiane.

**Pourquoi le data center gagne.** Ce n'est pas un procès du matériel grand public, c'est une question d'occupation. Un serveur d'inférence traite des dizaines de requêtes en même temps sur la même passe de calcul : les poids du modèle sont lus une fois pour tous. Les relevés du banc d'essai InferenceMAX, convertis en énergie par requête par le site Muxup en janvier 2026, donnent environ **0,11 Wh** pour une requête de gpt-oss-120b (un modèle six fois plus gros que celui de ma carte) sur une puce Nvidia B200 servant 128 requêtes à la fois, avec des requêtes de plus de 8 000 jetons en entrée et 1 000 en sortie. Ta machine fait l'inverse : elle sert une seule personne, puis attend. L'auteur prévient que ces chiffres de laboratoire sont sans doute meilleurs que ceux d'un service réel ; l'écart reste d'un ordre de grandeur.

## Facteur 2 : le carbone par kWh

Ici, la géographie renverse la comparaison. En 2025, la production d'électricité française a émis **19,6 g de CO2e par kWh** en émissions directes, et **29,0 g** en comptant le cycle de vie des centrales, avec 95,2 % de production bas carbone (nucléaire et renouvelables), selon le bilan électrique de RTE.

Google, lui, calcule ses 0,03 g par requête avec l'intensité carbone moyenne de son parc mondial en 2024 : 0,03 g pour 0,24 Wh, soit environ **125 g par kWh**, quatre fois plus que l'électricité française en cycle de vie.

Prenons un usage soutenu : cent requêtes comme celle de ma mesure, chaque jour pendant un an, soit 36 500 requêtes.

| Scénario sur un an | Énergie | Carbone |
|---|---|---|
| Local sobre : gpt-oss:20b, réflexion faible (carte seule, 0,53 Wh) | 19 kWh | 0,56 kg |
| Local, PC entier à la prise (qwen3:8b de Brian Peiris, 1,88 Wh) | 69 kWh | 2,0 kg |
| Gemini, requête médiane (0,24 Wh, 0,03 g) | 8,8 kWh | 1,1 kg |
| Local, réflexion élevée mal choisie (15,4 Wh) | 562 kWh | 16 kg |

Pour les lignes locales, le carbone est calculé avec l'électricité française en cycle de vie (29,0 g par kWh) ; pour Gemini, c'est le chiffre publié par Google.

L'énergie varie d'un facteur 2 à 8 entre local et data center ; le carbone, lui, reste dans le même ordre de grandeur, entre la moitié et le double. **Ton PC consomme plus, sur une électricité quatre fois moins carbonée, et les deux effets se compensent presque.** La seule ligne qui sort du lot est celle d'un mauvais réglage : elle pèse quinze fois plus que le data center.

Ce résultat ne se transporte pas. *Mutatis mutandis*, « en écartant les différences pour rendre la comparaison possible » selon la définition du *Petit Robert* : avec l'électricité polonaise ou allemande, bien plus carbonée, le même PC aurait un bilan nettement plus lourd que le data center. C'est un avantage de géographie, pas de technique.

## Facteur 3 : le nombre de requêtes

C'est le facteur qu'on oublie, et le seul qui dépend entièrement de toi. Frédéric Bordage, dans *Sobriété numérique*, rappelle le paradoxe de Jevons : quand une technique rend l'usage d'une ressource plus efficace, la consommation totale de cette ressource peut augmenter au lieu de diminuer. Son exemple : la bureautique devait réduire les impressions, et on n'a jamais autant imprimé, parce qu'imprimer 50 exemplaires ne demande plus qu'un clic.

L'IA locale coche toutes les cases de ce mécanisme : chaque requête est gratuite, sans quota, sans attente. Le risque n'est pas qu'une requête locale coûte trop cher ; c'est qu'on en lance dix fois plus, en traitement par lots, en agents qui tournent la nuit, en modèles de raisonnement qu'on laisse réfléchir longtemps. Dans l'équation, ce facteur multiplie tous les autres. *Gutta cavat lapidem, non vi sed saepe cadendo* : « la goutte creuse la pierre, non par la force, mais en tombant souvent », dit le proverbe latin que cite David Colon dans *La Guerre de l'information*. Une requête ne pèse rien ; cent par jour pendant des années, si.

## Facteur 4 : la fabrication

C'est le facteur qui écrase les trois autres. Selon la brochure de l'ADEME *La face cachée du numérique*, la fabrication d'un ordinateur de 2 kg mobilise **600 kg de matières premières** et émet **103 kg de CO2**, sur 156 kg pour tout son cycle de vie. Bordage le dit autrement : pour un smartphone ou un portable, l'énergie dépensée à la fabrication, l'« énergie grise », est largement supérieure à toute l'électricité consommée pendant son utilisation. Une tour avec une grosse carte graphique pèse plus lourd qu'un portable de 2 kg.

Comparons à l'usage du tableau précédent : 103 kg de fabrication, c'est **50 à 180 ans** de requêtes locales au rythme de cent par jour (de 2,0 à 0,56 kg par an). Même réparti sur cinq ans d'usage, le poids de la fabrication (environ 20 kg par an, et davantage pour une tour) dépasse de dix à près de quarante fois celui des requêtes. **Si tu achètes une machine pour faire tourner de l'IA, l'électricité qu'elle consommera est un bruit de fond à côté du fait de l'avoir achetée.**

## L'eau : pas l'avantage qu'on croit

On lit souvent que le local gagne sur l'eau, parce qu'un PC ne se refroidit pas à l'eau. C'est oublier d'où vient son électricité.

**Côté data center**, Google annonce 0,26 mL d'eau par requête médiane, pour le refroidissement de ses installations. Mistral, dans l'analyse de cycle de vie publiée en juillet 2025 avec Carbone 4 et le soutien de l'ADEME, annonce **45 mL** pour une réponse de 400 jetons de son assistant Le Chat, et 1,14 g de CO2e : des chiffres sans commune mesure avec ceux de Google, parce que les périmètres et les méthodes diffèrent.

**Côté local**, ton PC n'utilise pas d'eau, mais la centrale qui l'alimente, si. Selon la base du Projet Celsius, une centrale nucléaire évapore environ **2,4 à 2,5 litres par kWh** quand elle est refroidie par des tours, et environ 1 litre en circuit ouvert sur un fleuve ou la mer. Autrement dit, **1 à 2,5 mL d'eau évaporée par Wh**. Ces valeurs viennent d'études américaines ; la base ne retient pas encore de moyenne française.

Une requête locale sobre (0,53 Wh pour la carte) fait donc évaporer **0,5 à 1,3 mL** à la centrale ; mesurée à la prise comme chez Brian Peiris (1,88 Wh), **2 à 5 mL**. En face, les 0,26 mL de Google ne comptent que le refroidissement du data center, pas l'eau évaporée pour produire son électricité. En appliquant à ses 0,24 Wh l'ordre de grandeur que le Projet Celsius retient pour l'électricité des data centers américains (2,6 à 4,5 L par kWh), on ajoute 0,6 à 1,1 mL : environ **1 mL** au total, à périmètre comparable.

Sur l'eau, il n'y a donc pas de gagnant clair : tout dépend du périmètre qu'on choisit, et les chiffres publiés ne comptent pas tous la même chose.

## Points faibles : ce que ce calcul ne dit pas

**Les périmètres ne sont pas homogènes.** Google mesure une médiane sur son parc ; Brian Peiris mesure un PC entier à la prise ; je mesure une carte graphique seule ; Mistral fait une analyse de cycle de vie normée. Les rapprocher donne des ordres de grandeur défendables, pas une comparaison certifiée. Quiconque te donne trois décimales sur ce sujet extrapole.

**Ce sont des chiffres d'acteurs.** Google et Mistral publient sur leur propre impact. Google revendique une division par 33 de l'énergie par requête entre mai 2024 et mai 2025, et précise lui-même que ce chiffre n'a pas été vérifié par un tiers indépendant.

**Ma mesure ne compte que la carte graphique.** Le reste du PC (processeur, mémoire, alimentation) ajoute sa part ; le relevé de Brian Peiris, à la prise, donne une idée de l'ensemble.

## Le geste qui compte

Si l'on veut réduire l'empreinte de son IA, l'équation dit où agir, dans l'ordre :

1. **Ne pas acheter de machine pour ça.** Faire tourner les modèles sur du matériel que tu as déjà, ou sur du reconditionné. C'est le seul facteur qui se compte en dizaines de kilos.
2. **Garder la machine longtemps.** La fabrication se divise par les années d'usage : passer de quatre à huit ans divise son poids annuel par deux.
3. **Choisir le bon modèle.** Un modèle qui tient entièrement dans la mémoire de la carte, et un effort de réflexion adapté à la question : ne pas faire réfléchir longuement un modèle pour traduire un paragraphe.
4. **Ne pas lancer dix fois plus de requêtes parce qu'elles sont gratuites.**

L'électricité de la requête elle-même vient en dernier. L'IA locale se défend mieux par ce qu'elle garantit (tes données restent chez toi, l'outil ne change pas sous tes pieds, comme je l'expliquais dans le [tuto pour monter sa stack](/journal/tuto-stack-ia-locale/)) que par un argument écologique qu'elle ne gagne pas. Et l'écologie du numérique, comme pour [les sites web sobres](/journal/mes-stacks-web-preferees/), se joue d'abord dans la durée de vie du matériel.

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Le bilan électrique 2026 de RTE donne des émissions directes de production inférieures à 25 g de CO2e par kWh : 85 %.** Le parc nucléaire produit de nouveau à haut niveau, et 2025 était déjà à 19,6 g.
2. **Google publie une nouvelle estimation de l'énergie par requête de Gemini avant le 31 décembre 2027 : 60 %.**
3. **Un grand fournisseur d'IA (Google, OpenAI, Anthropic, Mistral ou Meta) publie une énergie par requête vérifiée par un tiers indépendant avant le 31 décembre 2027 : 30 %.** Aucun ne l'a fait jusqu'ici, et rien ne les y oblige.

---

**Sources**

- Google, « Measuring the environmental impact of AI inference », 21 août 2025 : [cloud.google.com](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)
- Brian Peiris, « How Much Energy Does Local AI Use? », 20 février 2026 : [brianpeiris.github.io](https://brianpeiris.github.io/how-much-energy-does-local-ai-use/)
- Mesures personnelles du 4 décembre 2026 : RTX 4070 Ti SUPER 16 Go, Ollama, puissance de la carte relevée par `nvidia-smi` toutes les 0,2 s, consommation au repos retirée, deux essais par modèle. Texte traduit : Adam Smith, *An Inquiry into the Nature and Causes of the Wealth of Nations* (1776), livre I, chapitre 1.
- Muxup, « Per-query energy consumption of LLMs », 7 janvier 2026 (mis à jour en février), d'après InferenceMAX : [muxup.com](https://muxup.com/2026q1/per-query-energy-consumption-of-llms)
- RTE, bilan électrique 2025, principaux résultats : [analysesetdonnees.rte-france.com](https://analysesetdonnees.rte-france.com/en/annual-review-2025/keyfindings)
- Mistral AI, « Notre contribution à un standard environnemental mondial pour l'IA », 22 juillet 2025 : [mistral.ai](https://mistral.ai/fr/news/our-contribution-to-a-global-environmental-standard-for-ai/)
- Projet Celsius, « Eau de la production d'électricité, par kWh », mis à jour le 19 novembre 2026 (d'après Macknick et al., NREL, 2012) : [projetcelsius.com](https://projetcelsius.com/ia/base/unites/eau-de-la-production-d-electricite/)
- ADEME, *La face cachée du numérique. Les clés pour agir* (brochure, 2021).
- Frédéric Bordage, *Sobriété numérique* (Buchet-Chastel, 2019), sur l'énergie grise et l'effet rebond.
- *Le Petit Robert de la langue française* (2022), article « mutatis mutandis ».
- David Colon, *La Guerre de l'information* (2023), pour le proverbe *Gutta cavat lapidem*.
