---
title: "Veille : OpenCode, l'agent de code open source"
date: 2026-07-31
category: VEILLE
excerpt: "Un agent de codage IA sous licence MIT qui laisse choisir son modèle parmi plus de 200 fournisseurs. Pourquoi le harnais qui pilote le modèle compte autant que le modèle, ce que coûte vraiment l'indépendance, et comment prendre OpenCode en main."
---

# Veille : OpenCode, l'agent de code open source

Il y a une différence nette entre un outil qu'on essaie un soir par curiosité et un outil qui reste ouvert dans un onglet de terminal toute la semaine. OpenCode appartient à la seconde catégorie : un agent de codage IA open source, publié sous licence MIT, qui tourne dans le terminal, en application de bureau ou dans le navigateur, et qui refuse de t'enfermer chez un fournisseur de modèle unique.

Quelques repères concrets, relevés sur le dépôt GitHub `anomalyco/opencode` début décembre 2026 : **230 841 étoiles**, environ **1 100 contributeurs**, près de **24 000 commits**, et une version 1.19.6 publiée le 17 novembre 2026. La société qui développe le projet, Anomaly, revendique aussi 22 millions de développeurs actifs mensuels — chiffre interne, impossible à vérifier de l'extérieur, à prendre donc avec prudence. Ce qui est vérifiable, en revanche, c'est l'ampleur de l'écosystème qui s'est greffé autour et la vitesse à laquelle le projet encaisse les changements de règles du marché.

Une transparence avant d'aller plus loin : j'utilise au quotidien un agent de code commercial, concurrent d'OpenCode. Je ne vends pas le mien, je ne vends pas celui-là. Ce qui m'intéresse ici, c'est ce que révèle l'architecture d'OpenCode sur notre rapport aux outils qui écrivent, lisent et exécutent du code sur nos propres machines.

---

## Le modèle : l'outil tenu en main contre l'automate qui dépossède (Georges Friedmann)

Un agent de code se compose de deux pièces qu'on confond trop souvent : le **modèle** (qui prédit et génère du texte) et le **harnais** (le logiciel qui l'entoure). C'est le harnais qui décide quels fichiers le modèle a le droit de lire, quelles commandes il peut lancer sur ta machine, quels diagnostics d'erreur lui reviennent automatiquement, à qui tes données sont envoyées, et quel modèle répond derrière.

Pour penser cette séparation sans tomber dans la posture technophile béate ni dans le rejet réflexe, le cadre le plus solide de ma bibliothèque est celui du sociologue du travail **Georges Friedmann**, dans *Où va le travail humain ?* (1950, éd. 1963). En observant les ateliers industriels du XXe siècle, Friedmann oppose deux rapports matériels à la technique. D'un côté, l'artisan qui tient son outil — *« prolongement de sa main qui le connaît et l'adapte »* — chez qui la conception, l'exécution et le contrôle de l'œuvre restent soudés : *« le menuisier conçoit, exécute, rabot ou varlope en main, sculpte, ponce, vernit, finit son bahut, en discute lui-même les mérites avec sa pratique. Rien ne le sépare de son matériau, de son œuvre. »* De l'autre, l'organisation taylorienne et l'automatisation mal conçue qui *« ont creusé le fossé entre direction et exécution du travail »*, retirant au travailleur la compréhension de ce que fait la machine.

Friedmann refuse pourtant toute diabolisation paresseuse de la machine : *« la machine n'est pas un but, c'est un outil comme la charrue »*. La question n'est jamais « pour ou contre la machine », mais **comment le dispositif technique redistribue la qualification**. Est-ce que le logiciel augmente l'intelligence critique de celui qui s'en sert, ou est-ce qu'il absorbe son savoir-faire dans une boîte noire dont un autre détient les clés ?

