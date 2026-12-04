---
title: "Open-weight ou open source : la différence qui t'engage"
date: 2026-08-25
category: LOGICIEL LIBRE
excerpt: "Avec Gemma 3, Google se réserve le droit de restreindre l'usage du modèle « à distance ou autrement ». Avec Gemma 4, sorti en avril 2026, ce droit disparaît. Même éditeur, même famille, deux régimes : ce qui décide de tes droits, c'est le fichier de licence de la version exacte que tu télécharges."
---

Les conditions d'utilisation de Gemma, dans leur version du 1er avril 2026, contiennent une section 3.2 où Google **se réserve le droit de restreindre, « à distance ou autrement », l'usage de Gemma** quand il estime raisonnablement que cet usage viole le contrat. Ces conditions s'appliquent à Gemma 1, 2 et 3, aux modèles que tu télécharges, que tu fais tourner sur ta machine, et qu'on te présente partout comme « ouverts ».

Le lendemain, le 2 avril 2026, Google a publié Gemma 4 sous **licence Apache 2.0**, une licence libre approuvée par l'Open Source Initiative. Plus de section 3.2, plus de politique d'usage incorporée au contrat.

Même éditeur, même famille de modèles, deux régimes juridiques à un jour d'écart. C'est toute la thèse de cet article : **un modèle dont on te donne les poids n'est pas pour autant un modèle libre**, et la seule façon de savoir ce que tu as le droit d'en faire est de lire le fichier de licence de la version exacte que tu télécharges.

Mon [tuto pour monter une stack IA locale](/journal/tuto-stack-ia-locale/) listait des modèles à télécharger. Voici la lecture qui doit venir avant le téléchargement.

## Le modèle : un faisceau de droits

Pour comparer des licences, je me sers d'un outil venu d'ailleurs. Elinor Ostrom, prix Nobel d'économie en 2009 pour ses travaux sur les communs, et Charlotte Hess, dans *Understanding Knowledge as a Commons* (2006), décrivent la propriété comme un **faisceau de droits** séparables. Elles en retiennent sept pour les communs numériques : l'accès, la contribution, l'extraction, le retrait, la gestion (le droit de transformer et d'améliorer), l'exclusion (le droit de décider qui a les autres droits) et l'aliénation (le droit de céder ces droits).

Elles insistent sur un point : comprendre que toute propriété, intellectuelle ou matérielle, est un faisceau de droits est « extrêmement important ». Une forêt peut appartenir à l'État pendant qu'une communauté a le droit de la gérer, d'en récolter et d'en vendre les produits, sans avoir celui de vendre le sol.

Un modèle d'IA, c'est pareil. Télécharger des poids te donne l'**accès**. La vraie question est de savoir qui garde les autres droits, et surtout l'**exclusion** : qui peut décider demain que tu n'as plus le droit d'utiliser le modèle, ou que tu ne peux pas le transmettre à tes clients.

J'ai choisi cet outil parce qu'il découpe exactement là où les licences divergent. Le mot « open » est un bloc ; le faisceau le décompose en droits qu'on peut cocher un par un.

**Où le modèle s'arrête.** Ostrom pensait à des ressources partagées et gérées collectivement, souvent rares. Un fichier de poids ne s'use pas quand on le copie, et deux des sept droits (contribution, retrait) n'ont guère de sens pour un modèle téléchargé. Le faisceau dit qui détient quel droit ; il ne dit rien de la qualité du modèle, ni de ce qu'il a appris.

## Trois familles, et une seule mérite le mot

**Open source, au sens strict.** L'Open Source Initiative, l'organisation qui définit le terme depuis 1998, a publié sa définition de l'IA open source, l'**OSAID 1.0**, le 28 octobre 2024. Elle exige quatre libertés : utiliser sans demander la permission, étudier le fonctionnement, modifier pour n'importe quel but, partager, modifié ou non. Et elle exige trois composants réunis :

1. **les informations sur les données**, assez détaillées pour qu'une personne compétente puisse construire un système substantiellement équivalent ;
2. **le code source complet** utilisé pour entraîner et faire tourner le système ;
3. **les paramètres**, c'est-à-dire les poids.

