---
title: "Le VPN expliqué simplement"
date: 2026-07-20
category: SÉCURITÉ
excerpt: "Six regards se posent sur ton trafic. Un VPN en aveugle deux, en ajoute un, et laisse les autres intacts. Le tableau pour savoir si tu en as besoin, et comment en choisir un."
---

Un VPN ne rend ni invisible ni anonyme. Il fait une chose précise : il **déplace le regard** qui se pose sur ton trafic. Pour savoir s'il te sert, la seule bonne question est donc : **contre qui veux-tu te protéger ?** En sécurité, on appelle ça un modèle de menace. Voici le mien, en un tableau.

## Ce que fait un VPN, techniquement

Normalement, quand tu ouvres un site, ta requête part de ton appareil, passe par le réseau où tu es (ta box, le wifi du café), traverse ton fournisseur d'accès (Orange, Free…) et arrive au site.

Un **VPN** (*Virtual Private Network*) crée un **tunnel chiffré** entre ton appareil et un serveur du fournisseur de VPN. Tout ton trafic entre dans ce tunnel, en ressort chez ce fournisseur, puis repart vers le site. Deux conséquences :

- Entre toi et le serveur VPN, tout est **illisible** pour qui observe le réseau.
- Le site voit l'**adresse IP du serveur VPN**, pas la tienne.

Le contenu de tes pages, lui, est déjà chiffré sans VPN : c'est le rôle de **HTTPS**, le cadenas du navigateur. Sur les sites publics, Chrome chargeait en 2025 plus de 98 % des pages en HTTPS sous Windows et plus de 99 % sur Android et Mac ; depuis Chrome 154 (octobre 2026), il tente HTTPS par défaut et demande ton accord avant d'ouvrir un site en clair. Ce que HTTPS ne cache pas, en revanche, c'est **le nom des sites** que tu visites, l'heure et le volume de tes échanges. C'est exactement ce que le VPN vient masquer, et à qui.

## Le modèle : six regards sur ton trafic

| Qui regarde | Ce qu'il voit sans VPN (avec HTTPS) | Ce qu'il voit avec VPN |
|---|---|---|
| **Le voisin du wifi public** (ou un faux point d'accès) | Les noms des sites, les heures, le volume | Un tunnel vers un serveur VPN, rien d'autre |
| **Ton fournisseur d'accès** (et ce que la loi peut lui demander) | Les noms des sites, rattachés à ton abonnement | Que tu utilises un VPN, à quelles heures, combien |
| **Le fournisseur de VPN** | Rien | Ton IP réelle, les noms des sites, les heures (pas le contenu HTTPS) |
| **Le site que tu visites** | Ton IP, donc ta ville approximative | L'IP du VPN ; mais tes cookies et l'empreinte de ton navigateur restent |
| **Les plateformes où tu es connecté** (Google, Instagram, ta banque) | Tout ce que tu fais sur ton compte | Exactement la même chose |
| **Un logiciel malveillant sur ton appareil** | Tout | Tout |

Ce tableau résume tout l'article. Le VPN aveugle **deux regards** (le réseau local et le fournisseur d'accès), il en **crée un nouveau** (le fournisseur de VPN), et il ne change **rien aux trois derniers**.

C'est pour ça que le choix du fournisseur compte autant : tu lui confies ce que tu caches aux autres. Juvénal posait déjà la question : *quis custodiet ipsos custodes ?*, « qui gardera les gardiens ? ».

## Trois échelles, trois usages

### Le café : ton réseau local

C'est l'usage le plus connu, et HTTPS l'a rendu moins vital qu'il y a dix ans : sur un wifi public, le contenu de tes pages est déjà chiffré. Le VPN y garde deux intérêts réels : cacher **quels sites** tu consultes à ceux qui partagent le réseau, et te protéger d'un **point d'accès piégé** qui joue sur les noms de domaine ou te redirige vers une fausse page de connexion. Sur un réseau que tu ne connais pas, c'est une bonne habitude ; chez toi, c'est inutile pour cette raison-là.

