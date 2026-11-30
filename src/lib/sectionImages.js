// Une image par partie du récit (fiche et Studio).
// section.image : adresse de la photo (src), ou son numéro dans photos + archives (ancien format),
// ou false (aucune photo) ; sinon, la photo dont la légende partage le plus de mots avec le texte.
const words = (t) => new Set(String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[a-z0-9]{4,}/g) || []);

export const imagePool = (place) => [...(place.photos || []), ...(place.archives || [])];

export function sectionImages(place) {
  const pool = imagePool(place);
  const used = new Set();
  const out = {};
  const parts = (place.sections || []).filter((x) => x.paragraphs);
  parts.forEach((x) => {
    const i = typeof x.image === 'string' ? pool.findIndex((p) => p.src === x.image) : Number.isInteger(x.image) ? x.image : -1;
    if (i >= 0 && pool[i]) { out[x.id] = pool[i]; used.add(i); }
  });
  parts.forEach((x) => {
    if (out[x.id] || x.image === false) return;
    const w = words(x.title + ' ' + x.paragraphs.join(' '));
    let best = -1, score = -1;
    pool.forEach((img, i) => {
      if (used.has(i)) return;
      let n = 0; words(img.caption || '').forEach((t) => { if (w.has(t)) n += 1; });
      if (n > score) { score = n; best = i; }
    });
    if (best >= 0) { out[x.id] = pool[best]; used.add(best); }
  });
  return out;
}
