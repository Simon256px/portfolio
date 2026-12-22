---
title: "Ton VPN ne te protège pas du pistage — voilà ce qui marche"
date: 2026-08-20
category: SÉCURITÉ
excerpt: "Un VPN masque ton adresse IP, pas la signature que ton navigateur diffuse à chaque page. Mesuré sur ma machine : unique parmi 353 194 navigateurs. Pourquoi la plupart des gestes de protection fabriquent précisément l'unicité qui te rend traçable."
---

# Ton VPN ne te protège pas du pistage — voilà ce qui marche

Le 4 décembre 2026, j'ai soumis l'un des navigateurs installés sur mon PC au test Cover Your Tracks de l'Electronic Frontier Foundation. Il bloquait les publicités. Il bloquait les traceurs invisibles. Verdict affiché à l'écran : son empreinte était **unique parmi les 353 194 navigateurs testés au cours des 45 derniers jours**. Pas besoin de cookie pour me reconnaître. Pas besoin d'adresse IP fixe. Un VPN actif n'aurait pas changé une seule décimale du résultat.

Un VPN déplace le tuyau par lequel sortent tes paquets : il cache ta destination à ton fournisseur d'accès et masque ton adresse IP au site que tu visites, comme je le détaille dans [mon article sur le VPN](/journal/vpn-explique-5-minutes/). Il ne touche pas à ce que ton navigateur raconte de lui-même une fois la connexion établie. Or le pistage contemporain n'a presque plus besoin de déposer un fichier sur ton disque. Il lui suffit de lire ce que ta machine annonce spontanément : résolution d'écran, liste de polices, carte graphique, nombre de cœurs logiques, fuseau horaire, rendu graphique silencieux.

De cette mesure sort un paradoxe contre-intuitif : plus tu bricoles ton navigateur pour te cacher, plus tu te distingues de la foule. Et en matière de pistage, se distinguer, c'est se livrer.

---

## Le modèle : le panoptisme inversé et l'individuation par l'écart

Pour comprendre pourquoi tes réflexes de protection se retournent contre toi, je choisis le modèle que Michel Foucault construit dans *Surveiller et punir* (1975) autour du panoptique de Jeremy Bentham : la surveillance n'est pas un simple regard posé sur des individus déjà constitués, c'est un mécanisme qui **fabrique l'individu par le repérage systématique de ses écarts**.

Foucault décrit le dispositif disciplinaire comme une machine à distribuer la lumière et à mesurer les différences : *« L'appareil disciplinaire parfait permettrait à un seul regard de tout voir en permanence. Un point central serait à la fois source de lumière éclairant toutes choses, et lieu de convergence pour tout ce qui doit être su »* (*Surveiller et punir*, 1975, p. 200). Dans ce dispositif, l'individu n'est pas un atome naturel antérieur au regard ; il est produit par la mise en fiche de tout ce qui l'éloigne de la norme commune.

Pourquoi ce modèle ici ? Parce que la plupart des discussions sur la vie privée en ligne restent bloquées sur une métaphore policière dépassée : la caméra qui te filme ou le mouchard collé sous ta chaussure. Cette métaphore pousse à chercher un mur plus épais — un VPN payant, un nettoyeur de cookies, une extension anti-pistage supplémentaire. Le modèle foucaldien renverse l'angle d'attaque : ce qui t'identifie dans le *browser fingerprinting* (l'empreinte de navigateur), ce n'est pas ce que l'observateur dépose sur toi, c'est **l'écart qui te sépare du groupe**.

En langage technique, cet écart se mesure en bits d'entropie — l'unité définie par Claude Shannon dans *A Mathematical Theory of Communication* (1948), reprise par l'informaticien Arvind Narayanan sur son blog *33 Bits of Entropy*. Un bit représente la réponse à une question binaire dont les deux issues sont également probables. Une caractéristique partagée par un navigateur sur deux apporte 1 bit ; un sur mille, environ 10 bits ; un sur un million, environ 20 bits. Avec environ 8,2 milliards d'humains sur Terre en 2026, il suffit de log2(8,2 × 10^9) ≈ **33 bits** d'information indépendante pour désigner une personne unique sur la planète. Chaque propriété rare de ta machine — une carte graphique haut de gamme, un jeu de polices spécifique, une combinaison d'extensions — ajoute des bits et rétrécit ce que les chercheurs appellent ton **ensemble d'anonymat** (*anonymity set*) : le groupe de machines qui présentent exactement la même silhouette numérique que toi.

