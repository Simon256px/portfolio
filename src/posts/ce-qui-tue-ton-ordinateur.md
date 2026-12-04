---
title: "Ton ordinateur ne meurt pas de vieillesse, il meurt du logiciel"
date: 2026-08-18
category: LOGICIEL LIBRE
excerpt: "Fabriquer un ordinateur portable émet 103 kg de CO2, bien plus que tout ce qu'il consommera ensuite. La décision écologique qui pèse le plus, c'est donc la date à laquelle tu le remplaces. Et cette date, le plus souvent, ce n'est pas le matériel qui la fixe : c'est la fin du support logiciel."
---

Selon l'ADEME, fabriquer un ordinateur de 2 kg mobilise **600 kg de matières premières** et émet **103 kg de CO2**, sur 156 kg pour tout son cycle de vie. Les deux tiers de l'empreinte sont donc payés avant le premier démarrage. L'électricité que la machine consommera ensuite, en France, pèse peu à côté.

J'en tire ici trois choses :

- **le levier principal est la durée de vie**, pas l'efficacité de l'usage ;
- **ce qui fixe cette durée est le plus souvent le logiciel**, pas l'usure ;
- **le droit européen commence à traiter la durée du support comme une obligation**, mais seulement pour les téléphones.

## Le modèle : la douve la plus courte

Le chimiste Justus von Liebig a formulé au XIXe siècle une loi pour les engrais, que le biologiste Alfred Lotka cite dans ses *Elements of Physical Biology* (1925) : « Der Ertrag (des Bodens) ist von dem im minimo in ihm enthaltenen Nährstoff abhängig », « le rendement du sol dépend de l'élément nutritif qui s'y trouve en plus petite quantité ». *In minimo*, « au plus bas » : ajouter de l'azote à un champ qui manque de phosphore ne sert à rien. On l'illustre souvent par un tonneau fait de douves de longueurs inégales : l'eau s'arrête à la plus courte.

Un ordinateur est un tonneau de ce genre. Sa durée de vie est fixée par la plus courte de ses douves :

| Douve | Ce qui la fait céder | Qui en décide |
|---|---|---|
| Batterie | les cycles de charge | le fabricant (conception), toi (usage) |
| Stockage et mémoire | la place, la lenteur | toi (on peut les changer sur beaucoup de machines) |
| Pièces détachées | leur disponibilité, leur prix | le fabricant |
| Support du système | la date de fin des mises à jour de sécurité | l'éditeur du système |
| Logiciels utiles | leur poids, qui augmente | les éditeurs d'applications et de sites |

Ce modèle sert ici parce qu'il pose la bonne question : non pas « ma machine est-elle vieille ? » mais **« quelle douve est la plus courte, et qui la tient ? »**. Il montre aussi qu'allonger une douve qui n'est pas la plus courte ne change rien : changer la batterie d'un portable que son système abandonne le mois suivant ne le prolonge pas.

Il s'arrête à deux endroits. D'abord, contrairement à un champ, une machine a des douves remplaçables : un SSD ou un système se changent, ce qui déplace la limite. Ensuite, l'envie de changer n'est pas une douve : beaucoup de machines partent en état de marche, parce qu'une neuve fait plus envie. Le modèle décrit ce qui *oblige* à remplacer, pas ce qui y *pousse*.

## Le calcul : étaler 103 kg

La fabrication est un coût fixe. Tu le paies à l'achat, puis tu l'étales sur les années pendant lesquelles tu gardes la machine. La question n'est donc pas « combien émet mon ordinateur » mais **« sur combien d'années j'étale 103 kg »** :

| Tu gardes ta machine | Fabrication par an | Écart avec 5 ans |
|---|---|---|
| 3 ans | 34,3 kg | +13,7 |
| 4 ans | 25,8 kg | +5,2 |
| 5 ans | 20,6 kg | référence |
| 6 ans | 17,2 kg | −3,4 |
| 8 ans | 12,9 kg | −7,7 |
| 10 ans | 10,3 kg | −10,3 |

