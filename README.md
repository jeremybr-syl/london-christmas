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

## Version 4 – Design éditorial
Nouvelle identité bleu nuit, blanc chaud et rouge brique ; couverture et dix visuels d’ambiance générés par IA (non documentaires) optimisés WebP. Police DM Sans et Space Grotesk locales sous OFL. Navigation inférieure sur smartphone. Les 30 fiches, menus, favoris, notes et réservations sont conservés. Version de cache mise à jour. Pour publier, importez le contenu de cette archive à la racine du dépôt.

### Visuels
Deux images créées avec l'outil intégré de génération d'images, puis encodées en WebP sans modification de leur composition :
- assets/london-cover-v4.webp : photographie d'ambiance éditoriale de Westminster et Big Ben depuis la Tamise, à l'heure bleue en décembre, reflets chauds et lumières festives, cadrage paysage avec zone sombre à gauche, sans texte.
- assets/london-days-v4.webp : planche d'ambiance photographique de dix quartiers londoniens en grille uniforme 2 × 5, Bayswater, Natural History Museum, LEGO Leicester Square, Windsor, Camden, Tower Bridge, Notting Hill, Regent Street, Greenwich et Little Venice ; même traitement cinématographique hivernal, sans texte.
Les images sont des illustrations synthétiques, pas des photographies documentaires ; elles ne prédisent ni la neige ni la météo du séjour.


### V5 — Briques & cinéma

Nouvel onglet cinéma et 14 lieux documentés, filtres par date, liens cartographiques et sources, suggestions dans le programme, excursion Warner Bros. facultative selon disponibilité. Les images restent des illustrations d’ambiance et le PDF original n’a pas été modifié.

### V5.1 — Horaires de Noël

Grève suspendue et programme des 24, 26 et 27 décembre vérifiés. Le PDF commence par un erratum. Cache actualisé sans changement de la clé des notes et favoris.

### V6 — Mode nuit

Mode sombre sur tous les onglets et fiches. Le thème suit initialement le réglage de l’appareil ; le bouton lune/soleil mémorise le choix localement. Fonctionne hors connexion. Contenu, PDF corrigé de la V5.1, notes et favoris conservés.

### V7 — Mes lieux
Ajout, modification, déplacement, suppression et cases de visite des lieux personnalisés depuis le programme et l'onglet Mes lieux. Une photo compressée par lieu, stockage local limité à environ 2,1 millions de caractères (100 lieux maximum). Masquage et restauration des étapes initiales. L'export JSON inclut photos, notes, favoris, réservations, cases et étapes masquées ; l'import remplace les données locales après confirmation. Aucune synchronisation automatique, aucun envoi à GitHub. Les exports contiennent des données personnelles et doivent être partagés avec précaution.
