// App : contenu complet d'une fiche, chargé à son ouverture (un petit fichier par lieu)
// au lieu du contenu de toutes les fiches d'un coup.
import { finalizePlace, withDrafts, withHero, withPublished } from './placeFinalize.js';

const FILES = import.meta.glob('./places/*.js');
const cache = new Map();

export function loadPlace(id) {
  const file = FILES[`./places/${id}.js`];
  if (!file) return Promise.resolve(null);
  if (!cache.has(id)) {
    cache.set(id, file().then((m) => finalizePlace(withPublished(withHero(withDrafts([m.default])[0])))).catch((e) => { cache.delete(id); throw e; }));
  }
  return cache.get(id);
}
