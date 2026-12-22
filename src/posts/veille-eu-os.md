---
title: "Veille : EU OS, la distribution européenne bâtie sur Fedora"
date: 2026-08-27
category: VEILLE
excerpt: "EU OS propose un socle Linux commun bâti sur Fedora bootc pour les administrations européennes. Mais entre Sécurix (DINUM), le Schleswig-Holstein et l'héritage de Munich, pourquoi chaque plan de souveraineté numérique finit-il par butter sur le poste de travail ?"
---

EU OS n'est pas un projet officiel de la Commission européenne. Disons-le dès la première ligne, pour éviter le malentendu habituel des communiqués enthousiastes.

C'est une preuve de concept communautaire, initiée par un informaticien travaillant dans le secteur public européen (Robert Riemann), présentée notamment au **FOSDEM 2026** et documentée sur `eu-os.eu`. L'idée est remarquablement pragmatique : au lieu que chaque ministère, chaque région ou chaque mairie maintienne sa propre distribution Linux dans son coin, bâtir un **socle commun européen** sur **Fedora** en mode image immuable **`bootc`** (conteneur OCI) avec le bureau KDE Plasma, puis empiler par-dessus des couches légères — une couche nationale, une couche ministérielle, une couche locale.

Je n'ai pas installé EU OS sur une machine de production. Cette veille repose sur la documentation du projet, les présentations techniques et l'état vérifié des migrations publiques en Europe en décembre 2026.

Mais ce qui rend EU OS passionnant, ce n'est pas tant son dépôt Git que le symptôme qu'il met à nu : **en Europe, la souveraineté numérique sait très bien tourner sur des serveurs Linux depuis vingt-cinq ans — mais elle bloque presque systématiquement dès qu'elle arrive sur le poste de travail de l'agent public.**

## Pourquoi le poste de travail est le vrai goulot d'étranglement

Sur les serveurs, la bataille est gagnée depuis longtemps : l'essentiel du web, des supercalculateurs et des infrastructures critiques tourne sur Linux. Pourtant, devant l'écran d'un fonctionnaire, d'un médecin hospitalier ou d'un agent de préfecture, Windows et Microsoft 365 règnent encore presque sans partage.

Pourquoi ? Parce que le poste de travail n'est pas un simple système d'exploitation. C'est l'endroit où se rencontrent **cinq couches de verrouillage** : le matériel certifié, le noyau, l'annuaire d'identité, les formats de fichiers bureautiques et surtout les milliers d'applications métier accumulées depuis trente ans. Changer de noyau sans toucher aux quatre autres couches ne libère personne.

Cartographions ces cinq couches pour voir où se situent réellement les quatre grands modèles européens en décembre 2026 : l'existant propriétaire, **EU OS**, la **DINUM** française (**Sécurix**) et le Land allemand du **Schleswig-Holstein**.

| Couche technique | Existant dominant (Windows / M365) | **EU OS** (preuve de concept, FOSDEM 2026) | **DINUM — Sécurix** (France, avril–mai 2026) | **Schleswig-Holstein** (Allemagne, en cours) |
| --- | --- | --- | --- | --- |
| **1. Matériel / Firmware** | PC OEM certifiés Windows / TPM | Matériel standard Linux | Matériel standard + clés matérielles FIDO2 | Parc existant (>30 000 postes) |
| **2. Noyau & OS** | Windows 10 / 11 Pro & Enterprise | **Fedora `bootc`** (image OCI immuable) + couches | **Sécurix** (**NixOS** durci ANSSI) | Linux (migration progressive) |
| **3. Identité / Annuaire** | Active Directory / Entra ID | Couche d'intégration libre prévue | Intégration interne État + FIDO2 sans mot de passe | Messagerie **Open-Xchange** (>36 000 comptes) |
| **4. Bureautique & Formats** | Microsoft 365 (Word, Excel, Teams) | LibreOffice / outils web ouverts | Suite numérique de l'État (Tchap, Visio, Docs) | **LibreOffice** + **Nextcloud** |
| **5. Applications métier** | Clients lourds Windows + macros VBA | Hors socle (à traiter par couche locale) | Hors socle (services web internes) | Migration au cas par cas, point dur principal |

Regarde la colonne **DINUM** : c'est l'actualité la plus révélatrice de 2026. Lors du séminaire interministériel d'avril 2026 réunissant la DINUM, l'ANSSI, la DGE et la DAE, la direction interministérielle du numérique a annoncé sa propre bascule vers Linux — et en mai 2026, le choix technique a été rendu public sous le nom de **Sécurix** : un **NixOS** durci selon les recommandations de l'ANSSI, avec authentification sans mot de passe par clés matérielles FIDO2 (LinuxFr.org, 7 mai 2026 ; InformatiqueNews, 13 avril 2026).

