# StudyPro AI

Application web installable (PWA) avec interface responsive, chat scolaire multilingue et serveur Node.js sécurisé pour l'API OpenAI.

## Prérequis
- Node.js 20 ou version récente.
- Une clé API OpenAI configurée par un adulte responsable si nécessaire. L'utilisation de l'API est facturée séparément de ChatGPT.

## Installation locale
1. Décompresse le dossier.
2. Ouvre un terminal dans `StudyPro-AI`.
3. Installe les dépendances :
   ```bash
   npm install
   ```
4. Copie `.env.example` vers `.env`.
5. Sur le serveur uniquement, renseigne `OPENAI_API_KEY` dans `.env`. Ne partage jamais cette clé et ne la mets jamais dans `public/`, dans le navigateur ou dans un dépôt Git.
6. Lance :
   ```bash
   npm start
   ```
7. Ouvre `http://localhost:3000`.

## Connexion IA
Le navigateur appelle `/api/chat`. Le serveur utilise le SDK officiel OpenAI et la Responses API. La clé reste côté serveur dans la variable d'environnement. Le modèle peut être remplacé dans `OPENAI_MODEL` selon les modèles activés pour ton projet API.

## Installation comme application
Pour proposer l'installation PWA sur téléphone et ordinateur, déploie le site sur un hébergement HTTPS. Sur un navigateur compatible, utilise « Installer l'app » ou « Ajouter à l'écran d'accueil ».

## Important
- Le fichier `.env` ne doit jamais être envoyé, publié ou partagé.
- La clé API et les éventuels frais API doivent être gérés avec un parent/tuteur si nécessaire.
- Cette première version contient le chat IA. Les cours, quiz, planning, comptes et sauvegarde cloud sont des étapes suivantes.
- L'interface peut être utilisée en plusieurs langues; la réponse suit la langue de la question ou la langue sélectionnée.
