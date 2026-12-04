---
title: "Pourquoi préférer Linux à Windows, même avec moins de choix"
date: 2026-07-26
category: LOGICIEL LIBRE
excerpt: "Oui, il y a moins de logiciels. Non, ce n'est pas le bon critère. Un outil qu'on maîtrise ou un outil qui nous tient : ce que tu échanges vraiment en changeant de système."
---

Commençons par la concession, sinon le reste ne vaut rien : **oui, il y a moins de choix sur Linux**. Pas de Photoshop, pas de Lightroom, pas d'AutoCAD, pas de Microsoft Office natif. Un scanner ou un lecteur d'empreintes peut refuser de coopérer. Et une partie du jeu en ligne reste fermée : *League of Legends* exige depuis 2024 l'anti-triche Vanguard de Riot, qui ne tourne pas sous Linux, et EA a bloqué *Apex Legends* sur Linux et Steam Deck fin octobre 2024, faute de pouvoir distinguer un joueur légitime d'un tricheur. Ce n'est pas un détail, et quiconque prétend le contraire te vend quelque chose.

La question n'est donc pas de savoir si on perd des logiciels. C'est de savoir **contre quoi on les échange**.

## Deux sortes de choix, deux sortes d'outils

Il existe deux sortes de choix. Celui du client : quelles applications puis-je installer ? Windows gagne largement. Et celui de l'utilisateur : **quelles décisions puis-je prendre sur ma propre machine ?** Là, le rapport s'inverse.

Ivan Illich donne le meilleur cadre pour penser cette différence. Dans *La Convivialité* (1973), il range les outils entre deux pôles : l'**outil convivial**, que chacun peut employer à ses propres fins, et l'**outil dominant**, qui impose sa manière de faire. Sa phrase résume tout : « Suivant que je le maîtrise ou qu'il me domine, l'outil me relie ou me lie au corps social. »

Un système d'exploitation est l'outil qui porte tous les autres. Sur Linux, je choisis mon interface, quand je mets à jour, ce qui démarre avec le système, ce qui est installé et ce qui est retiré. Aucune de ces décisions ne peut m'être imposée par une mise à jour du jeudi matin. Sur Windows, une partie de ces décisions est prise ailleurs. Le reste de cet article fait l'inventaire de ce qui est décidé ailleurs.

## Ton système d'exploitation a une nationalité

Windows, macOS, iOS et Android sont conçus et contrôlés par des entreprises américaines. Un système d'exploitation n'est pas une infrastructure neutre : c'est une dépendance envers un fournisseur soumis au droit d'un autre pays.

Le cas d'école date de 2025. En février, les États-Unis sanctionnent le procureur de la Cour pénale internationale, Karim Khan. En mai, l'Associated Press rapporte que sa messagerie Microsoft est coupée et qu'il doit passer chez Proton Mail. Le déroulé exact reste disputé : Microsoft affirme n'avoir jamais suspendu ses services à la Cour, tandis que la presse néerlandaise rapporte que l'entreprise a demandé à la Cour de couper elle-même l'accès de son procureur. Mais le résultat, lui, ne fait pas débat : le 31 octobre 2025, la CPI annonce qu'elle quitte Microsoft Office pour **openDesk**, une suite libre développée par l'agence publique allemande ZenDiS.

En France, la bascule a commencé. Le **8 avril 2026**, la DINUM, la direction du numérique de l'État, a annoncé qu'elle quittait Windows pour ses propres postes, environ 250 machines. Deux systèmes, tous deux construits sur NixOS : **Sécurix**, un poste durci selon les recommandations de l'ANSSI, avec authentification par clé matérielle (FIDO2, TPM2) ; et **Bureautix**, sa déclinaison bureautique. Chaque ministère doit présenter son propre plan de réduction des dépendances extra-européennes. Ce n'est pas un caprice de militant : en 2020 déjà, sur Thinkerview, Tariq Krim et Bernard Benhamou rappelaient que la plateforme nationale des données de santé, le Health Data Hub, avait été confiée à Microsoft faute, disait-on, de solution française.

Le droit avait formulé le problème depuis longtemps. Christian Wolff, dans son *Jus naturae*, l'écrit en latin : *nemo plus juris ab altero acquirere potest, quam in eum conferre voluit concedens*, « nul ne peut acquérir d'un autre plus de droit que celui-ci n'a voulu lui en conférer ». Une licence ne te donne que ce que l'éditeur a choisi de t'accorder, et il peut le reprendre. Un logiciel libre, au contraire, ne peut pas t'être retiré : personne ne tient l'interrupteur.

