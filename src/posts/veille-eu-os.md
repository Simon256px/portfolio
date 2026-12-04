---
title: "Veille : EU OS, la distribution européenne bâtie sur Fedora"
date: 2026-08-27
category: VEILLE
excerpt: "Un projet de poste de travail Linux pour le secteur public européen, censé le libérer de sa dépendance américaine, et qui repose sur Fedora, sponsorisée par Red Hat, filiale d'IBM. L'ironie saute aux yeux. Elle est trompeuse, et comprendre pourquoi règle une bonne partie du débat sur la souveraineté."
---

EU OS est un projet de poste de travail Linux pour les administrations publiques européennes. Son objectif affiché est de sortir le poste de travail public de sa dépendance à Windows.

Il repose sur **Fedora**, dans sa variante immuable Kinoite, avec l'environnement de bureau **KDE Plasma**. Fedora est une distribution américaine, sponsorisée par Red Hat, elle-même filiale d'IBM depuis 2019.

L'ironie a été relevée dès l'annonce : se libérer des Américains en s'appuyant sur les Américains. Cette lecture est fausse, et comprendre pourquoi règle une bonne partie du débat sur la souveraineté numérique.

## Ce que c'est, précisément

EU OS n'est pas un projet de la Commission européenne. C'est une **preuve de concept** lancée début 2025 par Robert Riemann, qui travaille au Contrôleur européen de la protection des données, et portée par une communauté de volontaires. Le site du projet le dit lui-même : l'ambition est de devenir un jour un projet de la Commission, mais aucune démarche officielle n'existe à ce stade.

Son intérêt tient à son architecture en **couches**. Un socle commun, sur lequel viennent s'empiler des couches nationales, régionales, sectorielles ou propres à une organisation. Une préfecture française, un hôpital allemand et une commune polonaise partageraient le socle et ne maintiendraient que leur couche, au lieu de maintenir chacun sa distribution.

Où en est-il ? Les diapositives présentées par Robert Riemann au FOSDEM, fin janvier 2026, mentionnent une démonstration à La Haye, une présentation prévue à Madrid et une étude de faisabilité avec un pilote d'environ **150 postes**. Rien de spectaculaire techniquement, et ce n'est pas le but : **l'innovation visée est organisationnelle, pas logicielle.**

## Le modèle : le verrouillage

Pour comprendre pourquoi une administration reste sur Windows alors que des alternatives libres existent depuis vingt ans, l'outil le plus utile vient de l'économiste W. Brian Arthur, dans un article de 1989 sur les technologies en concurrence. Quand une technologie gagne à être adoptée par beaucoup (formats de fichiers, compétences, logiciels compatibles), chaque nouvel adopte renforce l'avantage des précédents. Le marché peut alors se **verrouiller** sur une solution, quelle que soit sa qualité, et en sortir coûte d'autant plus cher que tout le monde est resté. Paul David avait raconté la même histoire en 1985 avec le clavier QWERTY.

J'ai choisi ce modèle parce qu'il déplace la question. La dépendance à Windows n'est pas d'abord une affaire de contrat ou de nationalité : c'est un **coût de sortie** accumulé, fait de formats, d'habitudes, d'applications métier et de compétences. Et un coût de sortie se partage. C'est exactement ce que propose l'architecture en couches d'EU OS : payer le socle une fois pour toute l'Europe, au lieu que chaque administration paie seule sa sortie.

**Où le modèle s'arrête.** Il décrit une force, pas une fatalité : des organisations sortent du verrouillage, on le verra. Il ne dit rien de la volonté politique, qui a décidé à Munich plus que n'importe quel coût. Et il ne distingue pas deux dépendances de nature différente, la technique et la juridique, que la suite de l'article sépare.

## Une méthode : la carte des dépendances par couche

Voici la méthode que j'ajoute dans cet article. Plutôt que de demander « est-ce souverain ? », on découpe un poste de travail public en couches, et pour chacune on pose une seule question : **qui peut m'empêcher de continuer à m'en servir, et avec quel préavis ?** C'est d'ailleurs l'exercice que l'État demande à ses ministères en 2026 : cartographier leurs dépendances.

