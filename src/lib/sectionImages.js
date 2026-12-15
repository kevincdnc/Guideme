// Une image par partie du récit (fiche et Studio).
// section.image : adresse de la photo (src), ou son numéro dans photos + archives (ancien format),
// ou false (aucune photo) ; sinon, choix automatique d'après les mots partagés entre la légende et le texte.
// Règle du récit : UNE SEULE image d'archives (de préférence une carte postale ancienne), placée dans la partie
// qu'elle illustre le mieux ; les autres parties sont illustrées par des photos actuelles. Le reste des archives
// reste dans l'onglet « Archives » de la galerie.
const words = (t) => new Set(String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{4,}/g) || []);
const POSTCARD = /carte postale|postcard|villard|l[ée]vy|neurdein|\bLL\b|\bND\b|\bELD\b/i;

export const imagePool = (place) => [...(place.photos || []), ...(place.archives || [])];

export function sectionImages(place) {
  const pool = imagePool(place);
  const nPhotos = (place.photos || []).length;
  const isArchive = (i) => i >= nPhotos;
  const used = new Set();
  const out = {};
  const parts = (place.sections || []).filter((x) => x.paragraphs);
  const overlap = (x, img) => { const w = words(x.title + ' ' + x.paragraphs.join(' ')); let n = 0; words(img.caption || '').forEach((t) => { if (w.has(t)) n += 1; }); return n; };
  parts.forEach((x) => {
    const i = typeof x.image === 'string' ? pool.findIndex((p) => p.src === x.image) : Number.isInteger(x.image) ? x.image : -1;
    if (i >= 0 && pool[i]) { out[x.id] = pool[i]; used.add(i); }
  });
  const free = (x) => !out[x.id] && x.image !== false;
  // La carte postale du récit (si aucune archive n'a été choisie à la main)
  if (![...used].some(isArchive)) {
    let best = null;
    parts.filter(free).forEach((x, k) => pool.forEach((img, i) => {
      if (!isArchive(i)) return;
      const s = overlap(x, img) * 2 + (POSTCARD.test(`${img.caption} ${img.credit}`) ? 1 : 0) - k * 0.01;
      if (!best || s > best.s) best = { s, x, i };
    }));
    if (best) { out[best.x.id] = pool[best.i]; used.add(best.i); }
  }
  // Les autres parties : photos actuelles
  parts.forEach((x) => {
    if (!free(x)) return;
    let best = -1, score = -1;
    pool.forEach((img, i) => {
      if (used.has(i) || isArchive(i)) return;
      const n = overlap(x, img);
      if (n > score) { score = n; best = i; }
    });
    if (best >= 0) { out[x.id] = pool[best]; used.add(best); }
  });
  return out;
}
