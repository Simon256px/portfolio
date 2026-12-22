---
title: "Ghibli n'est pas un style, c'est une quantité de travail"
date: 2026-08-30
category: RÉFLEXION
excerpt: "Princesse Mononoké compte 144 000 cellulos, dont environ 80 000 retouchés par Miyazaki. Ce que la génération d'images de 2025 a copié, c'est la seule couche de Ghibli qui ne contient pas ce travail : la surface sans son aura matérielle."
---

*Princesse Mononoké* compte environ 144 000 cellulos peints à la main. Hayao Miyazaki en a redessiné ou corrigé près de 80 000 lui-même, soit plus de la moitié du film.

Fais l'opération. La production s'est étalée sur trois ans, de l'été 1994 à juillet 1997. Sans un seul jour de congé, 80 000 dessins représentent **73 dessins corrigés chaque jour pendant 1 095 jours**. À raison de dix minutes par retouche, ce sont plus de 13 000 heures de main humaine pour un seul homme — sans compter les dizaines d'animateurs, d'intervalistes et de coloristes derrière lui. Le film a coûté environ 2,35 milliards de yens (près de 20 millions de dollars à l'époque).

En mars 2025, lorsqu'OpenAI a ouvert la génération d'images native de GPT-4o, des millions d'internautes ont transformé leurs selfies en portraits « façon Ghibli » en quinze secondes et pour quelques centimes d'électricité. On a immédiatement débattu de droits d'auteur et de bon goût. C'était passer à côté de l'essentiel.

La machine n'a pas copié Ghibli. Elle a copié la seule couche de Ghibli qui ne demande aucun travail : une palette pastel, un trait doux, une lumière chaude. Et ce faisant, elle a brisé quelque chose de plus profond que le copyright : le lien physique qui faisait que l'apparence d'une image garantissait le temps passé à la faire.

## Ce que Miyazaki a vu dès 2016

En 2016, un documentaire de la NHK filme des chercheurs de Dwango venus présenter à Miyazaki une créature animée par apprentissage automatique. La silhouette rampe sur la tête avec des mouvements inhumains. Le réalisateur ne répond pas sur la technique. Il raconte son ami handicapé, pour qui lever la main demande un effort réel, puis conclut que cette démonstration est « une insulte à la vie elle-même ».

La phrase a été ressortie hors contexte en mars 2025 comme une condamnation générale des images générées. Elle disait pourtant quelque chose de plus précis : pour Miyazaki, dessiner un mouvement exige d'avoir senti dans son propre corps ce que coûte ce mouvement. Une machine qui imite le résultat sans habiter le corps peut produire une surface convaincante ; elle ne produit pas la même chose.

## Le modèle : l'aura comme *hic et nunc* du travail

