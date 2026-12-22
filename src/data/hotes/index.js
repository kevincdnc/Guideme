// Guides de séjour (offre aux hébergeurs) : guideme.bzh/sejour/<slug>/ ouvre GuideMe tel quel,
// avec l'établissement au centre de la carte, ses bonnes adresses et les pépites triées par distance.
// Les fiches ne changent pas. Un fichier par hébergeur, édité par nous.
import campingDeLaBaie from './camping-de-la-baie.js';

export const HOTES = Object.fromEntries([campingDeLaBaie].map((h) => [h.slug, h]));
