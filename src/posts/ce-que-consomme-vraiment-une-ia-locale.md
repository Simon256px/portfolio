---
title: "IA locale : ce qu'elle consomme vraiment, chiffres en main"
date: 2026-08-13
category: ÉCO WEB
excerpt: "Une requête sur une IA locale consomme plus d'énergie électrique qu'une requête sur un data center. En France, l'écart carbone devient presque nul, l'avantage sur l'eau n'est pas celui qu'on croit, et le vrai poids reste la fabrication de la machine."
---

# IA locale : ce qu'elle consomme vraiment, chiffres en main

On entend souvent deux affirmations inverses, et toutes deux fausses par raccourci. La première : faire tourner une IA chez soi serait plus écologique parce qu'on évite les immenses data centers. La seconde : une requête à une IA consommerait autant d'électricité qu'une machine à laver et autant d'eau qu'une bouteille d'un demi-litre.

J'ai voulu trancher chiffres en main. Le 4 décembre 2026, j'ai mesuré la consommation électrique réelle de ma carte graphique (une RTX 4070 Ti SUPER, 16 Go de VRAM) sous Ollama, sur une tâche identique et reproductible : traduire en français les 900 premiers mots du chapitre 1 de *La Richesse des nations* d'Adam Smith. Puis j'ai mis ces relevés face aux mesures à la prise publiées par Brian Peiris (février 2026) et face aux chiffres publiés par Google pour Gemini (août 2025).

Le résultat bouscule les intuitions faciles :
- **en énergie pure**, une requête locale consomme **deux à cinq fois plus** qu'une requête médiane sur un data center optimisé (et jusqu'à soixante fois plus si tu actives mal le mode « réflexion ») ;
- **en carbone en France**, l'écart annuel devient minuscule grâce à une électricité très peu carbonée (19,6 g de CO2e/kWh en production directe selon RTE) ;
- **en bilan réel**, le poste qui écrase tous les autres n'est ni ta prise murale ni le serveur distant : c'est la **fabrication** du silicium que tu achètes.

---

## Le modèle : la borne thermodynamique de Sadi Carnot

Pour sortir des comparaisons de comptoir entre « le nuage » et « mon PC », je choisis le modèle que Sadi Carnot formule en 1824 dans ses *Réflexions sur la puissance motrice du feu et sur les machines propres à développer cette puissance*, présent dans ma bibliothèque.

Carnot établit que toute production de travail par une machine suppose une **chute de chaleur** d'une source chaude vers une source froide, avec un rendement plafonné par des lois physiques que nul progrès d'ingénierie ne peut abolir : il n'existe pas de travail gratuit, et tout ce qui n'est pas converti en travail utile finit en dissipation thermique. *« C'est à la chaleur que doivent être attribués les grands mouvements qui frappent nos regards sur la terre »* écrit-il dès les premières pages (*Réflexions sur la puissance motrice du feu*, 1824).

Pourquoi ce modèle ici ? Parce que l'informatique donne l'illusion de l'immatériel. On parle de « jetons », de « nuage », de « poids » numériques. En réalité, chaque jeton généré par un grand modèle de langage exige de relire des milliards de nombres en mémoire vidéo, de faire commuter des milliards de transistors et de dissiper la quasi-totalité de l'électricité injectée sous forme de **chaleur** dans ta pièce ou dans la boucle de refroidissement d'un data center. Carnot oblige à poser la bonne équation physique : déplacer le calcul du data center vers ton bureau ne supprime pas la dissipation thermique ; cela change seulement **l'efficacité de la machine**, **le réseau électrique qui l'alimente** et **la manière dont la chaleur est évacuée**.

**Où le modèle de Carnot cesse de s'appliquer.** Carnot borne la thermodynamique de l'opération en cours (les watts convertis en chaleur pendant que la carte tourne). Il ne saisit pas deux postes décisifs du bilan d'une IA : d'abord, **l'énergie grise de fabrication** des puces (lithographie extrême ultraviolet, salles blanches, extraction minière), qui est payée avant le premier watt consommé ; ensuite, la **valeur d'usage** du calcul, car 15 Wh dépensés pour une réponse qui boucle à l'infini et 0,5 Wh dépensés pour une traduction exacte obéissent aux mêmes lois de la physique mais n'ont pas la même utilité.

Horace rappelait qu'on ne triche jamais longtemps avec la physique : *« Naturam expelles furca, tamen usque recurret »* — « Chassez la nature à coups de fourche, elle reviendra toujours au galop » (*Épîtres*, I, 10, 24).

---

## Banc d'essai comparé : data center vs PC entier vs carte seule

