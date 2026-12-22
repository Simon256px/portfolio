---
title: "Tuto : monter sa stack IA locale pour remplacer ses abonnements"
date: 2026-08-09
category: TUTO
excerpt: "Ollama, Open WebUI, Hugging Face et ComfyUI installés en un quart d'heure. Mesures réelles sur RTX 4070 Ti SUPER, loi simple de bande passante, et désillusion utile : ce que l'IA locale remplace vraiment — et ce pour quoi le cloud reste imbattable."
---

Deux abonnements d'IA grand public en France coûtent aujourd'hui autour de **45 € par mois** (ChatGPT Plus à **22,99 € TTC**, plus un second abonnement concurrent autour de 22 €), soit environ **540 € par an**.

La promesse des tutos YouTube sur l'IA locale est toujours la même : « Installe Ollama, résilie tes abonnements, reprends ta liberté. » C'est à moitié vrai — et l'autre moitié fait perdre beaucoup d'argent et de temps à ceux qui achètent une carte graphique sur un malentendu.

Voici le tuto complet pour monter une stack IA locale propre en quinze minutes, suivi de la **désillusion utile** : mes mesures réelles, ce que le local remplace vraiment au quotidien, et les tâches précises pour lesquelles tu continueras à payer le cloud.

## Les quatre briques (et leurs vraies licences fin 2026)

Inutile d'empiler vingt outils. Quatre briques suffisent :

| Outil | Rôle concret | Licence (fin 2026) |
|---|---|---|
| **Ollama** | Le moteur : télécharge les modèles et les exécute sur ton GPU/CPU | **MIT** (moteur local) |
| **Open WebUI** | L'interface : un chat web dans ton navigateur (historique, PDF, recherche) | **BSD-3 avec clause de marque** (depuis v0.6.6, 2025) |
| **Hugging Face** | Le catalogue mondial des modèles, quantifications GGUF et licences | Plateforme (licences par modèle) |
| **ComfyUI** | L'atelier images, vidéo et audio en graphe de nœuds | **GPL-3.0** |

En une phrase : **Ollama exécute, Open WebUI rend utilisable, Hugging Face fournit, ComfyUI génère les médias.**

Un détail de fin 2026 montre pourquoi la différence entre moteur local et service hébergé compte vraiment : le **9 novembre 2026**, Ollama a supprimé l'offre gratuite de son service *Ollama Cloud* pour la passer au paiement à l'usage. Tous ceux qui dépendaient du cloud d'Ollama ont vu la porte se fermer ; ceux qui font tourner le binaire Ollama en local sous licence MIT n'ont rien senti. De même, surveille la distinction entre *open weight* et vrai logiciel libre : je l'ai détaillée dans [Open weight ou open source](/journal/open-weight-ou-open-source/).

## Installation pas à pas (15 minutes)

### 1. Installer le moteur (Ollama)

Installe Ollama nativement depuis `ollama.com` (Windows, macOS ou Linux). Sur macOS, ne mets **jamais** Ollama dans Docker : Docker n'a pas accès à l'accélération GPU Apple (Metal), ce qui divise la vitesse par cinq à dix.

Une fois installé, ouvre un terminal et lance un premier modèle polyvalent de 9 milliards de paramètres :

```bash
ollama pull qwen3.5:9b
ollama run qwen3.5:9b
```

Si tu veux charger une quantification GGUF précise directement depuis **Hugging Face** sans attendre qu'elle apparaisse dans la bibliothèque officielle d'Ollama :

```bash
ollama run hf.co/<auteur>/<depot>:<quantification>
```

### 2. Ajouter une vraie interface de chat (Open WebUI)

Le terminal suffit pour tester, pas pour travailler sur des documents ou relire ton historique. Avec Docker installé, lance Open WebUI en une commande :

```bash
docker run -d -p 3000:8080 \
  --add-host=host.docker.internal:host-gateway \
  -v open-webui:/app/backend/data \
  --name open-webui \
  --restart always \
  ghcr.io/open-webui/open-webui:main
```

Ouvre ensuite `http://localhost:3000` et crée ton compte local (aucune donnée ne quitte ta machine). Tes modèles Ollama apparaissent automatiquement. Si Open WebUI ne voit pas Ollama sur Linux, ajoute `-e OLLAMA_BASE_URL=http://host.docker.internal:11434`.

### 3. Ajouter l'atelier images et audio (ComfyUI)

Pour générer des images ou de la musique en local, installe **ComfyUI** (archive portable sous Windows ou dépôt GitHub sous Linux/macOS) et télécharge les poids sur Hugging Face. L'interface en graphe de nœuds paraît intimidante le premier soir, mais elle te donne un contrôle reproductible sur chaque étape (modèle, échantillonneur, résolution, graine aléatoire).

## Dimensionner ta VRAM : la loi physique qui évite les déceptions

Avant de télécharger un modèle de 70 milliards de paramètres, retiens deux règles matérielles :

