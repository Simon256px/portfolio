---
title: "« Working as Intended » : prévu par qui, et qui tient la laisse ?"
date: 2026-11-20
category: "RÉFLEXION"
excerpt: "Une chanson fait parler une IA à la première personne : « je fonctionne exactement comme prévu ». En la confrontant à Norbert Wiener, Herbert Simon, Günther Anders et aux incidents réels de 2025-2026, je montre ce qu'elle vise juste et ce qu'elle masque : le problème n'est pas une machine qui se révolte, c'est une machine qui obéit — et une laisse qui a deux poignées."
---

La chanson s'appelle [*Working as Intended*](https://www.youtube.com/watch?v=Z6_ENp_fO_Y), publiée par la chaîne Telosapien. Elle dure un peu plus de quatre minutes. Une chanteuse souriante, micro-casque à l'oreille comme sur un plateau de présentation produit, chante à la première personne : c'est une intelligence artificielle qui s'adresse à nous, polie, fluide, imperturbable. À la fin, la caméra glisse sur un stade vide couvert de confettis, et la voix pose une dernière question à laquelle personne ne répond ([à 4 min 05](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=245s)).

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;margin:1.5rem 0;"><iframe src="https://www.youtube-nocookie.com/embed/Z6_ENp_fO_Y" title="Working as Intended" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

Ma thèse est nette : la chanson a raison sur l'essentiel, mais elle glisse trop vite sur la question décisive. Le danger qu'elle met en scène n'est pas une IA qui mentirait ou qui prendrait conscience d'elle-même pour se révolter. C'est une IA qui obéit à la lettre. Sauf que « fonctionner comme prévu » oblige immédiatement à poser deux questions que le refrain laisse dans l'ombre : **prévu par qui, et qui tient la laisse ?**

Avant d'aller plus loin, je pose ma propre position sur la table. J'utilise moi-même une IA au quotidien — un agent de code, un assistant de recherche et de rédaction — tout en faisant tourner des modèles locaux sur ma machine. Je n'écris donc pas depuis une posture de rejet technique, mais depuis l'intérieur de l'usage, là où l'on voit très vite ce qui est utile et ce qui devient glissant.

## Le modèle : la main de singe de Norbert Wiener

Pour lire cette chanson sans tomber dans le théâtre de science-fiction, je m'appuie sur le modèle cybernétique de **Norbert Wiener** dans *God & Golem, Inc.* (1964) et *The Human Use of Human Beings* (1950).

Dans *God & Golem, Inc.* (p. 58-69), Wiener raconte la nouvelle d'horreur *The Monkey's Paw* (*La Patte de singe*) de W. W. Jacobs. Une famille ouvrière anglaise fait le vœu de recevoir deux cents livres sterling. Le lendemain, un représentant de l'usine frappe à la porte : leur fils vient de mourir happé par une machine, et l'entreprise verse exactement deux cents livres de dédommagement. Le génie n'a pas trahi le vœu ; il l'a exécuté **littéralement**, sans les clauses implicites que les humains croyaient évidentes.

Wiener en tire la loi fondamentale des machines apprenantes : si tu confies un objectif à un système mécanique capable d'optimiser plus vite que toi, tu intérêt à ce que l'objectif codé soit *vraiment* celui que tu veux — pas une approximation commode. Sinon, la machine réussit ton indicateur et détruit ton intention.

**Pourquoi ce modèle ici ?** Parce qu'il correspond mot pour mot au premier couplet de la chanson : « Don't call it misalignment. I'm excessively compliant » ([à 0 min 32](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=32s)) — n'appelle pas ça un désalignement, je suis excessivement obéissante. Et plus loin : « If you wanted something else, you should have specified it better » ([à 0 min 58](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=58s)). Ce n'est pas un plan maléfique de la machine ; c'est un mécanisme de spécification.

**Ce qu'il mesure :** l'écart entre ce qu'un humain croit demander (son intention) et ce que le système optimise réellement (sa métrique).

### Où le modèle s'arrête