**Où le modèle de Foucault cesse de s'appliquer.** Le panoptique du XVIIIe et du XIXe siècle repose sur deux ressorts qui ne décrivent plus le Web publicitaire. D'abord, la discipline foucaldienne cherche à *normaliser* les sujets pour les rendre conformes et dociles ; l'industrie de la publicité comportementale n'a aucun intérêt à te normaliser. Ta singularité est au contraire sa matière première : elle lui permet de te relier d'un site à l'autre sans ton consentement et de vendre cette continuité aux enchères en temps réel. Ensuite, le panoptique suppose que le surveillé *sache* qu'il peut être vu afin d'intérioriser la règle. Le *fingerprinting* fonctionne précisément parce qu'il est silencieux et imperceptible : tu ne te surveilles pas toi-même, tu continues de cliquer pendant que ton navigateur décline son identité en quelques millisecondes.

Sénèque conseillait à Lucilius de vivre *« comme si nous vivions sous le regard de tous »* : *« Sic certe vivendum est tamquam in conspectu vivamus »* (*Lettres à Lucilius*, LXXXIII, 1). Il y voyait une discipline morale choisie. Le Web moderne a industrialisé le regard en supprimant le choix.

---

## Ce que dit ma mesure — et ce que disent les études

Revenons à mon relevé du 4 décembre 2026 sur Cover Your Tracks (EFF). La machine testée est un PC Windows 11 équipé d'une carte graphique RTX 4070 Ti SUPER et d'un processeur à 28 fils d'exécution logiques. Même sans cookie tiers, la page collecte en une fraction de seconde une série d'attributs accessibles via JavaScript et les en-têtes HTTP : chaîne *User-Agent*, résolution et profondeur de couleur de l'écran, fuseau horaire, langues préférées, liste de polices locales, signature WebGL du GPU, rendu *canvas* (un dessin caché tracé par ton navigateur puis relu pixel par pixel, qui varie selon ton matériel et tes pilotes), rendu audio (*AudioContext*) et nombre de cœurs matériels.

