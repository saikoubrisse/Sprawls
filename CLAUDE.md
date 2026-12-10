# Sprawls – Les Gaulois MMA

Appli web (PWA) de lancer de dés pour les cours de MMA de Saïkou : un élève en retard lance deux dés 3D dans un octogone ; dé de valeur (0, 5, 10, 15, 20, 25) × dé multiplicateur (×1 à ×6) = nombre de sprawls à faire. Le score s'affiche en grand avec une phrase drôle et une cloche de fin de round. Partagée aux élèves (sur le téléphone de Saïkou ou le leur).

## Comment travailler avec Saïkou

- Coach de MMA, débutant en code (5/10, quasi jamais de Terminal). Tout en français, simple, franc et direct, sans détour. Ne jamais lui mentir ni dire qu'une chose marche sans l'avoir vérifiée.
- **Règle propre à cette appli : on fixe d'abord avec lui toute la liste des changements, et on ne publie que quand il dit « vas-y ».** Chaque push sur `main` est publié tout de suite chez les élèves.
- Il préfère qu'on prenne le temps de bien faire plutôt que se presser.

## Règles produit

- Pensée pour être lue de loin sur le tapis : gros chiffres, gros bouton LANCER placé à portée de pouce.
- Pas de texte d'explication à l'écran, pas d'emojis.
- **Pas de lancer en secouant le téléphone** (retiré exprès : iOS redemande l'autorisation à chaque ouverture). Seulement le bouton.
- Phrases par score (`COMMENTS`, en haut du script) : c'est Saïkou qui choisit les mots exacts. Pas de point final. Ne pas les réécrire de sa propre initiative. Idée gardée pour plus tard : une phrase différente par score.
- Pas de délai après le résultat ; la mise au ralenti avant que les dés s'arrêtent est voulue.
- Historique et stats sous le pli (il faut glisser pour les voir).

## Technique

- Tout est dans `index.html` (HTML, CSS, JS, sans étape de build). Dés en 3D avec three.js r128 et cannon.js 0.6.2 chargés depuis cdnjs.
- Réglages et historique gardés dans le `localStorage` du téléphone (clé `sprawlDice4`).
- `sounds/` : dés, bords, tapis, cloche (sons sous licence MIT, crédits dans `README.md`). `logo.jpg` = logo du club au sol de l'octogone. `icon-*.png` + `manifest.webmanifest` = installation sur l'écran d'accueil.

## Mise en ligne

- Dépôt GitHub `saikoubrisse/Sprawls`, branche `main`, relié à Netlify (site `sprawls`, https://sprawls.netlify.app) : chaque push sur `main` publie automatiquement. Rappel : ne pousser qu'après son « vas-y ».
- Attention aux crédits Netlify gratuits du mois (déjà presque épuisés une fois en déc. 2026) : éviter les dizaines de petits pushs, regrouper les changements.
