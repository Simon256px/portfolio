---
title: "Veille : OpenCode, l'agent de code open source"
date: 2026-07-31
category: VEILLE
excerpt: "Un agent de codage IA sous licence MIT, qui laisse choisir son modèle parmi plus de 200 fournisseurs. Pourquoi le logiciel qui pilote le modèle compte autant que le modèle, comment le prendre en main, et ce qu'il faut savoir avant de s'y mettre."
---

Il y a une différence entre un outil qu'on essaie une fois et un outil qu'on garde. [OpenCode](https://opencode.ai/fr) est de ceux qui méritent qu'on s'y attarde : un agent de codage IA **open source**, sous licence MIT, qui tourne dans le terminal, en application de bureau ou dans le navigateur, et qui ne t'enferme chez aucun fournisseur de modèle.

Les chiffres, relevés sur GitHub le 3 décembre 2026 : **230 841 étoiles**, environ **1 100 contributeurs**, près de **24 000 commits**, une dernière version publiée (1.19.6) le 17 novembre 2026. Le projet, développé par la société Anomaly, revendique aussi 22 millions de développeurs par mois : un chiffre maison, invérifiable de l'extérieur, mais l'ordre de grandeur de l'adoption est réel.

Une transparence avant d'aller plus loin : j'utilise au quotidien un agent de code commercial, concurrent d'OpenCode.

## Le harnais est une loi

Un agent de code, c'est deux choses : un **modèle**, qui génère le texte, et un **harnais**, le logiciel qui l'entoure. C'est le harnais qui décide ce que le modèle a le droit de faire sur ta machine : lire quels fichiers, lancer quelles commandes, envoyer quoi et à qui, avec quel modèle.

Lawrence Lessig a donné le cadre pour penser ça dès 1999, dans *Code* : dans le monde numérique, ce qui règle nos conduites n'est pas seulement le droit, c'est le logiciel lui-même. Il cite la formule du juriste Joel Reidenberg, *Lex Informatica*, et préfère la sienne : **« le code est la loi »**.

Appliqué aux agents de code, ça donne une question simple : **qui écrit la loi de ton outil ?** La plupart des agents sont faits par l'éditeur d'un modèle et pour ce modèle. OpenCode fait le pari inverse : le harnais est libre, tu peux en lire chaque règle et la modifier, et le modèle est ton choix.

L'année 2026 a montré pourquoi ça compte. En janvier, Anthropic a réservé l'usage des abonnements Claude grand public à son propre outil, Claude Code ; les agents tiers comme OpenCode ont dû s'adapter du jour au lendemain. Aujourd'hui, la documentation d'OpenCode propose trois chemins vers Claude : une clé API payée à l'usage, son propre service, ou un mode qui passe par Claude Code installé sur ta machine. Ce n'est ni bien ni mal en soi ; c'est la démonstration qu'**un fournisseur peut changer les règles d'accès quand il veut**. Un harnais ouvert te laisse au moins changer de modèle le lendemain.

## Ce qu'on peut brancher

La page d'accueil annonce **plus de 200 fournisseurs**, via le catalogue Models.dev, y compris des modèles locaux (Ollama, LM Studio, vLLM). Tu peux :

- coller tes propres clés API ;
- réutiliser un abonnement déjà payé : **ChatGPT Plus ou Pro** (l'usage est décompté de ton forfait) ou **GitHub Copilot** ;
- passer par le service d'OpenCode, à l'usage ou par l'abonnement OpenCode Go (à partir de 10 $ par mois).

## Prise en main : cinq commandes

C'est le point qui m'a le plus surpris : la boucle d'apprentissage est courte.

**1. Installer.** Le script officiel :

```
curl -fsSL https://opencode.ai/v2/install | bash
```

Si tu n'aimes pas exécuter un script distant à l'aveugle, et tu as raison, les alternatives packagées existent : `npm i -g @opencode/cli@latest`, `brew install anomalyco/tap/opencode-v2` sur macOS et Linux, `sudo pacman -S opencode` sur Arch, `mise use -g opencode` partout. L'application de bureau, toujours marquée bêta, existe pour macOS, Windows et Linux.

**2. Connecter un modèle.** Depuis l'interface, `/connect` te guide : clé API, compte Copilot ou forfait ChatGPT.

**3. Initialiser le projet.** On se place dans le dossier, on lance `opencode`, puis :

```
/init
```

L'agent analyse la base de code et écrit un fichier `AGENTS.md` à la racine, qui décrit la structure et les conventions du projet. **À commiter dans Git** : c'est la mémoire partagée de l'agent, et c'est ce qui sépare des réponses génériques de réponses qui connaissent ton code. C'est aussi là qu'on écrit les commandes de vérification (tests, lint, vérification des types) que l'agent doit lancer.

**4. Penser avant d'agir.** Deux agents sont livrés : **build**, qui modifie, et **plan**, qui ne fait que lire et proposer. On bascule de l'un à l'autre au clavier (Tab dans la documentation ; Maj+Tab dans l'interface la plus récente). En mode plan, l'agent propose une démarche, tu la critiques, tu l'affines ; puis tu bascules, et il exécute. C'est le réflexe le plus rentable de l'outil : parle-lui comme à un développeur junior, avec du contexte, des exemples et des fichiers précis. Le `@` lance une recherche de fichiers, ce qui évite de recopier des chemins.

**5. Annuler.** `/undo` revient sur la dernière réponse, fichiers compris, et `/redo` la rétablit. La restauration des fichiers ne marche que dans un dépôt Git, et ne touche pas aux fichiers ignorés par Git : raison de plus pour versionner.

## Points forts

- **La liberté de modèle.** C'est l'argument central. Si un modèle régresse, augmente ses tarifs ou change ses conditions d'accès, tu changes. Tu peux même tourner entièrement en local.
- **Le coût d'entrée.** L'outil est gratuit. Tu paies les modèles : avec tes clés, un abonnement existant, ou le service d'OpenCode (crédits prépayés, recharge automatique, plafonds de dépense mensuels ; des frais de 4,6 % plus 0,31 $ s'ajoutent à chaque achat de crédits).
- **Le multi-surface.** Terminal, application de bureau, interface web, et plusieurs sessions en parallèle sur le même projet.
- **L'extensibilité.** Serveurs MCP, extensions, SDK, outils et agents personnalisés, permissions réglables. C'est un socle, pas une boîte fermée.

