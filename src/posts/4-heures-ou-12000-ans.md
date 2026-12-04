---
title: "Ton mot de passe : 4 heures ou 12 000 ans, et tu n'y es pour rien"
date: 2026-09-01
category: SÉCURITÉ
excerpt: "Un mot de passe aléatoire de huit caractères tombe en un peu plus de 4 heures s'il est stocké en MD5, et tient 12 000 ans s'il est stocké en bcrypt. Même mot de passe, même carte graphique, facteur 25 millions. La variable qui décide n'est pas la tienne. Et de toute façon, ce n'est pas comme ça qu'on perd ses comptes."
---

Prends un mot de passe aléatoire de **huit caractères**, tiré des 95 symboles imprimables du clavier : majuscules, minuscules, chiffres, ponctuation. Le genre que les sites réclament.

Une seule carte graphique grand public, une RTX 5090, calcule [environ 220 milliards de hachages MD5 par seconde](https://specopssoft.com/blog/gpu-password-cracking-nvidia-amd/) avec l'outil hashcat. L'espace de recherche fait 95⁸, soit 6,6 × 10¹⁵ possibilités, et on tombe en moyenne sur la bonne à mi-chemin.

**Si le site a stocké ton mot de passe en MD5 : 4 heures et 12 minutes.**

La même carte, contre du **bcrypt** à facteur de coût 10, tourne à environ **8 700 hachages par seconde**. C'est le chiffre que donne [Hive Systems pour son tableau 2026](https://www.hivesystems.com/password) (138 675 hachages par seconde pour seize RTX 5090), et il concorde avec le banc d'essai de hashcat, mesuré à coût 5, divisé par 32.

**Si le site a stocké le même mot de passe en bcrypt : 12 000 ans.**

Même chaîne de caractères, même matériel : **un facteur 25 millions.**

Ce facteur ne dépend pas de toi. Il dépend d'une ligne de code écrite par un développeur dont tu ne connaîtras jamais le nom, dans une entreprise dont tu n'apprendras la fuite que le jour où elle fuira. Juvénal posait déjà la question dans ses *Satires* (VI, 347-348) : ***quis custodiet ipsos custodes ?*** « Qui gardera les gardiens ? » John Clippinger, dans *From Bitcoin to Burning Man and Beyond* (2014), la rattache précisément aux identifiants : celui qui inscrit contrôle, et celui qui garde tes accès en détient le pouvoir sans que personne vérifie comment il les garde.

C'est le premier problème des tableaux « combien de temps pour craquer ton mot de passe ». Le second est pire : **ils calculent une chose qui ne t'arrivera presque jamais.**

## Ce que le tableau mesure

Voici les ordres de grandeur, pour une seule RTX 5090 :

| Mot de passe aléatoire (95 symboles) | Stocké en MD5 | Stocké en bcrypt (coût 10) |
|---|---|---|
| 8 caractères | **4 h 12** | 12 000 ans |
| 12 caractères | 39 000 ans | 9,9 × 10¹¹ ans |
| 16 caractères | 3,2 × 10¹² ans | 8 × 10¹⁹ ans |

Lis une colonne : passer de 8 à 12 caractères multiplie le travail par **81 millions**. C'est l'argument honnête du genre.

Lis une ligne : sur huit caractères, le choix de stockage du site vaut **25 millions**. Ta longueur et le choix du serveur pèsent le même ordre de grandeur, sauf que l'un est ton travail et l'autre non.

À leur crédit, les auteurs des tableaux les plus repris annoncent leurs hypothèses : ton mot de passe est déjà entre les mains de l'attaquant sous forme de hachage, l'attaque se fait hors ligne, le mot de passe est réellement aléatoire, et il n'y a pas de second facteur. **Les quatre conditions doivent être réunies** pour que le nombre veuille dire quelque chose. Et il en manque une cinquième, que personne n'écrit : que quelqu'un s'attaque à toi en particulier.

## Le modèle : la zone où la robustesse ne sert à rien

Pour remettre ces chiffres à leur place, j'utilise le modèle de Dinei Florêncio, Cormac Herley et Paul van Oorschot, présenté en 2014 dans [*An Administrator's Guide to Internet Password Research*](https://www.usenix.org/conference/lisa14/conference-program/presentation/florencio) (conférence USENIX LISA).

Il distingue deux attaques :

- **en ligne** : l'attaquant essaie des mots de passe sur la page de connexion. Le site peut limiter les essais. Les auteurs estiment qu'un mot de passe qui résiste à environ **10⁶ essais** (un million) est probablement à l'abri ;
- **hors ligne** : l'attaquant a volé la base de hachages et calcule chez lui. Sous leurs hypothèses (hachage salé sans itération, un millier de cartes graphiques, une campagne de quatre mois, un million de comptes), il faut résister à environ **10¹⁴ essais**.

Entre les deux, il y a **huit ordres de grandeur** où un mot de passe plus robuste ne change rien : trop fort pour l'attaque en ligne, pas assez pour l'attaque hors ligne. Les auteurs parlent d'une zone où la robustesse « ne compte pas ».

Pourquoi ce modèle ici ? Parce qu'il remplace la question « combien de temps pour craquer **mon** mot de passe » par la vraie : **quel budget d'essais un attaquant consacre-t-il à chaque compte, et est-ce que mon mot de passe le dépasse ?**

### Où le modèle s'arrête

Il suppose un attaquant qui optimise son rendement sur une masse de comptes. Contre une **attaque ciblée** (un ex-conjoint, un concurrent, quelqu'un qui en veut à toi précisément), le budget par compte n'est plus divisé, et tout change. Il suppose aussi que l'attaque en ligne est limitée par le site, ce qui n'est pas toujours vrai. Enfin, ses seuils datent de 2014 et dépendent du matériel : il faut les recalculer.

### Une méthode : le budget d'essais par compte

Le recalcul tient en une division :

**budget par compte = vitesse par carte × nombre de cartes × durée ÷ nombre de comptes attaqués**

Reprends les hypothèses des auteurs (mille cartes, quatre mois, un million de comptes) avec une RTX 5090 :

- **base stockée en MD5 salé** : 2,3 × 10¹⁵ essais par compte. Ton mot de passe aléatoire de huit caractères (6,6 × 10¹⁵ possibilités) est à peine au-dessus ;
- **base stockée en bcrypt coût 10** : 9 × 10⁷ essais par compte. Le seuil hors ligne tombe à **deux ordres de grandeur** du seuil en ligne.

Et si la base est en MD5 **sans sel**, chaque essai teste tous les comptes à la fois : le budget n'est plus divisé du tout.

La conclusion est mécanique. **Le choix de stockage du site déplace le seuil hors ligne de sept ordres de grandeur.** Toi, tu n'as qu'à dépasser le seuil qu'il fixe. Et la plupart des mots de passe humains ne tombent pas par force brute exhaustive : ils tombent par dictionnaire, par règles de mutation, par listes de fuites précédentes, bien avant d'atteindre ces budgets.

## La cinquième condition

Quand une base de dix millions de hachages fuit, personne ne s'assoit devant ta ligne. On lance une attaque par dictionnaire et par règles sur le lot entier, on récolte ce qui tombe vite (prénoms, dates, motifs de clavier, variantes de mots de passe déjà fuités), et **on passe à la base suivante**.

L'attaquant n'est pas un adversaire, c'est une économie. Il cherche le meilleur rendement par euro de calcul. Ton mot de passe aléatoire de douze caractères n'est pas « incassable » : il est **non rentable**, ce qui est un autre concept et un meilleur objectif.

Et la vraie question devient : **par quel chemin les comptes se perdent-ils réellement ?**

## Le vrai chemin : 14 000 comptes, 6,9 millions de victimes

Octobre 2023. Des données de **6,9 millions de clients de 23andMe**, selon l'entreprise, se retrouvent en vente : noms, année de naissance, localisation, origines, liens de parenté. Près de la moitié de ses quatorze millions de clients.

Ce qui s'est passé est du *credential stuffing*, le **rejeu d'identifiants** : les attaquants ont essayé des couples identifiant et mot de passe volés **ailleurs**, lors d'autres fuites. [Environ 14 000 comptes se sont ouverts](https://www.hipaajournal.com/6-9-million-23andme-users-affected-by-data-breach/), soit 0,1 % de la base. Depuis ces comptes, la fonction *DNA Relatives* a donné accès aux données de 5,5 millions d'utilisateurs, et l'arbre généalogique à 1,4 million de plus.

**14 000 comptes ouverts ont produit 6,9 millions de victimes : un facteur 490.** Et en temps de calcul : **zéro.** Aucun hachage cassé, aucune carte graphique allumée. Aucune des quatre conditions du tableau n'était réunie.

L'entreprise a d'abord dit qu'aucun de ses systèmes n'avait été piraté. Les autorités ont jugé autrement. En juin 2025, au terme d'une enquête conjointe avec le Commissariat canadien à la protection de la vie privée, l'autorité britannique [inflige à 23andMe une amende de 2,31 millions de livres](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/06/23andme-fined-for-failing-to-protect-uk-users-genetic-data) : l'attaque a duré d'avril à septembre 2023, l'entreprise n'imposait ni second facteur ni règles de mot de passe sûres, surveillait mal les connexions et a tardé à réagir. Son commissaire écrit qu'elle n'a pas pris des mesures de base. Le Commissariat canadien précise que [moins de 22 % des clients avaient activé un second facteur](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2025/pipeda-2025-001/), resté optionnel pour éviter de compliquer l'inscription.

Les deux responsabilités s'additionnent : les clients avaient réutilisé leurs mots de passe, et le site n'avait rien prévu contre une attaque connue depuis des années.

## Les chiffres qui disent où est le risque

Le rapport annuel de Verizon sur les compromissions de données (DBIR) donne l'échelle.

Dans l'édition 2025, les identifiants compromis sont le **vecteur d'accès initial de 22 %** des compromissions analysées. Et sur le trafic de connexion lui-même, [la part quotidienne médiane du rejeu d'identifiants atteint **19 % de toutes les tentatives**](https://www.verizon.com/business/resources/articles/credential-stuffing-attacks-2025-dbir-research/) chez les fournisseurs d'authentification unique étudiés, 12 % dans les petites structures, 25 % dans les grandes, avec un pic à **44 % sur une seule journée**. Une tentative de connexion sur cinq, en médiane, est quelqu'un qui essaie un mot de passe volé ailleurs.

L'édition 2026 classe désormais l'exploitation de vulnérabilités devant l'abus d'identifiants comme premier vecteur d'accès initial ([31 % contre 13 %](https://www.securityweek.com/verizon-dbir-2026-vulnerability-exploitation-overtakes-credential-theft-as-top-breach-vector/)), en partie parce qu'une nouvelle catégorie a absorbé des cas autrefois comptés comme abus d'identifiants. Mais l'abus d'identifiants apparaît encore, à un moment ou un autre de l'attaque, dans **39 %** des compromissions.

Et voici le chiffre qui décide de tout. En analysant les données volées par des logiciels espions sur des machines infectées, Verizon trouve que, **dans le cas médian, seuls 49 % des mots de passe d'un utilisateur sont distincts** d'un service à l'autre. Plus d'un mot de passe sur deux est un doublon.

Christian Morel, dans *Les Décisions absurdes*, rappelle la vieille locution : ***errare humanum est, perseverare diabolicum***, « l'erreur est humaine, persévérer est diabolique ». Un mot de passe faible est une erreur. Un mot de passe réutilisé sur vingt sites est une erreur qu'on persévère à commettre vingt fois, et c'est elle que le rejeu exploite.

C'est là que se joue ta sécurité, pas dans le nombre de caractères spéciaux. Ni dans la couche réseau : [un VPN ne change rien](/journal/vpn-explique-5-minutes/) à une attaque par rejeu d'identifiants, puisque le mot de passe est déjà connu et que la connexion se fait normalement. C'est le même écart que [entre ce qui rassure et ce qui protège du pistage](/journal/ce-qui-protege-vraiment-du-pistage/) : les mesures qu'on achète et celles qui marchent ne sont pas les mêmes.

## Longueur contre complexité

L'entropie se calcule : longueur × log₂(taille de l'alphabet), pour un mot de passe tiré au hasard.

| Mot de passe tiré au hasard | Entropie |
|---|---|
| 4 mots tirés d'une liste de 7 776 | 51,7 bits |
| **8 caractères, tous types confondus** | **52,6 bits** |
| **12 minuscules seulement** | **56,4 bits** |
| 6 mots tirés d'une liste de 7 776 | 77,5 bits |
| 12 caractères, tous types confondus | 78,8 bits |

**Douze minuscules tirées au hasard valent mieux que huit caractères avec majuscules, chiffres et ponctuation.** Imposer tous les types de caractères multiplie l'alphabet par 3,7 ; ajouter quatre caractères multiplie l'espace par 81 millions.

Les autorités ont suivi. Depuis juillet 2025, la norme américaine du NIST (SP 800-63B-4) [interdit d'imposer des règles de composition](https://pages.nist.gov/800-63-4/sp800-63b/passwords) et demande au moins **15 caractères** quand le mot de passe est le seul facteur. En France, la recommandation de la CNIL de 2022 raisonne en entropie : [au moins 80 bits pour un mot de passe seul](https://www.cnil.fr/sites/cnil/files/atoms/files/deliberation-2022-100-du-21-juillet-2022_recommandation-aux-mots-de-passe.pdf), par exemple 12 caractères de tous types, 14 caractères sans caractère spécial, ou une phrase de 7 mots ; et 50 bits si le site limite les tentatives.

## Trois échelles

**Toi.** Ce que tu contrôles : la longueur, l'unicité, le second facteur. Sur la seule variable « robustesse », tu dépasses vite le seuil utile. Sur la variable « unicité », l'utilisateur médian est à 49 %.

**Le site.** Ce qu'il contrôle : la fonction de stockage (un facteur 25 millions), la limitation des essais, le second facteur obligatoire ou non, la surveillance. La CNIL demande que les mots de passe soient transformés par une fonction spécialisée, avec un sel et des paramètres de coût en temps ou en mémoire : un MD5 nu ne remplit pas ces conditions. 23andMe montre ce que coûte l'oubli de cette échelle.

**L'écosystème.** À l'échelle de tous les sites, chaque fuite alimente le rejeu sur tous les autres. Ta réutilisation n'expose pas seulement tes comptes : elle rend rentable une industrie qui vit de volumes énormes et de taux de réussite minuscules, comme le spam.

## À quoi ressemblerait la réussite

On saurait que le problème est réglé si :

- **le rapport de Verizon trouvait une unicité médiane proche de 100 %** au lieu de 49 % : le rejeu n'aurait plus rien à rejouer ;
- **le second facteur était obligatoire par défaut** sur les sites qui gardent des données sensibles, et pas une option que moins d'un client sur quatre active ;
- **les clés d'accès (*passkeys*) remplaçaient le mot de passe** là où elles existent : il n'y a alors plus de secret partagé à voler ni à réutiliser ;
- **un site dirait comment il stocke tes mots de passe**, comme il affiche déjà sa politique de cookies.

## Points faibles : quatre objections

**Mon accroche est une fiction.** Personne n'attaque un lot de hachages en force brute exhaustive. Contre un mot de passe choisi par un humain, le dictionnaire et les règles réduisent l'espace de plusieurs ordres de grandeur. Mes 12 000 ans ne valent que pour un mot de passe **réellement aléatoire**. Pour un nom suivi d'une année, la bonne réponse est quelques secondes, quelle que soit la fonction de hachage.

**Les vitesses varient.** Les bancs d'essai de la RTX 5090 en MD5 vont de 160 à 220 milliards par seconde selon les sources et les réglages ; le chiffre bcrypt de Hive est une mesure sur seize cartes louées. Les ordres de grandeur tiennent, pas les décimales.

**Je n'ai pas de taux de réussite récent pour le rejeu.** Verizon mesure la part des tentatives, pas la part des réussites. Les défenses ont progressé (limitation de débit, détection des mots de passe déjà fuités), et le rendement réel est probablement faible ; c'est le volume qui le rend rentable.

**« L'unicité prime sur la complexité » peut se lire comme « court, c'est bon ».** C'est faux. Si le site stocke mal, la longueur redevient décisive. Les deux conseils ne s'annulent pas : l'unicité te protège du chemin par lequel tu vas réellement te faire avoir, la longueur de celui par lequel tu pourrais te faire avoir.

## Le vrai arbitrage

Le tableau te demande combien de temps il faut pour craquer **ton** mot de passe. La réponse dépend surtout d'une décision prise par quelqu'un d'autre, que tu ne pourras jamais vérifier.

Remplace-la par celle-ci : **combien de mes comptes tombent le jour où un seul d'entre eux fuit ?** Celle-là ne dépend que de toi, et pour l'utilisateur médian, la réponse est « à peu près la moitié ».

D'où trois choses, dans cet ordre :

1. **Un mot de passe par compte, généré, jamais réutilisé.** C'est la seule mesure qui rend le rejeu impossible contre toi, parce qu'il n'y a rien à rejouer. Personne ne mémorise cent chaînes distinctes : il faut un gestionnaire de mots de passe. Ce n'est pas un confort, c'est la condition de l'unicité.
2. **Un second facteur partout où il existe, et une clé d'accès quand le site la propose.** Tu ne te protèges pas d'un adversaire : tu sors de son modèle économique.
3. **De la longueur, pas des symboles.** Pour les rares mots de passe à retenir par cœur (celui du gestionnaire, celui de la session), prends une phrase de mots tirés au sort, sept mots si tu suis la CNIL.

Et arrête de regarder le tableau. C'est le réflexe que je défends [pour les licences de modèles](/journal/open-weight-ou-open-source/) : ne lis pas le chiffre affiché, lis les hypothèses qui le rendent vrai. Ici, elles ne sont presque jamais toutes réunies, et le tableau te fait travailler la variable qui décide le moins.

Les 6,9 millions de personnes touchées chez 23andMe n'avaient pas forcément un mot de passe faible. Quatorze mille d'entre elles en avaient un qu'elles avaient déjà utilisé ailleurs.

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Le DBIR 2027 de Verizon classe l'abus d'identifiants sous 20 % des vecteurs d'accès initial : 70 %.** Il était à 13 % dans l'édition 2026, avec la nouvelle méthode de classement.
2. **Le tableau 2027 de Hive Systems garde bcrypt à coût 10 comme hypothèse de stockage : 70 %.** C'est l'hypothèse des éditions 2025 et 2026.
3. **D'ici fin 2027, la CNIL publie au moins une sanction qui reproche explicitement un stockage de mots de passe non conforme (en clair ou avec une fonction de hachage inadaptée) : 75 %.** C'est un grief fréquent de ses décisions passées.

---

**Sources**

- Vitesses de la RTX 5090 (hashcat) : [Specops Software](https://specopssoft.com/blog/gpu-password-cracking-nvidia-amd/) ; [BleepingComputer](https://www.bleepingcomputer.com/news/security/is-a-30-000-gpu-good-at-password-cracking/) ; [forum hashcat](https://hashcat.net/forum/post-62406.html)
- Hive Systems, [*Are Your Passwords in the Green?*](https://www.hivesystems.com/password) (tableau 2026, 16 RTX 5090, bcrypt coût 10)
- Dinei Florêncio, Cormac Herley et Paul C. van Oorschot, [« An Administrator's Guide to Internet Password Research »](https://www.usenix.org/conference/lisa14/conference-program/presentation/florencio), USENIX LISA 2014.
- 23andMe : [HIPAA Journal](https://www.hipaajournal.com/6-9-million-23andme-users-affected-by-data-breach/) ; amende de l'ICO : [ico.org.uk](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/06/23andme-fined-for-failing-to-protect-uk-users-genetic-data) ; conclusions du Commissariat canadien : [priv.gc.ca](https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2025/pipeda-2025-001/)
- Verizon, [*2025 DBIR: Credential Stuffing Attack Research*](https://www.verizon.com/business/resources/articles/credential-stuffing-attacks-2025-dbir-research/) (Philippe Langlois) ; DBIR 2026 : [SecurityWeek](https://www.securityweek.com/verizon-dbir-2026-vulnerability-exploitation-overtakes-credential-theft-as-top-breach-vector/) ; [Help Net Security](https://helpnetsecurity.com/2026/05/20/verizon-2026-dbir-findings)
- NIST, [SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b/passwords) (juillet 2025).
- CNIL, [délibération n° 2022-100 du 21 juillet 2022](https://www.cnil.fr/sites/cnil/files/atoms/files/deliberation-2022-100-du-21-juillet-2022_recommandation-aux-mots-de-passe.pdf) (recommandation relative aux mots de passe).
- Juvénal, *Satires*, VI, 347-348, cité par John H. Clippinger dans *From Bitcoin to Burning Man and Beyond* (2014) ; Christian Morel, *Les Décisions absurdes* (2002).
- Calculs personnels (temps de recherche, entropies, budget d'essais par compte).
- Recherche personnelle du 4 décembre 2026 dans ma bibliothèque (environ 1 900 livres en texte).