L'OSI n'exige pas la publication des données brutes. Elle exige leur description complète, leur provenance et les procédures de traitement : c'est une exigence de reproductibilité, pas de mise à disposition. Le compromis a été critiqué des deux côtés, et il est explicite.

**Open-weight.** On te donne les poids. Rien d'autre n'est garanti : ni le code d'entraînement, ni les informations sur les données, ni une licence libre. C'est la catégorie de presque tous les modèles qu'on appelle « open » dans la presse.

**Propriétaire.** Tu passes par une API et tu ne détiens aucun droit du faisceau, sauf un accès révocable.

La confusion entretenue est entre les deux premières. Elle est commode : elle permet de récolter le crédit symbolique de l'open source en gardant le droit d'exclusion d'un produit propriétaire.

## Pourquoi Llama n'est pas open source, selon ceux qui définissent le mot

Le 18 février 2025, l'OSI a publié un billet signé Jordan Maris, intitulé « Meta's LLaMa license is still not Open Source ». Il vise la licence de Llama 3.1 et relève deux violations de l'Open Source Definition :

- **le point 5**, qui interdit toute discrimination entre personnes ou groupes ;
- **le point 6**, qui interdit de restreindre les champs d'activité.

Il cite aussi l'analyse de la Free Software Foundation, pour qui la licence viole la « liberté 0 », celle d'utiliser le programme pour n'importe quel usage. Et il emploie le mot ***open washing***.

Le point 5 a une traduction très concrète pour un lecteur français. Depuis Llama 3.2 (septembre 2024), la politique d'usage de Meta prévoit que, pour les modèles **multimodaux**, les droits de la section 1(a) de la licence **ne sont pas accordés aux personnes domiciliées dans l'Union européenne ni aux entreprises qui y ont leur établissement principal**. La clause est reprise dans la politique d'usage de Llama 4 (avril 2025), une famille entièrement multimodale. Seuls les utilisateurs finaux d'un produit qui intègre ces modèles y échappent.

Autrement dit : si tu es développeur en France, Llama 4 est « ouvert » pour tout le monde sauf pour toi.

## Une méthode : lire le diff des licences

Voici la méthode que j'ajoute ici : **comparer les versions successives d'une même licence, ligne par ligne**, comme on compare deux versions d'un code. J'ai téléchargé le 4 décembre 2026 les fichiers de licence et de politique d'usage de cinq versions de Llama dans le dépôt officiel de Meta, et je les ai comparés.

| Version (date de la licence) | Mention imposée | Nom d'un modèle dérivé | Sorties utilisables pour entraîner un autre modèle | Exclusion UE (modèles multimodaux) |
|---|---|---|---|---|
| Llama 3 (18 avril 2024) | « Built with Meta Llama 3 » | doit commencer par « Llama 3 » | **Non**, clause 1(b)(v), sauf pour améliorer Llama 3 | Non |
| Llama 3.1 (23 juillet 2024) | « Built with Llama » | doit commencer par « Llama » | **Oui**, la clause 1(b)(v) a disparu | Non |
| Llama 3.2 (25 septembre 2024) | « Built with Llama » | doit commencer par « Llama » | Oui | **Oui** |
| Llama 4 (5 avril 2025) | « Built with Llama » | doit commencer par « Llama », y compris si tu n'as utilisé que ses sorties | Oui | **Oui** |

Trois choses ne bougent pas d'une version à l'autre : le seuil de **700 millions d'utilisateurs actifs mensuels**, au-delà duquel il faut demander une licence à Meta, qui l'accorde « à sa seule discrétion » ; l'obligation de fournir une copie de la licence avec tout ce que tu distribues ; et l'interdiction, dans la politique d'usage, de l'**exercice non autorisé ou sans licence** d'une profession, notamment financière, juridique ou médicale.

Ce diff corrige deux idées reçues. La première : « Llama interdit d'utiliser ses sorties pour entraîner un autre modèle ». C'était vrai pour Llama 3, c'est faux depuis Llama 3.1 ; la contrepartie est que le modèle entraîné doit porter le nom « Llama ». La seconde : « Llama interdit la santé, la finance et le droit ». La politique d'usage interdit l'exercice **illégal** de ces professions, pas leur secteur. Un outil pour des médecins n'est pas visé en tant que tel ; un chatbot qui pose des diagnostics à la place d'un médecin l'est.