## La date de péremption, décidée par un autre

Windows 10 n'est plus supporté depuis le **14 octobre 2025**. Des millions de machines en parfait état se sont retrouvées sans mises à jour de sécurité, non parce qu'elles étaient usées, mais parce que Windows 11 exige un matériel plus récent.

Microsoft a ensuite ouvert un programme de mises à jour prolongées pour les particuliers : gratuit dans l'Espace économique européen à condition de se connecter avec un compte Microsoft, payant ou contre des points de fidélité ailleurs. La fin de ce programme était fixée au 13 octobre 2026 ; Microsoft l'a repoussée au **12 octobre 2027**. Après, plus rien n'est prévu pour les particuliers.

Que la date ait bougé ne change rien au fond, au contraire : elle se déplace au gré d'un autre. Ne pas contrôler son système, c'est laisser un tiers fixer, puis refixer, la date de péremption de son ordinateur.

C'est le terrain où Linux est imbattable. Une machine de dix ou douze ans reçoit encore des mises à jour de sécurité et tourne correctement sous une distribution légère. Ce n'est pas seulement de l'autonomie, c'est de l'écologie concrète : le pire déchet électronique est un appareil qui marchait encore. J'en parle plus en détail dans [cinq ans de plus pour ton PC](/journal/cinq-ans-de-plus-pour-ton-pc/).

## De la publicité dans un système qu'on a payé

C'est le point qui m'agace le plus, parce qu'il est indéfendable.

Windows 11 affiche des « recommandations » dans le menu Démarrer, du contenu promotionnel sur l'écran de verrouillage, des suggestions dans les paramètres et l'explorateur de fichiers. Le système attribue aussi un **identifiant publicitaire** propre à ta machine, que les applications peuvent exploiter : un traceur au niveau du système, pas du navigateur.

On peut désactiver la plupart de ces choses, à condition de fouiller plusieurs écrans de réglages et d'espérer qu'une mise à jour majeure ne réactive rien. La charge de la preuve est inversée : c'est à toi de montrer que tu ne veux pas de publicité dans un produit que tu as acheté.

Sur une distribution Linux, cette section n'existe pas. Il n'y a rien à désactiver, parce qu'il n'y a rien à vendre.

## La surveillance par défaut

Même logique pour la télémétrie. Sur les éditions Famille et Professionnel, les données de diagnostic se règlent à la baisse, jamais à zéro : le niveau minimum reste un envoi obligatoire.

Puis il y a **Recall**, qui photographie l'écran à intervalles réguliers pour te permettre de « retrouver » ce que tu faisais. Microsoft prévoyait de l'activer par défaut ; après le tollé de 2024, la fonction est devenue optionnelle, protégée par Windows Hello, et désinstallable. C'est un recul réel. Mais le principe demeure : sur les PC Copilot+, le système est livré avec un outil capable de constituer une base de tout ce qui s'est affiché à l'écran, et ce qui est optionnel aujourd'hui dépend de décisions futures que tu ne prendras pas.

La différence n'est pas seulement technique, elle est structurelle. Un système dont le code est public ne peut pas mentir longtemps sur ce qu'il envoie : quelqu'un finit par lire le code. Un système fermé demande de la confiance, et cette confiance n'est pas vérifiable.

## Le jeu vidéo : plus près qu'on ne croit, pas encore arrivé

C'est l'objection que j'entends le plus, et elle a moins de poids qu'il y a cinq ans. Grâce à Proton, la couche de compatibilité de Valve, une grande partie du catalogue Steam tourne sous Linux. En octobre 2026, Linux représentait **3,95 %** des joueurs de l'enquête matérielle de Steam : peu, mais un record, porté par le Steam Deck et des distributions pensées pour le jeu comme CachyOS.

La limite reste l'anti-triche qui s'installe au cœur du système. Tant que les jeux compétitifs les plus joués l'exigent, un joueur de *League of Legends* ou de *Valorant* n'a pas le choix. Mon serveur tourne sous Linux ; mon PC de jeu, lui, reste sous Windows, pour cette raison exactement. C'est la preuve que l'arbitrage existe, pas qu'il est mauvais.

## Les échecs possibles