C'est à la fois une excellente nouvelle technique et la démonstration exacte du mal européen :
- La Gendarmerie nationale tourne sur **GendBuntu** (base Ubuntu, plus de 100 000 postes déployés depuis vingt ans).
- La DINUM choisit **NixOS** (**Sécurix**) en mai 2026.
- Le Land du **Schleswig-Holstein** déploie sa propre pile autour d'**Open-Xchange** (>36 000 comptes), **Nextcloud** et **LibreOffice** pour ses **>30 000 postes**.
- **EU OS** mise sur **Fedora `bootc`** et KDE Plasma.

Chacun paie son propre ticket d'ingénierie au lieu de mutualiser le socle. C'est la fragmentation permanente du logiciel libre public : excellent localement quand une équipe motivée porte le projet, incapable de créer une masse critique continentale face à un éditeur unique.

## L'ironie Fedora — et le calcul qui met tout le monde d'accord

Dès qu'on parle d'EU OS, une objection revient en boucle : « Un OS européen bâti sur Fedora, qui est sponsorisé par Red Hat, filiale d'IBM, une entreprise américaine ? »

L'ironie est réelle, mais l'objection confond **origine du sponsor** et **verrouillage juridique**. Fedora est intégralement distribué sous licences libres. Si Red Hat ou IBM changeait brutalement de politique demain, n'importe quelle coalition européenne pourrait forker le dépôt légalement le soir même — exactement comme Rocky Linux et AlmaLinux l'ont fait après le virage de CentOS. Avec Windows, le code est fermé : tu ne peux rien forker, tu subis les hausses de licences et les décisions de fin de support.

Posons l'ordre de grandeur financier sur la table. Sur un parc public de **100 000 postes de travail** (l'échelle d'un grand ministère ou d'une grande collectivité agrégée) :
- Une suite complète Windows Enterprise + Microsoft 365 E3/E5 coûte couramment entre **200 € et 350 € par poste et par an**.
- Cela représente **20 à 35 millions d'euros chaque année** qui sortent vers un éditeur extra-européen — soit **200 à 350 millions d'euros sur dix ans**, sans jamais devenir propriétaire d'une ligne de code.
- En face, mutualiser une équipe européenne dédiée de **100 ingénieurs systèmes à 120 000 € chargés par an** coûterait **12 millions d'euros par an** pour l'ensemble du continent.

Le blocage sur le poste de travail n'est donc pas un problème d'argent. C'est un problème d'habitudes, de formats propriétaires et de gouvernance.

## Ce que Munich (LiMux) a vraiment prouvé

Chaque fois qu'une administration évoque Linux, quelqu'un ressort l'échec de Munich (projet LiMux, lancé en 2003, abandonné en 2017) comme preuve définitive que « le bureau Linux ne marche pas ». C'est une lecture biaisée.

Munich a migré environ **15 000 postes** et annoncé plus de **10 millions d'euros d'économies**. Ce qui a tué LiMux n'est pas le noyau Linux : c'est l'addition de trois facteurs très concrets — des applications métier jamais réécrites pour le web (la couche 5), une gestion de projet fragmentée entre directions municipales, et surtout une bascule politique (le maire élu en 2014 s'était engagé à revenir à Windows, au moment même où Microsoft installait son siège allemand à Munich).

À l'inverse, **GendBuntu** prouve depuis vingt ans sur plus de 100 000 postes qu'une administration qui contrôle ses propres applications métier et maintient un cap politique stable économise des dizaines de millions d'euros sans traumatisme. Ce qui décide du sort d'une migration, ce n'est pas le goût des développeurs pour Fedora, NixOS ou Ubuntu : c'est la **couche 5 (les applications métier)** et la **continuité politique**.

## Quatre réserves sérieuses avant de s'emballer sur EU OS

Une veille honnête doit poser ses doutes noir sur blanc, sans vendre du rêve :

1. **Zéro mandat officiel.** À fin décembre 2026, EU OS reste une initiative communautaire portée par des individus, sans budget dédié de la Commission européenne ni gouvernance intergouvernementale contraignante.
2. **La concurrence interne du libre.** Comme le montre le choix de NixOS (**Sécurix**) par la DINUM en mai 2026, les équipes techniques nationales préfèrent presque toujours l'outil qu'elles maîtrisent déjà plutôt qu'un compromis européen qu'elles n'ont pas choisi.
3. **L'angle mort des applications métier.** Aucune image immuable `bootc` ne fait disparaître les vieux logiciels comptables, RH, judiciaires ou médicaux codés exclusivement pour Windows et truffés de macros VBA propriétaires.
4. **Je n'ai pas testé l'image en production.** Sans déploiement réel sur plusieurs centaines de postes non techniques (secrétariat, guichet, comptabilité), la promesse d'ergonomie et de simplicité de maintenance reste sur le papier.

## Pourquoi le top-down échoue : Hayek, Morozov et le terrain

Deux lectures de ma bibliothèque expliquent pourquoi les grands discours bruxellois sur la souveraineté se fracassent sur le poste de travail.

