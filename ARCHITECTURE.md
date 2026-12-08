# Architecture de GuideMe.bzh

Une application web (React 18 + Vite), installable sur téléphone (PWA), publiée sur GitHub Pages. Deux faces :
**la carte** avec ses filtres, et **les fiches** de lieux. Pas de serveur à nous : les comptes passeront par
Supabase, tout le reste est statique.

## Arborescence

```
index.html                page de l'app (la CSP y est ajoutée au build)
public/                   fichiers servis tels quels : aperçus de carte, polices, icônes, photos du Studio
src/
  boot.jsx, main.jsx      démarrage : styles, service worker (mises à jour hors usage)
  App.jsx                 assemblage de l'écran : carte, colonne / panneau du bas, fiche ouverte
  components/             composants d'interface
    MapView.jsx           la carte MapLibre (repères, territoires, nuages, thème BD)
    map/                  pièces de la carte : repères (pins.js), bulles (popover.js), thème (theme.js)
    Guide.jsx             la fiche ; ses blocs sont dans guide/ (identité, frise, médias, légendes…)
    Account.jsx, Auth.jsx Mon compte, connexion
    ProgressFlag.jsx      popup de progression
    Ring.jsx, Icon.jsx…   petits composants partagés
  hooks/                  comportements réutilisables (glissés du panneau mobile, survol, voix…)
  state/                  état de l'utilisateur, hors React
    progress.js           pépites visitées et to-do (avec date, pour fusionner deux appareils)
    prefs.js              réglages (prénom, position, taille des repères)
    auth.js, sync.js      comptes et synchronisation ; fournisseurs dans providers/ (Supabase, démo)
    validate.js           contrôle des données venues du compte ou du navigateur
  data/                   les fiches (places/*.js), métadonnées, style de carte, données du Studio
  lib/                    fonctions sans interface (images, libellés, partage, échappement HTML…)
  styles/                 le CSS : tokens.css (design system), base, components/, screens/ (voir index.css)
  admin/                  le Studio (/admin) : édition des fiches, publication via l'API GitHub
scripts/                  outils de build : prérendu SEO, CSP, contrôle du design system, mesures
qa/                       tests dans un vrai navigateur (captures, parcours, connexion, CSP)
tests/                    tests unitaires (vitest)
supabase/schema.sql       la base des comptes (une ligne par joueur, protégée par des règles d'accès)
docs/                     documentation (comptes, audits, notes de refacto)
```

## Les flux principaux

- **Ouverture** : sur téléphone, une image de la carte s'affiche tout de suite ; la vraie carte (lourde) se
  charge au premier geste. Sur ordinateur, un loader puis la carte.
- **Fiche** : `#/lieu/<id>` ouvre la fiche en panneau. `lieu/<id>/` est une vraie page HTML générée au build
  (`scripts/prerender.mjs`) pour le référencement : son texte est lisible sans JavaScript, puis l'app prend le relais.
- **Progression** : chaque coche est enregistrée dans le navigateur (`state/progress.js`). Une fois connecté,
  elle est fusionnée avec celle du compte (la coche la plus récente l'emporte), puis envoyée au compte.
- **Publication d'une fiche** : le Studio réécrit `src/data/studioPublished.js` via l'API GitHub, ce qui
  déclenche un déploiement.

## Règles du code

- **Design system** : toutes les valeurs (couleurs, tailles, espacements, rayons) sont des tokens de
  `src/styles/tokens.css`. `npm run ds:check` bloque toute nouvelle valeur en dur (voir CLAUDE.md).
- **CSS** : une règle va dans le fichier de son composant ; l'ordre des imports de `src/styles/index.css` est
  celui de la cascade.
- **HTML construit en texte** (bulles de la carte) : toute valeur venant des données passe par `escapeHtml`.
- **Données extérieures** (compte, navigateur) : passent par `state/validate.js` avant usage.
- **Service externe** : ajouter son domaine dans `scripts/csp.mjs`, sinon le navigateur le bloque.

## Contrôles automatiques

| Quand | Quoi |
|---|---|
| `npm run build` (et donc chaque déploiement) | design system, lint, 82 tests unitaires |
| Déploiement (GitHub Actions) | + audit des dépendances, parcours visité / to-do, connexion, position, CSP dans Chromium. Un échec bloque la mise en ligne |
| À la main, avant un changement visuel risqué | `qa/snap.cjs` (146 captures, 44 états × 7 tailles d'écran) puis `qa/diff.cjs` |
| `npm run metrics` | mesures : taille du CSS et du JS, `!important`, failles, poids |

```bash
npm run dev              # développement
npm test                 # tests unitaires
npm run build && npx vite preview --port 4179 --strictPort
node qa/journey.cjs      # parcours (le site doit tourner)
node qa/snap.cjs qa/out/avant   # captures de référence, puis qa/out/apres et :
node qa/diff.cjs qa/out/avant qa/out/apres
```
