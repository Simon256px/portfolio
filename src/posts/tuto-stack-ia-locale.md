---
title: "Tuto : monter sa stack IA locale pour remplacer ses abonnements"
date: 2026-08-09
category: TUTO
excerpt: "Ollama, Open WebUI, Hugging Face et ComfyUI : quatre briques gratuites, installables en un quart d'heure. Mesures faites sur ma machine, une loi simple pour prévoir la vitesse de n'importe quel modèle, et le vrai calcul : ce que le local remplace, ce qu'il ne remplace pas, et quand il est rentable."
---

En juin 2024, pendant l'entretien de Thinkerview avec Guillaume Pitron (mis en ligne le 12 juin 2024, vers 34 minutes), un spectateur pose une question que tout le monde se posait : on peut désormais faire tourner des IA sur du matériel personnel, une carte graphique de 12 Go à 300 € donne de bons résultats ; va-t-on acheter son propre matériel plutôt que tout centraliser dans des data centers ? Pitron répond honnêtement qu'il ne sait pas, tout en jugeant « logique » qu'on acquière davantage ces technologies « à notre titre personnel ».

Ce tuto répond à cette question avec des mesures. Deux abonnements IA, c'est aujourd'hui environ 45 € par mois en France (ChatGPT Plus à 22,99 €, Claude Pro autour de 22 €), soit à peu près **540 € par an**. La promesse de l'IA locale est de ramener ce montant près de zéro.

La conclusion d'abord : **une stack locale remplace une grande partie de tes abonnements, pas la totalité, et elle n'est rentable que si tu as déjà la carte graphique.** Le reste de l'article montre où passe la frontière, chiffres à l'appui.

## Le modèle : faire ou acheter

En 1937, l'économiste Ronald Coase pose une question qui semble naïve : pourquoi les entreprises existent-elles, au lieu que chacun achète tout au marché ? Sa réponse, résumée par Chris Anderson dans *Makers* : les entreprises existent pour réduire les **coûts de transaction**, c'est-à-dire « le temps, les tracas, la confusion, les erreurs ». On fait soi-même ce qui coûterait plus cher à acheter, une fois ces coûts comptés.

Ton choix entre abonnement et IA locale est exactement ce choix, à l'échelle d'une personne. **L'abonnement, c'est acheter** : tu paies un prix fixe, et tu acceptes les conditions du vendeur, qui peut les changer quand il veut (je l'ai raconté dans l'[article sur OpenCode](/journal/veille-opencode/)). **La stack locale, c'est faire** : tu paies le matériel, l'électricité et tes heures de maintenance, et en échange tu fixes toi-même les règles.

Ce modèle sert ici parce qu'il oblige à compter **tous** les coûts des deux côtés, et pas seulement le prix affiché. Il cesse de s'appliquer à un endroit précis : la confidentialité. Coase compare des coûts ; or pour un contrat client, un dossier médical ou du code sous accord de confidentialité, la question « mes données peuvent-elles sortir ? » ne se règle pas avec un prix. C'est une contrainte, décidée avant tout calcul. Si la réponse est non, tu fais en local, quel que soit le coût.

## Qui fait quoi

Les quatre outils sont complémentaires, pas concurrents.

| Outil | Rôle | Licence |
|---|---|---|
| **Ollama** | Le moteur : il télécharge les modèles et les fait tourner. | MIT |
| **Open WebUI** | L'interface : un ChatGPT auto-hébergé, dans ton navigateur. | BSD-3 avec une clause de marque depuis 2025 |
| **Hugging Face** | Le catalogue : les modèles, leurs variantes et leurs licences. | (plateforme) |
| **ComfyUI** | L'atelier images, en nœuds. | GPL-3.0 |

Ollama fait tourner, Open WebUI rend utilisable, Hugging Face fournit, ComfyUI dessine.

## Installation : un quart d'heure

**1. Le moteur.** Ollama s'installe comme un logiciel normal sur Windows, macOS et Linux. Un modèle se récupère en une ligne :

```
ollama pull gpt-oss:20b
ollama run gpt-oss:20b
```

Tu as un assistant dans ton terminal. Ollama expose au passage une **API compatible OpenAI sur `localhost:11434`** : c'est elle qui permet de brancher tout le reste.