| Couche | Poste Windows typique | Poste EU OS | Qui peut t'arrêter avec EU OS |
|---|---|---|---|
| Système | Windows, licence et calendrier de fin de support fixés par Microsoft | Fedora Kinoite, licences libres | Personne juridiquement ; Red Hat fixe le rythme des versions |
| Bureau | Windows | KDE Plasma, licence libre | Personne |
| Bureautique | Microsoft 365, abonnement | LibreOffice ou équivalent, licence libre | Personne |
| Messagerie, visio, fichiers | Exchange, Teams, OneDrive | à choisir, par exemple les outils de l'État | L'hébergeur choisi |
| Identité des agents | Active Directory ou Entra ID | gestion commune prévue par le projet | L'hébergeur choisi |
| Applications métier | souvent écrites pour Windows | **à porter une par une** | **Le verrou reste entier tant qu'elles ne sont pas portées** |

Lu ainsi, le tableau dit deux choses. Les couches du haut se libèrent par un simple changement de licence. La dernière ligne, elle, ne se libère par aucune licence : c'est là que se loge le vrai coût de sortie, et c'est là que Munich a échoué.

## Pourquoi ça devient concret maintenant

Ce projet aurait pu rester une curiosité. Une décision française du printemps le rend nettement plus intéressant.

Le 8 avril 2026, à l'issue d'un séminaire interministériel sur la réduction des dépendances numériques extra-européennes, la direction interministérielle du numérique (DINUM) a annoncé qu'elle quittait Windows pour Linux sur ses propres postes, environ **250**, avec une généralisation prévue d'ici la fin de 2026. Surtout, elle a imposé quelque chose de plus contraignant : **chaque ministère et chaque opérateur public doit formaliser son plan de réduction des dépendances d'ici l'automne 2026.**

Ces plans doivent couvrir sept axes : poste de travail, outils collaboratifs, antivirus, intelligence artificielle, bases de données, virtualisation et équipements réseau.

En parallèle, l'État pousse sa **Suite numérique** (Tchap pour la messagerie instantanée, Visio, une messagerie et un stockage de fichiers souverains), déjà testée par 40 000 agents.

David Amiel, ministre de l'Action et des Comptes publics, a résumé le changement de ton : « L'État ne peut plus se contenter de constater sa dépendance », il doit en sortir.

Un détail compte pour cette veille : **la DINUM n'a pas choisi EU OS.** Ses postes passent sous NixOS, avec deux projets maison, Sécurix pour le système sécurisé et Bureautix pour la bureautique. Et la gendarmerie fait tourner depuis des années environ **70 000 postes** sous Linux. La France n'attend pas une distribution européenne : elle en a déjà plusieurs.

## Chacun sa distribution

Le principe de la paix d'Augsbourg, en 1555, tenait en trois mots : *cujus regio, ejus religio*, « chaque État de l'Empire devait adopter la religion de son prince », selon la définition du *Petit Robert des noms propres*. Le poste de travail public européen en est là : à chaque administration sa distribution, NixOS à la DINUM, Ubuntu à la gendarmerie, d'autres ailleurs.

C'est précisément le problème que l'architecture d'EU OS prétend résoudre. Le modèle du verrouillage dit pourquoi : la fragmentation multiplie les coûts de sortie au lieu de les partager. Un socle commun n'a de sens que s'il est commun.

## L'ironie Fedora, et pourquoi c'est le bon choix

Revenons à l'objection. Bâtir la souveraineté européenne sur une distribution américaine, est-ce absurde ?

Non, et pour la raison qui sépare [l'open-weight de l'open source](/journal/open-weight-ou-open-source/) : **ce qui détermine ta dépendance n'est pas la nationalité du fournisseur, c'est la licence du code.**

Fedora est du logiciel libre. Le code est disponible, modifiable et redistribuable par n'importe qui. Si Red Hat décidait demain d'arrêter le projet, de le fermer, ou d'en restreindre l'usage à certains pays, **rien ne disparaîtrait** : le code existant resterait utilisable, copiable et maintenable par quiconque a les compétences. C'est ce qui sépare une dépendance technique d'une dépendance juridique.

