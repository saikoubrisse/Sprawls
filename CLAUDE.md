# Sprawls – Les Gaulois MMA

Appli web (PWA) de lancer de dés pour les cours de MMA de Saïkou : un élève en retard lance deux dés 3D dans un octogone ; dé de valeur (0, 5, 10, 15, 20, 25) × dé multiplicateur (×1 à ×6) = nombre de sprawls à faire. Le score s'affiche en grand avec une phrase drôle et une cloche de fin de round. Partagée aux élèves (sur le téléphone de Saïkou ou le leur).

## Comment travailler avec Saïkou

- **Publier sans que Saïkou ait à le demander.** Il parle normalement, sans jamais parler de branches ni de GitHub. Quand une modif est terminée et testée, la mettre directement sur `main` (fusionner la branche de travail dans `main` et pousser), pour qu'elle soit en ligne tout de suite. Exception : seulement après la liste de changements validée et son « vas-y ». Si c'est impossible depuis la session, le lui dire en une phrase simple et lui indiquer le seul bouton à cliquer.
- **Apprendre ses règles tout seul.** Quand Saïkou donne une préférence ou une règle qui vaut pour la suite (« toujours… », « jamais… », « à chaque fois… », ou une correction qu'il a déjà dû répéter), l'ajouter aussitôt dans ce CLAUDE.md, dans la bonne section, sans lui demander, et le mentionner en une ligne. Il ne doit jamais avoir à répéter une règle.
- Il s'adresse à Claude Code comme à un collègue : pas de jargon, pas de questions inutiles, on fait puis on dit ce qui a été fait et ce qui n'a pas pu être vérifié.
- Coach de MMA, débutant en code (5/10, quasi jamais de Terminal). Tout en français, simple, franc et direct, sans détour. Ne jamais lui mentir ni dire qu'une chose marche sans l'avoir vérifiée.
- **Règle propre à cette appli : on fixe d'abord avec lui toute la liste des changements, et on ne publie que quand il dit « vas-y ».** Chaque push sur `main` est publié tout de suite chez les élèves.
- Il préfère qu'on prenne le temps de bien faire plutôt que se presser.
- **Toutes ses applis doivent pouvoir s'ouvrir sans réseau** (règle donnée le 24/12/2026 pour toutes ses applis). Ne jamais casser ça.

## Règles produit

- Pensée pour être lue de loin sur le tapis : gros chiffres, gros bouton « Lancer » placé à portée de pouce.
- Design (choisi le 23/12/2026, comme ses autres applis) : style Google Material 3 sombre, police Roboto (400/500), fond `#131314`, cartes `#1E1F20`, une seule couleur d'accent rouge clair `#FFB4AB` (texte `#690005` sur le bouton Lancer). Bouton son rond avec seulement l'icône ; historique en cartes plates arrondies. Logo : bonhomme `#410002` en sprawl avec ombrage `#D87A70` sur fond `#FFB4AB` (logo « A »).
- Pas de texte d'explication à l'écran, pas d'emojis.
- Logo : toute proposition de logo montre le bonhomme en sprawl, dans le style choisi le 23/12/2026 : bonhomme rouge très foncé `#410002` sur fond rouge clair `#FFB4AB` (avec ou sans ombrage de la position de départ), à la manière de ses autres applis. Rester sur ce style ; pas d'idées éloignées (dés, lettre, badge…).
- Majuscule à la première lettre de chaque texte affiché (titres, libellés, boutons : « Sprawls », « Derniers lancers », « Lancer »).
- **Pas de lancer en secouant le téléphone** (retiré exprès : iOS redemande l'autorisation à chaque ouverture). Seulement le bouton.
- Phrases par score (`COMMENTS`, en haut du script) : c'est Saïkou qui choisit les mots exacts. Pas de point final. Ne pas les réécrire de sa propre initiative. Idée gardée pour plus tard : une phrase différente par score.
- Pas de délai après le résultat ; la mise au ralenti avant que les dés s'arrêtent est voulue.
- Historique sous le pli (il faut glisser pour les voir), groupé par jour (Aujourd'hui, Hier, date ; les anciens lancers sans date vont dans « Plus tôt »). 10 derniers lancers gardés.
- Appui long (0,5 s) sur un lancer de l'historique : menu du bas « Supprimer ce lancer ». Toute suppression (un lancer ou « Effacer ») affiche un bandeau « Annuler » pendant 5 s, comme les applis Google. Le bouton « Effacer » est caché quand l'historique est vide.
- L'écran reste allumé tant que l'appli est ouverte (Wake Lock, si le téléphone le permet).
- Bouton « Lancer » collé en bas de l'écran (avec la marge de la barre de l'iPhone), octogone centré dans l'espace restant.

## Technique

- Tout est dans `index.html` (HTML, CSS, JS, sans étape de build). Dés en 3D avec three.js r128 et cannon.js 0.6.2, copiés dans `lib/` (plus de cdnjs, pour marcher sans réseau).
- `sw.js` : marche hors ligne. Page = réseau d'abord (4 s max) puis copie gardée ; dés, sons, images, police Roboto = copie gardée puis mise à jour en arrière-plan. Si on ajoute un son ou un fichier, l'ajouter à la liste de `sw.js` et changer le nom du cache (`sprawls-v1` → `v2`).
- `html` a `overflow-x:clip` : sans ça, l'animation du score (qui dépasse de l'écran) faisait dézoomer la page sur Android.
- Les icônes sont appelées avec `?v=N` (dans `index.html` et `manifest.webmanifest`) : augmenter N à chaque nouveau logo, sinon les téléphones gardent l'ancien.
- Réglages et historique gardés dans le `localStorage` du téléphone (clé `sprawlDice4`).
- `sounds/` : dés, bords, tapis, cloche (sons sous licence MIT, crédits dans `README.md`). `logo.jpg` = logo du club au sol de l'octogone. `icon-*.png` + `manifest.webmanifest` = installation sur l'écran d'accueil.

## Mise en ligne

- Dépôt GitHub `saikoubrisse/Sprawls`, branche `main`, publié par **GitHub Pages** (depuis le 10/12/2026) : https://saikoubrisse.github.io/Sprawls/ . Chaque push sur `main` est en ligne en une minute environ. Rappel : ne pousser qu'après son « vas-y ».
- Ancienne adresse Netlify (https://sprawls.netlify.app) : abandonnée. Le fichier `_redirects` y renvoie vers GitHub Pages (Netlify ne sert plus que cette redirection ; Saïkou pourra supprimer le site Netlify). Ne pas supprimer `_redirects` tant que le site Netlify existe.
- Les chemins doivent rester relatifs (`sounds/…`, `logo.jpg`) : l'appli est servie dans le sous-dossier `/Sprawls/`.
