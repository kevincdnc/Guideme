// Image à la bonne taille pour son emplacement (perfs : on ne télécharge jamais une photo de 1280 px
// pour une vignette de 80 px).
//  - photos principales de Wikimedia Commons : hébergées sur le site (scripts/fetch-photos.mjs,
//    src/data/localPhotos.json) en 240, 640 et 1280 px
//  - autres photos Commons : on demande la vignette de la largeur voulue (tailles standard, déjà en cache chez eux)
//  - photos locales (public/photos/x.webp et photos/studio/x.webp) : versions réduites générées par scripts/build-thumbs.py
import LOCAL from '../data/localPhotos.json';

const BASE = (import.meta.env && import.meta.env.BASE_URL) || globalThis.process?.env?.GUIDEME_BASE || '/Guideme/';
const COMMONS = [120, 250, 330, 500, 960, 1280];
export function sized(src, w) {
  if (!src) return src;
  if (/upload\.wikimedia\.org\/.+\/\d+px-/.test(src)) {
    const local = LOCAL[src.replace(/\/\d+px-/, '/1280px-')];
    if (local) return w <= 240 ? `${BASE}photos/w240/c-${local}` : w <= 640 ? `${BASE}photos/w640/c-${local}` : `${BASE}photos/c/${local}`;
    const best = COMMONS.find((x) => x >= w) || 1280;
    return src.replace(/\/(\d+)px-/, (m, cur) => `/${Math.min(best, Number(cur))}px-`);
  }
  const m = src.match(/^(.*\/photos\/(?:studio\/)?)([^/]+\.webp)$/);
  if (m) {
    if (w <= 240) return `${m[1]}w240/${m[2]}`;
    if (w <= 640) return `${m[1]}w640/${m[2]}`;
  }
  return src;
}
