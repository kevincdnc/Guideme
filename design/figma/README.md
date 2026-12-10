# Kit Figma GuideMe.bzh (6 décembre 2026)

- Pages à importer avec html.to.design (largeur 1600) : https://kevincdnc.github.io/Guideme/design-system/ (fondations.html, web.html, mobile.html)
- `tokens.json` : couleurs, rayons, ombres, polices (format W3C Design Tokens, plugin Tokens Studio)
- `svg/` : icones, types, pins, distinctions, drapeaux, marque

Régénérer : scripts de capture dans le scratchpad de session (Playwright + styles calculés).
- Page « Écrans » (9 décembre 2026) : https://guideme.bzh/design-system/ecrans.html (largeur 1600) : pop-up d'accueil, connexion (3 étapes), activer sa position (+ variante bloquée), ordinateur 1440 × 900 et mobile 390 × 844 ; images de partage 1200 × 630 et 1200 × 1200 ; signature e-mail 600 × 160. PNG de chaque écran dans `public/design-system/ecrans/`.
- Page « Partage » (10 décembre 2026) : https://guideme.bzh/design-system/partage.html (largeur 1600) : images de partage, accueil (carte du Finistère en polaroïd) et fiche (photo du lieu en polaroïd), en 1200 × 630, 1200 × 1200, 1080 × 1350, 1080 × 1920 et 1000 × 1500. Calques éditables ; JPG (< 300 ko) et PNG de chaque format dans `public/design-system/partage/`. Régénérer : `node design/figma/build-partage.cjs` (la capture de la carte, `partage/carte-finistere.jpg`, vient de l'app à 2×).
- `tests.html` : derniers essais à ajuster (connexion v3, motifs bretons, popup géoloc v2), généré par `build-tests.cjs` à partir des captures figées des scripts de maquette.
