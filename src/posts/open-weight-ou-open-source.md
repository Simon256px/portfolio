---
title: "Open-weight ou open source : la différence qui t'engage"
date: 2026-08-25
category: LOGICIEL LIBRE
excerpt: "Avec Gemma 3, Google se réserve le droit de restreindre l'usage du modèle « à distance ou autrement ». Avec Gemma 4, passé sous Apache 2.0 en avril 2026, ce droit disparaît. Pourquoi un modèle gratuit reste un don maussien qui t'oblige tant que sa licence n'a pas coupé la laisse."
---

# Open-weight ou open source : la différence qui t'engage

Le 1er avril 2026, les conditions d'utilisation de Gemma — la famille de modèles « ouverts » de Google — contiennent encore une section 3.2 où l'éditeur se réserve le droit de restreindre, « à distance ou autrement », l'usage du modèle lorsqu'il estime raisonnablement qu'une règle d'utilisation n'est pas respectée.

Le lendemain, le 2 avril 2026, Google publie **Gemma 4** sous licence **Apache 2.0**, une véritable licence libre approuvée par l'Open Source Initiative. Plus de section 3.2. Plus de politique d'usage annexée au contrat. Plus de droit de révocation unilatéral.

Même éditeur. Même famille de produits. Vingt-quatre heures d'écart. Et deux mondes juridiques opposés.

Si tu télécharges un modèle d'IA pour ton studio, ton entreprise ou ton ordinateur local, le mot qui figure dans le communiqué de presse ne te protège contre rien. Ce qui décide de tes droits — et du risque qu'un fournisseur te coupe l'herbe sous le pied dans dix-huit mois —, c'est le fichier `LICENSE` exact de la version que tu déploies.

## Le modèle : le don qui oblige de Marcel Mauss

Pourquoi Meta, Google ou d'autres géants dépensent-ils des dizaines de millions de dollars de calcul pour publier gratuitement les poids d'un modèle ? Pas par philanthropie, et pas non plus par pure ruse : par logique du **don intéressé**.

J'emprunte le modèle de **Marcel Mauss** dans l'*Essai sur le don* (1925, repris dans *Sociologie et anthropologie*, 1950). Mauss démonte l'illusion d'une « économie naturelle » où un don serait gratuit et sans attache. Dans toutes les sociétés humaines qu'il étudie, le don obéit à une triple obligation : **donner, recevoir, rendre**. Celui qui reçoit sans pouvoir rendre à égalité entre dans une relation de dépendance et de subordination vis-à-vis du donateur. Mauss rappelle aussi la double étymologie des langues germaniques, où le même mot — *Gift* — désigne à la fois le **cadeau** et le **poison**.