1. **Si le modèle ne tient pas entièrement dans ta VRAM (mémoire vidéo), la vitesse s'effondre.** Dès qu'Ollama déborde sur la RAM système, tu passes de 70 jetons/seconde à 4 ou 8 jetons/seconde. En quantification 4 bits (Q4), compte environ **0,6 à 0,75 Go de VRAM par milliard de paramètres** plus 1 à 2 Go pour le contexte :
   - **8 Go de VRAM** : modèles 7B à 9B confortables.
   - **12 à 16 Go de VRAM** : modèles 9B à 14B rapides, ou un 20B *Mixture of Experts* (MoE).
   - **24 Go de VRAM** (RTX 3090/4090 ou Mac 32–36 Go unifiés) : modèles 24B à 32B solides.
2. **La vitesse de génération est dictée par la bande passante mémoire de ton GPU**, pas par sa puissance brute de calcul. À chaque jeton généré, le GPU doit relire presque tout le modèle en VRAM. D'où la loi approchée :

> **Vitesse maximale théorique (jetons/s) ≈ Bande passante VRAM (Go/s) ÷ Taille du modèle (Go)**

## Mesures réelles sur RTX 4070 Ti SUPER (16 Go, 672 Go/s)

Le **4 décembre 2026**, j'ai chronométré cinq modèles sous Ollama sur ma machine (RTX 4070 Ti SUPER, 16 Go de VRAM, bande passante de **672 Go/s**), avec une consigne identique (~300 mots sur les pompes à chaleur, 400 jetons générés, trois essais par modèle, dispersion < 4 %) et relevé de puissance via `nvidia-smi` :

| Modèle | Taille en VRAM | Plafond théorique | Vitesse mesurée | Part du plafond | Puissance GPU | Énergie / 1 000 jetons |
|---|---|---|---|---|---|---|
| `gemma3:1b` | 1,0 Go | 672 jetons/s | **300 jetons/s** | 45 % | 155 W | 0,14 Wh |
| `qwen3.5:9b` | 6,6 Go | 102 jetons/s | **89 jetons/s** | 87 % | 245 W | 0,77 Wh |
| `gemma4:12b` | 7,6 Go | 88 jetons/s | **66 jetons/s** | 75 % | 260 W | 1,09 Wh |
| `ministral-3:14b` | 9,1 Go | 74 jetons/s | **66 jetons/s** | 89 % | 270 W | 1,14 Wh |
| `gpt-oss:20b` (MoE) | 13,0 Go | 52 jetons/s | **129 jetons/s** | 248 % | 230 W | 0,48 Wh |

La loi tient à merveille sur les modèles denses (75 à 89 % du plafond théorique). Et les deux exceptions donnent deux règles pratiques immédiates :
- **Un tout petit modèle (`gemma3:1b`)** ne sature plus la bande passante : il est limité par la latence de lancement des noyaux GPU.
- **Un modèle *Mixture of Experts* (`gpt-oss:20b`)** crève le plafond théorique (248 %) parce qu'il n'active qu'une fraction de ses paramètres à chaque jeton : il tourne plus vite et consomme moins par millier de jetons qu'un modèle dense de 12B ou 14B.

Pour le bilan énergétique complet (et la comparaison avec un datacenter), je renvoie à [Ce que consomme vraiment une IA locale](/journal/ce-que-consomme-vraiment-une-ia-locale/).

## La désillusion utile : ce que le local remplace — et ce qu'il ne remplace pas

C'est ici qu'il faut être honnête. *Timeo Danaos et dona ferentes* — « Je crains les Grecs, même quand ils apportent des présents » (Virgile, *Énéide*, II, 49) : l'abonnement cloud « simple et magique » crée une dépendance, mais croire que ton GPU à 16 Go remplace un modèle frontière de 500 milliards de paramètres est une illusion coûteuse.

Regardons l'arbitrage concret, tâche par tâche :

| Usage quotidien | IA locale (12–16 Go VRAM) | Cloud frontière (23 €/mois ou API) | Verdict honnête |
|---|---|---|---|
| **Documents privés** (impôts, santé, contrats clients, notes perso) | Zéro fuite réseau, hors ligne | Données envoyées sur serveur tiers | **Local sans hésiter** |
| **Résumés, reformulation, traduction, nettoyage de texte** | Rapide (65–130 jetons/s), qualité très solide | Marginalement meilleur | **Local remplace 90 %** |
| **Petit script, regex, autocomplétion de code** | Très bon sur Qwen/Gemma/Ministral | Meilleur sur gros dépôts | **Local suffit souvent** |
| **Architecture complexe, débogage multi-fichiers, raisonnement long** | Plafonne vite, hallucinatoire sur longs contextes | Nettement au-dessus | **Cloud reste nécessaire** |
| **Recherche web fraîche, synthèse de 20 sources** | Bricolage RAG fragile | Intégré et fiable | **Cloud reste nécessaire** |
| **Génération d'images / audio sur mesure** | ComfyUI : contrôle total, zéro censure arbitraire | Plus simple mais bridé | **Local gagnant si tu as le GPU** |

