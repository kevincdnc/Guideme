import { createStore, useStore } from './store.js';

// État partagé de l'app pendant la session (rien n'est enregistré) : étapes du démarrage,
// géolocalisation, liens entre la pop-over de progression et la carte.
//   loaderDone : l'écran de chargement (phare) a disparu ; mapReady : la carte est prête ;
//   welcomeOpen : la popup d'accueil est ouverte ; geo : { on, denied } ;
//   terrHover : la souris survole les territoires de la pop-over ; closePops : demande de fermer les bulles de la carte.
export const app = createStore({ loaderDone: false, mapWanted: false, mapReady: false, welcomeOpen: false, geo: { on: false, denied: false }, terrHover: false, closePops: 0 });

export const setApp = (patch) => app.set(patch);
export const useApp = (k) => useStore(app, (s) => s[k]);

// Lance cb dès que app[k] devient vrai (tout de suite s'il l'est déjà). Renvoie de quoi annuler.
export function when(k, cb) {
  if (app.get()[k]) { cb(); return () => {}; }
  const off = app.subscribe((s) => { if (s[k]) { off(); cb(); } });
  return off;
}

// Lance cb à chaque changement de app[k].
export function onChange(k, cb) {
  let prev = app.get()[k];
  return app.subscribe((s) => { if (s[k] !== prev) { prev = s[k]; cb(s[k]); } });
}

// Demande à la carte de fermer ses bulles (pins) ouvertes.
export const closeMapPops = () => app.set((s) => ({ ...s, closePops: s.closePops + 1 }));