Un modèle **open-weight** publié sous licence propriétaire restrictive (Gemma 3, Llama 3 à 4) est un don maussien pur :
- le donateur offre un actif que le receveur ne peut pas produire seul (des dizaines de millions de dollars d'entraînement) ;
- en échange, le receveur bâtit son produit, son infrastructure et ses clients sur les poids du donateur ;
- et le donateur conserve, dans le contrat, la **souveraineté sur le lien** : seuil d'utilisateurs (700 millions d'utilisateurs actifs mensuels chez Meta), exclusions géographiques (modèles multimodaux Llama 3.2 interdits aux entités domiciliées dans l'Union européenne), politique d'usage modifiable, ou droit de restriction à distance.

> *« Timeo Danaos et dona ferentes. »*
> — Virgile, *Énéide*, II, 49 (« Je crains les Grecs, même quand ils apportent des présents »).

À l'inverse, qu'est-ce que le **logiciel libre** et l'**open source** au sens strict (Apache 2.0, MIT, GPL) ? C'est une machine juridique inventée précisément pour **casser la dette maussienne**. Quand un auteur publie sous Apache 2.0, il renonce irrévocablement au droit de révoquer le don, de choisir qui a le droit de s'en servir, ou d'imposer une politique d'usage arbitraire. Le cadeau cesse d'être une laisse.

### Où le modèle s'arrête

Le cadre de Mauss éclaire parfaitement la mécanique juridique du contrat, mais il s'arrête à la frontière de la matière.

Dans le logiciel traditionnel, recevoir le code source sous licence libre suffit pour devenir l'égal du donateur : tu peux compiler, modifier et maintenir le programme sur un ordinateur ordinaire. Dans l'intelligence artificielle, **même quand la dette juridique est coupée (comme avec Gemma 4 sous Apache 2.0), l'asymétrie matérielle demeure**. Sans le corpus d'entraînement, sans les recettes complètes de filtrage et sans un cluster de calcul à plusieurs dizaines de millions d'euros, tu peux exécuter les poids, les quantifier et les affiner (*fine-tuning*) ; tu ne peux pas réentraîner le modèle depuis zéro.

C'est exactement la différence entre **poids libres** (Apache 2.0 sur les poids seuls) et **IA open source complète** au sens de l'OSAID 1.0.

## Autopsie en « diff juridique » : cinq clauses qui te concernent vraiment

Plutôt que de débattre sur des slogans, la seule méthode honnête consiste à lire les textes en **diff juridique**, clause par clause, entre cinq régimes réels fin 2026.

| Clause clé | Gemma 3 (CGU 1er avr. 2026) | Gemma 4 (2 avr. 2026) | Meta Llama 3.1 à 4 | OSAID 1.0 (OSI, oct. 2024) | Exemption AI Act UE (art. 53(2), en vigueur 2 août 2026) |
|---|---|---|---|---|---|
| **Licence approuvée OSI ?** | Non (licence propriétaire Gemma) | **Oui (Apache 2.0)** | Non (rejetée par l'OSI le 18 fév. 2025) | Oui (standard de référence) | Exige une licence libre et ouverte |
| **Restriction d'usage / AUP** | Oui (politique d'usage intégrée + sect. 3.2) | **Non** | Oui (Acceptable Use Policy + restriction multimodale UE dès Llama 3.2) | **Interdite** (liberté 0 : tout usage) | Pas d'exemption si usage monétisé ou risque systémique |
| **Seuil commercial / MAU** | Non chiffré, mais révocable | **Aucun** | **700 millions** d'utilisateurs actifs mensuels (MAU) | **Aucun** | L'exemption tombe dès qu'il y a monétisation directe |
| **Clause de révocation / restriction à distance** | **Oui** (sect. 3.2 : « à distance ou autrement ») | **Non** (irrévocable sauf brevet) | Résiliation en cas de violation AUP / marque | **Interdite** | Sans objet (droit public, amendes Commission depuis août 2026) |
| **Données & code d'entraînement publiés ?** | Non | Non (poids Apache 2.0, pas le corpus) | Non | **Oui** (infos données + code complet + poids) | Résumé du corpus d'entraînement obligatoire même pour l'open source |

Regarde la cinquième ligne et la cinquième colonne : elles dissipent deux mythes à la fois.

Premier mythe : « Meta fait de l'open source ». Le 18 février 2025, l'Open Source Initiative (OSI) — l'organisme qui définit le terme depuis 1998 — a tranché par écrit : la licence Llama viole l'Open Source Definition sur au moins deux points (discrimination d'utilisateurs par seuil commercial et restrictions de champ d'usage). La Free Software Foundation parle de violation de la liberté 0. L'OSI emploie le mot juste : *open washing*.

Deuxième mythe : « L'open source échappe à l'AI Act ». Depuis le **2 août 2026**, la Commission européenne dispose de ses pleins pouvoirs de contrôle et de sanction (amendes comprises) sur les fournisseurs de modèles d'IA à usage général (GPAI). Les articles 53(2) et 54(6) prévoient bien des exemptions documentaires pour les modèles publiés sous licence libre et ouverte — mais ces exemptions ne dispensent **ni** du respect du droit d'auteur européen, **ni** de la publication d'un résumé suffisamment détaillé des données d'entraînement, et elles disparaissent complètement si le modèle est monétisé ou classé « à risque systémique ».

## Ce que ça te coûte vraiment : calcul d'un changement de licence en vol

Beaucoup de développeurs haussent les épaules devant la clause des 700 millions d'utilisateurs de Meta : « je n'aurai jamais 700 millions d'utilisateurs ». C'est le mauvais risque qu'ils regardent.

Le vrai risque d'une licence propriétaire open-weight, ce n'est pas le seuil de 700 millions. C'est :
1. une **exclusion géographique** soudaine (comme celle que Meta a introduite dès septembre 2024 pour les modèles multimodaux Llama 3.2 vis-à-vis des entités établies dans l'Union européenne) ;
2. une **modification de politique d'usage** qui classe ton secteur (santé, droit, finance, sécurité, éducation) dans les usages restreints ;
3. un **audit client grand compte** qui bloque ton contrat parce que le service juridique refuse une licence non-OSI comportant une clause de révocation unilatérale.

Faisons le calcul concret pour une petite équipe produit de 4 personnes (une PME ou un studio tech) qui a construit un workflow en production autour d'un modèle open-weight non libre — avec prompts calibrés, *fine-tuning* LoRA, suite d'évaluation et intégration API — et qui doit migrer en urgence vers un modèle Apache 2.0 après un refus juridique client ou un changement de politique d'usage :
- ré-ingénierie des prompts, ré-entraînement des adaptateurs et tests de non-régression : environ **3 semaines** pour 2 ingénieurs = 30 jours-homme ;
- coût complet d'un ingénieur IA/backend en France (salaire chargé + structure) : environ **550 €/jour** ;
- coût direct de migration : $30 	imes 550 = 16,500	ext{ €}$, auxquels s'ajoutent facilement 1 à 2 semaines de retard commercial sur le contrat bloqué.

**16 500 € de coût sec** pour une équipe de quatre personnes, uniquement parce qu'on a confondu « téléchargeable gratuitement sur Hugging Face » et « licence Apache 2.0 ». Et ce calcul suppose que la migration soit possible en trois semaines sans perdre de qualité métier.

## Deux objections de la bibliothèque : Locke et Austin

Deux auteurs classiques permettent de ne pas caricaturer le débat.

La première objection vient de **John Locke** dans le *Second Traité du gouvernement civil* (*Two Treatises of Government*, 1690, chap. V, § 27). Locke fonde la propriété sur le travail : ce que tu mêles à ton travail devient légitimement tien, *« at least where there is enough, and as good, left in common for others »* (« du moins tant qu'il en reste en commun assez, et d'aussi bon, pour les autres »). Un laboratoire qui investit 100 millions de dollars dans un entraînement a parfaitement le droit moral et légal de poser des conditions d'usage, voire de ne rien publier du tout. Personne ne doit ses poids gratuitement au public.

C'est une objection juste — et elle précise la cible de ma critique. Le problème n'est pas qu'une entreprise publie un modèle sous licence propriétaire ; c'est qu'elle le **nomme** *open source* pour récolter le prestige, les contributions communautaires et les exemptions réglementaires d'un régime dont elle refuse les obligations.

C'est là qu'intervient **John L. Austin** dans *Quand dire, c'est faire* (*How to Do Things with Words*, 1962). Austin distingue les énoncés qui décrivent un fait et les **énoncés performatifs** qui accomplissent un acte juridique (marier, promettre, céder un droit). Quand un acte performatif ne remplit pas ses conditions de validité, Austin parle de *misfire* (raté) ou d'*abuse* (abus). Coller l'étiquette « open source » sur une licence qui interdit certains usages ou réserve un droit de restriction à distance est un abus performatif : le mot promet une cession irrévocable de droits que le texte juridique juste en dessous refuse d'accomplir.

> *« Pacta sunt servanda. »*
> — Ulpien, *Digeste*, II, 14, 7, § 7 (*Pacta conventa… servabo*, principe fondamental du droit des contrats : « les conventions doivent être respectées »).

Encore faut-il savoir quelle convention on signe, et non quel slogan on a lu sur X.

## Trois échelles : du PC local à la souveraineté publique

Le choix de la licence ne produit pas les mêmes effets selon l'échelle à laquelle tu te places.

- **Échelle individuelle (ta machine locale).** Si tu fais tourner un modèle chez toi pour expérimenter ou rédiger, un modèle open-weight sous licence propriétaire ne t'empêche pas d'appuyer sur Entrée. Mais il habitue tes outils, tes scripts et tes réflexes à un écosystème dont les règles peuvent se refermer au moment où tu voudras passer en production — exactement le même piège que sur [le choix d'un système d'exploitation libre](/journal/pourquoi-preferer-linux-a-windows/) ou [la stack d'IA locale](/journal/tuto-stack-ia-locale/).
- **Échelle de l'entreprise ou du studio.** Ici, la licence est un actif juridique de bilan. Entre Gemma 3 (révocable) et Gemma 4 (Apache 2.0), ou entre Llama (seuil + exclusion multimodale UE) et un modèle sous Apache 2.0 (Gemma 4, certains modèles Mistral, Qwen Apache 2.0, OLMo), le choix se joue sur la pérennité contractuelle face à tes clients et à tes investisseurs.
- **Échelle européenne et publique.** Une administration qui bâtit des services publics sur des poids propriétaires « gratuits » reproduit la dépendance qu'elle essaie de quitter sur les postes de travail, sujet qu'on retrouve dans [la veille sur EU OS](/journal/veille-eu-os/). Comme le martelaient déjà Éric Filiol et Jérémie Zimmermann sur Thinkerview il y a dix ans à propos du logiciel libre : un outil public dont on ne contrôle pas les droits d'usage et d'audit n'est pas une infrastructure souveraine, c'est une location précaire.

> *« Quod omnes tangit, ab omnibus approbari debet. »*
> — *Code de Justinien*, V, 59, 5, § 2 (« Ce qui touche tout le monde doit être approuvé par tous » — adage juridique médiéval repris du droit romain, au cœur de la gouvernance des communs numériques).

## À quoi ressemblerait la réussite

Une clarification saine du secteur d'ici 2028 ressemblerait à quatre critères simples et vérifiables :

1. **Séparation lexicale stricte dans les marchés publics européens :** réserver le terme *open source* aux modèles conformes à l'OSAID 1.0 (ou au minimum à une licence OSI irrévocable pour les poids et le code d'inférence), et exiger l'étiquette explicite *poids disponibles sous licence propriétaire* pour tout le reste.
2. **Standardisation sur Apache 2.0 / MIT pour les modèles de base ouverts :** le basculement de Google sur Gemma 4 en avril 2026 prouve qu'un grand laboratoire peut abandonner les clauses de révocation unilatérale sans s'effondrer.
3. **Transparence minimale vérifiable sur les données d'entraînement**, comme l'exige l'AI Act depuis août 2026, afin qu'un utilisateur professionnel sache ce qu'il hérite en matière de droit d'auteur.
4. **Financement public de modèles réellement reproductibles** (code + recette + corpus documenté, sur le modèle d'OLMo ou de consortiums académiques européens), parce que la liberté juridique sans reproductibilité matérielle reste incomplète.

## Ce qui reste fragile dans mon analyse

Quatre réserves à garder en tête :

- **Apache 2.0 sur les poids seuls ne suffit pas à l'OSAID 1.0.** Gemma 4 est un progrès juridique majeur par rapport à Gemma 3, mais sans les données ni le pipeline complet d'entraînement, il reste techniquement un modèle *open-weight sous licence libre*, pas un système open source intégralement reproductible.
- **L'AI Act est encore jeune en pratique.** Les pouvoirs de sanction de la Commission sont actifs depuis le 2 août 2026, mais aucune jurisprudence lourde n'a encore testé les limites exactes de l'exemption open source en cas de monétisation indirecte.
- **Une mauvaise licence sur un meilleur modèle reste tentante.** Dans le monde réel, beaucoup d'équipes continueront à prendre un modèle propriétaire open-weight s'il surclasse de 15 % le meilleur modèle Apache 2.0 sur leur tâche précise.
- **Les licences peuvent évoluer d'une version à l'autre.** L'exemple de Gemma 3 → Gemma 4 montre que ça peut bouger dans le bon sens — et l'histoire du logiciel (*Elastic*, *Redis*, *HashiCorp*) montre que ça peut tout aussi bien bouger dans le sens inverse. La règle ne change donc pas : on lit le fichier `LICENSE` de la version exacte qu'on déploie.

## Quatre tests pour plus tard

Je note quatre prévisions, à relire fin 2027 :

1. Le prochain modèle Gemma publié après Gemma 4 reste sous Apache 2.0 : **85 %**. Revenir en arrière coûterait cher en image, et rien ne l'annonce.
2. Meta publie avant fin 2027 un nouveau modèle Llama sous une licence approuvée par l'OSI : **10 %**. Rien, dans le diff de cinq versions, ne va dans ce sens.
3. La Commission européenne ouvre une procédure formelle contre un fournisseur de modèle d'IA à usage général avant fin 2027 : **30 %**. Elle en a le pouvoir depuis le 2 août 2026, mais les premières années d'application privilégient souvent le dialogue.
4. L'OSI publie une nouvelle version de l'OSAID (1.1 ou 2.0) avant fin 2027 : **35 %**.

## Sources

### Bibliothèque
- Marcel Mauss, *Essai sur le don* (1925, repris dans *Sociologie et anthropologie*, 1950), sur la triple obligation (donner, recevoir, rendre) et le lien de subordination du don.
- John Locke, *Two Treatises of Government* (*Traité du gouvernement civil*, 1690), Second Traité, chap. V, § 27.
- John L. Austin, *How to Do Things with Words* (*Quand dire, c'est faire*, 1962), sur les énoncés performatifs, *misfires* et *abuses*.

### Transcriptions et entretiens (dates de mise en ligne)
- Éric Filiol, Thinkerview, mise en ligne le 2 juillet 2013 ; Jérémie Zimmermann, Thinkerview, mise en ligne le 4 juillet 2013 ; Éric Filiol et Jérémie Zimmermann, *Are We Heading Toward a Cyber Dictatorship*, Thinkerview, mise en ligne le 10 février 2014.

### Sources primaires et documentation juridique
- Google Open Source Blog, « Gemma 4: Expanding the Gemmaverse with Apache 2.0 », mars–avril 2026 : [opensource.googleblog.com](https://opensource.googleblog.com/2026/03/gemma-4-expanding-the-gemmaverse-with-apache-20.html) ; *Ars Technica*, avril 2026 : [arstechnica.com](https://arstechnica.com/ai/2026/04/google-announces-gemma-4-open-ai-models-switches-to-apache-2-0-license/).
- Conditions d'utilisation de Gemma (version du 1er avril 2026, section 3.2) et licence Apache 2.0 sur Gemma 4 : [ai.google.dev](https://ai.google.dev/gemma/terms).
- Open Source Initiative (OSI), *The Open Source AI Definition – 1.0*, 28 octobre 2024 : [opensource.org](https://opensource.org/ai/open-source-ai-definition) ; Jordan Maris (OSI), « Meta's LLaMa license is still not Open Source », 18 février 2025.
- Licences et politiques d'usage Meta Llama 3, 3.1, 3.2, 3.3 et 4 (seuil 700 M MAU et restriction multimodale UE) : dépôt `meta-llama/llama-models`.
- Commission européenne, *Guidelines for providers of general-purpose AI models* et *AI Act Service Desk* (entrée en vigueur des pouvoirs de sanction le 2 août 2026, exemptions open source art. 53(2) et 54(6)) : [digital-strategy.ec.europa.eu](https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers) ; [ai-act-service-desk.ec.europa.eu](https://ai-act-service-desk.ec.europa.eu/en/ai-act/faq/how-does-ai-act-apply-general-purpose-ai-models-released-open-source).
- Virgile, *Énéide*, II, 49 ; Ulpien, *Digeste*, II, 14, 7, § 7 ; *Code de Justinien*, V, 59, 5, § 2.