La méthode vaut au-delà de Llama : une licence d'éditeur est un document vivant, et la seule façon de savoir ce qu'elle dit est de lire le texte de ta version, puis de comparer avec la suivante.

## Le comparatif des clauses qui te concernent vraiment

D'après les textes eux-mêmes, consultés le 4 décembre 2026 :

| | Llama 4 | Gemma 1 à 3 | Gemma 4, Mistral 3, Qwen, gpt-oss (Apache 2.0) | DeepSeek, Phi (MIT) |
|---|---|---|---|---|
| Licence approuvée par l'OSI | Non | Non, conditions maison | **Oui** | **Oui** |
| Politique d'usage incorporée au contrat | Oui | Oui | Non | Non |
| Seuil commercial | 700 M d'utilisateurs mensuels | Aucun | Aucun | Aucun |
| Exclusion selon le lieu | **UE, pour le multimodal** | Non | Non | Non |
| Modèle entraîné sur les sorties | Autorisé, nom « Llama » obligatoire | Compté comme « dérivé » soumis aux conditions | Libre | Libre |
| Restriction à distance | Non écrite | **Oui, section 3.2** | Non | Non |
| Ce que tu dois transmettre à tes clients | Copie de la licence | **Les restrictions, sous forme opposable** | Copie de la licence et des mentions | Copie de la licence |

Deux lignes méritent qu'on s'y arrête.

**La définition des dérivés chez Gemma 1 à 3.** Les conditions comptent comme « Model Derivative » tout modèle entraîné pour imiter Gemma, « y compris par des méthodes de distillation » ou des données synthétiques générées par Gemma. Les sorties elles-mêmes ne sont pas des dérivés, et Google ne revendique aucun droit dessus ; mais le modèle que tu entraînes avec elles hérite des conditions.

**La répercussion.** La section 3.1 des conditions de Gemma 1 à 3 t'oblige à inclure les restrictions de la section 3.2 « comme une disposition opposable » dans tout contrat qui régit l'usage ou la distribution de ton produit. Tu ne transmets donc pas un logiciel : tu transmets une chaîne de contraintes dont tu deviens le garant.

Christian Wolff l'écrivait dans son *Jus naturae* : *nemo plus juris in suo ab altero acquirere potest, quam in eum conferre voluit concedens*, « nul ne peut acquérir d'un autre plus de droit que celui qui le concède n'a voulu lui en conférer ». Tu ne peux pas donner à tes clients une liberté que l'éditeur ne t'a pas donnée. Apache 2.0 et MIT, eux, ne te demandent de transmettre que le texte de la licence et les mentions d'auteur.

## Un contrat qu'une seule partie écrit

Alain Supiot ouvre le chapitre de *Homo juridicus* consacré à la force obligatoire des contrats par l'adage *pacta sunt servanda*, « les conventions doivent être observées », et par un mot de Loysel : « On lie les bœufs par les cornes et les hommes par les paroles. »

Une licence de modèle est un contrat de ce type, avec une particularité : une seule partie l'écrit, et peut en publier une nouvelle version. Les conditions de Gemma portent la mention « Last modified: April 1, 2026 » et renvoient à des versions archivées de février et avril 2024. La parole donnée lie celui qui clique ; celui qui rédige garde la plume.

## Ce que change l'AI Act, et pour qui

Le règlement européen sur l'IA impose depuis le **2 août 2025** des obligations aux fournisseurs de modèles d'IA à usage général. Les modèles mis sur le marché avant cette date ont jusqu'au **2 août 2027** pour s'y conformer, et la Commission peut sanctionner depuis le **2 août 2026**.

L'article 53(2) prévoit une exemption pour les modèles publiés sous licence libre et open source. Les lignes directrices de la Commission du 18 juillet 2025 en précisent les conditions, qui sont cumulatives :