Pourquoi ce modèle ici ? Parce que dans le développement assisté par IA, le débat public se trompe presque toujours de cible. Tout le monde compare les scores des modèles sur SWE-bench ou les prix par million de jetons ; presque personne ne regarde **qui contrôle le harnais**. Or c'est le harnais qui détermine si tu restes dans le rôle de l'artisan qui conçoit, critique le plan, inspecte le diff et garde la main sur son outil, ou si tu deviens le superviseur passif d'une chaîne fermée dont un éditeur modifie les règles d'accès, les tarifs ou les permissions à distance.

*Ex ungue leonem* — « À la griffe, on reconnaît le lion » (adage transmis par Plutarque, *De defectu oraculorum*, 410c). On juge un agent de code à son harnais, pas aux slogans de sa page d'accueil.

**Où le modèle de Friedmann cesse de s'appliquer.** Friedmann écrit en observant des ouvriers spécialisés d'usine qui ne choisissent ni leur poste, ni leur machine, ni leur cadence. Un développeur qui installe OpenCode ou un agent commercial sur son propre ordinateur dispose d'une marge de manœuvre sans commune mesure : il peut refuser une modification, relire chaque ligne dans Git, changer de modèle ou couper l'outil à tout moment. De plus, automatiser des tâches mécaniques (écrire trente tests unitaires, migrer un schéma SQL, renommer un symbole sur quarante fichiers) n'appauvrit pas mécaniquement le métier ; cela peut au contraire libérer du temps cognitif pour l'architecture et la lecture des spécifications. Le modèle de Friedmann mesure la **conservation ou la perte de maîtrise sur le poste de travail** ; il ne dit pas que toute délégation à une machine est une aliénation.

---

## Trois échelles pour comprendre pourquoi un harnais ouvert compte

### 1. L'échelle du terminal : ton dépôt Git, ton LSP et tes permissions

Sur ta machine, un agent de code n'est pas un simple chat : c'est un programme doté de droits de lecture, d'écriture et d'exécution shell. Quand le harnais est fermé, tu dois croire la documentation de l'éditeur sur parole : ce qui part dans le contexte, ce qui est journalisé côté serveur, la manière dont les prompts système orientent le modèle, et les garde-fous autour des commandes destructrices.

Quand le harnais est sous licence MIT comme OpenCode, chaque règle d'autorisation, chaque prompt système et chaque connecteur est lisible dans le dépôt. Si une règle ne te convient pas, tu la vérifies, tu la configures ou tu la modifies.

OpenCode tire aussi parti du protocole **LSP** (*Language Server Protocol*) : au lieu de laisser le modèle deviner les types ou les erreurs de compilation à l'aveugle dans un va-et-vient coûteux en jetons, le harnais lui renvoie directement les diagnostics exacts de ton serveur de langage (TypeScript, Rust, Python, Go…). C'est du travail d'atelier propre : la machine ne travaille pas en vase clos, elle est branchée sur les instruments de mesure réels du projet.

### 2. L'échelle des fournisseurs : 200 portes de sortie contre un verrou

L'année 2026 a apporté la démonstration grandeur nature de ce que vaut un harnais indépendant. En **janvier 2026**, Anthropic a réservé l'usage des abonnements Claude grand public à son propre outil, Claude Code. Du jour au lendemain, les agents tiers comme OpenCode ont dû s'adapter. Fin 2026, la documentation d'OpenCode propose trois chemins pour continuer à travailler avec Claude : une clé API payée à l'usage, son propre service de routage, ou un mode qui s'appuie sur Claude Code installé localement sur ta machine.

Ce n'est ni un scandale moral ni un complot : c'est un **mécanisme** économique classique d'intégration verticale. Un éditeur de modèle a un intérêt rationnel à capturer l'interface où le développeur passe huit heures par jour, parce que les modèles eux-mêmes se banalisent vite alors que le harnais détient le contexte, les habitudes et le coût de changement. Si tu es enfermé dans le harnais d'un seul éditeur, tu subis ses hausses de tarifs, ses quotas dynamiques et ses changements de politique sans alternative immédiate. Avec un harnais ouvert, le jour où un fournisseur ferme une porte ou dégrade un modèle, tu changes de fournisseur en dix secondes sans réapprendre ton outil.

