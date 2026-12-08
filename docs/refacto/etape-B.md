# Étape B : réécriture complète du CSS, sans changement visuel

## Ce qui a changé

Avant, tout le style tenait dans **un seul fichier de 5 073 lignes** (`src/styles.css`). Il s'était construit par
couches : un même composant pouvait être redéfini à 5 endroits différents, et les corrections successives
s'empilaient à coups de `!important`.

Maintenant, **18 feuilles rangées par composant**, importées dans l'ordre de la cascade par `src/styles/index.css` :

```
src/styles/
  tokens.css            jetons du design system (couleurs, tailles, espacements, rayons, ombres)
  base.css              socle : éléments HTML, états génériques
  components/           buttons, tags, place-card, dialogs (connexion, position, partage)
  screens/              map, filters, navigation, progress, profile, account, welcome,
                        guide, guide-blocks, guide-media, lightbox, pages
```

Chaque sélecteur n'est plus écrit qu'**une fois par contexte** : toutes ses déclarations, éparpillées dans
l'ancien fichier, sont regroupées dans un seul bloc, une déclaration par ligne. Les blocs `@media` sont groupés
par composant. Les commentaires d'origine sont gardés à côté des règles qu'ils expliquent, et les anciens titres
de section décoratifs sont remplacés par un en-tête par composant.

## Avant / après

| | Avant | Après |
|---|---|---|
| Fichiers | 1 fichier fourre-tout | **18 feuilles** par composant + index |
| Règles CSS | 4 309 | **3 668** (−15 %) |
| `!important` | 1 679 | **1 354** (−325, soit 522 déclarations : une ancienne liste `.a, .b` comptait pour une) |
| Sélecteurs redéfinis au moins 3 fois | 270 | **53** (ceux qui restent ont une version par taille d'écran) |
| Sélecteurs redéfinis | 673 | **281** |
| Sélecteurs morts (classe absente du code) | 91 | **0** |
| Déclarations écrasées dans le même bloc | 249 | **0** |
| `@keyframes` en double | 2 | **0** |
| CSS au démarrage (gzip) | 72,0 Ko | **67,7 Ko** (−6 %) |
| Démarrage total (gzip) | 172,9 Ko | **168,6 Ko** |
| Exceptions au design system (comptées par sélecteur) | 244 | **240** (les valeurs mortes sont parties avec leurs règles) |
| Lignes | 5 073 (plusieurs déclarations par ligne) | 16 561 (une déclaration par ligne, plus lisible et plus facile à relire en revue) |

La liste exacte de ce qui a été retiré ou déplacé est dans [etape-B-retraits.md](etape-B-retraits.md).

## Comment on garantit que rien ne bouge

La réécriture est faite par un outil, pas à la main, et chaque décision est prouvée :

1. **Modèle de la cascade** : chaque déclaration est rangée par sélecteur, propriété et contexte `@media`.
   Pour chaque paire de déclarations qui pourraient viser le même élément, on note celle qui gagnait
   (importance, puis spécificité, puis ordre). Le nouvel ordre doit garder **le même gagnant pour chaque paire**.
2. **Lecture du code React** (arbre syntaxique Babel) : quelles classes peuvent se trouver sur le même élément,
   et lesquelles peuvent se trouver à l'intérieur de quelles autres. Cette lecture prédit 100 % des 555 660
   imbrications réellement observées dans les captures.
3. **`!important` retirés seulement quand c'est prouvé** : jamais sur une propriété animée (un `!important`
   l'emporte sur une animation), jamais sur une propriété posée en ligne sur le même élément (relevé élément par
   élément : `style={…}` du JSX, `el.style…` du code, `style="…"` du HTML généré), jamais sur les repères de la carte.
4. **Vérification par les 146 captures** de l'étape A, au pixel et style par style, contre deux passes de référence.

### Ce que la vérification a attrapé en chemin

- Les classes posées par la bibliothèque de carte (`maplibregl-*` : échelle, attribution) passaient pour du CSS
  mort. Corrigé avant validation.
- Le badge de zoom (`style={{ left }}` en forme courte) avait perdu un `!important` nécessaire. Il était invisible
  au moment de la capture, mais sa position mesurée avait changé. Corrigé.

### Résultat final

- 146 captures : aucun écart de style sur l'interface. Il reste 3 captures avec des pixels différents, toutes
  dues à la carte WebGL : niveau de zoom (« 100 % / 110 % ») et mini-carte, qui variaient déjà entre deux passes
  du même code.
- Parcours visité / to-do : 29 vérifications OK. Connexion : OK. Géolocalisation : OK (test mis à jour : depuis
  les comptes, l'avatar d'un visiteur ouvre la connexion).
- Contrôle du design system : aucune nouvelle valeur en dur.

## Ce qui change pour la suite

- **Un token** se modifie dans `src/styles/tokens.css` (règle mise à jour dans CLAUDE.md).
- **Une règle** va dans le fichier de son composant. Le contrôle du design system ne dépend plus du nom du
  fichier : on peut déplacer une règle sans toucher à la liste des exceptions.
- **Reste à faire** : 217 règles sont rangées dans un fichier plus loin que celui de leur composant, parce qu'elles
  doivent passer après une règle d'un autre composant à spécificité égale (titres « (suite) »). Ce sont surtout
  des sélecteurs génériques comme `.acc-tile b` ou `.share-ico svg`. Les remplacer par des classes dédiées
  supprimera ces dépendances au fil des prochains chantiers.