Un point à nuancer : OpenCode sait lancer les serveurs de langage (LSP) de ton projet et donner leurs diagnostics à l'agent, pour qu'il voie ses propres erreurs de type. Mais la fonction est **désactivée par défaut**, et la documentation reconnaît qu'elle n'est pas toujours un gain : elle recommande plutôt de faire lancer le lint et la vérification des types par l'agent, en les décrivant dans `AGENTS.md`.

## Points faibles

- **C'est plus lent.** Le comparatif le plus cité, publié par Builder.io le 12 janvier 2026, a fait faire les mêmes tâches à OpenCode et à Claude Code avec le même modèle (Claude Sonnet 4.5) sur un projet TypeScript. Total : **16 min 20 s contre 9 min 9 s**, soit environ 78 % de temps en plus. L'écart vient surtout de la tâche « écrire des tests » : OpenCode en a écrit 94 en 9 min 11 s, Claude Code 73 en 3 min 12 s. Ce n'est donc pas du temps perdu, mais c'est un seul essai par tâche sur un seul projet : un indice, pas une mesure.
- **Windows reste en second.** La documentation recommande toujours **WSL** « pour la meilleure expérience », même si l'outil tourne nativement.
- **Le coût peut varier.** À l'usage, on paie ce qu'on consomme : souvent moins cher, toujours moins prévisible. D'où l'intérêt des plafonds de dépense, ou du forfait mensuel.
- **La confidentialité dépend du modèle choisi.** Le service d'OpenCode héberge ses modèles aux États-Unis et en Europe ; la rétention des requêtes dépend du fournisseur derrière chaque modèle (la documentation indique par exemple 30 jours chez OpenAI). Si la souveraineté est un critère, la vraie réponse d'OpenCode reste **les modèles locaux**.
- **Le projet bouge très vite.** Près de 24 000 commits, une version 2 en préparation (le dépôt installe déjà « v2 » alors que la dernière version publiée est une 1.19), une documentation scindée en deux. Tout tutoriel, celui-ci compris, a une durée de vie courte.

## Mon verdict

OpenCode n'est pas l'agent le plus rapide, et il ne cherche pas à l'être. Il est **le plus libre**, et c'est un critère qui vieillit mieux que la vitesse : en un an, les modèles, les prix et même les règles d'accès des abonnements ont changé plusieurs fois. Quand le code est la loi, mieux vaut un code qu'on peut lire.

Pour tester sans t'engager : installe, lance `/init` sur un projet que tu connais bien, et pose-lui une question sur du code que tu as écrit il y a six mois. Sa réponse te dira en cinq minutes si l'outil est fait pour toi.

## Un test pour plus tard

Je note deux prévisions, à relire fin 2027 :

1. **OpenCode est toujours sous licence MIT au 31 décembre 2027 : 90 %.** Un changement de licence est le risque classique des projets ouverts portés par une entreprise, mais plus de mille contributeurs rendent la manœuvre coûteuse.
2. **Anthropic autorise officiellement l'usage direct d'un abonnement Claude dans un agent tiers, sans passer par Claude Code, d'ici la même date : 20 %.** OpenAI le fait déjà avec ChatGPT ; rien n'indique qu'Anthropic veuille suivre.

---

**Sources**

- Dépôt GitHub d'OpenCode (étoiles, contributeurs, commits, versions, README), relevé le 3 décembre 2026 : [github.com/anomalyco/opencode](https://github.com/anomalyco/opencode)
- Documentation d'OpenCode : fournisseurs, Windows et WSL, LSP, agents, retour en arrière, modèles du service : [opencode.ai/docs](https://opencode.ai/docs)
- Alice Moore, « OpenCode vs Claude Code », Builder.io, 12 janvier 2026 : [builder.io](https://www.builder.io/blog/opencode-vs-claude-code)
- Lawrence Lessig, *Code: Version 2* (2006), chapitre « Le code est la loi ».
