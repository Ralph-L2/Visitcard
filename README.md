# Carte professionnelle de Ralph LAURENT

Site adapté aux téléphones avec portrait animé par des effets lumineux, présentation vocale, services, contacts et QR code imprimable.

## Présentation

La version actuelle utilise une photo détourée et la synthèse vocale du navigateur. La bouche ne bouge pas et la voix n’est pas celle de Ralph. L’effet holographique est affiché à l’écran. Pour utiliser une vraie vidéo, placer un fichier MP4 dans `public/presentation.mp4` et renseigner `video: 'presentation.mp4'` dans `public/config.js`. La vidéo utilise alors son propre son et les commandes du lecteur.

## Vérifier les informations

Modifier `public/config.js` pour changer le nom, les services, les contacts et le texte parlé.

Les contacts renseignés sont WhatsApp +1 305 916 3029 et appel +1 205 916 3029. Vérifier ces deux numéros avant publication. Les autres numéros transmis n’ont pas été ajoutés car leur indicatif complet reste à confirmer.

Le portrait est dans `public/portrait.png`. Toute personne ayant accès au site peut voir le portrait et les coordonnées. Vérifier également la visibilité du dépôt Git.

## Essayer sur votre ordinateur

Installer Node.js 20 ou une version plus récente, puis ouvrir un terminal dans ce dossier.

```sh
npm ci
npm run build
npm start
```

Ouvrir http://localhost:3000. La voix dépend des langues installées sur l’appareil. Le QR destiné à l’impression demande une adresse publique.

## Mettre sur GitHub

Créer un dépôt vide sur GitHub. Depuis ce dossier, exécuter les commandes suivantes en remplaçant l’adresse du dépôt par la vôtre.

```sh
git init
git add .
git commit -m "Carte professionnelle Ralph Laurent"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/VOTRE-DEPOT.git
git push -u origin main
```

## Mettre en ligne sur Render

Dans Render, créer un **Static Site**, connecter le dépôt et sélectionner la branche `main`.

- Build Command `npm ci && npm run build`
- Publish Directory `dist`
- Si le projet est dans un sous-dossier du dépôt, définir ce sous-dossier comme répertoire racine.

Le fichier `render.yaml` permet aussi un déploiement par Blueprint depuis la racine du dépôt. Documentation officielle https://render.com/docs/static-sites

## Imprimer la carte

Après déploiement, ouvrir l’adresse HTTPS publique de Render. En bas de la page, le QR est généré pour cette adresse. Le bouton « Télécharger le QR » fournit un SVG. Le bouton « Imprimer la carte » ouvre une mise en page de 90 × 55 mm, également enregistrable en PDF depuis la fenêtre d’impression.

Tester le QR avec un téléphone avant impression. Conserver la marge blanche autour du code et vérifier l’échelle d’impression à 100 %. Tant que l’adresse publique reste identique, les cartes déjà imprimées continueront d’ouvrir la page après les mises à jour du site.

## Fichiers

- `public/` contient la page, les styles, les contacts et le portrait.
- `build.cjs` prépare les fichiers à publier dans `dist/`.
- `serve.cjs` sert le site localement.
- `public/qrcode.js` est la bibliothèque QR de Kazuhiko Arase sous licence MIT, reproduite dans `LICENSE-QR.txt`.
