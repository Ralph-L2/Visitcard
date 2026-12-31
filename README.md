# Carte Ralph LAURENT avec publicité

La publicité apparaît après Mes services. Elle démarre au clic, avec le son. Le lecteur de présentation est mis en pause pendant la publicité.

## Publication

Copiez les fichiers de cette archive à la racine de votre dépôt Visitcard en conservant le dossier public. Le dossier contient déjà les deux vidéos nécessaires. Vérifiez les modifications avant de les envoyer sur GitHub.

Sur Render, la configuration existante utilise la branche master, la commande npm ci && npm run build et le dossier dist. Un commit sur cette branche déclenche le déploiement si Auto-Deploy est réglé sur On Commit.

## Modifier les contenus

- public/index.html contient le texte et la section publicitaire.
- public/style.css contient sa mise en page adaptée aux mobiles.
- public/app.js gère la lecture et les liens.
- public/config.js contient les coordonnées et le nom de la vidéo de présentation.
- public/hf-compatible.mp4 contient la publicité.
- public/publicite-poster.jpg contient son image de couverture.

Pour essayer localement, exécutez npm ci, npm run build puis npm start. Ouvrez http://localhost:3000.