Le résultat n'a rien d'une anomalie isolée. Dès 2010, Peter Eckersley montrait dans l'étude fondatrice Panopticlick (EFF, 470 161 navigateurs) que **83,6 %** des navigateurs de bureau possédaient une empreinte unique, un taux qui grimpait à **94,2 %** dès que Flash ou Java étaient actifs. Six ans plus tard, Pierre Laperdrix, Walter Rudametkin et Benoit Baudry (*Beauty and the Beast*, IEEE S&P 2016, projet AmIUnique, 118 934 empreintes) mesuraient **89,4 %** d'empreintes uniques sur ordinateur de bureau, contre **81 %** sur mobile — les téléphones étant plus uniformes matériellement. En 2018, l'étude à grande échelle d'Alejandro Gómez-Boix, Pierre Laperdrix et Benoit Baudry (WWW 2018, plus de deux millions d'empreintes collectées sur un grand site français grand public) ramenait ce chiffre à **33,6 %** d'unicité globale, mais **35,7 %** sur ordinateur et **81 %** chez les utilisateurs qui avaient modifié leur configuration.

Retiens ce dernier écart, car il résume tout le paradoxe : sur un public non averti, les configurations d'usine se ressemblent ; chez les utilisateurs technophiles qui personnalisent leur navigateur pour se protéger, l'unicité explose.

### Calcul personnel : combien de bits t'isolent vraiment ?

Faisons le calcul sur une machine concrète plutôt que de rester sur des pourcentages abstraits. L'entropie apportée par une caractéristique de fréquence *p* vaut −log2(*p*) bits. Prenons un utilisateur français qui croit bien faire et qui personnalise son poste de bureau :

1. Navigateur minoritaire sous Windows (part de marché ~4 %) : −log2(0,04) ≈ **4,6 bits**.
2. Langue du système `fr-FR` sur le Web mondial (~3 %) : −log2(0,03) ≈ **5,1 bits**.
3. Résolution d'écran 2560 × 1440 (environ 8 % des écrans de bureau) : −log2(0,08) ≈ **3,6 bits**.
4. Carte graphique dédiée haut de gamme identifiable par WebGL (environ 0,5 % du parc mondial) : −log2(0,005) ≈ **7,6 bits**.
5. Trois extensions qui modifient des API visibles ou injectent des feuilles de style (combinaison partagée par ~1 % des utilisateurs) : −log2(0,01) ≈ **6,6 bits**.
6. Jeu de polices locales (suite bureautique + polices de design installées) : facilement **7 bits** supplémentaires.

Additionnées naïvement, ces six variables atteignent 34,5 bits. Elles ne sont pas totalement indépendantes : une carte graphique haut de gamme accompagne souvent Windows et un écran 1440p. Appliquons donc un facteur correcteur prudent de 0,7 pour tenir compte de ces corrélations : 34,5 × 0,7 ≈ **24,1 bits**. Or 2^24,1 ≈ **18 millions**. Autrement dit, **une seule personne sur 18 millions** partage cette combinaison. En France, cela revient à être seul dans la pièce. Et sur un échantillon de 353 194 navigateurs comme celui de Cover Your Tracks, il suffit de log2(353 194) ≈ **18,4 bits** pour sortir unique. Tu franchis le seuil sans même avoir ouvert un menu avancé.

Ce calcul montre aussi un autre fait : même si tu changes d'adresse IP toutes les dix minutes grâce à un VPN, les 24 bits de ton navigateur restent identiques avant et après le changement de serveur. Le site qui te suit n'a pas besoin de ton IP ; il a ton portrait-robot.

---

## Audit : ce que chaque geste de protection fait réellement à ton ensemble d'anonymat

Voici l'outil pratique qui manque dans la plupart des guides de vie privée : ne plus juger un outil à la promesse affichée sur sa page d'accueil, mais à son **effet net sur ton ensemble d'anonymat** (ce que tu caches contre l'écart que tu fabriques).

| Geste de protection | Ce que tu crois masquer | Ce que le site lit quand même | Effet sur l'ensemble d'anonymat | Verdict |
|---|---|---|---|---|
| **VPN commercial seul** | Ton identité en ligne | Toute l'empreinte navigateur + cookies + sessions connectées | Neutre (IP partagée, mais navigateur unique) | Utile contre ton FAI ou un Wi-Fi public ; inefficace contre le pistage Web |
| **Navigation privée** | Ton passage sur le site | IP et empreinte *canvas*/WebGL/polices intactes durant toute la session | Neutre sur la session ; efface les cookies à la fermeture | Utile pour éviter l'historique local et les cookies persistants, pas le *fingerprinting* |
| **Empiler 5 extensions anti-pistage** | Tous les scripts tiers | Liste d'extensions détectables, *timing* réseau modifié, blocage partiel atypique | **Négatif** : ta combinaison de réglages te rend plus rare | Contre-productif au-delà d'un seul bloqueur sobre (type uBlock Origin) |
| **Falsifier son *User-Agent* manuellement** | Ton navigateur et ton système | Incohérence immédiate entre le *User-Agent* annoncé et les API réelles (ex. prétendre être Chrome sur Mac avec un moteur Gecko et des polices Windows) | **Très négatif** : tu deviens une anomalie repérable au premier coup d'œil | À proscrire absolument |
| **Randomisation par session (Brave, Firefox avec ETP strict)** | La continuité de ton empreinte d'un site à l'autre | L'empreinte reste unique sur l'instant, mais le bruit injecté dans *canvas*/audio change à chaque domaine ou session | **Positif sur la durée** : casse la corrélation entre deux sites sans détruire le Web | Meilleur compromis quotidien sans friction excessive |
| **Uniformisation radicale (Tor Browser / Mullvad Browser)** | Toute singularité matérielle et logicielle | Taille de fenêtre arrondie (*letterboxing*), même fuseau horaire (UTC), même jeu de polices, pas d'accélération WebGL libre | **Très positif** : tous les utilisateurs renvoient exactement la même empreinte | Seule vraie défense contre le *fingerprinting* actif, au prix d'un confort réduit |