Ollama sait aussi tirer un modèle directement depuis Hugging Face, sans passer par sa propre bibliothèque : `ollama run hf.co/<auteur>/<dépôt>:<quantification>`. C'est ainsi que tu récupères une variante précise d'un modèle.

**2. L'interface.** Open WebUI se lance en une commande Docker :

```
docker run -d -p 3000:8080 \
  --add-host=host.docker.internal:host-gateway \
  -v open-webui:/app/backend/data \
  --name open-webui --restart always \
  ghcr.io/open-webui/open-webui:main
```

Tu ouvres `http://localhost:3000`, tu crées ton compte, tes modèles apparaissent. Si rien ne se connecte, règle `OLLAMA_BASE_URL` sur `http://host.docker.internal:11434`.

Fais tourner **Ollama nativement, pas dans Docker**, surtout sur Mac : Docker n'a pas accès au GPU Apple (Metal), et le modèle tourne alors sur le processeur, plusieurs fois plus lentement.

Un mot sur la licence d'Open WebUI : depuis la version 0.6.6 (2025), elle interdit de retirer ou de masquer la marque « Open WebUI », sauf exceptions pour les petits déploiements. Pour ton usage personnel, ça ne change rien. Pour livrer l'interface à un client sous ton nom, lis la licence d'abord. Plusieurs distributions Linux, dont Nixpkgs, la classent désormais comme non libre.