Via le catalogue **Models.dev**, OpenCode annonce plus de **200 fournisseurs**, y compris des moteurs locaux comme Ollama, LM Studio ou vLLM (voir [Tuto : monter sa stack IA locale](/journal/tuto-stack-ia-locale/) et [Open weight ou open source](/journal/open-weight-ou-open-source/)). Concrètement, tu peux :

- coller tes propres clés API (Anthropic, OpenAI, Mistral, DeepSeek, Gemini, OpenRouter…) ;
- réutiliser un abonnement déjà payé : **ChatGPT Plus ou Pro** (l'usage est décompté de ton forfait existant) ou **GitHub Copilot** ;
- passer par le service hébergé d'OpenCode, à l'usage ou via l'abonnement **OpenCode Go** (à partir de 10 $ par mois) ;
- basculer sur un modèle local qui tourne sur ton propre GPU, hors ligne, pour les dépôts confidentiels ou les tâches répétitives.

### 3. L'échelle de la gouvernance : une licence MIT portée par une entreprise

Il serait naïf de confondre « licence MIT » et « gouvernance communautaire invulnérable ». OpenCode est développé par une société privée, **Anomaly**. L'histoire récente du logiciel libre est remplie de projets très populaires portés par une seule entreprise qui ont refermé leur licence en cours de route (Redis, HashiCorp, Elastic, MongoDB).

Ici, deux garde-fous limitent le risque sans le ramener à zéro. D'une part, la licence MIT est irrévocable sur tout le code déjà publié : n'importe qui peut forker le dépôt jusqu'au dernier commit libre. D'autre part, le projet rassemble environ **1 100 contributeurs** externes et plus de 230 000 étoiles ; un changement de licence déclencherait un fork immédiat et un coût réputationnel massif. Ce n'est pas une promesse éternelle, c'est un rapport de forces concret qui joue en faveur des utilisateurs.

*Scientia potentia est* — « Savoir, c'est pouvoir » (Francis Bacon, *Meditationes Sacrae*, 1597). Pouvoir lire le code de l'outil qui lit ton code, c'est la condition minimale pour ne pas travailler à l'aveugle.

---

## Prise en main : cinq commandes qui suffisent

Ce qui m'a le plus surpris en testant OpenCode, c'est la brièveté de la boucle d'apprentissage. Pas besoin d'un après-midi de fichiers YAML pour être opérationnel.

**1. Installer.** Le script officiel proposé sur la page d'accueil :

```bash
curl -fsSL https://opencode.ai/v2/install | bash
```

Si tu refuses d'exécuter un script distant directement dans ton shell — et tu as parfaitement raison de garder ce réflexe d'hygiène —, les paquets standards existent : `npm i -g @opencode/cli@latest`, `brew install anomalyco/tap/opencode-v2` sur macOS et Linux, `sudo pacman -S opencode` sur Arch, ou `mise use -g opencode` partout. L'application de bureau (encore étiquetée bêta fin 2026) existe pour macOS, Windows et Linux. Sur Windows, passer par WSL reste la voie la plus propre pour éviter les frictions de chemins, de fins de ligne et de permissions shell.

**2. Connecter un modèle.** Une fois l'interface ouverte, tape `/connect`. Le menu interactif te guide : clé API directe, compte GitHub Copilot, forfait ChatGPT ou serveur Ollama local sur `http://localhost:11434`.

**3. Initialiser le projet.** Place-toi à la racine de ton dépôt, lance `opencode`, puis tape `/init`. L'agent inspecte l'arborescence, les manifestes et les scripts, puis génère un fichier `AGENTS.md` qui documente la structure du projet, ses conventions et ses commandes de build ou de test. Relis-le, corrige ce qui est approximatif une fois pour toutes : tu évites ainsi de réexpliquer ton dépôt à chaque nouvelle session.

**4. Séparer la réflexion de l'action.** OpenCode livre deux agents par défaut : **plan** (lecture seule : l'agent analyse, cite les fichiers et propose une démarche sans rien toucher) et **build** (écriture de fichiers et exécution de commandes). Tu bascules de l'un à l'autre au clavier (`Tab` dans la documentation ; `Maj+Tab` dans les versions récentes). C'est le réflexe le plus rentable de tout l'outil : parle-lui comme à un développeur junior compétent, avec des chemins précis grâce au préfixe `@` qui lance la recherche de fichiers, critique son plan tant que c'est du texte gratuit, puis seulement bascule en mode *build*. C'est exactement la leçon de Friedmann appliquée au terminal : tu gardes la conception, tu délègues la frappe.