Pour comparer honnêtement, il faut séparer trois périmètres de mesure — faute de quoi on compare des pommes avec des centrales électriques.

### 1. Le data center (Google Gemini, août 2025)

Le 21 août 2025, Google a publié la première estimation détaillée de l'énergie d'une requête texte médiane sur Gemini : **0,24 Wh** en incluant les puces de calcul, les processeurs hôtes, la mémoire, le refroidissement du bâtiment (PUE) et les serveurs maintenus au repos pour absorber les pics de charge. En ne comptant que les puces de calcul actives, le chiffre tombe à **0,10 Wh** (scénario que Google qualifie lui-même d'optimiste). Google ne publie pas le nombre exact de mots de cette requête médiane, et aucune vérification par un tiers indépendant n'a été menée. Mais l'ordre de grandeur s'explique physiquement : un data center regroupe des dizaines de requêtes en parallèle (*batching*) sur des puces conçues pour l'inférence, ce qui amortit le coût fixe de lecture des poids mémoire.

### 2. Un PC entier mesuré à la prise (Brian Peiris, février 2026)

En février 2026, le développeur Brian Peiris a mesuré au wattmètre à la prise la consommation d'un PC complet équipé d'une RTX 4070 Ti (12 Go) et d'un processeur i7-4790K (46 W au repos), pour traduire 900 mots en français :

| Modèle (PC entier, à la prise) | Puissance moyenne | Durée | Énergie totale |
|---|---|---|---|
| `granite3.3:2b` | 265 W | 7 s | **0,53 Wh** |
| `gemma3n:e4b` | 246 W | 20 s | **1,33 Wh** |
| `qwen3:8b` | 280 W | 24 s | **1,88 Wh** |
| `glm-4.7-flash` (Q4) | 130 W | 295 s | **10,6 Wh** |

### 3. Ma carte graphique seule, mesurée de l'intérieur (4 décembre 2026)

J'ai reproduit l'expérience le 4 décembre 2026 sur ma machine (RTX 4070 Ti SUPER, 16 Go) sous Ollama, en relevant la puissance de la carte via `nvidia-smi` toutes les 0,2 seconde, consommation au repos retirée, deux essais par modèle (écart inférieur à 7 % entre essais) :

| Modèle et réglage (carte seule) | Durée | Résultat | Énergie de la requête |
|---|---|---|---|
| `gpt-oss:20b`, réflexion faible | 10 à 19 s | traduction complète | **0,53 Wh** |
| `qwen3.5:9b`, sans réflexion | 14 s | traduction complète | **0,78 Wh** |
| `gemma4:12b`, sans réflexion | 20 s | traduction complète | **1,23 Wh** |
| `ministral-3:14b` | 20 à 24 s | traduction complète | **1,26 Wh** |
| `qwen3.5:9b`, réflexion activée (par défaut) | 85 s | aucune traduction | **5,1 Wh** |
| `gpt-oss:20b`, réflexion élevée | 4 min 38 s | une fois rien, une fois boucle de 16 000 mots | **15,4 Wh** |

Trois leçons brutes sortent de ce tableau :
1. **Un bon réglage local tient entre 0,5 et 1,3 Wh pour la carte seule** (soit environ 1 à 2 Wh pour le PC complet à la prise) sur une tâche longue de 900 mots en entrée et 900 mots en sortie. Le plus sobre est aussi le plus gros (`gpt-oss:20b`), parce que son architecture *Mixture of Experts* n'active qu'une fraction de ses paramètres à chaque jeton.
2. **Le mode « réflexion » mal réglé est un gouffre énergétique.** Sur une tâche simple comme la traduction, laisser la réflexion activée multiplie la dépense par **6,5** sur `qwen3.5:9b` (de 0,78 à 5,1 Wh) et par **29** sur `gpt-oss:20b` (de 0,53 à 15,4 Wh) — tout en produisant un résultat raté.
3. **À requête égale, le local consomme plus d'énergie que le data center.** Même en supposant que ma tâche de 900 mots soit deux fois plus lourde que la requête médiane de Gemini (0,24 Wh), un PC domestique sert un seul utilisateur à la fois et paie plein tarif le reste de la machine (carte mère, ventilation, alimentation).

Horace conseillait de garder la bonne échelle de comparaison : *« Metiri se quemque suo modulo ac pede verum est »* — « Il est juste que chacun se mesure à son propre étalon et à son propre pied » (*Épîtres*, I, 7, 98).

---

## Calcul personnel : une année complète d'IA locale vs cloud en France

Arrêtons de raisonner sur une seule requête et faisons le calcul sur **une année entière** pour un utilisateur intensif qui envoie **30 requêtes par jour**, tous les jours, soit **10 950 requêtes par an** :

1. **En local en France** (prenons **1,5 Wh** par requête pour le PC entier, et **19,6 g CO2e/kWh** en émissions directes de production RTE 2025, ou **35 g CO2e/kWh** en cycle de vie complet ADEME) :
   - Énergie annuelle : 10 950 × 0,0015 kWh = **16,4 kWh/an** (environ **4 € d'électricité** par an au tarif réglementé français).
   - Carbone annuel en cycle de vie : 16,4 × 0,035 = **0,57 kg de CO2e/an**.
2. **Sur un data center américain moyen** (prenons **0,24 Wh** par requête, et un réseau électrique américain autour de **380 g CO2e/kWh**) :
   - Énergie annuelle : 10 950 × 0,00024 kWh = **2,63 kWh/an**.
   - Carbone annuel : 2,63 × 0,380 = **1,00 kg de CO2e/an**.
3. **Et la fabrication ?** Fabriquer un PC fixe de joueur équipé d'une carte graphique haut de gamme émet environ **300 à 400 kg de CO2e** (soit **60 à 80 kg de CO2e par an** sur 5 ans). Si tu achètes une carte graphique dédiée *uniquement* pour faire tourner une IA locale, la fabrication de cette seule carte pèse **cent fois plus lourd en carbone** que ton année complète de requêtes. À l'inverse, si tu possèdes déjà la machine pour travailler ou jouer, le coût marginal de fabrication attribuable à l'IA locale est nul.

Et l'eau ? Google indique environ **0,26 mL** d'eau évaporée par requête médiane Gemini (quelques gouttes). Mais sur ton PC en France, l'électricité nucléaire évapore aussi de l'eau dans les tours aéroréfrigérantes des centrales en bord de fleuve (environ 1,5 à 2 L/kWh évaporés sur le parc en circuit fermé). Sur 16,4 kWh/an, cela représente environ **25 à 33 litres par an** — soit une demi-douche annuelle. L'avantage hydrique du local n'est pas nul, mais l'ordre de grandeur n'a rien à voir avec les mythes qui circulent sur les réseaux. Le vrai sujet de l'eau n'est pas ta requête : c'est la concentration géographique de méga-data centers dans des bassins déjà en stress hydrique (Arizona, Espagne, Chili).

---

## L'objection de la bibliothèque : Chris Anderson et l'illusion du coût marginal nul

Dans *Free* (2009), présent dans ma bibliothèque, Chris Anderson explique que le numérique fait tendre le coût marginal d'une unité supplémentaire vers zéro : une fois les coûts fixes payés, envoyer une copie de plus d'un fichier MP3 ou d'une page Web ne coûte presque rien, ce qui permet une abondance sans rationnement.

C'est précisément cette intuition — vraie pour le MP3, fausse pour l'IA générative — qui piège notre usage aujourd'hui. Contrairement à une page Web mise en cache, **l'inférence d'un LLM n'a pas un coût marginal nul**. Chaque mot généré rallume des milliards de multiplications matricielles et dissipe des joules réels. Si tu multiplies par dix le nombre de requêtes (en branchant des agents autonomes qui tournent en boucle ou en laissant un mode réflexion brûler 15 Wh par question), l'effet rebond balaie tous les gains d'efficacité matérielle. Spinoza rappelait que *« la nature est toujours la même »* : *« Natura semper eadem »* (*Éthique*, III, préface). Les lois de la thermodynamique ne connaissent pas le modèle *freemium*.

---

## Trois échelles pour situer l'empreinte réelle

- **L'échelle de ta machine (la requête).** Choisir un modèle adapté à la tâche (sans réflexion pour une traduction ou un résumé), éviter de racheter du matériel exprès, et garder ton PC dix ans — exactement comme je le calcule dans [Ton ordinateur ne meurt pas de vieillesse, il meurt du logiciel](/journal/ce-qui-tue-ton-ordinateur/). Pour la mise en pratique complète, voir [mon tuto pour monter sa stack IA locale](/journal/tuto-stack-ia-locale/).
- **L'échelle du modèle et de l'écosystème (l'année).** Les architectures éparses (*Mixture of Experts*) et la quantification en 4 bits divisent la dépense énergétique par deux à quatre à qualité proche, tandis que la course aux modèles géants qui « réfléchissent » pendant des milliers de jetons pousse en sens inverse. C'est aussi un enjeu de transparence des poids et des licences ([Open weight ou open source](/journal/open-weight-ou-open-source/)).
- **L'échelle du réseau électrique et des infrastructures (la décennie).** À l'échelle d'un pays, 0,57 kg de CO2e par utilisateur est minuscule, mais des centaines de millions d'utilisateurs + l'entraînement de nouveaux modèles + la construction de centrales à gaz dédiées aux data centers aux États-Unis déplacent la consommation électrique nationale. C'est le même piège d'échelle que sur le dépassement écologique ([Jour du dépassement : pourquoi la France passe avant la Pologne](/journal/jour-du-depassement-mix-electrique/)).

---

## À quoi ressemblerait la réussite

1. **Des mesures indépendantes et standardisées.** Chaque grand fournisseur d'IA publie annuellement son énergie, son carbone et son eau par million de jetons, audités par un tiers indépendant selon un protocole public (incluant entraînement amorti, refroidissement et serveurs au repos).
2. **Des réglages sobres par défaut.** Les outils locaux et cloud désactivent le raisonnement long par défaut sur les tâches simples au lieu de brûler 15 Wh pour traduire un paragraphe.
3. **Zéro rachat matériel inutile.** L'IA locale tourne sur le matériel déjà amorti ou mutualisé, plutôt que de déclencher une vague d'achats de cartes graphiques à 1 000 € qui pèsent chacune des centaines de kilos de CO2e à la fabrication.

---

## Points faibles : ce que ce calcul ne dit pas

- **L'entraînement est exclu de mes mesures.** J'ai mesuré l'inférence (l'usage), pas le coût d'entraînement initial des modèles (`gpt-oss:20b`, `qwen3.5`, Gemini). Amorti sur des milliards de requêtes, l'entraînement pèse une fraction modérée par requête pour un modèle très utilisé, mais beaucoup plus pour un modèle peu utilisé ou réentraîné sans cesse.
- **Mes relevés `nvidia-smi` mesurent la carte seule.** Le reste du PC (CPU, RAM, carte mère, pertes de l'alimentation) ajoute typiquement 40 à 80 W pendant la requête. J'ai intégré cette majoration dans mon calcul annuel (1,5 Wh/requête), mais je n'ai pas branché de wattmètre physique à la prise.
- **La requête médiane de Google n'est pas comparable mot pour mot à ma traduction de 900 mots.** Une question courte de 50 mots en local consomme nettement moins que 0,53 Wh ; inversement, une longue session d'agent de code sur le cloud consomme beaucoup plus que 0,24 Wh.

---

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Le bilan électrique 2026 de RTE donne des émissions directes de production inférieures à 25 g de CO2e par kWh : 85 %.** Le parc nucléaire produit de nouveau à haut niveau, et 2025 était déjà à 19,6 g.
2. **Google publie une nouvelle estimation de l'énergie par requête de Gemini avant le 31 décembre 2027 : 60 %.**
3. **Un grand fournisseur d'IA (Google, OpenAI, Anthropic, Mistral ou Meta) publie une énergie par requête vérifiée par un tiers indépendant avant le 31 décembre 2027 : 30 %.** Aucun ne l'a fait jusqu'ici, et rien ne les y oblige.

---

## Sources

**Bibliothèque personnelle (`savoir-vids&books`) :**
- Sadi Carnot, *Réflexions sur la puissance motrice du feu et sur les machines propres à développer cette puissance* (1824).
- Chris Anderson, *Free: The Future of a Radical Price* (2009).
- Adam Smith, *An Inquiry into the Nature and Causes of the Wealth of Nations* (1776), livre I, chap. 1 (texte utilisé pour le banc d'essai de traduction).

**Sources primaires et mesures :**
- Mesures personnelles du 4 décembre 2026 : RTX 4070 Ti SUPER 16 Go, Ollama, puissance GPU relevée par `nvidia-smi` toutes les 0,2 s, consommation au repos retirée, deux essais par modèle.
- Google, « Measuring the environmental impact of AI inference », 21 août 2025 (0,24 Wh/requête médiane, 0,10 Wh puces actives, 0,26 mL d'eau) : `cloud.google.com`.
- Brian Peiris, « How Much Energy Does Local AI Use? », 20 février 2026 (mesures au wattmètre sur RTX 4070 Ti 12 Go) : `brianpeiris.github.io`.
- RTE, *Bilan électrique 2025* (19,6 g CO2e/kWh en émissions directes de production en France).
- Citations latines : Horace, *Epistulae*, I, 10, 24 ; Horace, *Epistulae*, I, 7, 98 ; Spinoza, *Ethica*, III, praefatio.