Pour analyser cette rupture sans tomber dans la nostalgie, j'utilise le concept d'**aura** formulé par **Walter Benjamin** dans *Das Kunstwerk im Zeitalter seiner technischen Reproduzierbarkeit* (*L'Œuvre d'art à l'époque de sa reproductibilité technique*, 1936).

Benjamin écrit : *« Noch bei der höchstvollendeten Reproduktion fällt eines aus: das Hier und Jetzt des Kunstwerks – sein einmaliges Dasein an dem Orte, an dem es sich befindet. […] Das Hier und Jetzt des Originals macht den Begriff seiner Echtheit aus. »* (« Même dans la reproduction la plus perfectionnée, une chose fait défaut : l'ici et maintenant de l'œuvre d'art — son existence unique au lieu où elle se trouve. L'ici et maintenant de l'original constitue le concept de son authenticité. »)

Pourquoi ce modèle ici ? Parce que la reproductibilité photographique du XXe siècle copiait une œuvre *déjà faite* : elle multipliait un tableau existant sans prétendre remplacer le peintre. L'IA générative franchit un seuil supplémentaire : elle détache la surface visuelle de tout *ici et maintenant* de fabrication. Elle ne reproduit pas *Mononoké* ; elle synthétise un simili-Ghibli qui n'a jamais existé dans aucun atelier, sur aucun papier, dans aucune main. L'aura qui disparaît ici n'est pas celle de l'objet de musée : c'est celle du temps de travail condensé dans la trace. Comme l'écrivait Ovide dans les *Métamorphoses* (II, 5) : *« Materiam superabat opus »* — « Le travail surpassait la matière. » Quand l'image ne porte plus la preuve du travail, la matière redevient plate.

### Où le modèle s'arrête

Le modèle de Benjamin a deux limites majeures. D'abord, Benjamin lui-même jugeait le déclin de l'aura potentiellement émancipateur : libérée du culte bourgeois de l'original unique, l'image reproductible (photographie, cinéma) pouvait devenir un outil politique critique. Or en 2025–2026, la disparition de l'aura ne produit aucune émancipation collective : elle alimente des plateformes propriétaires qui captent l'attention par le pastiche instantané. Ensuite, l'aura est un concept esthétique, pas juridique : elle dit ce qui se perd dans notre rapport aux images, mais elle ne dit pas où tracer la frontière du droit d'auteur ni comment payer les animateurs.

## Décomposition en quatre couches : ce que la machine prend et ce qu'elle laisse

Plutôt que de parler en bloc de « style », décomposons une œuvre d'animation en quatre couches distinctes et comparons ce que produit un film de Ghibli et ce que produit un modèle génératif.

| Couche | *Princesse Mononoké* (1997) | Image « façon Ghibli » par IA (2025) | Transférable par statistique ? |
|---|---|---|---|
| **1. Surface** (palette, grain, contour, lumière) | Peinture gouache sur cellulo et décors aquarellés | Corrélations de pixels apprises sur des millions d'images | **Oui, quasi totalement** |
| **2. Rythme et poids** (timing, *ma*, gravité des gestes) | 24 images/s modulées à la main, silences, inertie des corps | Image fixe ou interpolation fluide sans poids interne | **Très faiblement** |
| **3. Intention narrative** (pourquoi cette scène existe) | Trois ans d'arbitrages, de coupes, de cohérence morale | Prompt de 15 mots, zéro nécessité interne | **Non** |
| **4. Trace temporelle** (preuve du travail accompli) | 144 000 cellulos, ~80 000 corrections de Miyazaki | 10 à 20 secondes d'inférence GPU | **Détruite** |

Regarde le ratio de coût entre les deux colonnes. Un film Ghibli de 134 minutes contient 144 000 cellulos pour environ 20 millions de dollars, soit **~139 dollars par image-clé/cellulo** en moyenne (et plusieurs centaines de dollars pour un plan complexe avec décor peint). Une génération haute définition sur serveur GPU coûte de l'ordre de **0,02 à 0,08 dollar** en calcul et électricité.

Le facteur d'écart est compris entre **1 700 et 7 000**. Ce n'est pas un gain de productivité : c'est un changement de nature. Quand un bien dont la valeur reposait sur la rareté du travail voit son coût marginal de surface divisé par trois mille, la surface cesse immédiatement d'être un indice de valeur. Tout le monde peut afficher la finition d'un maître sans avoir appris à tenir un crayon.

On l'a vu en direct lors de la semaine du 25 mars 2025 : devant l'afflux massif de requêtes « style Ghibli », Sam Altman a dû publier que les GPU d'OpenAI étaient en train de « fondre » et introduire temporairement des limites d'usage. Des dizaines de millions d'images ont été produites en quelques jours — plus d'images « façon Ghibli » en une semaine que tout le studio n'a dessiné de cellulos depuis sa fondation en 1985. La saturation est immédiate : quand un motif rare devient un filtre de profil universel, il perd en soixante-douze heures le pouvoir d'arrêt qu'il avait mis quarante ans à bâtir.

## Le Japon a déjà tracé la bonne frontière juridique

Le débat français mélange souvent deux questions que le droit japonais sépare proprement.

L'article 30-4 de la loi japonaise sur le droit d'auteur (introduit en 2018) autorise l'exploitation d'œuvres protégées pour l'analyse d'information — y compris l'entraînement de modèles d'IA — **à condition** qu'elle ne vise pas la jouissance de l'expression protégée et qu'elle ne porte pas « un préjudice déraisonnable aux intérêts du titulaire ». En mars 2024, l'Agence japonaise des affaires culturelles a précisé cette ligne : entraîner un modèle généraliste peut entrer dans l'exception, mais **viser délibérément la reproduction de l'expression créative d'un auteur ou d'un studio spécifique** sort du cadre protégé.

En novembre 2025, la CODA (Content Overseas Distribution Association, qui représente les grands studios japonais, dont Ghibli, Bandai Namco et Square Enix) a formellement demandé à OpenAI de cesser d'utiliser les œuvres de ses membres sans autorisation. Studio Ghibli lui-même n'a publié aucun manifeste propre sur l'IA, se contentant en 2025 de démentir une fausse lettre de mise en demeure qui circulait en son nom. La frontière japonaise reste la plus saine du débat mondial : apprendre d'une culture commune est libre ; industrialiser le clonage d'une signature vivante ne l'est pas.

## Le coût humain qu'il ne faut pas romantiser

La version sentimentale de cet article serait fausse. Glorifier les 80 000 dessins retouchés par Miyazaki sans regarder les conditions matérielles de l'animation japonaise serait une imposture.

Virgile a laissé dans les *Géorgiques* (I, 145-146) une formule célèbre : *« Labor omnia vicit / improbus et duris urgens in rebus egestas »* — « Le travail acharné a tout vaincu, avec la nécessité pressante dans la dureté des choses. » L'adjectif *improbus* ne signifie pas seulement opiniâtre : il signifie aussi excessif, sans mesure, presque brutal.

Les chiffres de la JAniCA (Association des créateurs d'animation japonais, enquête publiée en 2019 ; nouvelle campagne d'enquête 2026 en cours) et les relevés de la NAFCA montrent l'envers du décor : les animateurs japonais déclaraient en moyenne **230 heures de travail par mois** (soit plus d'une fois et demie la durée légale française de 151,67 heures), avec des revenus de débutants souvent inférieurs au seuil de pauvreté local. Calcul rapide : un jeune intervaliste payé autour de 1,1 à 1,5 million de yens par an pour ~2 700 heures travaillées gagne **entre 400 et 550 yens de l'heure** — soit moins de 3,50 € de l'heure au taux de change actuel.

Dire que Ghibli est une quantité de travail ne veut pas dire qu'il faut défendre l'épuisement des animateurs. Cela veut dire l'exact inverse : si l'industrie utilise la génération automatique pour écraser encore le prix des jeunes dessinateurs tout en pillant l'esthétique produite par quarante ans de surexploitation, elle cumule les deux pires faces du système.

## Trois échelles

1. **L'échelle de la main (l'atelier).** Un trait dessiné porte des choix invisibles : ce que l'animateur a effacé, ce qu'il a ralenti, ce qu'il a refusé de montrer. C'est ce que je décris dans un autre domaine sur l'apprentissage réel face aux outils automatiques ([Le retard n'est pas l'outil](/journal/le-retard-n-est-pas-l-outil/)).
2. **L'échelle du secteur (les studios et les jeunes créateurs).** Si l'image générée détruit la rémunération des travaux d'entrée de gamme (illustrations rapides, storyboards, décors simples), la filière coupe l'échelle par laquelle on forme les maîtres de demain.
3. **L'échelle culturelle (la confiance dans l'image).** Quand toute apparence peut être synthétisée en quinze secondes, le spectateur n'a plus aucune prise directe pour distinguer ce qui a été pensé et travaillé de ce qui a été tiré au hasard d'un espace latent. Le phénomène rejoint la perte de repères commune aux médias algorithmiques ([Les adultes n'existent pas, et l'IA non plus](/journal/les-adultes-n-existent-pas-et-l-ia-non-plus/) et [Open-weight ou open-source](/journal/open-weight-ou-open-source/)).

