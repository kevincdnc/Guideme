import { sized } from '../../lib/img.js';
import { TYPE_ICONS } from '../../data/typeIcons.js';

// Repères des pépites : formes, couleurs et images (pins, points) dessinées pour la carte, et leur écartement.
export const PIN_PATH = 'M22 53C22 53 3 37.5 3 22A19 19 0 1 1 41 22C41 37.5 22 53 22 53Z';
export const LOCK = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>';
export const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
export const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Vignette légère (120 px) pour l'info-bulle
export const thumbOf = (p) => sized(p.thumb || p.hero?.src || '', 500);

export const STAR_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L12 16.9l-5.25 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>';

export const PIN_STATES = ['n', 'v', 'w']; // normal, visité, to-do
export function drawPin(theme, typeKey, state) {
  return new Promise((resolve) => {
    const r = 2; // haute densité
    const W = theme === 'bd' ? 47 : 48;
    const c = document.createElement('canvas'); c.width = c.height = W * r;
    const ctx = c.getContext('2d'); ctx.scale(r, r);
    const iconColor = theme === 'bd' ? (state === 'v' ? '#fff' : '#111') : (state === 'w' ? '#FFB900' : '#fff');
    const svg = TYPE_ICONS[typeKey] ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="96" height="96" color="${iconColor}" fill="none">${TYPE_ICONS[typeKey].replace(/__U__/g, 'gl')}</svg>` : '';
    if (theme === 'bd') {
      // disque blanc cerné de noir, ombre portée décalée (style BD)
      const fill = state === 'v' ? '#16a34a' : state === 'w' ? '#FFB900' : '#fff';
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(23.5 + 3, 23.5 + 3, 20.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(23.5, 23.5, 19.25, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#111'; ctx.stroke();
    } else {
      // tuile noire arrondie, liseré blanc, ombre douce
      const fill = state === 'v' ? '#16a34a' : '#111';
      ctx.save(); ctx.shadowColor = 'rgba(17,17,17,.3)'; ctx.shadowBlur = 4; ctx.shadowOffsetY = 2;
      ctx.beginPath(); ctx.roundRect(6, 6, 36, 36, 10); ctx.fillStyle = fill; ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.roundRect(6, 6, 36, 36, 10); ctx.lineWidth = 2.5; ctx.strokeStyle = '#fff'; ctx.stroke();
    }
    const done = () => resolve({ width: c.width, height: c.height, data: ctx.getImageData(0, 0, c.width, c.height).data });
    if (!svg) { done(); return; }
    const img = new Image();
    img.onload = () => { const s = theme === 'bd' ? 22.5 : 20; ctx.drawImage(img, (W - s) / 2, (W - s) / 2, s, s); done(); };
    img.onerror = done;
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  });
}

// État XS (mobile, 100 % et moins) : point de 8 px de la couleur de l'état, contour noir de 2 px
// Voile sombre sur la carte au survol d'un type ou d'un territoire dans la popup de progression (ordinateur ; était 0.5)
export const VOILE_PROGRESS = 0.3;
export const XS_PX = 12; // 8 px de couleur + 2 px de contour de chaque côté
export function drawDot(state) {
  const r = 2; const c = document.createElement('canvas'); c.width = c.height = XS_PX * r;
  const ctx = c.getContext('2d'); ctx.scale(r, r);
  ctx.beginPath(); ctx.arc(XS_PX / 2, XS_PX / 2, XS_PX / 2, 0, Math.PI * 2); ctx.fillStyle = '#111'; ctx.fill();
  ctx.beginPath(); ctx.arc(XS_PX / 2, XS_PX / 2, 4, 0, Math.PI * 2); ctx.fillStyle = state === 'v' ? '#16a34a' : state === 'w' ? '#FFB900' : '#fff'; ctx.fill();
  return { width: c.width, height: c.height, data: ctx.getImageData(0, 0, c.width, c.height).data };
}

// Pins trop proches : seul le pin d'une ville ou d'un village se décale (le monument, lui, est à sa place exacte).
// À chaque niveau de zoom, la ville s'écarte des autres lieux, à l'opposé d'eux, juste assez pour que les pins
// ne se chevauchent plus (diamètre du pin + 2 px) ; le décalage diminue en zoomant et disparaît quand les lieux
// sont assez éloignés à l'écran.
export const metersPerPx = (z, lat) => (156543.034 * Math.cos((lat * Math.PI) / 180)) / 2 ** (z + 1); // tuiles de 512 px
export function pinOffsets(places, zooms, diamAt) {
  const pts = places.filter((p) => p.available);
  const towns = pts.filter((p) => p.tags?.includes('ville'));
  const others = pts.filter((p) => !p.tags?.includes('ville'));
  // position en mètres (est, sud) d'un lieu par rapport à la ville
  const rel = (t, o) => [(o.coords[0] - t.coords[0]) * 111320 * Math.cos((t.coords[1] * Math.PI) / 180), -(o.coords[1] - t.coords[1]) * 110540];
  // plus petit déplacement (px), dans la direction u, qui libère tous les lieux voisins au zoom z
  const shift = (t, u, z) => {
    const need = diamAt(z) + 2; const mpp = metersPerPx(z, t.coords[1]);
    const near = others.map((o) => rel(t, o).map((v) => v / mpp)).filter(([x, y]) => Math.hypot(x, y) < need * 4);
    let k = 0;
    while (k < need * 4 && near.some(([x, y]) => Math.hypot(u[0] * k - x, u[1] * k - y) < need)) k += 0.5;
    return k;
  };
  // Direction FIXE pour chaque ville (le pin glisse toujours du même côté) : parmi 16 directions,
  // celle qui demande le plus petit décalage sur l'ensemble des zooms
  const DIRS = Array.from({ length: 16 }, (_, i) => [Math.sin((i * Math.PI) / 8), -Math.cos((i * Math.PI) / 8)]);
  const dir = {};
  towns.forEach((t) => {
    let best = null; let bestCost = Infinity;
    DIRS.forEach((u) => { const cost = zooms.reduce((sum, z) => sum + shift(t, u, z), 0); if (cost < bestCost - 0.01) { bestCost = cost; best = u; } });
    if (bestCost > 0) dir[t.id] = best;
  });
  return zooms.map((z) => {
    const out = {};
    Object.entries(dir).forEach(([id, u]) => {
      const k = shift(towns.find((t) => t.id === id), u, z);
      if (k > 0) out[id] = [Math.round(u[0] * k * 10) / 10, Math.round(u[1] * k * 10) / 10];
    });
    return out;
  });
}