**3. Les images.** ComfyUI se récupère sur [comfy.org](https://comfy.org/). L'application de bureau existe pour Windows, macOS (puces Apple) et Linux, en paquet .deb ou AppImage. Au premier lancement, prends un modèle dans les *Templates* : ComfyUI télécharge ce qui lui manque. Quand tu ouvres le workflow de quelqu'un d'autre, le ComfyUI Manager propose d'installer les nœuds absents.

## Mesuré chez moi : une loi pour prévoir la vitesse

Le 4 décembre 2026, j'ai mesuré cinq modèles sur ma machine : une RTX 4070 Ti SUPER (16 Go de mémoire vidéo) avec Ollama, la même consigne (environ 300 mots sur les pompes à chaleur), 400 jetons générés, trois essais par modèle. J'ai relevé la vitesse d'écriture et la puissance consommée par la carte pendant la génération.

Avant de regarder les résultats, une loi simple permet de les prévoir. Pour écrire chaque jeton, un modèle « dense » doit relire **tous ses poids** dans la mémoire de la carte. La vitesse est donc plafonnée par la bande passante mémoire divisée par la taille du modèle. Ma carte lit 672 Go par seconde ; un modèle de 6,6 Go ne peut donc pas dépasser environ 102 jetons par seconde.

| Modèle | Taille | Plafond prévu | Mesuré | Part du plafond | Puissance de la carte | Énergie pour 1 000 jetons |
|---|---|---|---|---|---|---|
| gemma3:1b | 1,0 Go | 672 jetons/s | 300 jetons/s | 45 % | 155 W | 0,14 Wh |
| qwen3.5:9b | 6,6 Go | 102 jetons/s | 89 jetons/s | 87 % | 245 W | 0,77 Wh |
| gemma4:12b | 7,6 Go | 88 jetons/s | 66 jetons/s | 75 % | 260 W | 1,09 Wh |
| ministral-3:14b | 9,1 Go | 74 jetons/s | 66 jetons/s | 89 % | 270 W | 1,14 Wh |
| gpt-oss:20b | 13 Go | 52 jetons/s | 129 jetons/s | 248 % | 230 W | 0,48 Wh |

Les trois essais d'un même modèle diffèrent de moins de 4 %.

**La loi tient pour les modèles denses de taille moyenne** : ils atteignent 75 à 89 % de leur plafond. Elle cesse de s'appliquer à deux endroits, et ils sont instructifs.

- **Les très petits modèles** n'atteignent que 45 % du plafond : à cette taille, ce n'est plus la mémoire qui freine, ce sont les frais fixes du logiciel à chaque jeton.
- **gpt-oss:20b dépasse son « plafond » de deux fois et demie.** Ce n'est pas une erreur de mesure : c'est un modèle à « mélange d'experts ». Sur ses 21 milliards de paramètres, il n'en active qu'environ 3,6 milliards par jeton, et ne relit donc qu'une petite partie de ses poids. C'est pour ça qu'il est à la fois le plus gros et le plus rapide des modèles utiles du tableau, et le moins gourmand en énergie.

La loi te sert à prévoir sans rien installer : cherche la bande passante de ta machine (un Mac M2 Pro est à 200 Go/s), divise par la taille du modèle, et tu sais que tu obtiendras au mieux ce chiffre, en pratique 75 à 90 % de ce chiffre pour un modèle dense. Elle dit aussi pourquoi **un modèle qui déborde de la mémoire vidéo s'effondre** : la partie qui n'y tient pas est lue dans la mémoire vive, plusieurs fois plus lente.

## Choisir son modèle : tout dépend de la mémoire

C'est la seule décision technique qui compte vraiment. La quantification (Q4 par défaut chez Ollama) compresse le modèle avec une perte faible : un modèle de 7 à 8 milliards de paramètres tient alors dans 4 à 5 Go.

| Mémoire disponible | Ce qui tourne confortablement |
|---|---|
| 8 Go | Modèles 7-9B : reformulation, résumé, conversation courante |
| 16 Go | `gpt-oss:20b`, modèles 12-14B : le meilleur rapport qualité/accessibilité (mesuré ci-dessus) |
| 24 Go | Qwen3.6-27B en Q4, sorti en avril 2026 |
| 48 Go et plus | Modèles de 70B et gros mélanges d'experts |

Pour les images, même logique : Stable Diffusion 1.5 tourne avec 4 Go, SDXL demande 6 à 8 Go, FLUX.1 [dev] 10 à 12 Go dans ses versions compressées. **FLUX.2 [klein] 4B**, sorti par Black Forest Labs en janvier 2026, est le bon compromis : un seul modèle pour générer et retoucher, environ 13 Go de mémoire vidéo selon son éditeur, et une licence **Apache 2.0** qui autorise l'usage commercial. Attention, son grand frère de 9 milliards de paramètres est sous licence **non commerciale** : même nom, règles différentes.

La **vidéo** est devenue possible en local, mais reste réservée aux grosses cartes. Les poids de LTX-2 sont ouverts depuis janvier 2026 ; son éditeur indique un minimum officiel de 32 Go de mémoire vidéo, et Nvidia annonce environ 25 secondes pour 4 secondes de clip en 720p sur une RTX 5090. Sur 24 Go, la communauté y arrive en compressant fortement le modèle ; sur 16 Go, compte plutôt sur des modèles vidéo plus petits.

Hugging Face intervient ici : c'est là que tu trouves les poids, les variantes quantifiées et surtout **les licences**. *Caveat emptor*, « c'est à l'acheteur de faire attention », rappelle Joseph Stiglitz dans *Le Prix de l'inégalité* : la maxime vaut pour un modèle gratuit. Lis sa fiche **avant** de livrer quoi que ce soit à un client.

## Trois échelles pour une même requête

**Ma machine.** Une réponse de 500 jetons avec gpt-oss:20b consomme environ 0,24 Wh côté carte graphique (0,48 Wh pour 1 000 jetons, mesuré). Au tarif réglementé d'EDF (20,01 centimes le kWh en option Base depuis le 1er août 2026), 50 réponses par jour pendant un an coûtent moins d'un euro d'électricité pour la carte. Même en doublant pour le reste du PC, l'électricité est négligeable face à 540 € d'abonnements. **Le coût du local, ce n'est pas le courant, c'est le matériel.**

**Le data center.** Google a publié en août 2025 l'énergie d'une requête texte médiane à Gemini : 0,24 Wh en comptant tout (machines au repos, refroidissement, processeurs), et 0,10 Wh pour les seules puces de calcul. Sur un périmètre comparable au mien (les puces seules), le data center fait donc environ deux fois et demie mieux par réponse, avec un modèle plus gros. C'est l'effet de la mutualisation : une puce partagée entre des milliers d'utilisateurs ne reste presque jamais inoccupée. Deux réserves : c'est un chiffre publié par Google sur ses propres services, et une médiane dont on ne connaît pas la longueur de réponse.

**Le marché des composants.** C'est l'échelle qui a changé la donne en 2026. Les data centers achètent massivement la même mémoire que celle de nos cartes graphiques ; la pénurie de mémoire qui en résulte a fait monter les prix des cartes, d'abord celles de 16 Go et plus. En octobre et novembre 2026, la médiane des prix demandés pour une RTX 3090 d'occasion (24 Go) en France tournait entre 1 200 et 1 500 € selon les relevés de Flipdeal et d'OKAZ. La carte à 300 € de la question posée à Pitron appartient à une autre époque. Il n'y a là aucun plan contre l'IA personnelle, seulement un **mécanisme** : la centralisation fait monter le prix de la décentralisation, parce que les deux puisent dans le même stock de puces.

## Le calcul : quand le local est-il rentable ?

Reprenons Coase, avec les vrais chiffres de fin 2026.

- **Tu as déjà une carte de 16 Go ou plus** (pour jouer, monter des vidéos) : le coût de « faire » est presque nul. Électricité négligeable, quelques heures de maintenance par trimestre (mises à jour, modèles à retélécharger, workflows qui cassent). **Le local est rentable dès le premier mois.**
- **Tu dois acheter la carte** : en recommandation hybride (on garde un abonnement, voir plus bas), tu économises environ 23 € par mois, soit 276 € par an. Une RTX 3090 d'occasion à 1 200-1 500 € s'amortit alors en **quatre à cinq ans et demi**. Même en supprimant les deux abonnements, il faut plus de deux ans. **Acheter une carte pour économiser des abonnements n'est pas rentable aujourd'hui.**
- **Tes données ne doivent pas sortir** : le calcul ne s'applique pas. C'est la limite du modèle de Coase vue plus haut.

## Points forts

- **Le coût marginal est nul.** Une fois le modèle sur le disque, tu génères autant que tu veux : plus de crédits, plus de quotas.
- **Rien ne sort de la machine.** Pour du contrat, du dossier client, du code propriétaire ou des données médicales, c'est la seule réponse sérieuse ; j'en parlais aussi à propos de [Linux et de la souveraineté](/journal/pourquoi-preferer-linux-a-windows/).
- **Ça marche hors ligne.** Seul le téléchargement initial demande une connexion.
- **Le RAG est intégré.** Open WebUI découpe et indexe tes PDF, Word ou Markdown dans une collection interrogeable, en local.
- **C'est interopérable.** L'API compatible OpenAI d'Ollama se branche sur à peu près tout, y compris [OpenCode](https://opencode.ai/fr).
- **Les règles ne changent pas sans toi.** Un modèle téléchargé sous licence MIT ou Apache 2.0 le reste ; personne ne peut te le retirer.

## Points faibles

- **L'écart de qualité existe encore, mais il s'est resserré.** Selon les chiffres publiés par Qwen, Qwen3.6-27B obtient 77,2 % sur le test de programmation SWE-bench Verified, contre 80,9 % pour Claude Opus 4.5. Ce sont des chiffres de l'éditeur, et ce modèle demande une carte de 24 Go ; sur 16 Go, tu es dans la gamme des modèles de 12 à 20 milliards de paramètres, nettement en dessous des meilleurs modèles en ligne pour le raisonnement long.
- **Le « gratuit » commence par un achat**, et cet achat a beaucoup renchéri en 2026 (voir le calcul).
- **Le data center est plus efficace par réponse.** L'argument écologique du local n'est pas automatique : il tient surtout si la machine existe déjà et sert à autre chose.
- **La maintenance est un coût caché.** Mises à jour, images Docker, modèles à retélécharger, workflows qui cassent : compte quelques heures par trimestre.
- **Les licences sont un piège**, y compris au sein d'une même famille de modèles (FLUX.2 [klein] 4B contre 9B) et pour l'interface elle-même (Open WebUI).

## Alors, ça remplace les abonnements ?

La réponse dépend de l'usage :

- **La génération d'images : oui.** C'est là que le local l'emporte le plus nettement : coût par image nul, contrôle total, et une licence commerciale réelle avec FLUX.2 [klein] 4B.
- **La conversation quotidienne : oui, en grande partie.** Reformuler, résumer, traduire, interroger tes propres documents : gpt-oss:20b sur une carte de 16 Go le fait, à plus de 120 jetons par seconde.
- **Le raisonnement long et les gros projets de code : pas encore sur une carte de 16 Go.** C'est le dernier bastion des abonnements.

Ma recommandation est donc **hybride** : la stack locale pour le volume, un seul abonnement pour les cas difficiles. C'est aussi mon cas : j'utilise au quotidien un agent de code payant. Tu passes de deux ou trois abonnements à un, et tu récupères la maîtrise de tes données. Mais si tu n'as pas déjà la carte, n'en achète pas une pour ça en ce moment.

Commence petit : installe Ollama, lance `ollama run gpt-oss:20b`, et teste sur ton vrai cas d'usage. *Festina lente*, « hâte-toi lentement », disait l'empereur Auguste selon le *Petit Robert* : un modèle, une semaine d'usage réel, puis tu décides.

## Trois tests pour plus tard

Je note trois prévisions, à relire fin 2027 :

1. **Ollama est toujours sous licence MIT au 31 décembre 2027 : 90 %.** Le changement de licence d'Open WebUI montre que le risque existe, mais Ollama n'a aucun intérêt à fâcher l'écosystème qui le distribue.
2. **La médiane des prix demandés pour une RTX 3090 d'occasion en France (relevé OKAZ) est sous 1 000 € au 31 décembre 2027 : 30 %.** La pénurie de mémoire vient de la demande des data centers, qui ne faiblit pas.
3. **ChatGPT Plus coûte toujours 22,99 € par mois ou plus en France au 31 décembre 2027 : 85 %.** Les modèles locaux progressent, mais le prix de ChatGPT Plus n'a pas bougé depuis son lancement en 2023 (20 $ hors taxes).

---

**Sources**

- Thinkerview, entretien avec Guillaume Pitron, mis en ligne le 12 juin 2024, question d'un spectateur vers 34 min 30 : [youtube.com](https://www.youtube.com/watch?v=qiJXoAzAKpo&t=2070s)
- Chris Anderson, *Makers* (2012), chapitre 9, p. 143-144, sur Ronald Coase, « The Nature of the Firm » (1937).
- Mesures personnelles du 4 décembre 2026 : RTX 4070 Ti SUPER 16 Go, Ollama, API `/api/generate` (vitesse), `nvidia-smi` (puissance de la carte seule), trois essais par modèle.
- Google, « Measuring the environmental impact of AI inference », août 2025 : [cloud.google.com](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)
- EDF, prix du kWh au tarif Bleu au 1er août 2026 : [particulier.edf.fr](https://particulier.edf.fr/fr/accueil/guide-energie/electricite/prix-kwh-electricite.html)
- Prix des RTX 3090 d'occasion en France, octobre et novembre 2026 : [Flipdeal](https://flipdeal.fr/prix/carte-graphique/rtx-3090), [OKAZ](https://www.okaz-ia.fr/prix/rtx-3090)
- Prix des abonnements en France : JeChange, octobre 2026 (ChatGPT) : [jechange.fr](https://www.jechange.fr/telecom/mobile/news/chatgpt-23-euros-sans-pub-ia-plus-chere-que-forfait-mobile) ; Claude Pro : 20 $ hors taxes, montant en euros variable selon le change.
- Licence d'Open WebUI : [docs.openwebui.com/license](https://docs.openwebui.com/license/)
- ComfyUI Desktop pour Linux : [docs.comfy.org](https://docs.comfy.org/installation/desktop/linux)
- Black Forest Labs, FLUX.2 [klein] : [bfl.ai](https://bfl.ai/blog/flux2-klein-towards-interactive-visual-intelligence) et [fiche Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)
- Qwen3.6-27B : [fiche Hugging Face](https://huggingface.co/Qwen/Qwen3.6-27B)
- LTX-2 : [ltx.io](https://ltx.io/model/model-blog/run-video-generation-model-locally) et [guide Nvidia](https://www.nvidia.com/en-gb/geforce/news/rtx-ai-video-generation-guide)
- Joseph Stiglitz, *Le Prix de l'inégalité* (trad. fr.), sur *caveat emptor* ; *Le Petit Robert de la langue française* (2022), sur *festina lente*.