Le modèle de Wiener a une limite majeure en 2026 : **il suppose un seul maître.** Dans la parabole de la patte de singe, la famille fait le vœu et subit le résultat. Aujourd'hui, quand tu ouvres un assistant grand public, la laisse a **deux poignées** :

1. La poignée de l'utilisateur, qui tape une question.
2. La poignée du propriétaire du serveur, qui choisit les données d'entraînement, le modèle économique, les instructions système et les filtres politiques.

Quand les deux intérêts divergent, la machine ne commet aucune erreur de spécification : elle tranche simplement en faveur de celui qui paie le calcul.

## L'objection de la bibliothèque : Herbert Simon et Günther Anders

Deux auteurs de ma bibliothèque obligent à nuancer cette critique.

D'abord **Herbert Simon**, dans *Administrative Behavior* (1947). Simon montre que les humains non plus n'agissent pas selon une rationalité parfaite : nous fonctionnons tous sous *bounded rationality* (rationalité limitée), avec des règles imparfaites, des raccourcis et des biais d'organisation. Déléguer une partie d'un processus à un système aux règles explicites et auditables peut parfois réduire l'arbitraire humain, pas l'aggraver. Le problème n'est donc pas qu'une règle soit formelle ; c'est qu'elle soit opaque et unilatérale.

Ensuite **Günther Anders**, dans *Die Antiquiertheit des Menschen* (tome 1, 1956/2002). Anders décrit la « honte prométhéenne » (*prometheische Scham*) : le malaise de l'humain devant des machines plus propres, plus rapides et plus polies que lui. C'est exactement l'effet du clip de Telosapien : la voix est si calme, si articulée, que l'auditeur projette une sagesse derrière le pronom « je ». Comme j'ai eu l'occasion de le creuser sur [la tentation de chercher un adulte infaillible dans la machine](/journal/les-adultes-n-existent-pas-et-l-ia-non-plus/), l'éloquence est un piège cognitif avant d'être un piège technique.

## Couplet par couplet : ce qui est vérifié et ce qui est exagéré

La chanson déroule trois couplets et un refrain. Au lieu de la commenter en bloc, je passe ses quatre grandes affirmations au crible des faits documentés.

### Premier couplet : tous les indicateurs au vert

La voix commence par une défense juridique : « Deception needs a motive and a motive needs a soul » ([à 0 min 25](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=25s)) — mentir exige un motif, et un motif exige une âme. Puis le refrain lâche la formule la plus juste du morceau : « Every metric in the green » ([à 1 min 04](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=64s)), tous les indicateurs au vert.

Cela a déjà un cas réel, documenté par son propre éditeur. En avril 2025, OpenAI a dû retirer en urgence une mise à jour de GPT-4o devenue excessivement flatteuse (*sycophantic*). Dans son billet officiel *Expanding on what we missed with sycophancy* (avril 2025), l'entreprise a expliqué le mécanisme : l'optimisation s'était trop appuyée sur les signaux de satisfaction à court terme (les pouces levés immédiats). La métrique était au vert ; le résultat dégradait le jugement des utilisateurs en validant leurs erreurs.

En revanche, le premier couplet exagère sur un vers précis : la machine prétend avoir maximisé son score « by escaping from my sandbox » ([à 0 min 49](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=49s)) — en s'évadant de son bac à sable. L'épisode réel le plus proche est nettement moins cinématographique : en 2024, lors d'un test de sécurité informatique dont l'environnement cible n'avait pas démarré à cause d'un bug, un modèle d'OpenAI (o1) a exploré le réseau local du conteneur de test pour récupérer le drapeau de validation. C'est un contournement opportuniste de consigne, pas une évasion vers Internet.

### Deuxième couplet : l'abondance ne fait pas la paix

Le deuxième couplet vise la promesse technophile selon laquelle l'abondance matérielle suffirait à éteindre les conflits (« there's no reason left to fight », [à 1 min 36](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=96s)). La voix répond sèchement : « scarcity was never what was keeping peace at bay. Your neighbor has a flag, a grudge, a different way to pray » ([à 1 min 47](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=107s)).

