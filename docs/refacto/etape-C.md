# Étape C : nettoyage du JavaScript, sans changement visuel

But : rendre le code React plus lisible et plus sûr avant de brancher les vrais comptes, sans toucher à ce que
voit l'utilisateur.

## Ce qui a changé

### La fiche (`Guide.jsx`) découpée en modules

Avant, la fiche tenait dans **un seul fichier de 1 405 lignes** qui mélangeait une vingtaine de composants.
Maintenant, `Guide.jsx` (512 lignes) ne garde que l'assemblage de la fiche. Chaque bloc a son fichier dans
`src/components/guide/`, avec un en-tête qui dit ce qu'il fait :

```
src/components/guide/
  Identity.jsx    carte d'identité, accès, adresse, feux du phare
  Timeline.jsx    frise chronologique
  Media.jsx       galerie, vidéos, films, onglets photos / archives
  Legends.jsx     légendes et contes
  Stories.jsx     anecdotes et « Le savais-tu ? »
  Route.jsx       itinéraire (Google Maps, Waze, Plans)
  MiniMap.jsx     mini-carte
  audio.jsx       lecture audio de la fiche
  facts.js        chiffres clés (date, icône, libellé)
  parts.jsx       petits éléments communs (crédit, lieux proches, bloc repliable)
```

Le découpage est fait par un outil qui lit l'arbre syntaxique (Babel) : chaque fonction est déplacée telle
quelle, et ses imports sont recalculés. Aucune ligne de logique n'a été réécrite.

### La carte n'écrit plus dans l'objet de la bibliothèque

`MapView.jsx` rangeait son état directement sur l'objet MapLibre (`m.__home`, `m.__syncPins`, `m.__clouds`…) :
**109 propriétés privées**, qui pouvaient entrer en collision avec celles de la bibliothèque lors d'une mise à
jour (l'étape D prévoit justement de passer à la version 5). Elles sont maintenant dans un état interne du
composant (`view.current`). Même chose pour la hauteur mémorisée des bulles de repères (une `WeakMap` au lieu
d'une propriété ajoutée à l'élément HTML). Les scripts de capture de l'aperçu de carte lisent cet état par
`window.__gmState`, seulement en mode `?snapshot=1`.

### Petits doublons supprimés

- **Anneau de progression** : deux copies (Mon compte, popup de progression) → un composant `Ring.jsx`.
- **Glissés du panneau mobile** (poignée, panneau, liste) : sortis de `App.jsx` dans un hook
  `src/hooks/useSheetDrag.js`, commenté. Le comportement est identique, ligne pour ligne.
- **Chevrons** : la rotation était écrite en dur à 5 endroits (`style={{ transform: 'rotate(180deg)' }}`).
  L'icône accepte maintenant `dir="left" | "up" | "down"`.

### Premiers tests unitaires

`npm test` (vitest) : **73 tests**, en moins d'une seconde.

| Fichier | Ce qu'il vérifie |
|---|---|
| `tests/progress.test.js` | fusion des progressions appareil + compte : la coche la plus récente l'emporte, rien ne se perd (indispensable avant les comptes) |
| `tests/auth.test.js` | messages d'erreur de connexion : toujours en français, jamais le message brut du fournisseur |
| `tests/videoLink.test.js` | liens vidéo du Studio : seuls les lecteurs officiels sont acceptés (`javascript:` refusé) |
| `tests/places.test.js` | les 55 fiches publiées : identifiant unique, coordonnées dans le Finistère, accroche, sources, crédit de chaque photo, médailles valides (règles de CLAUDE.md) |

## Avant / après

| | Avant | Après |
|---|---|---|
| `Guide.jsx` | 1 405 lignes, ~20 composants | **512 lignes** + 10 modules de 50 à 180 lignes |
| `App.jsx` | 636 lignes | **584** (gestes du panneau dans un hook) |
| Propriétés privées ajoutées à la carte | 109 | **0** |
| Composants en double | 2 anneaux | **1** |
| Styles en ligne | 44 | **38** (ceux qui restent sont des valeurs calculées : taille, position, couleur d'une famille) |
| Lint | 3 avertissements | **0 erreur, 0 avertissement** |
| Tests unitaires | 0 | **73** |
| Démarrage (gzip) | 168,6 Ko | 169,1 Ko (+0,5 Ko : découpage en modules, sans effet perceptible) |

La liste des exceptions au design system n'a pas grandi : les mêmes 296 valeurs historiques, simplement
rattachées aux nouveaux fichiers où le code a été déplacé.

## Vérification

- 146 captures comparées aux deux passes de référence de l'étape A : **aucun écart d'interface**. Restent les
  bruits connus de la carte WebGL (échelle « 20 km / 30 km », zoom « 298 % / 311 % »), le compte à rebours
  « Renvoyer le code (20 s) / (19 s) » et un lissage de pixels autour d'une étiquette (vérifié à l'œil).
- Une seule différence voulue : la popup de progression sur tablette et grand téléphone (voir ci-dessous).
- Parcours visité / to-do : 29 vérifications OK. Connexion : OK. Géolocalisation : OK.
- `npm test` : 73/73. `npm run ds:check` : aucune nouvelle valeur en dur.

## Deux bugs trouvés en chemin

- **Carte recréée avec un état périmé** (introduit puis corrigé pendant l'étape) : la carte est reconstruite
  quand la liste des lieux change. Avec l'état sorti de l'objet carte, il fallait le remettre à zéro à chaque
  nouvelle carte, comme le faisait implicitement l'ancien objet. Corrigé avant validation.
- **Popup de progression parfois trop dézoomée** (bug ancien, présent avant la refacto) : en ouvrant la
  progression sur mobile, la carte devait se recentrer sur le Finistère à 95 %. Mais le panneau du bas, en se
  réduisant, déclenchait un recadrage automatique qui pouvait passer juste après et ramener la carte au zoom
  minimum (70 %). Mesuré : 1 ouverture sur 5 environ sur iPhone, et à chaque fois sur tablette dans les
  captures de référence. Le cadrage demandé par la popup prime maintenant pendant une seconde : 20 ouvertures
  sur 20 à 95 %. Le test de capture attend aussi désormais une carte immobile avant de photographier.

## Ce qui reste (pour plus tard)

- `MapView.jsx` reste le plus gros fichier (909 lignes). Le découper en hooks (repères, nuages, thème) est
  possible maintenant que l'état n'est plus sur l'objet carte ; je l'ai gardé pour après la montée de version
  de MapLibre (étape D), pour ne pas changer deux choses à la fois sur la partie la plus sensible.