**5. Versionner et annuler.** `/undo` revient sur la dernière réponse, modifications de fichiers comprises, et `/redo` la rétablit. Point crucial à connaître avant de s'y fier : la restauration des fichiers ne fonctionne que dans un dépôt **Git**, et ne touche pas aux fichiers ignorés par `.gitignore`. Sans Git propre et sans commits fréquents, tu travailles sans filet.

---

## Audit chiffré : ce que coûtent vraiment la liberté et la latence

Passons du discours aux chiffres sur deux terrains concrets : le **porte-monnaie** et le **chronomètre**.

### 1. Le coût réel selon le mode de branchement

OpenCode lui-même est gratuit. Tu paies uniquement les modèles : via tes clés API, via un abonnement existant, ou via les crédits prépayés du service d'OpenCode (qui offrent recharge automatique et plafonds mensuels, moyennant des frais de **4,6 % + 0,31 $** à chaque achat de crédits).

Faisons le calcul exact pour un développeur indépendant qui travaille 20 jours par mois avec une consommation modérée équivalente à 15 $ de jetons bruts :

| Option de branchement | Mécanisme de facturation | Coût réel mensuel (base 15 $ de jetons ou forfait) | Liberté de modèle |
|---|---|---|---|
| **Clé API directe** (Anthropic, OpenAI, Mistral…) | Facturation fournisseur au jeton, sans intermédiaire | **15,00 $** | Totale (200+ fournisseurs) |
| **Crédits prépayés OpenCode** | 15 $ de jetons + 4,6 % (0,69 $) + 0,31 $ | **16,00 $** (+6,7 % de frais) | Totale + plafond intégré |
| **Abonnement OpenCode Go** | Forfait d'entrée | **10,00 $** (à partir de) | Modèles inclus dans l'offre |
| **Abonnement existant** (ChatGPT Plus ~20 $ ou Copilot ~10 $) | Réutilisation d'un forfait déjà payé | **0 $ supplémentaire** | Limitée au fournisseur du forfait |
| **Modèle local** (Ollama / vLLM sur ton GPU) | Électricité seule (voir [conso IA locale](/journal/ce-que-consomme-vraiment-une-ia-locale/)) | **< 1 € d'électricité** | Totale hors ligne, plafond qualité |

Le calcul met en lumière un détail que les comparatifs oublient : sur une petite recharge de 15 $, la commission de 4,6 % + 0,31 $ pèse **6,7 %** ; sur une recharge de 100 $, elle tombe à **4,91 %**. Si tu sais générer une clé API directement chez un fournisseur et y poser un plafond mensuel, tu économises cette marge tout en conservant exactement le même harnais.

### 2. Le banc d'essai de latence : pourquoi OpenCode paraît plus lent

L'objection technique la plus documentée contre OpenCode est sa vitesse. Le comparatif le plus cité, publié par Alice Moore chez **Builder.io le 12 janvier 2026**, a confié exactement les mêmes tâches sur un projet TypeScript à OpenCode et à Claude Code, avec le **même modèle** (Claude Sonnet 4.5).

Résultat brut : **16 min 20 s** (980 secondes) pour OpenCode contre **9 min 09 s** (549 secondes) pour Claude Code — soit **+78,5 % de temps total**.