Compare avec ce que la France quitte. Un contrat Microsoft ne te donne aucun droit sur le code, s'arrête à la date que l'éditeur choisit et t'impose ses conditions de renouvellement. C'est le mécanisme qui fait que [ton ordinateur meurt du logiciel](/journal/ce-qui-tue-ton-ordinateur/) : la fin de vie est décidée par celui qui tient le calendrier.

Sur Fedora, personne ne tient le calendrier de manière opposable. C'est une différence de nature, pas de degré, et c'est le vrai fond du [choix de Linux](/journal/pourquoi-preferer-linux-a-windows/), qui n'a jamais porté sur la supériorité technique d'un système.

L'alternative, construire une distribution européenne à partir de rien, serait une erreur : ce serait payer pour reproduire, moins bien, ce qui existe déjà sous licence libre. La bonne question n'est pas « qui a écrit le code » mais « qui peut m'empêcher de m'en servir ».

## Ce qui manque pour qu'un ministère s'en serve

Preuve de concept ne veut pas dire produit. Voici ce qu'il faudrait avant qu'une administration puisse s'y engager.

- **Un support contractuel.** Une préfecture ne peut pas dépendre d'un forum. Il faut quelqu'un à appeler à 3 h du matin, avec un engagement écrit.
- **Une certification matérielle.** Les parcs publics sont hétérogènes, avec des périphériques particuliers : badgeuses, imprimantes de titres, lecteurs de cartes d'agent.
- **Les applications métier.** C'est le point dur, et de très loin, comme le montre la dernière ligne du tableau.
- **Des gens.** Une migration de poste de travail se pilote pendant des années par des équipes internes qui restent.

Ce dernier point décide de tout, et l'histoire l'a déjà montré.

## Munich, et ce que son échec dit vraiment

Le contre-exemple obligatoire s'appelle LiMux. Entre 2006 et 2013, la ville de Munich a fait passer environ **15 000 postes** sous Linux. En novembre 2017, le conseil municipal a décidé le retour à Windows, mis en œuvre à partir de 2020.

C'est l'argument qu'on te sortira systématiquement. Il mérite d'être lu correctement.

D'abord sur les chiffres, qui ne prouvent rien. La ville annonçait plus de 10 millions d'euros d'économies par rapport à Windows et Office. Une étude de HP **commandée par Microsoft** affirmait au contraire que Munich aurait économisé 43,7 millions en restant chez Microsoft ; Microsoft a d'abord refusé de la publier. Deux nombres, deux commanditaires, aucune conclusion.

Ensuite sur les causes. En 2017, à l'Open Source Summit de Prague, Matthias Kirschner, président de la Free Software Foundation Europe, a passé le dossier en revue. Sa lecture, reprise par une étude citée dans sa présentation : **les plus gros problèmes étaient organisationnels, pas techniques.**

Le détail le plus parlant : la ville utilisait **quinze versions de systèmes d'exploitation différentes** dans ses services. Le support avait été centralisé, alors que les agents avaient l'habitude d'un informaticien dans le bureau voisin. Les applications métier devaient fonctionner dès la migration, faute de quoi le retour à Windows devenait inévitable. Et LiMux est devenu le bouc émissaire de tout, jusqu'à une panne du serveur de messagerie et des iPhones incompatibles avec l'infrastructure.

La politique a fait le reste. Le nouveau maire assurait qu'il ne s'agissait que « d'examiner les options » ; la messagerie avait pourtant déjà été basculée sous Microsoft Exchange avant le vote du conseil.

**Munich n'a pas prouvé que Linux ne marche pas en administration. Munich a prouvé qu'une migration sans gouvernance unifiée, sans plan pour les applications métier et sans soutien politique constant échoue**, ce qui aurait été vrai dans n'importe quel sens de migration.