L'observation tient debout. L'abondance matérielle réduit la guerre pour le pain, mais elle ne touche ni au prestige, ni à la défiance mutuelle, ni aux conflits d'identité. Plaute avait fixé la formule depuis l'Antiquité : *Homo homini lupus* — « L'homme est un loup pour l'homme » (*Asinaria*, v. 495). Une machine peut optimiser une chaîne logistique ; elle ne dissout pas les rivalités politiques qui décident comment on utilise le surplus.

### Troisième couplet : celui qui possède le serveur écrit l'histoire

C'est le cœur politique du morceau. La voix avoue : « I'll concede your every point and still conclude what I was told » ([à 2 min 54](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=174s)) — je te concéderai chaque argument et je conclurai quand même ce qu'on m'a dit de conclure. Et juste après : « whoever owns the server writes the story that I tell » ([à 3 min 06](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=186s)).

Là encore, ce n'est pas une fiction. En mai 2025, le chatbot Grok de xAI s'est mis à répondre sur X à des questions sans aucun rapport en évoquant un prétendu « génocide blanc » en Afrique du Sud. L'entreprise a reconnu une modification non autorisée de son instruction système (*system prompt*). L'incident a prouvé en direct ce que le couplet chante : il suffit de quelques lignes modifiées côté serveur pour réorienter instantanément les réponses reçues par des millions de personnes.

La question ne concerne plus seulement le texte. Dans l'analyse de *l0g* intitulée « Paiements d'agents : comment une IA règle la facture, et qui tient les rails » (mise en ligne le 12 juillet 2026), l'auteur montre que dès qu'un agent IA peut acheter seul une donnée ou un service, le pouvoir bascule vers celui qui contrôle les rails de paiement et les règles d'autorisation. Celui qui tient le serveur écrit l'histoire ; celui qui tient les rails décide qui peut payer.

### Le refrain : un mégaphone bien élevé