### Le pays : ton fournisseur d'accès et la loi

Ton fournisseur d'accès sait quels sites tu visites et sait qui tu es. C'est par lui que passent les blocages décidés en France, et c'est à lui qu'une autorité peut s'adresser. Le VPN lui retire cette vue. Corollaire : un VPN proposé **par ton propre fournisseur d'accès** n'a guère de sens pour cet usage, puisque tu cacherais ta navigation… à celui qui la voit déjà.

En France, utiliser un VPN est légal. Le 30 janvier 2026, la ministre déléguée au numérique, Anne Le Hénanff, a déclaré sur franceinfo que les VPN étaient « le prochain sujet » sur sa liste, dans le cadre de la protection des mineurs. Mais la loi qui devait interdire les réseaux sociaux aux moins de 15 ans a été censurée par le Conseil constitutionnel le **14 août 2026** (décision n° 2026-911 DC), notamment parce qu'elle obligeait toute personne, même majeure, à prouver son âge. Rien, à ce jour, ne restreint les VPN. Et une interdiction serait difficile à appliquer : comme le rappelle le hacker Bluetouff sur Thinkerview (mise en ligne le 26 février 2026), bloquer les VPN au niveau technique arrêterait aussi les banques et toutes les entreprises qui s'en servent.

### Le monde : les plateformes

C'est là que le VPN ne peut rien. Shoshana Zuboff, dans *L'Âge du capitalisme de surveillance*, décrit un modèle économique qui traite l'expérience humaine comme une matière première : ce que tu fais en ligne devient des **données comportementales**, dont le « surplus » sert à fabriquer des prédictions vendues à d'autres. Ces données ne viennent pas de ton adresse IP, elles viennent de **ce que tu fais une fois connecté**.

Un des invités de Thinkerview (septembre 2025) le montre avec un exemple simple : s'il cherche « Tunisie » sur Google, il obtient de l'actualité politique, sa sœur obtient des offres de voyage. Même avec un VPN qui sort à Paris, Google sait que c'est lui, parce qu'il est connecté à son compte. **Le VPN masque ton IP, pas ton identité.**

## Les vrais cas d'usage

- Te connecter sur un **réseau public ou inconnu**.
- Retirer à ton **fournisseur d'accès** la liste des sites que tu consultes, ou passer un blocage réseau.
- Accéder au **catalogue d'un autre pays** (streaming, services régionaux).
- Rejoindre le **réseau interne de ton entreprise** à distance, l'usage d'origine du VPN.

Et ses inconvénients, rarement écrits dans les pubs : la connexion est un peu plus lente, et beaucoup de services se méfient des adresses de VPN, partagées par des milliers d'utilisateurs. Chez moi, YouTube me demande de prouver que je ne suis pas un robot dès que le VPN est allumé ; certaines banques bloquent purement la connexion.

## Comment en choisir un

- **Ce qu'il garde, prouvé par des faits.** « No-logs » est une promesse, pas une preuve. En 2017, PureVPN, qui affirmait ne garder aucun journal permettant d'identifier ses clients, a fourni au FBI des journaux de connexion qui ont aidé à identifier un harceleur. À l'inverse, en avril 2023, la police suédoise s'est présentée chez Mullvad avec un mandat et, selon l'entreprise, est repartie sans rien, faute de données à saisir. Privilégie les fournisseurs dont la promesse a été **auditée** par un tiers ou **testée** par la justice.
- **La juridiction.** Le pays où est installé le fournisseur fixe ce qu'on peut lui réclamer.
- **Le modèle économique.** Faire tourner des serveurs coûte cher. Un VPN entièrement gratuit et sans abonnement payant derrière se finance souvent avec ce qu'il voit de toi. Une offre gratuite financée par les abonnés payants du même service, c'est autre chose.
- **Les réglages qui comptent.** Un protocole moderne (WireGuard), un **coupe-circuit** (*kill switch*) qui bloque Internet si le tunnel tombe, et pas de **fuite DNS** : des sites de test gratuits permettent de vérifier que les noms de domaine passent bien par le tunnel.