Et regarde les sept axes exigés en France : poste de travail, outils collaboratifs, antivirus, IA, bases de données, virtualisation, réseau. C'est la liste des endroits où Munich s'est fragmenté. Je n'ai aucun document qui dise que la liste a été écrite en pensant à Munich ; le **mécanisme**, lui, est le même : traiter toutes les couches ensemble plutôt que le seul système.

## Ce qui marche, à d'autres échelles

Un contre-exemple ne suffit pas, il faut aussi regarder ce qui tient.

- **Un service.** La DINUM : environ 250 postes, dont 120 déjà sous Linux au printemps 2026.
- **Une institution.** La gendarmerie nationale : environ 70 000 postes sous Linux, l'un des plus grands parcs publics sous Linux en Europe.
- **Une région.** Le Land de Schleswig-Holstein, dans le nord de l'Allemagne, a migré la messagerie de son administration, plus de 44 000 boîtes, hors de Microsoft, et bascule sa bureautique vers LibreOffice. Il attend plus de 15 millions d'euros d'économies de licences en 2026, pour un investissement ponctuel de 9 millions. Sa chancellerie est passée sous Linux en septembre 2026 ; le projet vise environ 30 000 postes.

Les trois ont un point commun que Munich n'avait pas : une équipe interne qui pilote, et une décision politique qui ne change pas à chaque élection.

## Qui décide pour tous

Bernard Manin, dans *Principes du gouvernement représentatif*, rappelle un principe d'origine romaine qui a pesé sur toute l'histoire institutionnelle de l'Occident : *quod omnes tangit, ab omnibus tractari et approbari debet*, « ce qui touche tout le monde doit être considéré et approuvé par tous ».

C'est la vraie question politique d'EU OS. Un socle commun à toutes les administrations européennes touche tout le monde. Qui décidera de ce qu'il contient, du rythme de ses versions, de ce qu'on y retire ? Tant que la réponse est « un volontaire et une communauté », le projet est une démonstration. Il deviendra une infrastructure le jour où sa gouvernance sera aussi commune que son code.

## À quoi ressemblerait la réussite

Le projet décrit un manque : pas de poste de travail public commun en Europe. On saurait qu'il est comblé à quatre signes mesurables.

- **Une gouvernance officielle** : une institution européenne ou un groupe d'États qui porte et finance le socle, avec des engagements de maintenance écrits.
- **Des couches nationales réellement partagées** : au moins deux pays qui maintiennent une couche commune au lieu de leur propre distribution.
- **Les applications métier portées** : un inventaire public, administration par administration, de ce qui tourne déjà hors de Windows.
- **Des équipes internes stables** : des postes budgétés pour faire tourner le système dans cinq ans, pas une prestation renouvelée à chaque appel d'offres.

## Points faibles : quatre réserves

**C'est une preuve de concept, et je la traite comme une nouvelle.** EU OS n'a, à ma connaissance, aucun déploiement en production, aucun budget public annoncé, aucun engagement d'État. Une veille sur un projet à ce stade est un pari, et il faut le dire.

**L'argument de la licence a une limite réelle.** Le droit de reprendre le code n'est utile que si quelqu'un a les moyens de le faire. Une distribution est maintenue par des centaines de personnes ; si Red Hat se retirait, l'Europe hériterait du droit de reprendre un travail qu'elle n'a pas aujourd'hui les équipes pour assumer. La liberté juridique est une condition nécessaire, pas suffisante.

**Le rythme reste décidé ailleurs.** Fedora avance à la cadence que Red Hat lui donne : versions, choix d'architecture, arbitrages techniques en amont. On ne dépend pas d'un contrat, mais on suit un tempo qu'on ne fixe pas.

**Je n'ai pas testé.** Cette veille repose sur des annonces et des analyses, pas sur une installation. Je ne peux rien dire de l'ergonomie réelle ni de la qualité du travail d'intégration.

## Ce qu'il faut en retenir

EU OS n'est pas encore un produit, et son mérite principal n'est pas technique : c'est de proposer une architecture de partage entre administrations européennes, au moment où la France oblige ses ministères à produire un plan avant l'automne.