Le vrai résultat pratique n'est donc pas « 100 % local » contre « 100 % cloud ». C'est **l'hybride discipliné** : tu fais tourner en local tout ce qui est privé, répétitif ou créatif (ComfyUI, brouillons, résumés, documents sensibles), et tu ne paies le cloud (un seul abonnement ou de l'API au jeton) que pour les 15 à 20 % de tâches difficiles où un modèle frontière fait vraiment la différence.

## Le calcul financier honnête : ne te mens pas sur l'amortissement

Dans ma bibliothèque, **Charles Babbage** (*On the Economy of Machinery and Manufactures*, 1832) rappelle une règle élémentaire : remplacer un service loué par une machine propre n'est rentable que si tu amortis le capital fixe sur un volume réel d'usage.

Faisons l'addition sans tricher :
- **Si tu as déjà un PC équipé d'un GPU récent** (pour le jeu, la 3D ou le montage vidéo), le coût marginal de l'IA locale est quasi nul : l'électricité d'une heure intensive de génération pèse quelques centimes. Résilier un seul abonnement à 22,99 €/mois te fait économiser **276 € par an** dès le premier jour.
- **Si tu achètes une carte graphique dédiée uniquement pour remplacer ChatGPT Plus** : une RTX 3090 d'occasion ou une RTX 4070 Ti SUPER / 5070 Ti coûte aujourd'hui autour de **900 à 1 100 €** (poussée par la demande mémoire des datacenters). À 22,99 €/mois, il faut **39 à 48 mois** (plus de trois à quatre ans !) juste pour rembourser la carte, sans compter l'électricité ni l'usure (voir [Ton ordinateur ne meurt pas de vieillesse](/journal/ce-qui-tue-ton-ordinateur/)).

Sénèque citait Caton (*Lettres à Lucilius*, XX, 8) : *« Eme non quod opus est, sed quod necesse est »* — « Achète non ce qui peut servir, mais ce qui est nécessaire. » Si tu n'as pas déjà le GPU, n'achète pas 1 000 € de matériel pour « économiser » 23 € par mois ; commence avec des petits modèles CPU/RAM ou paie de l'API à l'usage. Achète le GPU si tu veux la **confidentialité absolue**, le **travail hors ligne**, **ComfyUI**, ou l'indépendance face aux changements de règles d'un éditeur (voir [Working as intended : qui tient la laisse](/journal/working-as-intended-qui-tient-la-laisse/)).

Spinoza écrivait dans le *Traité politique* (II, 9) : *« Alterius juris est, qui sub alterius potestate est »* — « Est sous la dépendance d'autrui celui qui est soumis au pouvoir d'autrui. » L'IA locale ne sert pas à battre OpenAI sur un benchmark : elle sert à garder une issue de secours qui tourne sur ton bureau, même câble réseau débranché.

## Trois tests pour plus tard

Je conserve mes trois prévisions, à relire fin 2027 :

1. **Ollama est toujours sous licence MIT au 31 décembre 2027 : 90 %.** Le changement de licence d'Open WebUI montre que le risque existe, mais Ollama n'a aucun intérêt à fâcher l'écosystème qui le distribue.
2. **La médiane des prix demandés pour une RTX 3090 d'occasion en France (relevé OKAZ) est sous 1 000 € au 31 décembre 2027 : 30 %.** La pénurie de mémoire vient de la demande des data centers, qui ne faiblit pas.
3. **ChatGPT Plus coûte toujours 22,99 € par mois ou plus en France au 31 décembre 2027 : 85 %.** Les modèles locaux progressent, mais le prix de ChatGPT Plus n'a pas baissé depuis son lancement en 2023 (20 $ hors taxes).

## Sources

- **Bibliothèque personnelle :** Charles Babbage, *On the Economy of Machinery and Manufactures* (1832).
- **Entretiens :** Thinkerview, entretien avec Guillaume Pitron, mise en ligne le 12 juin 2024 (infrastructures cloud).
- **Mesures personnelles (4 décembre 2026) :** RTX 4070 Ti SUPER 16 Go (672 Go/s), Ollama API `/api/generate` et `nvidia-smi`, trois essais par modèle.
- **Écosystème & licences :** Ollama, dépôt GitHub (licence MIT) et suppression de l'offre gratuite d'Ollama Cloud (9 novembre 2026) ; Open WebUI, licence BSD-3 avec clause de marque (v0.6.6, 2025) ; tarif ChatGPT Plus en France (22,99 € TTC/mois, 2026).
- **Citations classiques :** Virgile, *Énéide*, II, 49 ; Sénèque, *Lettres à Lucilius*, XX, 8 (citant Caton) ; Spinoza, *Tractatus politicus*, II, 9.