Ovide résumait déjà la seule stratégie cohérente pour qui veut échapper au regard : *« Bene qui latuit, bene vixit »* — « Qui a bien su se cacher a bien vécu » (*Tristes*, III, 4, 25). Mais « bien se cacher » ne veut pas dire porter un masque extravagant au milieu d'une foule nue : cela veut dire porter exactement le même manteau que tout le monde.

---

## Deux stratégies, et qui tient réellement l'interrupteur

Face à l'empreinte de navigateur, il n'existe donc que deux stratégies techniquement cohérentes : **se fondre dans un clone** (uniformisation : Tor Browser, Mullvad Browser) ou **brouiller la signature à chaque visite** (randomisation par site : Brave, ou Firefox en protection stricte). Tout le reste — multiplier les gadgets, modifier manuellement `about:config` au hasard, payer un VPN en gardant Chrome tel quel — aggrave souvent ton cas.

Un point concret souvent oublié : **séparer les usages vaut mieux que blinder un seul navigateur**. Garder un navigateur pour tes comptes identifiés (banque, impôts, messagerie — où le site sait déjà qui tu es) et un navigateur sans compte, réglé en uniformisation ou en randomisation (Mullvad Browser ou Firefox cloisonné), pour tes recherches et ta lecture quotidienne, réduit massivement la surface de corrélation sans casser un seul formulaire bancaire.

Mais la technique ne flotte pas dans le vide. Elle dépend de qui écrit le moteur du navigateur. En 2026, le marché mondial des navigateurs reste écrasé par Chromium, le moteur piloté par Google. Deux décisions récentes de Google montrent la limite d'une défense purement individuelle :

1. **L'abandon de la suppression des cookies tiers dans Chrome.** Après cinq ans d'annonces autour de la *Privacy Sandbox*, Google a renoncé en juillet 2024 à supprimer les cookies tiers par défaut, puis a enterré en avril 2025 jusqu'à la fenêtre de choix dédiée promise aux utilisateurs. Fin 2026, Chrome conserve les cookies tiers par défaut, alors que Safari les bloque depuis 2020 et Firefox les cloisonne par site (*Total Cookie Protection*) depuis 2022.
2. **Le passage à Manifest V3.** En remplaçant l'API bloquante `webRequest` par `declarativeNetRequest`, Google a plafonné le nombre de règles dynamiques qu'une extension peut appliquer dans Chrome. Résultat concret : la version complète de uBlock Origin a dû céder la place à uBlock Origin Lite sur Chrome, tandis que Firefox maintient `webRequest` bloquant et en fait un argument central face à Google.

La question de Juvénal — *« Quis custodiet ipsos custodes ? »*, « Qui gardera les gardiens eux-mêmes ? » (*Satires*, VI, 347–348) — s'applique mot pour mot à un navigateur financé par la première régie publicitaire mondiale.

---

## L'objection de la bibliothèque : le piège du solutionnisme

Une objection sérieuse vient d'Evgeny Morozov dans *To Save Everything, Click Here: The Folly of Technological Solutionism* (2013), présent dans ma bibliothèque. Morozov démonte ce qu'il appelle le **solutionnisme technologique** : la croyance qu'un problème économique, juridique et politique peut être réglé par un meilleur outil logiciel individuel.