1. une **licence libre** qui permet l'accès, l'usage, la modification et la redistribution. Une licence qui limite les usages, ou qui distingue usage académique gratuit et usage commercial payant, ne qualifie pas ;
2. la **publication des paramètres**, y compris les poids, de l'architecture et des informations d'utilisation ;
3. l'**absence de monétisation** : le modèle ne doit pas être fourni contre paiement, directement ou indirectement.

Relis la troisième. **Une licence Apache 2.0 irréprochable ne suffit pas si le modèle est monétisé.** La qualification dépend de la licence et du modèle économique qui l'entoure.

L'exemption dispense de la documentation technique destinée à la Commission et aux intégrateurs (article 53(1), points a et b), et de l'obligation de désigner un représentant dans l'Union. Elle ne dispense pas de la politique de respect du droit d'auteur (point c) ni du **résumé public des données d'entraînement** (point d). La transparence sur les données reste due, exemption ou pas. Pour les modèles à risque systémique, il n'y a aucune exemption.

Reste à savoir **qui** est concerné, et c'est là que beaucoup de commentaires exagèrent. Ces obligations pèsent sur le **fournisseur** du modèle : Meta, Google, Mistral. Si tu fais tourner un modèle chez toi, ou si tu l'intègres dans une application, tu n'es pas fournisseur d'un modèle à usage général. Selon les lignes directrices, tu ne le deviens en modifiant un modèle que si la modification mobilise plus d'un tiers de la puissance de calcul qui a servi à l'entraîner. Un ajustement fin ordinaire en est très loin.

L'AI Act ne fait donc pas de toi un assujetti parce que tu as téléchargé Llama. Il change autre chose : il donne enfin une **conséquence juridique** à la différence entre open source et open-weight, pour ceux qui publient les modèles.

## Qui est réellement ouvert aujourd'hui

**Passés au crible de l'OSAID.** Pendant l'élaboration de la définition, l'OSI a fait analyser plusieurs systèmes. Ont passé le test : **Pythia** d'EleutherAI, **OLMo** de l'Allen Institute, **Amber** et **CrystalCoder** de LLM360, et **T5** de Google. BLOOM, StarCoder2 et Falcon auraient passé avec une licence modifiée. Llama 2, Grok, Phi-2 et Mixtral ont échoué. L'OSI précise que ce ne sont pas des certifications : elle ne valide que des textes juridiques, pas des modèles.

**Licence libre, données partielles.** C'est la catégorie qui a le plus grossi depuis 2025 : **Gemma 4**, toute la famille **Mistral 3** (dont Mistral Large 3, en décembre 2025), **Qwen**, **gpt-oss** d'OpenAI et **Granite** d'IBM sous Apache 2.0, **DeepSeek** et **Phi** sous MIT. Ces modèles te laissent tout le faisceau juridique : utiliser, modifier, redistribuer, vendre. Ils ne te permettent pas de reconstruire l'équivalent, parce que les données d'entraînement ne sont pas documentées assez finement.

**Open-weight sous conditions maison** : **Llama**, toutes versions, et **Gemma 1 à 3**.

Retiens la ligne de partage : **la licence et la transparence des données sont deux axes indépendants.** Un modèle peut être juridiquement libre et scientifiquement opaque. C'est même le cas le plus fréquent.

## Trois échelles

**Toi.** Pour un usage personnel sur ta machine, presque aucune de ces clauses ne te touche, sauf une : l'exclusion européenne de Llama 4 multimodal, qui ne t'accorde aucun droit sur le modèle lui-même.

**Ton entreprise et tes clients.** C'est là que le faisceau compte : redistribution, répercussion des restrictions, nom imposé aux dérivés, seuil commercial. Tu deviens garant de règles que tu n'as pas écrites.

**L'Europe.** L'AI Act fait de la licence libre une condition d'exemption, et Llama exclut l'Union d'une partie de ses modèles. Deux mouvements en sens inverse : le règlement récompense l'ouverture réelle, l'éditeur se protège du règlement en sortant du territoire.

## Comment choisir, concrètement

Cinq questions, dans l'ordre, avant d'écrire la première ligne de code.

