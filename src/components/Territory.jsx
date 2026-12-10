// Drapeaux des territoires : drapeau entouré d'un contour de progression (façon jeu).
// Drapeau grisé tant qu'aucun spot du territoire n'est visité.
import { regionOf, grandPaysOf } from '../data/meta.js';

const BASE = (import.meta.env && import.meta.env.BASE_URL) || globalThis.process?.env?.GUIDEME_BASE || '/Guideme/';
export const flagSrc = (r) => `${BASE}territoires/${r.id}.svg`;

// Drapeau affiché pour un territoire : le sien, celui du grand pays, ou du Finistère en attendant
const flagOf = (region) => { const parent = grandPaysOf(region); return region.flag ? flagSrc(region) : parent?.flag ? flagSrc(parent) : `${BASE}territoires/finistere.svg`; };

// Précharge des drapeaux (pas de carrés blancs quand une liste de pays s'affiche)
const preloaded = new Set();
export function preloadFlags(regions) {
  regions.forEach((r) => { const src = flagOf(r); if (preloaded.has(src)) return; preloaded.add(src); const img = new Image(); img.decoding = 'async'; img.src = src; });
}

// Drapeau seul
export function TerritoryFlag({ region, className = '' }) {
  const src = flagOf(region);
  // drapeaux des pays de Cornouaille : affichés tels quels (coins arrondis dans le dessin), sans contour
  const raw = region.flag && region.parent === 'cornouaille';
  return <img className={`terr-flag ${raw ? 'terr-flag--raw' : ''} ${className}`} src={src} alt="" draggable="false" />;
}

// Drapeau rectangulaire entouré d'un contour de progression (même principe que la jauge de la barre) :
// trait vert de 4 px (posé à 2 px du bord pour ne pas être rogné), contour gris de 1 px
export function TerritoryTile({ region, n, total, w = 64 }) {
  const h = Math.round(w / (1.4));
  const gap = 8; // espace entre le drapeau et le contour
  const W = w + gap * 2 + 4, H = h + gap * 2 + 4, inset = 2, r = 10; // même tracé pour le gris et le vert : le vert, plus épais, reste centré sur le gris (comme la jauge Finistère de la barre)
  const pct = total ? Math.round((n / total) * 100) : 0;
  const state = !total ? 'soon' : n === 0 ? 'none' : n === total ? 'full' : 'some';
  return (
    <span className={`terr-tile is-${state}`} style={{ width: W, height: H }}>
      <svg width={W} height={H} aria-hidden="true">
        <rect className="terr-track" x={inset} y={inset} width={W - inset * 2} height={H - inset * 2} rx={r} ry={r} strokeWidth={1} />
        {pct > 0 && <rect className="terr-arc" x={inset} y={inset} width={W - inset * 2} height={H - inset * 2} rx={r} ry={r} strokeWidth={4} pathLength="100" strokeDasharray={`${pct} 100`} />}
      </svg>
      <span className="terr-tile-flag" style={{ width: w, height: h }}><TerritoryFlag region={region} /></span>
      {state === 'full' && <span className="terr-crown" aria-hidden="true"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>}
    </span>
  );
}

// Badge territoire sur la fiche
export function TerritoryBadge({ placeId, className = '' }) {
  const region = regionOf(placeId);
  if (!region) return null;
  return (
    <div className={`terr-badge ${className}`}>
      <span className="terr-badge-flag"><TerritoryFlag region={region} /></span>
      <span className="terr-badge-text"><small>{grandPaysOf(region)?.label || 'Territoire'}</small><b>{region.label}</b></span>
    </div>
  );
}