## Deux objections tirées de la bibliothèque

La première objection vient de **Theodor W. Adorno**, dans *Aesthetic Theory* (1970). Adorno critique frontalement l'opposition trop simple de Benjamin entre art « auratique » et art technique : « The phenomenon of aura, which Benjamin described at once nostalgically and critically, has become bad wherever it is instituted and simulated. » Autrement dit, fétichiser l'aura du « fait main » peut devenir à son tour un argument marketing — un label de luxe réservé aux studios célèbres pendant que le reste de la culture reste industriel. L'objection porte : la valeur d'une œuvre ne tient pas au nombre de gouttes de sueur mesurables, sinon une copie laborieuse vaudrait mieux qu'une esquisse géniale. Ce qui compte n'est pas la souffrance, c'est la responsabilité d'une intention assumée de bout en bout.

La seconde objection vient de **Karl Marx**, dans les *Manuscrits économico-philosophiques de 1844* (*Ökonomisch-philosophische Manuskripte*). Pour Marx, dans le mode de production capitaliste, le travail objectivé (les machines, le capital accumulé) se retourne contre le travail vivant et l'appauvrit à mesure qu'il le remplace. Appliqué aux modèles génératifs, le problème premier n'est pas philosophique mais matériel : l'IA condense le travail vivant passé de milliers d'artistes en un capital mort privé qui concurrence ensuite ces mêmes artistes sur le marché. C'est une critique plus dure que celle de l'aura — et elle complète directement mon analyse : la perte esthétique et la captation économique sont les deux faces du même mécanisme. Comme le rappelait Horace (*Ars poetica*, 291) : *« Limæ labor et mora »* — « le travail de la lime et la patience du temps ».