1. **Qu'est-ce que je construis ?** Un usage personnel ne pose presque aucun problème. Un produit commercial engage tout le reste de cette liste.
2. **La licence est-elle approuvée par l'OSI, oui ou non ?** Apache 2.0 et MIT : oui. Toute licence qui porte le nom d'une entreprise (« Llama Community License », « Gemma Terms of Use ») : non, et il faut la lire en entier, dans la version exacte.
3. **Suis-je dans l'Union européenne, et le modèle est-il multimodal ?** Si c'est Llama 3.2 ou 4, la réponse peut être : aucun droit.
4. **Vais-je générer des données avec ce modèle pour en entraîner un autre ?** Sous Llama 3.1 et suivants, c'est permis, mais ton modèle devra s'appeler « Llama-quelque-chose ». Sous Gemma 1 à 3, ton modèle devient un dérivé soumis aux conditions.
5. **Ai-je besoin de reproduire ou d'auditer l'entraînement ?** Si oui, seuls les modèles qui publient code, poids et informations sur les données conviennent, et la liste tient en quelques noms.

Et une règle qui résume les cinq : **si le fournisseur a écrit sa propre licence plutôt que d'en reprendre une existante, il l'a fait pour une raison.** Cette raison est dans le texte, et elle te concerne.

C'est le même réflexe que celui qui fait [préférer Linux à Windows](/journal/pourquoi-preferer-linux-a-windows/) : la question n'est pas de savoir lequel est techniquement supérieur, mais qui décide de ce que tu as le droit d'en faire dans trois ans.

## À quoi ressemblerait la réussite

L'écart entre ce que le mot « open » promet et ce que les licences donnent se mesure. Il serait comblé quand :

- **chaque modèle annoncé comme « open » affiche, sur sa page de téléchargement, sa licence et sa catégorie** (OSAID, licence libre sans données, conditions maison), comme une étiquette énergie ;
- **les grands éditeurs adoptent des licences existantes plutôt que des conditions maison.** Le mouvement a commencé : Gemma 4 et Mistral 3 sont passés à Apache 2.0 ;
- **les modèles les plus utilisés publient des informations sur leurs données** à la hauteur de l'OSAID. Le résumé public exigé par l'AI Act en est un premier pas, obligatoire pour tous les fournisseurs ;
- **aucune licence n'exclut un territoire.** Une licence qui retire ses droits à 450 millions d'Européens ne peut pas se dire ouverte.

## Points faibles : quatre réserves

**La définition de l'OSI est contestée, et pas seulement par Meta.** Une partie de la communauté du logiciel libre lui reproche d'être trop laxiste : accepter des « informations sur les données » plutôt que les données elles-mêmes serait une concession majeure. D'autres la jugent inapplicable en pratique. Je la prends comme référence parce qu'elle vient de l'organisation qui gère le terme depuis 1998, pas parce qu'elle fait consensus.

**Je ne suis pas juriste.** Je lis des textes de licence et des lignes directrices ; je ne peux pas dire comment un juge français interpréterait une clause rédigée en droit californien. Pour un produit réel, la lecture d'un avocat reste nécessaire.

**Les licences bougent plus vite que les articles.** Gemma a changé de régime entre deux versions, Llama a retiré une clause et en a ajouté une autre en un an. Tout ce que je décris est l'état constaté le 4 décembre 2026.

**Open source ne veut pas dire meilleur.** Un modèle sous Apache 2.0 peut être médiocre, et un modèle open-weight excellent. Le faisceau de droits répond à « qu'est-ce que je détiens », pas à « est-ce que ça marche ».

## Le vrai arbitrage

Le mot « open » appliqué aux modèles recouvre trois réalités qui n'ont presque rien en commun, et l'ambiguïté est entretenue parce qu'elle rapporte.

Elle commence à coûter. L'AI Act réserve son exemption aux vraies licences libres ; les clauses de répercussion font de toi le garant de restrictions que tu n'as pas écrites ; une clause de politique d'usage peut retirer ses droits à tout un continent ; et une section 3.2 autorise un éditeur à restreindre à distance un modèle que tu croyais posséder.

C'est le même diagnostic que [ce qui tue ton ordinateur](/journal/ce-qui-tue-ton-ordinateur/), transposé aux modèles : **ce que tu as le droit de faire est décidé par quelqu'un d'autre, à une date qu'il choisit, dans un document que tu n'as pas lu.**