Mais regardons la décomposition au lieu de nous arrêter au total : presque tout l'écart provient de la tâche « écrire des tests ». Sur cette tâche précise :
- **OpenCode** a produit **94 tests** en **9 min 11 s** (551 s), soit **5,86 secondes par test**.
- **Claude Code** a produit **73 tests** en **3 min 12 s** (192 s), soit **2,63 secondes par test**.

Deux enseignements honnêtes ressortent de ce calcul. Premier enseignement : OpenCode a écrit **+28,8 % de tests en plus** (21 tests supplémentaires) ; ce n'était donc pas du temps perdu à tourner en rond. Second enseignement : même ramené *au temps par test écrit*, OpenCode reste **2,23 fois plus lent** que Claude Code sur ce banc. Ce n'est pas surprenant : un harnais conçu sur mesure pour un seul modèle exploite finement son cache de prompt, ses formats d'appels d'outils et sa gestion de contexte, là où un harnais généraliste doit rester compatible avec deux cents fournisseurs. Et rappelons la limite méthodologique du banc lui-même : un seul essai par tâche sur un seul projet TypeScript est un indice utile, pas une loi physique.

---

## L'objection solide : Andrew Ure et le triomphe de l'automate intégré

Dans ma bibliothèque, le contradicteur le plus redoutable de Friedmann écrit plus d'un siècle avant lui : **Andrew Ure**, dans *The Philosophy of Manufactures* (1835, éd. 1967). Ure est l'avocat lucide et assumé du système industriel automatisé. Sa thèse est directe : tant qu'une opération reste artisanale (*« a handicraft operation, depending on the skill of the slubber, and participating therefore in all his irregularities »*), elle demeure lente, inégale et coûteuse. La science mécanique vise à remplacer cette dépendance au tour de main par des *« self-acting machines »* — des machines intégrées, auto-régulées, capables de débiter plus vite et plus régulièrement.

Transposé aux agents de code en 2026, l'argument d'Ure frappe juste : un harnais verticalement intégré comme Claude Code ou Cursor, optimisé de bout en bout pour son modèle vedette, va plus vite, demande moins de réglages, et livre un résultat plus homogène. Demander à un développeur de choisir son modèle, de gérer ses clés API, de configurer son `AGENTS.md` et d'accepter une latence supérieure, c'est lui ajouter de la friction là où son employeur ou son client le paie pour livrer du code qui passe en production avant 18 heures.

Cette objection est vraie à court terme. C'est même exactement pour cette raison que j'utilise encore un agent commercial au quotidien. Là où Ure se trompe, c'est quand il suppose que les intérêts du propriétaire de la machine intégrée et ceux du travailleur restent alignés dans la durée. Dès que tu dépends totalement d'un automate fermé, ton coût de sortie explose : si les tarifs doublent, si un quota se resserre ou si une règle d'accès change un lundi matin, tu subis sans recours. OpenCode n'a pas besoin de battre l'agent commercial sur chaque seconde de latence pour être vital ; il lui suffit d'être assez bon pour maintenir une **porte de sortie réelle** (voir [Working as intended : qui tient la laisse ?](/journal/working-as-intended-qui-tient-la-laisse/)).

*Caveat emptor* — « Que l'acheteur soit vigilant » (adage juridique classique). Un outil ultra-fluide qui t'enferme chez un seul fournisseur finit presque toujours par te faire payer la facture plus tard.

---

## Points forts, limites et verdict sans fard

**Ce qui tient la route dans OpenCode :**
- **Le coût d'entrée nul** sur le harnais et la possibilité de réutiliser des abonnements déjà payés (Copilot, ChatGPT) ou des modèles locaux (Ollama, vLLM).
- **La séparation `plan` / `build`**, qui oblige à valider la démarche avant de laisser l'agent toucher au dépôt.
- **L'intégration LSP** et le `/undo` adossé à Git, qui ancrent l'agent dans les outils réels du développeur.
- **La licence MIT** et la portabilité : le jour où un modèle meilleur sort ailleurs, tu changes une ligne de configuration.

