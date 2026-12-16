# Londres : un Noël en briques — version publique

Exemple de carnet de voyage pour la période du 19 au 28 décembre 2026. Aucune adresse de logement privée.

## Publication avec GitHub Pages

1. Créez un dépôt GitHub public, par exemple `londres-noel-2026`.
2. Déposez **le contenu de ce dossier**, avec `index.html`, `assets/`, `sw.js`, `manifest.webmanifest` et le fichier `.nojekyll`, à la racine du dépôt.
3. Dans Settings > Pages, choisissez Deploy from a branch, main, / (root), puis Save.
4. Activez Enforce HTTPS quand l’option est disponible. Consultez l’URL affichée dans Pages.
5. Après la première visite et le message « Carnet disponible hors connexion », installez l’app depuis Chrome (Android) ou Safari (iOS).

Les horaires sont indicatifs. Les liens externes nécessitent Internet. Notes et étapes sont stockées uniquement sur l’appareil. Aucun compte n’est nécessaire.

Pour une mise à jour des fichiers, augmentez la version de CACHE dans sw.js et republiez.

## Version 2 – Restauration
Nouvel onglet : 15 adresses, filtres par journée et type, favoris et liens vers cartes / menus. Les données sont disponibles hors connexion. Pour mettre à jour un dépôt qui contient déjà la version publique à sa racine, remplacez index.html, app.js, style.css, sw.js, README.md et ajoutez food.js. Ne publiez pas l’ancienne version privée.

## Version 3 — Fiches de découverte
30 fiches internes accessibles depuis chaque étape, avec histoire, anecdotes, détails à observer, carte et sources. Liens directs par étape, navigation précédente/suivante et retour au programme. Données disponibles hors connexion après mise à jour du service worker. Pour publier : importez tout le contenu décompressé à la racine du dépôt. La version publique préserve les notes, favoris et cases cochées déjà enregistrées.
