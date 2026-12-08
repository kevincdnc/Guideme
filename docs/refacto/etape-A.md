# Étape A : filet de sécurité étendu

But : pouvoir réécrire tout le CSS (étape B) puis nettoyer le JavaScript (étape C) en **prouvant** que le
produit ne bouge pas visuellement. Cette étape ne touche pas au produit lui-même.

## Avant / après

| | Avant | Après |
|---|---|---|
| États capturés | 15 (carte, fiche, compte…) | **44**, dont filtres actifs, filtre sans résultat, territoire choisi, progression page 2, Mon compte (5 onglets + invité), partage, défi, connexion (e-mail, code, erreur, prénom), position (demande, refus), fiche phare en 3 hauteurs, fiche « à voir », visite validée, visionneuse photo, itinéraire, pages de référencement |
| Tailles d'écran | 2 (ordinateur 1440 px, iPhone 13) | **7** : ordinateur 1440 et 1920, iPhone 13, petit téléphone 360×640, grand téléphone 600, tablette 768, fenêtre étroite 900×700 (les 5 nouvelles passent les 13 états essentiels) |
| Captures par passe | 30 | **146** |
| Propriétés relevées par élément | 26 | **42** (+ tailles, positions, flex, filtres, curseur, transitions…) |
| `::before` / `::after` | non relevés | **relevés** (pastilles, puces, coches, dégradés) |
| Comparaison au pixel | script Python à part (`qa/pixels.py`) | **intégrée** à `qa/diff.cjs`, écarts surlignés en rouge dans `_diff/` |
| Reproductibilité | variations aléatoires (photos, carte en mouvement, badge de zoom) | photos externes remplacées par une image fixe, attente de la carte immobile et des tuiles chargées, mode `?snapshot=1` ; **plusieurs passes de référence** : un écart n'est signalé que s'il diffère de toutes (la carte WebGL n'est pas parfaitement reproductible) |
| Captures en parallèle | non | oui (`QA_JOBS=3`), filtres `QA_ONLY=fiche`, `QA_DEV=d,m` |
| Mesures avant/après | à la main | `npm run metrics` (CSS, JS, sécurité, tests, poids) |

## Vérification

- Deux passes complètes sur le même code (r3, r4) : 146/146 captures, aucun échec.
- Comparées l'une à l'autre au pixel, 8 captures diffèrent : zoom de la carte légèrement différent,
  compte à rebours « Renvoyer le code (29 s) / (28 s) », barre de fiche compacte ou non selon l'instant du défilement.
- Avec les deux passes comme références (`node qa/diff.cjs qa/out/r3,qa/out/r4 <nouvelle passe>`), le bruit disparaît :
  146 captures identiques.

## Mesures de départ (`npm run metrics`)

| | Valeur |
|---|---|
| CSS | 2 fichiers, 5 073 lignes, 4 309 règles, **1 679 `!important`**, 237 blocs @media, 673 sélecteurs redéfinis (270 au moins 3 fois) |
| JS | 128 fichiers, 20 883 lignes ; Guide.jsx 1 405 lignes, MapView 911 ; 44 styles en ligne, 12 `innerHTML`, 109 propriétés privées sur la carte |
| Sécurité | audit npm (production) : 1 critique, 2 faibles ; pas de Content-Security-Policy |
| Tests unitaires | 0 |
| Poids (gzip) | démarrage 172,9 Ko, CSS 72 Ko, JS hors Studio 779,7 Ko |

## Utilisation

```bash
npm run build && npx vite preview --port 4179 --strictPort   # dans un autre terminal
node qa/snap.cjs qa/out/avant
node qa/diff.cjs qa/out/avant qa/out/apres
```