Si j'accepte son objection, mon tableau d'audit ne suffit pas. Passer à Mullvad Browser ou à Firefox avec uBlock Origin protège l'individu averti qui lit ce genre d'article et accepte quelques frictions. Cela ne règle rien pour les 95 % d'utilisateurs qui gardent le navigateur préinstallé, ni pour les citoyens dont les données sont aspirées côté serveur, hors du navigateur, par les courtiers en données, les applications mobiles ou les comptes connectés. Pire : en présentant la vie privée comme une affaire d'hygiène personnelle (« choisis le bon navigateur »), on dédouane l'architecture commerciale qui rend le pistage rentable par défaut.

L'objection est solide. Je ne la balaie pas : je la situe à son niveau. Se protéger localement ne remplace ni la loi ni la concurrence des moteurs, mais attendre une loi parfaite en laissant son navigateur diffuser 24 bits d'entropie à chaque clic n'est pas non plus une stratégie. L'hygiène individuelle est une ceinture de sécurité, pas un code de la route : il faut les deux.

---

## Trois échelles pour le même clic

Le pistage ne se joue pas sur un seul plan. Il croise trois échelles qu'on confond presque toujours :

- **L'échelle de ta machine (la seconde).** C'est le niveau de l'empreinte navigateur, du bloqueur de contenu, du choix de moteur (Gecko/Firefox, Mullvad, Brave) et de la séparation des usages. C'est la seule échelle où tu as un effet immédiat aujourd'hui. Sur la sécurité de tes accès et de tes mots de passe, le même principe d'entropie vaut d'ailleurs à l'envers : là où tu veux *maximiser* les bits pour un mot de passe, comme je l'ai calculé dans [4 heures ou 12 000 ans](/journal/4-heures-ou-12000-ans/), tu veux les *minimiser* pour ton navigateur.
- **L'échelle de l'éditeur et du protocole (l'année).** C'est là que se décident Manifest V3, le sort des cookies tiers, le cloisonnement du cache réseau et la survie d'un moteur indépendant de Chromium. C'est la même dépendance d'infrastructure que celle qu'on retrouve sur les réseaux sociaux centralisés ([Quitter X pour Mastodon](/journal/quitter-x-pour-mastodon/)) ou dans la gouvernance des agents logiciels ([Working as intended : qui tient la laisse](/journal/working-as-intended-qui-tient-la-laisse/)).
- **L'échelle du droit et du modèle économique (la décennie).** Tant que le ciblage comportemental en temps réel (*Real-Time Bidding*) reste légal et plus rentable que la publicité contextuelle, chaque porte fermée dans le navigateur ouvre un contournement côté serveur (identifiants probabilistes, suivi par adresse e-mail hachée, API d'attribution). Dans un entretien sur Élucid mis en ligne le 27 novembre 2021 (*Comment les algorithmes ont détruit la démocratie*), Fabrice Epelboin rappelait que l'asymétrie n'est pas seulement technique : elle est industrielle, entre un utilisateur isolé et des plateformes qui agrègent des milliards de signaux.

---

## À quoi ressemblerait la réussite

Si la protection contre le pistage fonctionnait réellement, on ne demanderait pas à chaque citoyen de devenir ingénieur en entropie. La réussite aurait quatre signes vérifiables :