**Ce qui coince encore :**
- **La latence**, en retrait face aux harnais propriétaires taillés pour un modèle unique.
- **L'expérience Windows**, encore meilleure dans WSL qu'en natif, et l'application de bureau toujours en bêta.
- **La qualité dépendante du modèle branché** : OpenCode ne compense pas un petit modèle local de 7 milliards de paramètres si tu lui demandes une refonte architecturale complexe.
- **La gouvernance mono-entreprise** (Anomaly), même contrebalancée par la licence MIT et la masse des contributeurs.

**Mon verdict :** si tu débutes avec les agents de code, si tu veux contrôler strictement ta dépense, ou si tu veux alterner entre un grand modèle cloud et un modèle local hors ligne, commence par OpenCode. Si tu es déjà installé sur un agent commercial et que chaque minute compte, garde-le — mais installe OpenCode au moins une fois sur un vrai dépôt, pour vérifier concrètement que tu peux changer de maison demain matin.

---

## À quoi ressemblerait la réussite

Pour que les agents de code ouverts cessent d'être un simple choix de principe et deviennent la norme industrielle, trois avancées concrètes suffiraient :

1. **Un banc d'essai public, ouvert et reproductible des harnais** : même modèle, plusieurs langages, plusieurs exécutions, publiant temps total, jetons consommés et taux de réussite des tests, pour sortir des comparatifs ponctuels.
2. **Des standards ouverts de configuration partagés** (`AGENTS.md`, permissions déclaratives, MCP, LSP) reconnus par tous les agents, afin qu'un dépôt configuré une fois fonctionne indifféremment sous OpenCode, Claude Code ou un futur fork.
3. **Une gouvernance indépendante du harnais** (fondation ou comité technique multi-acteurs) qui verrouille la licence MIT sur le long terme, indépendamment des arbitrages commerciaux d'une seule société.

---

## Un test pour plus tard

Je note deux prévisions, à relire fin 2027 :

1. **OpenCode est toujours sous licence MIT au 31 décembre 2027 : 90 %.** Un changement de licence est le risque classique des projets ouverts portés par une entreprise, mais plus de mille contributeurs et la facilité d'un fork rendent la manœuvre coûteuse.
2. **Anthropic autorise officiellement l'usage direct d'un abonnement Claude dans un agent tiers, sans passer par Claude Code, d'ici le 31 décembre 2027 : 20 %.** OpenAI le fait déjà avec ChatGPT ; rien n'indique qu'Anthropic souhaite renoncer à l'avantage stratégique de son propre harnais.

---

## Sources

- **Bibliothèque personnelle :** Georges Friedmann, *Où va le travail humain ?*, Gallimard (1950, éd. 1963), chapitres sur l'outil, la machine et le fossé entre direction et exécution.
- **Bibliothèque personnelle :** Andrew Ure, *The Philosophy of Manufactures* (1835, éd. 1967), sur les *self-acting machines* et l'élimination de la dépendance au geste artisanal.
- **Citations classiques :** Plutarque, *De defectu oraculorum*, 410c (*Ex ungue leonem*) ; Francis Bacon, *Meditationes Sacrae*, 1597 (*Scientia potentia est*).
- **Dépôt GitHub d'OpenCode** (230 841 étoiles, ~1 100 contributeurs, ~24 000 commits, v1.19.6 du 17 novembre 2026, licence MIT), relevé le 3 décembre 2026 : `github.com/anomalyco/opencode`.
- **Documentation d'OpenCode** (catalogue Models.dev, Windows/WSL, LSP, agents `plan`/`build`, `/undo`, tarification OpenCode Go et frais 4,6 % + 0,31 $) : `opencode.ai/docs`.
- **Alice Moore**, « OpenCode vs Claude Code », Builder.io, 12 janvier 2026 : `builder.io`.