La première vient de **Friedrich Hayek** (*Droit, législation et liberté*, 1980) : aucun comité central ne détient la connaissance locale des milliers de procédures concrètes d'une mairie, d'un hôpital ou d'un tribunal. Imposer un « EU OS » unique par décret administratif reproduirait la pire bureaucratie d'en haut. C'est précisément là que l'architecture **en couches** d'EU OS (socle commun + couche nationale + couche locale) est intelligente : elle tente de mutualiser le bas sans uniformiser le haut.

La seconde objection vient d'**Evgeny Morozov** (*The Net Delusion*, 2011) : la critique du **solutionnisme technique**. Croire qu'une belle architecture OCI `bootc` va résoudre un problème politique de commande publique et de lobbying industriel, c'est prendre l'outil pour la volonté. Jérémie Zimmermann (Thinkerview, 4 juillet 2013) et Éric Filiol (Thinkerview, 2 juillet 2013) rappelaient déjà il y a plus de dix ans que le logiciel libre ne se déploie dans l'État que lorsque le commanditaire public accepte d'investir dans la compétence interne plutôt que d'acheter de la tranquillité juridique chez un géant étranger.

Car c'est aussi cela qui bloque le poste de travail : **la responsabilité**. Si une migration Windows échoue ou ralentit un service, personne n'est viré (« on a choisi le standard du marché »). Si un agent perd deux heures par semaine sur une macro Excel cassée après un passage à Linux, le directeur informatique porte toute la colère en interne ([Trois personnes pour changer un mail](/journal/trois-personnes-pour-changer-un-mail/), [Un gouvernement tous les 132 jours](/journal/un-gouvernement-tous-les-132-jours/)).

Salluste écrivait dans la *Conjuration de Catilina* (58, 17) : *« In fuga salutem sperare, cum arma quis corpus tegitur ab hostibus averteris, ea vero dementia est »* — espérer le salut dans la fuite en abandonnant ses propres armes est une folie. Et Térence rappelait (*Heautontimorumenos*, 796) que le droit poussé à l'extrême rigidité devient injustice (*« Ius summum saepe summa est malitia »*) : une souveraineté imposée sans ergonomie détruit sa propre cause. Quant à Cicéron (*De legibus*, III, 3, 8), *« Salus populi suprema lex esto »* : la continuité du service public passe avant la pureté idéologique — ce qui oblige le libre à être non seulement souverain, mais irréprochable au quotidien.

Le parallèle avec l'autonomie technique individuelle est direct : c'est exactement le même arbitrage entre friction choisie et confort verrouillé que j'ai décrit dans [Cinq ans de plus pour ton PC](/journal/cinq-ans-de-plus-pour-ton-pc/) et [Pourquoi préférer Linux à Windows](/journal/pourquoi-preferer-linux-a-windows/).

## Quatre tests pour plus tard

Je conserve quatre prévisions datées, à relire fin 2027 :

1. **La DINUM annonce avant le 30 juin 2027 que 100 % de ses postes tournent sous Linux : 65 %.** L'objectif est modeste et l'équipe est la plus compétente de l'État.
2. **EU OS devient un projet officiel ou financé d'une institution européenne avant fin 2027 : 15 %.** Rien ne l'annonce à ce jour.
3. **Un ministère français, autre que l'Intérieur pour la gendarmerie, annonce la migration de plus de 10 000 postes vers Linux avant fin 2027 : 25 %.** Les plans d'automne 2026 peuvent le déclencher, mais les applications métier freinent.
4. **Le Schleswig-Holstein annonce avant fin 2027 que plus de la moitié de ses quelque 30 000 postes tournent sous Linux : 40 %.**

## Sources

### Bibliothèque personnelle
- Friedrich Hayek, *Droit, législation et liberté* (1980), limites de la connaissance centralisée et ordre spontané.
- Evgeny Morozov, *The Net Delusion: The Dark Side of Internet Freedom* (2011), critique du solutionnisme technique.
- Cicéron, *De legibus*, III, 3, 8 ; Salluste, *Conjuration de Catilina*, 58, 17 ; Térence, *Heautontimorumenos*, 796.

### Transcriptions et entretiens
- Thinkerview, entretien avec Jérémie Zimmermann (mise en ligne le 4 juillet 2013) et entretien avec Éric Filiol (mise en ligne le 2 juillet 2013) sur le logiciel libre et la politique industrielle de sécurité.

### Sources primaires et web
- Projet EU OS : `eu-os.eu` ; présentation FOSDEM 2026 ; The Register (25 mars 2025) ; The New Stack.
- DINUM (France), séminaire interministériel d'avril 2026 et déploiement **Sécurix** (NixOS + ANSSI + FIDO2) : LinuxFr.org (7 mai 2026) ; InformatiqueNews (13 avril 2026) ; Le Monde Informatique ; April.
- Schleswig-Holstein (Allemagne), migration de >30 000 postes et >36 000 comptes Open-Xchange : Ad-Hoc-News (2026) ; Observatoire européen de l'open source (OSOR) ; ingenieur.de.
- Historique LiMux (Munich) : Developpez.com ; Computerworld ; Linux.com ; GendBuntu (Gendarmerie nationale).