## Au-delà du VPN

Si ton adversaire est le fournisseur de VPN lui-même, il faut un outil où **personne** ne voit à la fois qui tu es et où tu vas : Tor, ou les réseaux de mélange (*mixnets*) comme Nym, présenté sur Thinkerview (mise en ligne le 29 mars 2025) par Alexis Roussel, son directeur des opérations, donc partie prenante. Le prix à payer est la vitesse : il le reconnaît lui-même, le mode anonyme est lent. Pour la plupart des gens, ce n'est pas nécessaire ; pour un journaliste ou un militant, ça l'est.

## Un test pour plus tard

Je note deux prévisions, à relire fin 2027 :

1. **Aucune loi française n'interdit ou ne restreint l'usage d'un VPN par un adulte d'ici le 31 décembre 2027 : 92 %.** La censure d'août 2026 montre que le Conseil constitutionnel protège l'accès des majeurs, et le blocage technique toucherait toute l'économie.
2. **Une obligation de vérifier l'âge pour souscrire ou utiliser un VPN, réservée aux mineurs, est votée d'ici la même date : 15 %.** Le sujet est sur la liste du gouvernement, mais il bute sur le même problème : vérifier l'âge d'un mineur oblige à vérifier celui de tout le monde.

## En résumé

Un VPN est un **outil de confidentialité réseau** : il cache ta navigation au réseau local et à ton fournisseur d'accès, et la confie à quelqu'un d'autre. Il ne fait rien contre les plateformes où tu es connecté, ni contre les virus, ni contre les traceurs. Avant d'en prendre un, écris pour toi la ligne du tableau qui t'inquiète. Si c'est l'une des deux premières, choisis-le bien. Si c'est l'une des trois dernières, il ne t'aidera pas.

---

**Sources**

- Google, Chrome Security Team, « HTTPS by default », 28 octobre 2025 : [blog.google](https://blog.google/security/https-by-defau/)
- MacGeneration, « Les VPN, prochaine cible du gouvernement pour protéger les mineurs », 30 janvier 2026 : [macg.co](https://www.macg.co/services/2026/01/les-vpn-prochaine-cible-du-gouvernement-pour-proteger-les-mineurs-306485)
- Conseil constitutionnel, décision n° 2026-911 DC du 14 août 2026 : [conseil-constitutionnel.fr](https://www.conseil-constitutionnel.fr/decision/2026/2026911DC.htm)
- Shoshana Zuboff, *L'Âge du capitalisme de surveillance*, Zulma, chapitre « Qu'est-ce que le capitalisme de surveillance ? ».
- Thinkerview, « Hacking, vie privée et Europe ? Bluetouff, Fabrice Epelboin et Brice Augras-ZaX », mise en ligne le 17 septembre 2025 : [youtube.com](https://www.youtube.com/watch?v=ZL-XxW8VTx8)
- Thinkerview, « L'Europe a peur, elle bâillonne ? Bluetouff et Nicolas Conquer », mise en ligne le 26 février 2026 : [youtube.com](https://www.youtube.com/watch?v=zdcr-svz0u4)
- Thinkerview, entretien avec Alexis Roussel sur les métadonnées, mise en ligne le 29 mars 2025 : [youtube.com](https://www.youtube.com/watch?v=DNKpou9EhaQ)
- PureVPN et le FBI (2017) : [Techdirt](https://www.techdirt.com/2017/10/10/cyberstalking-case-highlights-how-vpn-provider-claims-about-not-keeping-logs-are-often-false/)
- Mullvad et la police suédoise (2023) : [TechRadar](https://www.techradar.com/news/mullvads-no-log-policy-proven-after-police-raid)
- Juvénal, *Satires*, VI, 347.