**Passer de cinq à huit ans retire près de 40 % du poids annuel de la fabrication ; passer à dix ans le divise par deux.** Sur quinze ans d'informatique, renouveler tous les trois ans fait fabriquer cinq machines (515 kg), tous les cinq ans trois (309 kg), tous les huit ans l'équivalent de deux (193 kg). Le service rendu est le même.

Pour donner l'échelle : dans [l'article sur ce que consomme une IA locale](/journal/ce-que-consomme-vraiment-une-ia-locale/), cent requêtes par jour pendant un an pesaient **de 0,56 à 2 kg de CO2** en France, selon le modèle et la façon de mesurer. Garder sa machine huit ans au lieu de cinq économise 7,7 kg par an, soit **quatre à quatorze fois** ce budget. Une tour avec une grosse carte graphique pèse plus lourd à fabriquer qu'un portable de 2 kg, et l'écart grandit d'autant.

## Ce qui décide de la date de mort

Un portable de 2016 fonctionne encore. Son écran affiche, son clavier tape, son processeur fait tourner un navigateur. La douve qui cède, c'est le support.

Le **14 octobre 2025**, [Microsoft a arrêté le support de Windows 10](https://support.microsoft.com/fr-FR/Windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025). Windows 11 exige un module TPM 2.0 et un processeur récent, des conditions que des machines en parfait état ne remplissent pas. Le cabinet Canalys estimait, le 21 décembre 2023, que [240 millions de PC](https://www.clubic.com/actualite-585163-fin-de-windows-10-vers-une-explosion-des-dechets-electroniques.html), environ un cinquième du parc sous Windows 10, risquaient de finir à la décharge, soit 480 millions de kilos.

Microsoft a ensuite ouvert un programme de [mises à jour de sécurité prolongées](https://www.microsoft.com/fr-fr/windows/extended-security-updates) pour les particuliers : gratuit dans l'Espace économique européen à condition de se connecter avec un compte Microsoft, payant ou contre des points de fidélité ailleurs, jusqu'au **12 octobre 2027**. C'est un sursis de deux ans. Et il fait voir ce que tu possèdes vraiment. Les juristes médiévaux du XIIe siècle, rappelle David Graeber dans *Dette : 5 000 ans d'histoire*, découpaient la propriété en trois droits : *usus, fructus, abusus*, « l'usage, les fruits, la disposition », jusqu'à celui de détruire la chose. Sur un ordinateur, tu as gardé l'*abusus* : tu peux le jeter. L'*usus* sûr, celui qui passe par les correctifs de sécurité, dépend d'un calendrier que tu ne tiens pas.

### Mécanisme, pas complot

*Cui prodest ?*, « à qui cela profite-t-il ? ». La question vient vite : un éditeur qui vend aussi des licences et a des accords avec les fabricants gagne à ce que le parc se renouvelle. Guy Debord notait déjà, dans ses *Commentaires sur la société du spectacle* (1988), qu'il est difficile d'appliquer ce principe là où les intérêts sont bien cachés. Les auteurs des *Gardiens de la raison* (2020) placent le *cui prodest*, avec le finalisme, sur une « pente glissante » qui mène aux théories du complot.

Je m'en tiens donc à ce qui est documenté. En France, l'obsolescence programmée est un **délit depuis juillet 2015** : elle suppose une intention, et il faut la prouver. Aucun document public ne prouve que la fin de Windows 10 vise à remplir les poubelles. Ce qui est établi, c'est un **mécanisme** : un seul acteur fixe la date de fin d'une douve pour des centaines de millions de machines, et ses intérêts commerciaux ne le poussent pas à la repousser. Frédéric Bordage, dans *Sobriété numérique* (2019), décrit le second mécanisme, celui des **obésiciels** : des logiciels toujours plus lourds pour faire le même acte. Selon ses mesures, passer de Windows 98 et Office 97 à Windows 8 et Office 2013 a demandé 114 fois plus de mémoire vive pour saisir un texte ou écrire un mail. La douve « logiciels utiles » raccourcit sans que personne ait besoin de le décider.

### Ce que disent les statistiques, et ce qu'elles ne disent pas

En juin 2026, Statcounter a mesuré la part de Windows sur les ordinateurs de bureau sous 60 % dans le monde (environ 56,6 %), et celle de Linux autour de 4,4 %. La presse y a vu le signe d'un rejet de Windows 11. Mais le mois suivant, le même outil donnait Windows à 71 % ; en août, à 62,7 %, avec Linux à 8,9 %. Une série qui saute de quinze points en un mois ne mesure pas un parc qui bascule.

Statcounter compte **les visites sur les sites qui utilisent son traceur**, pas les machines installées. Ses chiffres disent qui navigue, avec quoi, ce mois-là. Ils suggèrent un mouvement vers Linux ; ils ne le mesurent pas.

## Trois échelles, trois façons de tenir la douve

**Toi.** Le tableau d'amortissement est entre tes mains : chaque année gagnée sur une machine qui marche retire plusieurs kilos par an, sans rien changer à l'usage.

**L'Union européenne.** Depuis le 20 juin 2025, [un règlement européen](https://www.entreprises.gouv.fr/la-dge/actualites/duree-de-vie-des-smartphones-et-tablettes-les-nouvelles-regles-en-vigueur) (2023/1670) impose à tout smartphone ou tablette vendu dans l'Union :

- **au moins cinq ans de mises à jour du système** après la fin de commercialisation du modèle ;
- **sept ans de pièces détachées**, livrées en 5 ou 10 jours ouvrés selon l'âge de l'appareil ;
- **une batterie qui garde 80 % de sa capacité après 800 cycles de charge**, et une option pour arrêter la charge à 80 % ;
- **l'accès aux informations de réparation pour les réparateurs professionnels enregistrés**, gratuitement ou contre des frais raisonnables ;
- une **étiquette** (règlement 2023/1669) qui affiche la classe énergétique, l'autonomie et l'endurance de la batterie, la résistance aux chutes, la réparabilité et la protection contre l'eau et la poussière.

C'est la loi de Liebig appliquée par le législateur : il a jugé que **les douves les plus courtes étaient le support logiciel, les pièces et la batterie**, pas la robustesse de la coque, et il les a allongées par la loi. Les ordinateurs ne sont pas concernés.

**La France.** Les ordinateurs portables restent couverts par [l'indice de réparabilité](https://www.ecologie.gouv.fr/politiques-publiques/indice-reparabilite), une note sur 10 affichée à la vente, qui tient compte de la documentation, du démontage, de la disponibilité et du prix des pièces. L'[indice de durabilité](https://www.inc-conso.fr/content/lindice-de-durabilite-des-appareils-evalues-entre-reparabilite-fiabilite-et-amelioration), plus complet (il ajoute la fiabilité et l'évolutivité logicielle), s'applique aux téléviseurs depuis janvier 2025 et aux lave-linge depuis avril 2025. Les smartphones en ont été retirés après un avis défavorable de la Commission européenne, qui y voyait un doublon avec son propre règlement. **Pour un portable, regarde donc l'indice de réparabilité : il te renseigne sur les pièces, pas sur la durée du support.**

**Le monde.** Les 240 millions de PC de Canalys sont une échelle que ni toi ni Bruxelles ne tenez : une date fixée par un éditeur américain s'applique d'un coup à un cinquième du parc mondial. Personne ne vote sur la longueur de cette douve.

## Le levier logiciel : changer qui tient le calendrier

Quand la douve la plus courte est le système, on peut changer de système plutôt que de machine.

Une version LTS d'Ubuntu reçoit [cinq ans de maintenance standard](https://ubuntu.com/about/release-cycle). L'abonnement [Ubuntu Pro](https://ubuntu.com/pro) est **gratuit pour un usage personnel sur cinq machines** et porte le support de sécurité à **dix ans** ; une option payante, Legacy, ajoute cinq ans de plus. Pour Ubuntu 26.04, sortie en avril 2026, cela donne mai 2031 en standard, mai 2036 avec Pro, mai 2041 avec Legacy. Et rien n'empêche de passer à la LTS suivante sur le même matériel, tant qu'il la fait tourner.

Cinq ans, c'est ce que le règlement européen impose désormais comme plancher aux téléphones. Les distributions Linux le font pour les ordinateurs sans y avoir été contraintes. C'est l'argument de [mon article sur Linux](/journal/pourquoi-preferer-linux-a-windows/), vu sous un autre angle : ici, il ne s'agit pas de publicité dans le menu Démarrer, mais du fait que **choisir un système, c'est choisir qui tient la date de fin de ta machine**.

Quand la machine est vraiment finie, le reconditionné reste loin devant le neuf. L'[étude de l'ADEME sur les smartphones](https://labo.societenumerique.gouv.fr/fr/articles/impact-environnemental-des-smartphones-quels-b%C3%A9n%C3%A9fices-du-reconditionnement-par-rapport-au-neuf/) (2022, mise à jour en décembre 2023) chiffre le gain de **77 à 91 % selon l'indicateur, 87 % sur le climat** : par année d'usage, environ 23 kg de gaz à effet de serre et 82 kg de matières premières évités.

## À quoi ressemblerait la réussite

Dans le modèle de Liebig, la réussite a une forme précise : **que la douve la plus courte redevienne le matériel lui-même**. Concrètement :

- le support de sécurité du système dure au moins aussi longtemps que la machine peut fonctionner, ce que les LTS de Linux offrent déjà et ce que le règlement européen impose aux téléphones ;
- les pièces et la batterie se trouvent et se changent pendant cette durée, ce que l'indice de réparabilité commence à afficher ;
- une machine achetée aujourd'hui est gardée huit à dix ans, ce qui ramène sa fabrication à 10 à 13 kg par an.

On s'en approchera quand une obligation de durée minimale de support logiciel, comme celle des téléphones, s'appliquera aussi aux ordinateurs. Aucun texte en ce sens n'est en vigueur aujourd'hui.

## Points faibles : ce que ce calcul ne dit pas

**L'amortissement linéaire est une simplification.** Diviser 103 kg par le nombre d'années suppose que la machine rend le même service la dernière année que la première. Ce n'est pas vrai : elle ralentit, sa batterie s'use. Le calcul donne la direction et l'ordre de grandeur, pas une valeur exacte.

**Le chiffre de l'ADEME est une moyenne.** Il vaut pour un ordinateur de 2 kg ; une tour, un écran séparé ou une grosse carte graphique pèsent davantage.

**Les 240 millions de PC sont une projection.** Elle date de 2023 et supposait qu'une machine incompatible avec Windows 11 finirait jetée. Le sursis jusqu'en 2027 et le passage d'une partie du parc à Linux ont déjà affaibli l'hypothèse. Je la cite parce qu'elle donne l'échelle, pas parce qu'elle s'est vérifiée.

**L'étude sur le reconditionné porte sur des smartphones.** L'étendre aux ordinateurs est raisonnable, mais reste une extrapolation. Et elle mesure un gain *par année d'usage* : un appareil reconditionné jeté au bout d'un an n'économise presque rien.

**L'effet rebond existe.** Un matériel moins cher peut pousser à en acheter plus : un deuxième portable « pour le salon », un téléphone reconditionné en plus du neuf. C'est le mécanisme décrit dans [l'article sur le jour du dépassement](/journal/jour-du-depassement-mix-electrique/) : le gain par unité se fait manger par le nombre d'unités. Allonger la durée de vie ne réduit ton empreinte que si ton parc ne grossit pas en même temps.

## Ce qu'il faut en retenir

**La décision écologique la plus lourde que tu prennes en informatique, c'est la date à laquelle tu remplaces ta machine.** Devant une machine qui t'agace, cherche la douve la plus courte :

1. **Si c'est le stockage ou la mémoire, change la pièce, pas la machine.** Un SSD et de la mémoire coûtent une fraction d'un portable neuf ; je détaille la marche à suivre dans [cinq ans de plus pour ton PC](/journal/cinq-ans-de-plus-pour-ton-pc/).
2. **Si c'est le système, change de système.** C'est exactement le cas des machines laissées par Windows 10.
3. **Si c'est vraiment le matériel, achète reconditionné et garde-le longtemps.** Les deux conditions comptent ; la seconde plus que la première.

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Microsoft n'ouvre pas de nouvelle année gratuite de mises à jour de sécurité de Windows 10 pour les particuliers après le 12 octobre 2027 : 75 %.** Le programme a déjà été repoussé une fois, sous pression ; une deuxième fois est possible, mais Microsoft n'a rien annoncé au-delà.
2. **La part de Linux sur les ordinateurs de bureau dans le monde, selon Statcounter, dépasse 5 % en décembre 2027 : 55 %.** Le mouvement existe, mais la série est trop instable pour en être sûr.
3. **Un texte européen ou français impose une durée minimale de mises à jour logicielles aux ordinateurs portables avant le 31 décembre 2027 : 15 %.** Rien n'est en cours d'adoption à ma connaissance.

---

**Sources**

- ADEME, *La face cachée du numérique. Les clés pour agir* (brochure, 2021).
- Alfred Lotka, *Elements of Physical Biology* (1925), chapitre sur les facteurs limitants, citant Justus von Liebig, *Die Chemie in ihrer Anwendung auf Agricultur und Physiologie*.
- Microsoft, fin du support de Windows 10 : [support.microsoft.com](https://support.microsoft.com/fr-FR/Windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025) ; mises à jour de sécurité prolongées : [microsoft.com](https://www.microsoft.com/fr-fr/windows/extended-security-updates)
- Canalys, estimation du 21 décembre 2023, rapportée par [Clubic](https://www.clubic.com/actualite-585163-fin-de-windows-10-vers-une-explosion-des-dechets-electroniques.html)
- Statcounter, parts des systèmes d'exploitation sur ordinateur de bureau, monde : [gs.statcounter.com](https://gs.statcounter.com/os-market-share/desktop/worldwide/) ; lecture de juin 2026 rapportée par [Developpez.com](https://windows.developpez.com/actu/384938/Windows-passe-sous-60-pourcent-de-parts-de-marche-mondiale-selon-Statcounter-qui-indique-que-Linux-a-atteint-4-39-pourcent-l-une-de-ses-meilleures-performances-dans-un-contexte-de-rejet-massif-de-Windows-11/)
- Direction générale des entreprises, règlements (UE) 2023/1670 et 2023/1669, 23 juin 2025 : [entreprises.gouv.fr](https://www.entreprises.gouv.fr/la-dge/actualites/duree-de-vie-des-smartphones-et-tablettes-les-nouvelles-regles-en-vigueur)
- Ministère de la Transition écologique, indice de réparabilité : [ecologie.gouv.fr](https://www.ecologie.gouv.fr/politiques-publiques/indice-reparabilite)
- Institut national de la consommation, indice de durabilité : [inc-conso.fr](https://www.inc-conso.fr/content/lindice-de-durabilite-des-appareils-evalues-entre-reparabilite-fiabilite-et-amelioration)
- Canonical, cycle de vie d'Ubuntu : [ubuntu.com/about/release-cycle](https://ubuntu.com/about/release-cycle) ; Ubuntu Pro : [ubuntu.com/pro](https://ubuntu.com/pro)
- ADEME, étude sur le reconditionnement des smartphones, résumée par le [Labo Société Numérique](https://labo.societenumerique.gouv.fr/fr/articles/impact-environnemental-des-smartphones-quels-b%C3%A9n%C3%A9fices-du-reconditionnement-par-rapport-au-neuf/)
- Frédéric Bordage, *Sobriété numérique* (Buchet-Chastel, 2019), sur les obésiciels et l'obsolescence programmée.
- David Graeber, *Dette : 5 000 ans d'histoire* (Les liens qui libèrent, 2013), pour *usus, fructus, abusus*.
- Guy Debord, *Commentaires sur la société du spectacle* (1988), pour *Cui prodest ?*
- Stéphane Foucart, Stéphane Horel, Sylvain Laurens, *Les Gardiens de la raison* (La Découverte, 2020).
