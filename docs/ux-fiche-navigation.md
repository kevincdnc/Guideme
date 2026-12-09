# Fiche en page complète : navigation validée (décembre 2026)

Décisions prises avec Kevin, à partir des maquettes « Option A ». Le contenu des fiches (blocs,
catégories) sera retravaillé à part : ce document ne couvre que la navigation autour de la fiche.

## Principes

- La carte reste à la racine `/`. Chaque fiche a sa page `/lieu/<id>/`.
- Pas de filtres sur la fiche : les filtres restent sur la carte, pour éviter toute confusion.
- Pour lire, l'écran reste aéré : rien de collé à l'écran sur mobile pendant la lecture.
- Lecture et jeu ne se mélangent pas : le jeu n'apparaît en haut de fiche que quand on coche « Déjà visité ».
- Tops / sélections : pas pour l'instant (place prévue plus tard dans Explorer).

## Ordinateur

- La barre GuideMe reste exactement à sa place (même position, hauteur, arrondi, logo) et s'élargit
  sur toute la largeur quand la fiche s'ouvre.
- Dans la barre, à droite : « Explorer ▾ », « Carte », la jauge Finistère, le compte.
- « Carte » et la mini-carte (devenue un bouton, sans + / −, « Voir sur la carte » au survol) ouvrent
  guideme.bzh centrée sur le lieu, son popover ouvert.
- « Explorer » ouvre un popover sous le bouton : recherche, régions (avec nombre de pépites),
  lieux de la région sélectionnée, lien « Voir la région sur la carte ».
- Fil d'Ariane cliquable : Finistère › Cornouaille › Cap Sizun › lieu.

## Mobile

- Barre GuideMe en haut de la fiche : logo, Explorer, compte (la jauge Finistère s'efface sur les fiches).
  Elle défile avec la page (réapparition au défilement vers le haut : à décider).
- Photo : bouton noir « Voir sur la carte » en bas à gauche (face au compteur 1 / 14), à la place du ‹.
- Un seul bouton Partager, dans la rangée « Déjà visité · ★ · Partager » (retiré de la photo).
- En cochant « Déjà visité » : message de 3 s « <lieu> visité(e) · Cap Sizun : 1 / 13 », avec « Voir ».
- Fin de fiche (remplace « À voir autour ») : variante E2, liste des pépites voisines (photo, distance,
  ★ ✓), puis un grand bouton « Voir les N pépites de la région sur la carte ».
- Explorer : plein écran (recherche, régions, lieux, « Voir la région sur la carte »).

Maquettes : planches générées pendant la session (options A v3/v4, mobile C, fin de fiche E).

## Mise en œuvre (décembre 2026)

- `src/components/Explorer.jsx` (+ `src/styles/components/explorer.css`) : un seul composant, ouvert depuis
  « Explorer » (fiche, ordinateur et mobile), le fil d'Ariane, et « Afficher toutes les pépites » de la popup de
  progression (il remplace l'ancienne fenêtre « Toutes les pépites »). Depuis la carte, un lieu choisi est mis en
  avant sur la carte ; depuis une fiche, sa fiche s'ouvre.
- `App.jsx` : `goMap` ferme la fiche puis, la carte prête, centre le lieu (pop-over ouverte) ou cadre une région.
- Ordinateur : barre `.fiche-bar` (barre GuideMe fixe, élargie), fiche `guide--full`, fil d'Ariane `.crumbs`,
  mini-carte en bouton.
- Mobile : barre `.topbar--fiche` dans la page, bouton `.hero-map-btn` sur la photo, fin de fiche `NearbyEnd`.
  La barre de lecture compacte (titre, sections, ‹) reste au défilement ; à revoir avec le travail sur les fiches.
