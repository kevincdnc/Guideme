# Étape B : ce qui a été retiré ou déplacé (traçabilité)

Liste produite par l'outil de réécriture. Rien ici n'était visible à l'écran : chaque retrait est prouvé par l'analyse du code et vérifié par les 146 captures.

## Sélecteurs retirés : classe absente du code (58)

Ces sélecteurs visent une classe qu'aucun composant, aucune chaîne HTML ni aucun `classList` ne pose : ils ne s'appliquaient jamais.

- `.anecdote`
- `.anecdote h3`
- `.anecdote p`
- `.anecdote.is-reading`
- `.app .rail-wrap .tag-menu`
- `.app .rail-wrap.is-list .tag-menu`
- `.app .rail-wrap:not(.is-list) .tag-menu`
- `.guide--modal .anecdote`
- `.guide--page .anecdote`
- `.guide--panel .anecdote`
- `.lux-chips`
- `.lux-clear`
- `.lux-fhead`
- `.lux-filters`
- `.lux-filters .lux-kicker`
- `.lux-filters em`
- `.lux-filters h3`
- `.lux-kicker`
- `.lux-logo`
- `.lux-logo svg`
- `.mf-actives`
- `.mf-family`
- `.mf-family.is-on .mf-subs`
- `.mf-subs`
- `.mf-subs .tag--zone`
- `.mf-subs .tag--zone .tag-zone-flag`
- `.mfilters--panel .mf-actives`
- `.mfilters--panel .mf-family`
- `.mfilters--panel .mf-subs`
- `.progress-cat-label`
- `.progress-cat-label svg`
- `.progress-cat-label svg.type-icon`
- `.progress-cats li:hover .progress-cat-label`
- `.progress-cats li:hover .progress-cat-label svg.type-icon`
- `.progress-hint`
- `.rail-wrap .tag-menu`
- `.rail-wrap.is-list .tag-menu`
- `.rail-wrap:not(.is-list) .tag-menu`
- `.side-fhead-act`
- `.side-search`
- `.side-search input`
- `.side-search:focus-within`
- `.sidebar .tag-menu`
- `.tag-menu`
- `.tag.tag--sm .lux-logo`
- `.tl-track`
- `.tl-track li`
- `.tl-track li p`
- `.tl-track li p .place-link`
- `.tl-track li:hover`
- `.tl-track ol`
- `.tl-track ol::-webkit-scrollbar`
- `.tl-track::after`
- `.tool-group .map-settings`
- `.tool-group .map-settings:first-child>.tool-btn`
- `.tool-group .map-settings>.tool-btn`
- `.tool-group .map-settings>.tool-btn.is-open`
- `.v2 .section-head`

## Animations en double (2)

`@keyframes stampV3` était défini 3 fois : seule la dernière version s'appliquait, les deux premières sont retirées.

## Déclarations écrasées (249)

Même sélecteur, même contexte, même propriété (ou côté couvert par un raccourci : `margin-bottom` puis `margin`) redéfinie plus loin : seule la dernière comptait. Les replis volontaires pour navigateurs anciens (`100vh` puis `100dvh`, `clamp()`…) sont gardés.

## Règles placées dans un fichier plus loin que celui de leur composant (217)

L'ordre de la cascade l'impose : à spécificité égale, ces règles doivent passer après une règle d'un autre fichier. Elles sont regroupées sous un titre « (suite) » dans le fichier d'arrivée.

| De | Vers | Règles |
|---|---|---|
| screens/welcome.css | screens/navigation.css | 32 |
| screens/map.css | screens/guide-blocks.css | 14 |
| screens/map.css | components/tags.css | 11 |
| screens/map.css | screens/navigation.css | 10 |
| screens/progress.css | screens/account.css | 10 |
| screens/welcome.css | screens/account.css | 9 |
| screens/guide.css | screens/guide-blocks.css | 8 |
| components/tags.css | screens/account.css | 8 |
| screens/guide-blocks.css | screens/progress.css | 8 |
| screens/guide-blocks.css | screens/account.css | 7 |
| components/buttons.css | components/tags.css | 6 |
| screens/map.css | components/dialogs.css | 6 |
| screens/map.css | screens/account.css | 6 |
| screens/guide.css | screens/progress.css | 5 |
| components/tags.css | components/dialogs.css | 5 |
| screens/guide.css | screens/account.css | 5 |
| screens/guide-blocks.css | components/dialogs.css | 5 |
| components/tags.css | screens/guide-blocks.css | 5 |
| screens/progress.css | screens/navigation.css | 4 |
| screens/pages.css | screens/guide-blocks.css | 3 |
| components/buttons.css | screens/map.css | 3 |
| screens/profile.css | components/tags.css | 3 |
| screens/profile.css | screens/map.css | 3 |
| base.css | screens/progress.css | 3 |
| screens/navigation.css | screens/account.css | 3 |
| components/dialogs.css | screens/account.css | 3 |
| components/place-card.css | screens/navigation.css | 2 |
| screens/profile.css | screens/guide-blocks.css | 2 |
| screens/map.css | screens/progress.css | 2 |
| components/place-card.css | components/tags.css | 2 |
| screens/guide.css | screens/guide-media.css | 2 |
| base.css | screens/map.css | 2 |
| components/tags.css | screens/progress.css | 2 |
| screens/filters.css | screens/guide-blocks.css | 2 |
| screens/pages.css | screens/guide-media.css | 1 |
| screens/profile.css | screens/progress.css | 1 |
| screens/profile.css | screens/guide-media.css | 1 |
| base.css | components/buttons.css | 1 |
| components/tags.css | screens/navigation.css | 1 |
| components/place-card.css | components/dialogs.css | 1 |
| components/place-card.css | screens/account.css | 1 |
| screens/map.css | screens/guide.css | 1 |
| base.css | components/tags.css | 1 |
| screens/pages.css | screens/guide.css | 1 |
| screens/guide.css | components/dialogs.css | 1 |
| screens/filters.css | screens/account.css | 1 |
| screens/guide-blocks.css | screens/navigation.css | 1 |
| components/dialogs.css | screens/progress.css | 1 |
| components/buttons.css | screens/progress.css | 1 |
| components/buttons.css | screens/account.css | 1 |