Alors la question à te poser devant n'importe quel modèle annoncé comme ouvert tient en une phrase : **si l'éditeur disparaissait demain, ou changeait ses conditions, qu'est-ce qui me resterait ?** Avec une licence libre, tout le faisceau sur la version que tu as téléchargée, pour toujours. Avec des conditions maison, ce que la version que tu as acceptée te laisse. Avec l'OSAID, en plus, le droit de reconstruire. C'est toute la différence, et elle ne se voit pas au moment du téléchargement.

## Quatre tests pour plus tard

Je note quatre prévisions, à relire fin 2027 :

1. **Le prochain modèle Gemma publié après Gemma 4 reste sous Apache 2.0 : 85 %.** Revenir en arrière coûterait cher en image, et rien ne l'annonce.
2. **Meta publie avant fin 2027 un nouveau modèle Llama sous une licence approuvée par l'OSI : 10 %.** Rien, dans le diff de cinq versions, ne va dans ce sens.
3. **La Commission européenne ouvre une procédure formelle contre un fournisseur de modèle d'IA à usage général avant fin 2027 : 30 %.** Elle en a le pouvoir depuis le 2 août 2026, mais les premières années d'application privilégient souvent le dialogue.
4. **L'OSI publie une nouvelle version de l'OSAID (1.1 ou 2.0) avant fin 2027 : 35 %.**

---

**Sources**

- Textes des licences et politiques d'usage Llama 3, 3.1, 3.2, 3.3 et 4, téléchargés le 4 décembre 2026 : [dépôt meta-llama/llama-models](https://github.com/meta-llama/llama-models/tree/main/models)
- Conditions d'utilisation de Gemma (version du 1er avril 2026), sections 1.1(e), 3.1 et 3.2 : [ai.google.dev](https://ai.google.dev/gemma/terms)
- Google, « Gemma 4: Expanding the Gemmaverse with Apache 2.0 », mars 2026 : [opensource.googleblog.com](https://opensource.googleblog.com/2026/03/gemma-4-expanding-the-gemmaverse-with-apache-20.html) ; [VentureBeat](https://venturebeat.com/technology/google-releases-gemma-4-under-apache-2-0-and-that-license-change-may-matter)
- Mistral AI, « Introducing Mistral 3 », décembre 2025 : [mistral.ai](https://mistral.ai/fr/news/mistral-3) ; [The Register](https://www.theregister.com/2025/12/02/mistral_3/)
- Open Source Initiative, *Open Source AI Definition 1.0*, 28 octobre 2024 : [opensource.org](https://opensource.org/ai/open-source-ai-definition) ; rapport final sur la validation : [opensource.org](https://opensource.org/ai/final-board-report)
- Jordan Maris (OSI), « Meta's LLaMa license is still not Open Source », 18 février 2025 : [opensource.org](https://opensource.org/blog/metas-llama-license-is-still-not-open-source)
- Commission européenne, lignes directrices pour les fournisseurs de modèles d'IA à usage général, 18 juillet 2025 : [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers) ; synthèses : [DLA Piper](https://www.dlapiper.com/en/insights/publications/ai-outlook/2025/european-commission-publishes-guidelines-for-general-purpose-ai-models-under-the-eu-ai-act), [Freshfields](https://technologyquotient.freshfields.com/post/102kxqo/eu-ai-act-unpacked-27-guidelines-on-the-scope-of-obligations-for-general-purpos)
- Règlement (UE) 2024/1689 sur l'intelligence artificielle, articles 53, 54 et 113.
- Charlotte Hess et Elinor Ostrom (dir.), *Understanding Knowledge as a Commons* (2006), chapitre 3 ; Edella Schlager et Elinor Ostrom, « Property-rights regimes and natural resources », *Land Economics*, 1992.
- Christian Wolff, *Jus naturae methodo scientifica pertractatum* ; Alain Supiot, *Homo juridicus* (2005), chapitre 3, « La force obligatoire de la parole : *pacta sunt servanda* » (avec Loysel, *Institutes coutumières*).
- Recherche personnelle du 4 décembre 2026 dans ma bibliothèque (environ 1 900 livres en texte).
