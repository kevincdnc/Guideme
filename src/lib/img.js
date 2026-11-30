// Image à la bonne taille pour son emplacement (perfs : on ne télécharge jamais une photo de 1280 px
// pour une vignette de 80 px).
//  - Wikimedia Commons : on demande la vignette de la largeur voulue (tailles standard, déjà en cache chez eux)
//  - photos locales (public/photos/x.webp) : versions réduites générées par scripts/build-thumbs.py
const COMMONS = [120, 250, 330, 500, 960, 1280];
export function sized(src, w) {
  if (!src) return src;
  if (/upload\.wikimedia\.org\/.+\/\d+px-/.test(src)) {
    const best = COMMONS.find((x) => x >= w) || 1280;
    return src.replace(/\/(\d+)px-/, (m, cur) => `/${Math.min(best, Number(cur))}px-`);
  }
  const m = src.match(/^(.*\/photos\/)([^/]+\.webp)$/);
  if (m) {
    if (w <= 240) return `${m[1]}w240/${m[2]}`;
    if (w <= 640) return `${m[1]}w640/${m[2]}`;
  }
  return src;
}
