// Résumé des lieux pour l'accueil (généré par scripts/build-places-index.mjs depuis places.js).
// Le contenu complet d'une fiche vient de places.js, chargé avec la fiche.
import INDEX from './placesIndex.json' with { type: 'json' };

export * from './meta.js';
export const PLACES = INDEX;
export const getPlace = (id) => PLACES.find((p) => p.id === id);
