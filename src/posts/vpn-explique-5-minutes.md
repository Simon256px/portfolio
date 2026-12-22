---
title: "Le VPN expliqué simplement"
date: 2026-07-20
category: SÉCURITÉ
excerpt: "Un VPN ne supprime pas la confiance : il la déplace de ton FAI vers une société privée. Ce que HTTPS fait déjà en 2026, les trois seuls cas où l'échange vaut le coup, et pourquoi un VPN gratuit ne tient pas debout."
---

Les pubs YouTube vendent le VPN comme une cape d'invisibilité. C'est faux.

Un VPN ne supprime pas la confiance : **il la déplace**. Au lieu que ton fournisseur d'accès à Internet (FAI) ou le gérant du Wi-Fi voie quels sites tu visites, c'est une société privée de VPN qui les voit à leur place. Tout le reste de ton exposition sur le web ne bouge pas d'un millimètre.

Voilà tout ce qu'il faut comprendre en cinq minutes pour savoir si tu as besoin d'un VPN — et ne pas payer pour un placebo.

## Ce que HTTPS fait déjà (et ce qu'un VPN change vraiment)

Un VPN crée un tunnel chiffré entre ton appareil et un serveur exploité par le fournisseur de VPN. Pour les sites que tu visites, tu apparais avec l'adresse IP de ce serveur, pas la tienne.

Mais sans VPN, tu n'es pas « en clair ». **HTTPS chiffre déjà le contenu** du web : mots de passe, messages, paiements et pages lues sont illisibles par ton FAI ou un voisin de Wi-Fi. En octobre 2026, **Chrome 154** a même activé *HTTPS-First* par défaut (annoncé le 28 octobre 2025), avertissant avant toute connexion non chiffrée.

Alors que voit encore ton FAI sans VPN ? Les **métadonnées** : les noms de domaine que tu contactes (via les requêtes DNS et le champ SNI de TLS), les horaires et les volumes. Et que voit un site web même *avec* un VPN ? Ton compte connecté, tes cookies et l'empreinte de ton navigateur.

En résumé, six regards se posent sur ta connexion :