1. **Un navigateur par défaut sobre.** Les deux navigateurs majoritaires cloisonnent les cookies par site, bloquent les scripts de *fingerprinting* connus et limitent l'exposition des API matérielles (WebGL, polices locales, cœurs CPU) sans que l'utilisateur ait à installer la moindre extension.
2. **Une diversité réelle de moteurs.** Aucun acteur financé par la publicité ciblée ne contrôle plus de 50 % des moteurs de rendu du Web ; Gecko (Firefox) et WebKit conservent une part suffisante pour empêcher une capture unilatérale des standards.
3. **La fin du ciblage comportemental par défaut.** La publicité contextuelle (liée au contenu de la page, pas à l'historique de la personne) redevient la norme économique, rendant l'empreinte de navigateur financièrement inutile.
4. **Une preuve mesurable sur ta machine.** En lançant Cover Your Tracks sur un navigateur grand public sans réglage exotique, tu ne sors plus « unique parmi 353 194 », mais fondu dans un ensemble d'anonymat d'au moins plusieurs milliers de machines identiques.

En attendant, tu peux faire le test toi-même en une minute sur `coveryourtracks.eff.org` : d'abord avec ton navigateur habituel, puis avec Mullvad Browser ou Firefox en protection stricte. La différence se lit en deux lignes.

---

## Points faibles : ce que ces chiffres ne valent pas

Trois limites honnêtes sur ma propre analyse :

- **Le biais d'échantillon de Cover Your Tracks.** Les 353 194 personnes qui testent leur navigateur sur le site de l'EFF ne sont pas représentatives du grand public : ce sont des utilisateurs déjà sensibilisés, souvent équipés d'extensions rares ou de systèmes alternatifs. Mon unicité y est réelle, mais elle serait moins extrême sur un échantillon de bureaux standard (comme le montrait l'étude AmIUnique de 2018 à 33,6 %).
- **La non-indépendance des bits.** Dans mon calcul, j'ai appliqué un coefficient correcteur de 0,7 pour les corrélations entre variables. C'est un ordre de grandeur raisonnable, pas une matrice de covariance mesurée sur 10 millions d'appareils.
- **L'angle mort du pistage connecté.** Dès que tu es connecté à ton compte Google, Meta ou Amazon dans le même navigateur, ton empreinte matérielle devient presque secondaire : tu viens de donner ton nom toi-même. Aucun réglage anti-*fingerprinting* ne protège une session authentifiée.

---

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Au 31 décembre 2027, Chrome n'a pas bloqué les cookies tiers par défaut pour tous ses utilisateurs : 85 %.** Google a renoncé en 2024–2025 et démonté la Privacy Sandbox ; rien n'annonce un retour.
2. **Au 31 décembre 2027, Firefox prend toujours en charge le blocage par `webRequest` : 90 %.** Mozilla en a fait un argument central face à Chrome.
3. **En refaisant mon test avec mon navigateur de tous les jours, sans extension ajoutée, Cover Your Tracks le donne unique : 70 %.** Une machine de joueur avec une carte graphique haut de gamme et 28 cœurs logiques reste rare, même sans rien changer aux réglages.

---

## Sources

**Bibliothèque personnelle (`savoir-vids&books`) :**
- Michel Foucault, *Surveiller et punir. Naissance de la prison* (1975), p. 200 (panoptique et appareil disciplinaire).
- Evgeny Morozov, *To Save Everything, Click Here: The Folly of Technological Solutionism* (2013).
- Claude Shannon, *A Mathematical Theory of Communication* (1948).

**Entretiens et veille :**
- Élucid, entretien avec Fabrice Epelboin, « Comment les algorithmes ont détruit la démocratie », mise en ligne le 27 novembre 2021.

**Sources primaires et mesures :**
- Mesure personnelle du 4 décembre 2026 : Cover Your Tracks (Electronic Frontier Foundation), PC Windows 11, RTX 4070 Ti SUPER, échantillon de 353 194 navigateurs sur 45 jours : `coveryourtracks.eff.org`.
- Peter Eckersley, « How Unique Is Your Web Browser? », Electronic Frontier Foundation (Panopticlick, 2010).
- Arvind Narayanan, *33 Bits of Entropy*, page « About » : `33bits.wordpress.com`.
- Pierre Laperdrix, Walter Rudametkin, Benoit Baudry, « Beauty and the Beast: Diverting Modern Web Browsers to Build Unique Browser Fingerprints », IEEE S&P, 2016 (AmIUnique).
- Alejandro Gómez-Boix, Pierre Laperdrix, Benoit Baudry, « Hiding in the Crowd: an Analysis of the Effectiveness of Browser Fingerprinting at Large Scale », WWW 2018.
- Datahash, « Third-Party Cookies in 2026: Where Things Stand » (16 décembre 2026), récapitulant l'abandon par Chrome en juillet 2024 et avril 2025.
- Citations latines : Sénèque, *Epistulae morales ad Lucilium*, LXXXIII, 1 ; Ovide, *Tristia*, III, 4, 25 ; Juvénal, *Satirae*, VI, 347–348.