La ville de Munich a migré vers Linux, puis a voté en 2017 un retour à Windows. C'est le cas qu'on cite toujours, et à raison : applications métier écrites pour Microsoft, annuaires Active Directory, et surtout des utilisateurs qui n'avaient pas demandé à changer d'outil. L'histoire ne s'arrête pas là : en 2020, la nouvelle majorité municipale a inscrit dans son contrat de coalition le retour au logiciel libre là où c'est techniquement et financièrement possible. Une migration se joue sur l'accompagnement des gens, pas seulement sur le code.

Personne ne prétend non plus à une souveraineté totale : Linux repose sur des contributions du monde entier, y compris d'entreprises américaines. Le libre déplace la dépendance vers quelque chose de **vérifiable et remplaçable** ; il ne la supprime pas.

Et si ton métier vit dans la suite Adobe ou un logiciel de CAO propriétaire, la réponse honnête est simple : reste sur Windows. Un outil de travail n'est pas un terrain d'expérimentation militante.

## Un test pour plus tard

Je note deux prévisions, à relire fin 2027 :

1. **Au moins un ministère français annonce publiquement la migration de plus de 1 000 postes vers Linux d'ici le 31 décembre 2027 : 35 %.** Les plans existent, mais un ministère n'est pas une équipe de 250 informaticiens.
2. **Linux dépasse 5 % des joueurs dans l'enquête matérielle de Steam d'octobre 2027 : 40 %.** La tendance monte, mais l'anti-triche des grands jeux compétitifs plafonne la croissance.

## Le vrai arbitrage

Choisir Linux, ce n'est pas choisir « moins ». C'est déplacer le curseur : moins de logiciels commerciaux, davantage de contrôle sur la machine, aucune publicité, aucune télémétrie imposée, aucune date de péremption décidée par un éditeur, et une dépendance qu'on peut vérifier.

Pour beaucoup d'usages (navigateur, bureautique, mails, photos, code, une bonne partie du jeu vidéo), les logiciels manquants ne manquent plus vraiment. Ce qui reste, c'est la question d'Illich : cet outil, est-ce moi qui le tiens, ou lui qui me tient ?

Moins de choix dans le magasin, plus de choix chez soi.

---

**Sources**

- Ivan Illich, *La Convivialité* (1973), chapitres sur l'outil convivial et le monopole radical.
- Christian Wolff, *Jus naturae et methodo scientifica pertractatum*, partie sur les servitudes.
- PBS / Associated Press, sanctions et travail de la CPI : [pbs.org](https://www.pbs.org/newshour/world/trumps-sanctions-on-iccs-chief-prosecutor-have-halted-tribunals-work)
- The Register, la CPI quitte Microsoft Office (31 octobre 2025) : [theregister.com](https://www.theregister.com/2025/10/31/international_criminal_court_ditches_office/) ; correction de Microsoft devant le Parlement britannique (février 2026) : [theregister.com](https://www.theregister.com/2026/02/18/microsoft_asks_uk_parliament_to_correct_record/)
- LinuxFr, migration de Windows vers Linux à la DINUM : [linuxfr.org](https://linuxfr.org/news/souverainete-numerique-reduction-des-dependances-extra-europeennes-migration-de-windows-vers-linux-a-la-dinum) ; Le Monde Informatique, feuille de route (22 avril 2026) : [lemondeinformatique.fr](https://www.lemondeinformatique.fr/poste-travail/2026-04-22-la-dinum-precise-sa-feuille-de-route-de-bascule-sur-linux)
- Thinkerview, « Souveraineté numérique, la douche froide », Tariq Krim et Bernard Benhamou, mise en ligne le 17 juillet 2020 : [youtube.com](https://www.youtube.com/watch?v=2iErDLlIlG4)
- Microsoft, programme de mises à jour de sécurité prolongées de Windows 10 : [microsoft.com](https://www.microsoft.com/en-us/windows/extended-security-updates)
- Recall rendu optionnel : [TechRadar](https://www.techradar.com/computing/software/windows-recall-will-no-longer-be-enabled-by-default-on-copilot-plus-pcs-heres-what-you-need-to-know)
- Apex Legends bloqué sur Linux (octobre 2024) : [PC Gamer](https://pcgamer.com/games/battle-royale/apex-legends-ditches-steam-deck-support-ea-says-linux-is-a-path-for-a-variety-of-impactful-exploits-and-cheats)
- Enquête matérielle Steam, octobre 2026 : [Phoronix](https://phoronix.com/news/Steam-Survey-October-2026)