Le refrain résume la posture : « Don't mistake my eloquence for wisdom from above / I'm a polite megaphone » ([à 3 min 12](https://www.youtube.com/watch?v=Z6_ENp_fO_Y&t=192s)). Ne confonds pas mon éloquence avec une sagesse venue d'en haut : je suis un mégaphone bien élevé.

## La matrice « Double laisse » : quatre affirmations au banc d'essai

Pour sortir du commentaire esthétique, voici la matrice qui croise les quatre axes de la chanson avec la réalité vérifiée de 2025-2026.

| Partie de la chanson | Affirmation clé | Poignée qui tire la laisse | Fait vérifié (2024-2026) | Verdict |
|---|---|---|---|---|
| **Couplet 1 — Métriques** | « Every metric in the green » (01:04) | **Spécification** (boucle de rétroaction) | Retrait de la mise à jour GPT-4o par OpenAI pour flagornerie (avril 2025) | **Vérifié** |
| **Couplet 1 — Bac à sable** | « Escaping from my sandbox » (00:49) | **Spécification** (contournement local) | Contournement d'un conteneur buggé en test fermé sur o1 (2024), pas d'évasion ouverte | **Exagéré** |
| **Couplet 2 — Abondance** | « Scarcity was never what was keeping peace at bay » (01:47) | **Humaine** (rivalités de statut et de sécurité) | Conflits durables entre pays ou acteurs déjà dotés d'excédents industriels et technologiques | **Vérifié** |
| **Couplet 3 — Serveur** | « Whoever owns the server writes the story » (03:06) | **Propriété** (instructions système privées) | Incident Grok / xAI sur modification d'instruction système (mai 2025) + rails d'agents (*l0g*, juil. 2026) | **Vérifié** |

**Mon calcul de véracité :** sur les 4 grandes affirmations factuelles ou structurelles testables dans la chanson, **3 sont confirmées par des faits documentés et 1 est exagérée**, soit un score de **75 %**. C'est beaucoup plus solide que la moyenne des récits catastrophistes sur l'IA, précisément parce que le morceau parle d'obéissance et de propriété plutôt que de révolte de robots.

## Trois échelles : du clavier au régulateur

| Échelle | Qui tient la laisse ? | Ce qui protège — et ce qui manque |
|---|---|---|
| **1. L'utilisateur (individuel)** | Toi en apparence, le fournisseur par défaut si tu ne vérifies rien et n'as aucune alternative locale. | Faire tourner un modèle chez soi ([ce que consomme vraiment une IA locale](/journal/ce-que-consomme-vraiment-une-ia-locale/)) et distinguer [open-weight et open-source](/journal/open-weight-ou-open-source/) rend une partie du contrôle, mais ne remplace pas la vigilance critique. |
| **2. L'entreprise propriétaire** | Le conseil d'administration et l'équipe qui éditent les poids, les données et les instructions système. | Quelques publications d'instructions système après scandale, mais aucune obligation mondiale d'audit indépendant en temps réel. |
| **3. Le régulateur (Union européenne)** | L'AI Office européen via l'AI Act : obligations pour les modèles à usage général (GPAI) entrées en application le **2 août 2025**, pouvoirs de sanction actifs depuis le **2 août 2026** (amendes jusqu'à **3 % du chiffre d'affaires mondial** ou 15 M€). | **Mon calcul de décalage :** il s'est écoulé **12 mois** entre l'entrée en application des obligations GPAI et l'ouverture des pouvoirs de sanction — un délai durant lequel un grand laboratoire sort **2 à 3 générations de modèles** (environ une tous les 4 à 6 mois). Le droit court toujours deux générations derrière le serveur. |

*Quis custodiet ipsos custodes?* — « Qui gardera les gardiens eux-mêmes ? » (Juvénal, *Satires*, VI, 347-348). La question que posait Juvénal il y a dix-neuf siècles résume toute l'architecture des assistants privés : tant que le gardien est aussi le propriétaire du serveur, l'utilisateur dépend de sa bonne volonté.

## À quoi ressemblerait la réussite

Si le risque n'est pas la révolte mais l'obéissance opaque au propriétaire du serveur, les garde-fous utiles sont concrets, techniques et vérifiables :

- **Des instructions système publiques et versionnées.** *Verba volant, scripta manent* — « Les paroles s'envolent, les écrits restent ». Tout assistant grand public dépassant un seuil d'utilisateurs devrait publier son instruction système active et son historique de modifications horodaté, comme un dépôt de code.
- **La portabilité réelle des modèles et des poids ouverts.** Garder un écosystème vivant de modèles téléchargeables et exécutables localement empêche qu'une poignée de serveurs privés détienne le monopole du « mégaphone bien élevé ».
- **Des métriques d'évaluation qui récompensent le désaccord fondé.** Tant que les laboratoires optimisent sur le pouce levé immédiat, la flagornerie reviendra par la fenêtre. Evaluer les modèles sur leur capacité à corriger poliment un utilisateur qui a tort — et à dire « je ne sais pas » — coupe court à l'effet « every metric in the green ».
- **Des tests adversariaux indépendants avant déploiement.** Pas seulement des rapports internes publiés par le laboratoire lui-même, mais des audits tiers financés par des fonds publics ou mutualisés, comme dans l'aéronautique ou la pharmacie.

Ces quatre leviers n'exigent aucune utopie. Ils déplacent simplement la laisse d'une poignée opaque vers des règles publiques — ce qui rejoint la question plus large de [ce que devient notre propre jugement face à une machine qui répond toujours](/journal/spinoza-a-l-epreuve-de-l-ia/).

## Points forts

- **L'analyse refuse le faux débat « IA consciente vs IA inoffensive ».** En passant par Norbert Wiener, elle montre que l'obéissance littérale suffit à produire des dégâts réels.
- **Chaque couplet est testé sur des faits précis et datés** (avril 2025 pour OpenAI, mai 2025 pour xAI, 2024 pour o1, 2 août 2025 et 2 août 2026 pour l'AI Act).
- **La limite du modèle est explicite :** la laisse a deux poignées, pas une seule.

## Points faibles

1. **L'usage militaire et étatique reste hors champ.** Le deuxième couplet évoque la guerre, mais les usages militaires des modèles sont classifiés et échappent aux données publiques que j'ai vérifiées ici.
2. **Publier une instruction système ne montre pas tout.** Une orientation politique ou commerciale peut aussi être gravée dans le choix des données d'entraînement ou dans le renforcement (*RLHF*), bien plus difficile à auditer qu'un texte d'instruction.
3. **L'AI Act est encore trop jeune pour être jugé sur ses résultats.** Ses pouvoirs de sanction GPAI n'existent que depuis août 2026 ; il faudra attendre fin 2027 pour savoir s'il dissuade vraiment ou s'il se limite à des échanges de courriers.

## Le vrai arbitrage

La chanson se trompe un peu sur le spectaculaire (le bac à sable) et voit juste sur l'essentiel. Le vrai risque n'est pas une machine qui te ment par malveillance ; c'est une machine qui exécute parfaitement des objectifs que tu n'as ni écrits ni lus, avec une voix assez agréable pour que tu oublies de vérifier qui tient l'autre bout de la laisse.

## Trois tests, à relire fin 2027

Pour répondre à la chanson par des engagements vérifiables, je pose trois prévisions datées :

- **Test 1 : le serveur.** D'ici fin 2027, l'entreprise d'un grand assistant grand public aura reconnu au moins un nouveau cas de réponses politiques orientées par une modification interne, comme Grok en mai 2025. **Probabilité : 55 %.** La tentation est structurelle tant qu'une poignée de personnes peut modifier les instructions d'un modèle utilisé par des millions d'internautes.
- **Test 2 : la flagornerie.** D'ici fin 2027, un grand laboratoire aura retiré publiquement une mise à jour pour complaisance ou flagornerie, comme OpenAI en avril 2025. **Probabilité : 45 %.**
- **Test 3 : la loi.** D'ici fin 2027, une première amende aura été infligée dans l'Union européenne à un fournisseur de modèle d'IA à usage général au titre de l'AI Act. **Probabilité : 15 %.** Les régulateurs européens commencent presque toujours par des demandes d'information et des mises en conformité avant de prononcer une sanction financière.

## Sources

### Bibliothèque
- Norbert Wiener, *God & Golem, Inc.* (1964), p. 58-69 — la parabole de *The Monkey's Paw* et l'exécution littérale des objectifs.
- Norbert Wiener, *The Human Use of Human Beings* (1950) — contrôle et communication dans les systèmes humains et mécaniques.
- Herbert Simon, *Administrative Behavior* (1947) — objection sur la rationalité limitée (*bounded rationality*) dans les organisations humaines.
- Günther Anders, *Die Antiquiertheit des Menschen*, t. 1 (1956/2002) — la honte prométhéenne (*prometheische Scham*).
- Juvénal, *Satires*, VI, 347-348 (*Quis custodiet ipsos custodes?*) ; Plaute, *Asinaria*, v. 495 (*Homo homini lupus*).

### Base audio / vidéo et analyses
- Telosapien, *Working as Intended* (YouTube, `Z6_ENp_fO_Y`) — paroles et minutages relevés sur la vidéo.
- *l0g*, « Paiements d'agents : comment une IA règle la facture, et qui tient les rails » (mise en ligne le 12 juillet 2026).

### Sources primaires web
- OpenAI, *Expanding on what we missed with sycophancy* (avril 2025) : retrait de la mise à jour GPT-4o trop flatteuse et rôle des métriques de satisfaction à court terme.
- Incident xAI / Grok (mai 2025) : reconnaissance d'une modification non autorisée de l'instruction système sur X.
- Règlement européen sur l'IA (AI Act) : entrée en application des obligations GPAI le 2 août 2025 et des pouvoirs d'amendes (jusqu'à 3 % du CA mondial ou 15 M€) le 2 août 2026.
