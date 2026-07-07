# 🎂 Birthday Challenge for Sensei

Une application web interactive conçue sous la forme d'un faux défi technique expert (Quiz) pour développeurs. Le projet est construit avec Astro 7 et du JavaScript moderne (Vanilla).

L'objectif de cette expérience est de captiver l'attention de l'utilisateur à travers 9 questions techniques réalistes (Linux, Git, Réseau, Python, JavaScript, SQL, Algorithmes, Culture), puis de déclencher une fausse anomalie système pour introduire une surprise d'anniversaire suivie d'un statut immersif à la WhatsApp.

---

## 🚀 Fonctionnalités principales

1. **Esthétique Terminal Premium** : Inspiré par Ghostty, Hyprland, Warp et Kitty Terminal. Palette sombre (#0D1117), bordures de fenêtres stylisées, animations de curseur clignotant et effet machine à écrire.
2. **Difficulté Adaptative** :
   - **Questions à choix multiples** : Si l'utilisateur échoue, le système charge directement une version simplifiée de la question.
   - **Questions à saisir (CLI / Code)** : L'utilisateur dispose de 3 tentatives pour saisir la commande exacte. Après 3 échecs, la version simplifiée est automatiquement chargée.
3. **Séquence d'Anomalie (Suspense)** : Après la question 9, des messages CLI réalistes, des barres de progression système et une simulation de pause de compte-à-rebours préparent la transition vers l'écran de révélation.
4. **Révélation de la Surprise** : Animation de confettis ultra-fluides (Canvas 2D) et texte hommage personnalisé avec effet machine à écrire.
5. **Lecteur de Statuts WhatsApp Immersive** :
   - 3 slides de statuts contenant des photos et légendes en bas avec dégradé sombre.
   - Contrôles fidèles à l'application originale : Clic gauche (précédent), Clic droit (suivant), Clic maintenu (pause de la progression).

---

## 📁 Structure du Projet

```text
/
├── public/
│   ├── photos/
│   │   ├── status-1.png          # Photo statut 1 (Prelearning)
│   │   ├── status-2.png          # Photo statut 2 (Mentorship)
│   │   └── status-3.png          # Photo statut 3 (Celebration)
│   ├── favicon.svg
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── TerminalWindow.astro  # Fenêtre de terminal réutilisable
│   │   ├── WelcomeScreen.astro   # Écran d'accueil & règles du défi
│   │   ├── QuizEngine.astro      # Système du quiz et gestion des tentatives
│   │   ├── AnomalySequence.astro # Simulation d'anomalie système
│   │   ├── RevealScreen.astro    # Message surprise d'anniversaire
│   │   └── StatusViewer.astro    # Lecteur de statuts WhatsApp
│   ├── layouts/
│   │   └── Layout.astro          # Configuration de base, polices & métadonnées
│   ├── pages/
│   │   └── index.astro           # Contrôleur d'états et orchestration globale (JS)
│   ├── scripts/
│   │   ├── questions.js          # Banque de questions normales et faciles
│   │   ├── typewriter.js         # Utilitaire de frappe machine à écrire
│   │   └── confetti.js           # Moteur de confettis en Canvas 2D
│   └── styles/
│       └── global.css            # Charte graphique & animations globales
└── package.json
```

---

## 🛠️ Commandes Utiles

Les commandes ci-dessous se lancent à la racine du projet :

| Commande | Action |
| :--- | :--- |
| `npm install` | Installe toutes les dépendances locales |
| `npx astro dev --background` | Démarre le serveur local en tâche de fond |
| `npx astro dev status` | Vérifie le statut du serveur de développement en tâche de fond |
| `npx astro dev logs` | Affiche les logs du serveur en tâche de fond |
| `npx astro dev stop` | Arrête le serveur en tâche de fond |
| `npm run dev` | Démarre le serveur de développement en avant-plan |
| `npm run build` | Compile l'application pour la production dans le dossier `./dist/` |

---

## ⚙️ Remplacement des Photos et Légendes

Pour personnaliser les photos et textes présentés dans le statut final :
1. Déposez vos 3 images dans `public/photos/` sous les noms `status-1.png`, `status-2.png`, et `status-3.png`.
2. Éditez le fichier `src/components/StatusViewer.astro` pour changer les légendes textuelles dans la constante `STATUSES` :
   ```javascript
   const STATUSES = [
     {
       image: '/photos/status-1.png',
       caption: 'Votre message personnalisé 1 🚀',
     },
     // ...
   ];
   ```