La controverse sur Fedora est le meilleur cadeau du dossier, parce qu'elle force à énoncer ce que veut dire souveraineté : **une licence libre chez un éditeur américain protège mieux qu'un contrat propriétaire chez un éditeur français.** Le drapeau ne dit rien, le fichier de licence dit tout.

Reste la question que Munich a réglée pour tout le monde, et qu'aucun choix de distribution ne remplacera : **combien de personnes, en interne, seront payées pour faire tourner ça dans cinq ans ?** Si la réponse tient dans une prestation externalisée, on connaît déjà la fin, et elle ne sera pas la faute de Linux.

## Quatre tests pour plus tard

Je note quatre prévisions, à relire fin 2027 :

1. **La DINUM annonce avant le 30 juin 2027 que 100 % de ses postes tournent sous Linux : 65 %.** L'objectif est modeste et l'équipe est la plus compétente de l'État.
2. **EU OS devient un projet officiel ou financé d'une institution européenne avant fin 2027 : 15 %.** Rien ne l'annonce à ce jour.
3. **Un ministère français, autre que l'Intérieur pour la gendarmerie, annonce la migration de plus de 10 000 postes vers Linux avant fin 2027 : 25 %.** Les plans d'automne 2026 peuvent le déclencher, mais les applications métier freinent.
4. **Le Schleswig-Holstein annonce avant fin 2027 que plus de la moitié de ses quelque 30 000 postes tournent sous Linux : 40 %.**

---

**Sources**

- EU OS, site du projet : [eu-os.eu](https://eu-os.eu/) ; diapositives FOSDEM 2026 : [eu-os.eu](https://eu-os.eu/assets/slides/2026-01-31-fosdem-linux-distro.pdf) ; [The New Stack](https://thenewstack.io/eu-os-a-european-proposal-for-a-public-sector-linux-desktop/) ; [The Register, 25 mars 2025](https://www.theregister.com/2025/03/25/eu_os_free_govt_desktop/)
- DINUM, séminaire du 8 avril 2026 : [LinuxFr.org](https://linuxfr.org/news/souverainete-numerique-reduction-des-dependances-extra-europeennes-migration-de-windows-vers-linux-a-la-dinum) ; [Acteurs publics, 20 avril 2026](https://acteurspublics.fr/articles/400-postes-concernes-dici-lete-la-dsi-de-letat-precise-les-contours-de-sa-migration-vers-linux/) ; [Banque des Territoires](https://www.banquedesterritoires.fr/la-dinum-chargee-de-coordonner-un-plan-de-reduction-des-dependances-numeriques) ; [heise](https://heise.de/-11251739)
- LiMux : [Developpez.com, 10 novembre 2017](https://www.developpez.com/actu/172612/LiMux-le-directeur-de-la-FSFE-revient-sur-les-problemes-du-passage-de-Munich-vers-Linux-et-les-lecons-a-en-tirer-pour-les-migrations-a-venir/) ; [Computerworld (étude HP)](https://www.computerworld.com/article/1412544/microsoft-won-t-release-study-that-challenged-success-of-munich-s-linux-migration.html) ; [Linux.com (économies annoncées par la ville)](https://www.linux.com/news/linux-brings-more-10m-euro-savings-munich/)
- Schleswig-Holstein : [Cybernews](https://cybernews.com/schleswig-holstein-linux/) ; [ingenieur.de, 25 septembre 2026](https://www.ingenieur.de/technik/fachbereiche/ittk/kiel-schafft-windows-ab-so-laeuft-der-umstieg-auf-open-source-in-der-verwaltung/) ; [Observatoire européen de l'open source](https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/news/schleswig-holsteins-open-source-strategy-year)
- W. Brian Arthur, « Competing technologies, increasing returns, and lock-in by historical events », *The Economic Journal*, 1989 ; Paul A. David, « Clio and the economics of QWERTY », *American Economic Review*, 1985.
- Bernard Manin, *Principes du gouvernement représentatif* (1995) (*quod omnes tangit*) ; *Le Petit Robert des noms propres* (*cujus regio, ejus religio*).
- Recherche personnelle du 4 décembre 2026 dans ma bibliothèque (environ 1 900 livres en texte).