| Qui regarde ? | Sans VPN (en HTTPS) | Avec un VPN |
|---|---|---|
| **1. Le Wi-Fi local** (café, hôtel, aéroport) | Voit les domaines visités | Aveugle (ne voit qu'un tunnel) |
| **2. Ton FAI** (Orange, Free, SFR, Bouygues) | Voit les domaines et horaires | Aveugle (ne voit que le serveur VPN) |
| **3. Le fournisseur de VPN** | Absent | **Voit ce que ton FAI voyait avant** |
| **4. Les sites et plateformes** | Voient ton IP + compte + empreinte | Ne voient plus ton IP, mais voient toujours ton compte et ton empreinte |
| **5. Les régies pub & pisteurs** | Te suivent par cookies/fingerprinting | Te suivent presque pareil |
| **6. Ton système et ton navigateur** | Voient tout | Voient tout |

Un VPN aveugle les lignes 1 et 2, crée la ligne 3, et laisse les lignes 4, 5 et 6 intactes. Si ton problème est le pistage publicitaire ou l'empreinte de navigateur, un VPN est le mauvais outil : j'ai détaillé ce qui marche vraiment dans [Ce qui protège vraiment du pistage](/journal/ce-qui-protege-vraiment-du-pistage/).

## Les 3 seuls cas où l'échange vaut le coup

Déplacer ta confiance de ton FAI vers un fournisseur de VPN n'a de sens que dans trois situations concrètes :

1. **Tu te connectes souvent à des réseaux que tu ne contrôles pas** (Wi-Fi d'hôtel, de train, d'aéroport, réseau d'entreprise ou d'université) et tu veux empêcher l'opérateur local de voir les domaines que tu consultes ou de filtrer certains ports.
2. **Tu veux couper le lien direct entre ton IP résidentielle et les services que tu utilises** — par exemple pour éviter la collecte de métadonnées par un FAI, contourner un blocage géographique (catalogue, presse, service bloqué en voyage) ou limiter l'exposition de ton adresse personnelle dans des échanges pair-à-pair.
3. **Tu vis ou voyages dans un pays qui censure ou surveille les noms de domaine**, ou tu veux garder une porte de sortie face à des blocages administratifs. En France, le sujet est revenu sur la table en janvier 2026 quand la ministre déléguée au Numérique Anne Le Hénanff a évoqué l'encadrement des VPN pour les mineurs ; mais le **14 août 2026**, le Conseil constitutionnel (décision **n° 2026-911 DC**) a rappelé les limites constitutionnelles pesant sur les restrictions générales d'accès en ligne pour les majeurs.

Hors de ces trois cas — payer en ligne en HTTPS, « bloquer les virus », ou se croire anonyme tout en restant connecté à Google ou Instagram —, un VPN ne sert à rien, tout en ajoutant captchas, latence et blocages bancaires.

## Pourquoi un « VPN 100 % gratuit » ne tient pas debout

*Cui bono?* — « À qui cela profite-t-il ? » (Cicéron, *Pro Roscio Amerino*, 84).

Faire tourner des serveurs dédiés à **10 Gbit/s** dans trente pays, payer le transit, les audits indépendants et les ingénieurs coûte des centaines de milliers d'euros par mois. Comparons un modèle transparent à **5 € TTC/mois** (ordre de grandeur Mullvad / Proton VPN) :
- Avec **100 000 abonnés**, le service encaisse **500 000 € TTC par mois** (~417 000 € HT), de quoi payer l'infrastructure, les équipes et les audits sans revendre une seule ligne de trafic.
- Un VPN **100 % gratuit sans offre payante derrière** encaisse **0 €** pour les mêmes coûts fixes. S'il reste en ligne, quelqu'un d'autre paie la facture : revente de métadonnées, injection publicitaire ou transformation de ta box en nœud proxy résidentiel.

Seule exception : les offres gratuites plafonnées financées par une base payante transparente (comme l'offre gratuite de Proton VPN).

## Quatre critères pour choisir sans te faire avoir

*Quis custodiet ipsos custodes?* — « Qui gardera les gardiens eux-mêmes ? » (Juvénal, *Satires*, VI, 347-348). Puisque tu confies tes métadonnées au fournisseur de VPN, juge-le sur des preuves, pas sur sa bannière « no-logs » :

1. **Des preuves réelles face à la justice.** En 2017, **PureVPN**, qui promettait zéro journalisation, a fourni au FBI les journaux de connexion permettant d'identifier un suspect. À l'inverse, en **avril 2023**, quand la police suédoise a perquisitionné **Mullvad** avec un mandat, les enquêteurs sont repartis les mains vides : les serveurs tournent en mémoire vive (RAM) sans disque dur persistant, et les comptes ne sont liés à aucun e-mail ni nom.
2. **Des applications open source et des audits indépendants publiés** régulièrement (et pas une seule fois il y a cinq ans).
3. **Un protocole moderne et vérifiable** : **WireGuard** (ou OpenVPN), pas un protocole maison opaque.
4. **Un modèle économique lisible**, sans fausses promos « -85 % pendant 2 heures » qui triplent au renouvellement.

## Deux tests pour plus tard

Je conserve deux prévisions, à relire fin 2027 :

1. **Aucune loi française n'interdit ou ne restreint l'usage d'un VPN par un adulte d'ici le 31 décembre 2027 : 92 %.** La décision constitutionnelle du 14 août 2026 protège la liberté d'accès des majeurs, et un blocage technique frapperait toute l'économie.
2. **Une obligation de vérifier l'âge pour souscrire ou utiliser un VPN, réservée aux mineurs, est votée d'ici le 31 décembre 2027 : 15 %.** Le sujet revient périodiquement, mais vérifier l'âge d'un mineur oblige techniquement à contrôler celui de tout le monde.

Avant de payer un abonnement, relis le tableau des six regards. Si ce qui t'inquiète est la ligne 1 ou 2, prends un bon VPN. Si c'est la ligne 4, 5 ou 6, garde ton argent et change de navigateur.

## Sources

- Google Chrome Security Team, « HTTPS by default » (Chrome 154, octobre 2026), 28 octobre 2025 : `blog.google`.
- Conseil constitutionnel, décision n° 2026-911 DC du 14 août 2026 : `conseil-constitutionnel.fr` ; MacGeneration, déclaration d'Anne Le Hénanff sur les VPN (30 janvier 2026).
- Cas documentés : PureVPN / FBI (2017, Techdirt) ; Mullvad / perquisition de la police suédoise (avril 2023, TechRadar).
- Transcriptions de la bibliothèque : Thinkerview, « Hacking, vie privée et Europe ? » (17 septembre 2025) ; entretien avec Alexis Roussel (Nym, 29 mars 2025).
- Citations classiques : Cicéron, *Pro Roscio Amerino*, 84 (*Cui bono?*) ; Juvénal, *Satires*, VI, 347-348 (*Quis custodiet ipsos custodes?*).