## À quoi ressemblerait la réussite

On saurait que le problème est traité sérieusement si quatre règles entraient dans la pratique :

- **Traçabilité visible par défaut.** Les images générées portent déjà des métadonnées cryptographiques (standard C2PA). La réussite, c'est que les réseaux sociaux les affichent nativement au lieu de les effacer à l'envoi.
- **Adoption générale de la frontière japonaise.** Entraînement libre sur la culture générale, mais interdiction sans licence du ciblage délibéré d'un auteur ou d'un studio vivant, assortie de sanctions rapides.
- **Revalorisation salariale de l'animation humaine.** Aucune défense du « travail artisanal » n'est crédible tant que les intervalistes travaillent 230 heures par mois pour un revenu de survie.
- **Déplacement de la valeur vers le processus.** Les créateurs et les publics réapprennent à valoriser ce qui ne s'imite pas en un prompt : la cohérence d'une œuvre longue, la présence physique, l'archive des brouillons et le temps assumé.

## Trois tests pour plus tard

Je conserve trois prévisions datées, à relire fin 2027 :

1. **Au 31 décembre 2027, le studio Ghibli n'a publié aucune position officielle propre sur l'IA générative, en dehors des démarches collectives de la CODA : 75 %.** Le studio n'a parlé qu'une fois, pour démentir un faux.
2. **Au 31 décembre 2027, le texte de l'article 30-4 du code japonais du droit d'auteur n'a pas été modifié : 85 %.** Le gouvernement a préféré jusqu'ici préciser l'interprétation plutôt que réécrire la loi.
3. **D'ici fin 2027, un accord de licence est annoncé publiquement entre OpenAI et au moins un membre de la CODA : 20 %.** La lettre de 2025 ouvre une négociation, mais rien n'indique qu'elle avance vite.

## Sources

### Bibliothèque personnelle
- Walter Benjamin, *Das Kunstwerk im Zeitalter seiner technischen Reproduzierbarkeit* (1936), section II (aura, *Hier und Jetzt*, *Echtheit*).
- Theodor W. Adorno, *Aesthetic Theory* (1970), critique dialectique de l'aura et de l'industrie culturelle.
- Karl Marx, *Ökonomisch-philosophische Manuskripte aus dem Jahre 1844* (1932), travail aliéné et travail objectivé.
- Ovide, *Métamorphoses*, II, 5 ; Virgile, *Géorgiques*, I, 145-146 ; Horace, *Ars poetica*, 291.

### Sources primaires et web
- *Princesse Mononoké* (1997), données de production (144 000 cellulos, ~80 000 corrections de Miyazaki, budget 2,35 Md¥) : Wikipédia (fr/en) ; TheWrap.
- Démonstration Dwango et documentaire NHK *Never-Ending Man: Hayao Miyazaki* (2016) : Anime News Network.
- Lancement de la génération d'images GPT-4o (25 mars 2025, métadonnées C2PA) : OpenAI ; Fortune.
- Code japonais du droit d'auteur, article 30-4 (2018) et lignes directrices de l'Agence japonaise des affaires culturelles (mars 2024) ; lettre de la CODA à OpenAI (novembre 2025).
- Enquêtes sur les conditions de travail des animateurs japonais : JAniCA (*Animation Creator Working Conditions Survey*, 2019 et campagne 2026) ; NAFCA (*Survey Report*).
