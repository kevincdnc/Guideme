// Garde-fou : signale les textes publiés depuis le Studio (src/data/studioPublished.js).
// Ils remplacent en ligne le texte des fiches : avant de réécrire une fiche, il faut les fusionner
// dans src/data/places/<id>.js puis retirer la clé, sinon le nouveau texte reste masqué.
// Le Studio sert aux photos ; seules ces clés sont attendues.
import studio from '../src/data/studioPublished.js';

const PHOTOS = new Set(['hero', 'photos', 'coverOrdered']);
const found = Object.entries(studio)
  .map(([id, v]) => [id, Object.keys(v).filter((k) => !PHOTOS.has(k))])
  .filter(([, keys]) => keys.length);

if (found.length) {
  console.warn('⚠ Textes publiés depuis le Studio (ils masquent le texte des fiches) :');
  found.forEach(([id, keys]) => console.warn(`  - ${id} : ${keys.join(', ')}`));
} else {
  console.log('studio:check : le Studio ne remplace que des photos.');
}
