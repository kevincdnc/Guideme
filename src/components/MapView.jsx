import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { getGeoPref, setGeoPref, emitGeo } from '../lib/geoPref.js';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { FINISTERE_BOUNDS, TAGS, primaryTagOf } from '../data/meta.js';
import { sized } from '../lib/img.js';

import MAP_STYLE from '../data/mapFonts.js';
import { protectionBadgesHtml } from './Protections.jsx';
import { TYPE_ICONS } from '../data/typeIcons.js';
import FINISTERE_MASK from '../data/finistere.json';
import FINISTERE_ZONE from '../data/finistere-zone.json';

// Carte vectorielle (tuiles OpenFreeMap, style construit par scripts/build-map-style.mjs) :
// nette à tous les zooms, avec relief ombré. L'attribution complète est déclarée dans le style.
MAP_STYLE.sources.openmaptiles.attribution = '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> · © <a href="https://www.openmaptiles.org/" target="_blank">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank">les contributeurs OpenStreetMap</a>';

// Médaille pleine (même dessin que l'icône medalSolid de l'app)
const MEDAL_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M8 2l3 6M16 2l-3 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="15" r="6.5" fill="currentColor"/><path d="M12 11.6l1 2.1 2.3.25-1.7 1.6.45 2.25-2.05-1.15-2.05 1.15.45-2.25-1.7-1.6 2.3-.25z" fill="#141414"/></svg>';
// Emblèmes des grands pays (extraits des drapeaux, public/territoires/emblemes/) et leur opacité sur la carte
const EMBLEMES = ['leon', 'cornouaille'];
// mobile : teinte légère et identique pour les grands pays et les pays (l'emblème reste sur Léon et Cornouaille)
const ZONE_FILL_MOBILE = 0.2;
// lion noir du Léon plus présent (il paraissait sous le calque jaune) ; bélier blanc de Cornouaille inchangé
const EMBLEME_OPACITY = { leon: 0.6, cornouaille: 0.8 };
// Bélier plus haut que large : réduit pour peser visuellement autant que le lion
const EMBLEME_SCALE = ['match', ['get', 'id'], 'cornouaille', 0.8, 1];
// Grands pays : teinte plus foncée et plus couvrante, pour faire ressortir l'emblème
// intérieur plus transparent (la carte se lit dessous), contour de la même couleur, inchangé
const GRAND_FILL = { leon: { color: '#E6B800', opacity: 0.24 }, cornouaille: { color: '#1E46D8', opacity: 0.22 } };
// Contours des zones (public/territoires/zones.json, ~190 Ko) : chargés à la première utilisation
let TERRITOIRES = null;
let zonesPromise = null;
const loadZones = () => (zonesPromise ||= fetch(`${import.meta.env.BASE_URL}territoires/zones.json`).then((r) => r.json()).then((d) => { TERRITOIRES = d; return d; }));
// Point d'ancrage de l'emblème : centre de gravité du plus grand polygone du territoire
function labelPoint(id) {
  const f = TERRITOIRES.features.find((x) => x.properties.id === id);
  const polys = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates];
  const area = (r) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  const ring = polys.map((p) => p[0]).sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)))[0];
  let cx = 0, cy = 0; const A = area(ring);
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; const c = p[0] * q[1] - q[0] * p[1]; cx += (p[0] + q[0]) * c; cy += (p[1] + q[1]) * c; });
  return [cx / (6 * A), cy / (6 * A)];
}

// Pictogrammes des repères, selon le type de lieu
const PIN_ICONS = {
  // Icônes v2 (design/icones-v2) : linéaires, arrondies, lisibles en petit
  lighthouse: '<path d="M8.6 20.5L10 11h4l1.4 9.5"/><path d="M7 20.5h10"/><path d="M9 11h6"/><path d="M10.2 11V8h3.6v3"/><path d="M10.2 8a1.8 1.8 0 013.6 0"/><path d="M5 6.5l2.6.9M19 6.5l-2.6.9"/>',
  beach: '<path d="M4 11.5a8 8 0 0116 0z"/><path d="M12 3.5v-.5"/><path d="M12 11.5v6"/><path d="M3 20.5c3-1.9 6-1.9 9 0s6 1.9 9 0"/>',
  cliff: '<path d="M3.5 15.5l5-7.5 3.2 4.3L15.5 6l5 9.5z"/><path d="M3 20c3-1.9 6-1.9 9 0s6 1.9 9 0"/>',
  port: '<path d="M12 7v13.5"/><path d="M8.5 10.5h7"/><path d="M5 13.5a7 7 0 0014 0"/><path d="M3.5 15l1.5-1.5 1.5 1.5M17.5 15l1.5-1.5 1.5 1.5"/><circle cx="12" cy="4.8" r="2.2"/>',
  church: '<path d="M5.5 20.5v-8.5L12 7l6.5 5v8.5"/><path d="M4 20.5h16"/><path d="M12 2.5v4M10.4 4.2h3.2"/><path d="M10 20.5v-3a2 2 0 014 0v3"/>',
  fire: '<path d="M3.8 8.7c0-1.7 3.7-2.7 8.2-2.7s8.2 1 8.2 2.7-3.7 2.6-8.2 2.6-8.2-.9-8.2-2.6z"/><path d="M6.6 20l1-8.7h3l.3 8.7z"/><path d="M13.1 20l.3-8.7h3l1 8.7z"/>',
}

// Couleur du badge selon le type de lieu
// Une seule couleur pour tous les types : noir GuideMe (pictogramme jaune) ; vert une fois visité
const PIN_COLOR = '#111111';
// Point (lng, lat) dans les terres du Finistère (contour simplifié)
// Pictogramme du repère → icône du set validé
const PIN_TYPE = { lighthouse: 'phare', beach: 'plage', cliff: 'nature', port: 'port', church: 'histoire', fire: 'prehistoire', town: 'villes' };
// Type d'épingle : icône de la fiche, sinon sa première catégorie (jamais le phare par défaut)
const TYPE_OF_TAG = { nature: 'nature', phare: 'phare', histoire: 'histoire', plage: 'plage', port: 'port', prehistoire: 'prehistoire', ville: 'villes' };
const FILTER_TYPE = { ...TYPE_OF_TAG, legende: 'legende' };
// Pictogramme du pin : avec un filtre de type actif, celui du filtre (on demande les phares, on voit des phares) ;
// sinon « ville » d'abord, puis l'icône de la fiche, puis son premier tag connu
const pinType = (p, filter) => {
  const tags = p.tags || [];
  const hit = filter?.length && tags.find((t) => filter.includes(t) && FILTER_TYPE[t]);
  if (hit) return FILTER_TYPE[hit];
  if (tags.includes('ville')) return 'villes';
  return PIN_TYPE[p.icon] || TYPE_OF_TAG[tags.find((t) => TYPE_OF_TAG[t])] || 'histoire';
};

// Motifs dessinés à la volée (pas de fichier image) : petites vagues sur la mer, arbres sur les forêts.
function patternImage(draw, size) {
  const r = 2; // net sur écrans haute densité
  const c = document.createElement('canvas');
  c.width = c.height = size * r;
  const ctx = c.getContext('2d');
  ctx.scale(r, r);
  draw(ctx, size);
  return { width: c.width, height: c.height, data: ctx.getImageData(0, 0, c.width, c.height).data };
}
const drawWaves = (ctx, n) => {
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  const wave = (x, y) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4, y - 4, x + 8, y); ctx.quadraticCurveTo(x + 12, y + 4, x + 16, y); ctx.stroke(); };
  wave(10, 18); wave(n / 2 + 14, n / 2 + 24);
};
// Thème BD : vagues en grille, grosses et très discrètes
const drawWavesBD = (ctx) => {
  // grille serrée de petites vagues très discrètes (quinconce)
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  const wave = (x, y) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 3.5, y - 3.2, x + 7, y); ctx.quadraticCurveTo(x + 10.5, y + 3.2, x + 14, y); ctx.stroke(); };
  wave(4, 10); wave(24, 30);
};
const BD_PAINT = [
  // couleurs de la mer et de la terre : réglage « Mer / Terre » (valeurs par défaut propres au thème BD)
  ['water_shallow', 'line-opacity', 0], ['water_outline', 'line-opacity', 0],
  ['water_waves', 'fill-opacity', 0],
  // Tons pastel et clairs : la carte s'efface derrière les repères
  ['landuse_residential', 'fill-color', '#F1E8C8'],
  ['landcover_wood', 'fill-color', '#AEDB94'], ['landcover_grass', 'fill-color', '#D3EDB5'], ['park', 'fill-color', '#AEDB94'],
  ['landcover_wood', 'fill-opacity', 0.85], ['landcover_grass', 'fill-opacity', 0.7],
  ['landcover_sand', 'fill-color', '#FFE7A3'],
  ['waterway_river', 'line-color', '#8ccff7'], ['waterway_other', 'line-color', '#8ccff7'],
  ['hillshade', 'hillshade-exaggeration', 0.2],
  ['voile', 'fill-opacity', 0],
  // noms en brun foncé tiré du jaune GuideMe (côté authentique, « nature »), halo crème
  ['label_city', 'text-color', '#2a190a'], ['label_town', 'text-color', '#2a190a'], ['label_village', 'text-color', '#382412'], ['label_other', 'text-color', '#54412e'],
  ['label_city_capital', 'text-color', '#2a190a'],
  ['label_city', 'text-halo-color', '#ffffff'], ['label_town', 'text-halo-color', '#ffffff'], ['label_village', 'text-halo-color', '#ffffff'], ['label_other', 'text-halo-color', '#ffffff'], ['label_city_capital', 'text-halo-color', '#ffffff'],
  ['water_name_point_label', 'text-color', '#3d7fc4'], ['water_name_line_label', 'text-color', '#3d7fc4'],
];
const drawTrees = (ctx) => {
  const tree = (x, y, s) => {
    ctx.fillStyle = 'rgba(70,120,50,0.25)'; ctx.beginPath(); ctx.ellipse(x + 1.5, y + s * 0.9, s * 0.8, s * 0.35, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6cbf55'; ctx.beginPath(); ctx.arc(x, y, s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8fd673'; ctx.beginPath(); ctx.arc(x - s * 0.3, y - s * 0.3, s * 0.5, 0, Math.PI * 2); ctx.fill();
  };
  tree(9, 10, 5); tree(28, 22, 6); tree(12, 32, 4.5);
};

// Zoom arrière maximal : le Finistère et la Bretagne jusqu'à Saint-Malo et Redon environ
// (un peu plus haut et plus bas sur mobile, écran en hauteur)
// Écran tactile sans survol : les pins ne se « réveillent » qu'à la sélection
const NO_HOVER = typeof window !== 'undefined' && !!window.matchMedia?.('(hover: none)').matches;

const MAX_BOUNDS = typeof window !== 'undefined' && window.innerWidth < 900
  ? [[-6.4, 45.9], [-1.7, 51.1]] // en hauteur, de la marge pour déplacer la carte même dézoomée à 70 % (et voir le Finistère sous la popup)
  : [[-9.5, 47.0], [-1.7, 49.3]]; // à l'ouest, de la marge pour la fiche posée sur la carte

// Précharge en arrière-plan les tuiles du Finistère aux petits zooms (mises en cache par
// l'app hors ligne), pour que le zoom soit immédiat. Désactivé en mode « économie de données ».
// Style de la carte selon l'appareil (perfs) :
//  - relief (tuiles d'altitude, ~100 Ko chacune) limité au niveau 8 en 512 px : il reste très discret (exagération 0,2)
//  - téléphones : pas de relief du tout (moins de données, moins de calcul pour la carte graphique)
const COARSE = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
function mapStyle() {
  const st = { ...MAP_STYLE, sources: { ...MAP_STYLE.sources } };
  if (COARSE) {
    delete st.sources.terrain;
    st.layers = MAP_STYLE.layers.filter((l) => l.source !== 'terrain');
  } else if (st.sources.terrain) {
    // tuiles de 512 px : 4 fois moins de tuiles d'altitude pour le même relief discret ;
    // relief masqué au départ, allumé une fois la carte affichée (il ne retarde plus l'ouverture)
    st.sources.terrain = { ...st.sources.terrain, maxzoom: 8, tileSize: 512 };
    st.layers = MAP_STYLE.layers.map((l) => (l.id === 'hillshade' ? { ...l, layout: { ...l.layout, visibility: 'none' } } : l));
  }
  return st;
}

// Préchargement des tuiles du Finistère pour le hors-ligne : seulement sur ordinateur, en wifi ou filaire,
// et bien après l'ouverture (il ne doit jamais ralentir le premier affichage).
async function prefetchTiles() {
  try {
    if (navigator.connection?.saveData || COARSE) return;
    if (/^(slow-2g|2g|3g)$/.test(navigator.connection?.effectiveType || '') || navigator.connection?.type === 'cellular') return;
    const tj = await (await fetch(MAP_STYLE.sources.openmaptiles.url)).json();
    const tpl = tj.tiles[0];
    const [[w, so], [e, n]] = FINISTERE_BOUNDS;
    const urls = [];
    for (let z = 7; z <= 10; z++) {
      const x = (lon) => Math.floor(((lon + 180) / 360) * 2 ** z);
      const y = (lat) => Math.floor(((1 - Math.log(Math.tan((lat * Math.PI) / 180) + 1 / Math.cos((lat * Math.PI) / 180)) / Math.PI) / 2) * 2 ** z);
      for (let tx = x(w); tx <= x(e); tx++) for (let ty = y(n); ty <= y(so); ty++) urls.push(tpl.replace('{z}', z).replace('{x}', tx).replace('{y}', ty));
    }
    for (let i = 0; i < urls.length; i += 6) await Promise.all(urls.slice(i, i + 6).map((u) => fetch(u).catch(() => {})));
  } catch (e) { /* préchargement facultatif */ }
}

// Épingle en goutte (un seul tracé SVG : pas de pièce rapportée), pictogramme blanc,
// petite coche quand le lieu est visité, pastille simple vue de loin.
// Repère arrondi et « gras » : grosse tête ronde, pointe courte
const PIN_PATH = 'M22 53C22 53 3 37.5 3 22A19 19 0 1 1 41 22C41 37.5 22 53 22 53Z';
const LOCK = '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>';
const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// Vignette légère (120 px) pour l'info-bulle
const thumbOf = (p) => sized(p.thumb || p.hero?.src || '', 500);

const STAR_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L12 16.9l-5.25 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>';

// Info-bulle : type du lieu, même pictogramme que les tags (pastille noire qui s'ouvre au survol)
function popTypeHtml(place) {
  const t = TAGS.find((x) => x.id === primaryTagOf(place));
  const icon = t && TYPE_ICONS[t.type];
  if (!t || !icon) return '';
  return `<span class="gm-pop-type"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true">${icon.replace(/__U__/g, `${place.id}-type`)}</svg><em>${esc(t.label)}</em></span>`;
}
// Deux chiffres clés : pour les phares, toujours l'allumage et la portée (ou la hauteur)
function popFacts(place) {
  const lh = place.lighthouse;
  if (lh) {
    const year = String(lh.lit || lh.built || '').match(/\d{4}/)?.[0];
    const km = String(lh.range || '').match(/environ ([\d,]+) km/)?.[1];
    const h = String(lh.height || '').match(/^[\d,]+ ?m/)?.[0];
    const out = [];
    if (year) out.push({ value: year, label: 'allumage' });
    if (km) out.push({ value: `${km} km`, label: 'de portée' });
    else if (h) out.push({ value: h.replace(' ', ' '), label: 'de hauteur' });
    if (out.length === 2) return out;
  }
  // légende courte (champ « short » de la fiche), sinon la légende jusqu'à la première virgule
  return (place.facts || []).slice(0, 2).map((f) => ({ value: f.value, label: f.short || f.label.split(/[,(«]/)[0].trim() }));
}

// ---------------------------------------------------------------------------------------------
// Pins dessinés par la carte (WebGL) : une image par thème × type × état, une seule couche pour tous les
// lieux (léger et fluide, même avec plus de 100 lieux). Seul le lieu survolé, sélectionné ou mis en avant
// devient un élément de page (markerEl), pour garder l'info-bulle et ses boutons à l'identique.
// ---------------------------------------------------------------------------------------------
const PIN_STATES = ['n', 'v', 'w']; // normal, visité, to-do
function drawPin(theme, typeKey, state) {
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
const VOILE_PROGRESS = 0.3;
const XS_PX = 12; // 8 px de couleur + 2 px de contour de chaque côté
function drawDot(state) {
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
const metersPerPx = (z, lat) => (156543.034 * Math.cos((lat * Math.PI) / 180)) / 2 ** (z + 1); // tuiles de 512 px
function pinOffsets(places, zooms, diamAt) {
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

function markerEl(place, onSelect, onToggleVisited, onToggleWanted, onOpenPlace, typeFilter) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `gm-marker ${place.available ? 'is-available' : 'is-soon'}`;
  el.dataset.color = place.available ? PIN_COLOR : '#9aa3b2';
  el.style.setProperty('--c', el.dataset.color);
  el.setAttribute('aria-label', `${place.shortTitle}${place.available ? '' : ' (bientôt disponible)'}`);
  const icon = place.available ? PIN_ICONS[place.icon] || PIN_ICONS.lighthouse : LOCK;
  // Pictogramme plein du set validé (mêmes icônes que les tags) ; repli sur l'ancien pictogramme linéaire
  const typeSvg = (cls) => {
    const t = place.available && TYPE_ICONS[pinType(place, typeFilter)];
    if (!t) return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`;
    return `<svg class="${cls} gm-type" viewBox="0 0 48 48" aria-hidden="true" fill="none">${t.replace(/__U__/g, `${place.id}-${cls}`)}</svg>`;
  };
  el.innerHTML = `<span class="gm-marker-body">
    <span class="gm-marker-label">
      ${place.available && thumbOf(place) ? `<span class="gm-pop-img" aria-hidden="true">${popTypeHtml(place)}</span>` : ''}
      <span class="gm-pop-main">
        <span class="gm-pop-head"><span class="gm-pop-name"><i class="gm-label-check" aria-hidden="true">${CHECK_SVG}</i>${esc(place.shortTitle)}</span>${place.available ? `<span class="gm-pop-badges">${protectionBadgesHtml(place)}</span>` : ''}</span>
        ${place.available ? `<span class="gm-pop-commune">${esc(place.commune.split(' · ')[0].split(' & ')[0])}${place.records?.length ? ` · <span class="gm-pop-medals" title="${place.records.length} médaille${place.records.length > 1 ? 's' : ''}">${place.records.length}${MEDAL_SVG}</span>` : ''}</span>` : ''}
        ${place.available ? `<span class="gm-pop-facts">${popFacts(place).map((f) => { return `<span><b>${esc(f.value)}</b><small>${esc(f.label)}</small></span>`; }).join('')}</span>` : ''}
        ${place.available ? `<span class="gm-pop-actions"><span class="gm-pop-open" role="button" tabindex="0">Voir la fiche <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span><span class="gm-pop-flag gm-pop-flag--want gm-has-pop" role="button" tabindex="0" aria-label="Ajouter à ma to-do list">${STAR_SVG}<span class="gm-tip" role="tooltip"><b class="gm-off">Ajouter à ma to-do list</b><b class="gm-on">Dans ma to-do list</b></span></span><span class="gm-pop-flag gm-pop-flag--done gm-has-pop" role="button" tabindex="0" aria-label="Déjà visité">${CHECK_SVG}<span class="gm-tip" role="tooltip"><b class="gm-off">Déjà visité</b><b class="gm-on">Déjà visité</b></span></span></span>` : ''}
      </span>
    </span>
    <span class="gm-pin">
      <svg class="gm-pin-shape" viewBox="0 0 44 56" aria-hidden="true">
        <path d="${PIN_PATH}" transform="translate(0 2.5)" fill="rgba(0,0,0,.22)"/>
        <path d="${PIN_PATH}" fill="var(--c)" stroke="#fff" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M22 53C22 53 10.5 41.5 6.4 31.5H37.6C33.5 41.5 22 53 22 53Z" fill="rgba(0,0,0,.14)"/>
        <circle cx="22" cy="22" r="12.6" fill="rgba(0,0,0,.16)"/>
        <circle cx="22" cy="22" r="12.6" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.3"/>
        <path d="M9.6 16.5A13.5 13.5 0 0 1 18 8.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
      ${typeSvg('gm-pin-icon')}
      <span class="gm-want" aria-hidden="true">${STAR_SVG}</span>
      <span class="gm-check" aria-hidden="true">${CHECK_SVG}</span>
    </span>
    <span class="gm-dot" aria-hidden="true">${typeSvg('gm-dot-icon')}<span class="gm-dot-check">${CHECK_SVG}</span></span>
    <span class="gm-tile" aria-hidden="true"><svg class="gm-tile-shape" viewBox="-3 -3 42 42"><rect width="36" height="36" rx="10"/></svg>${typeSvg('gm-tile-icon')}<i class="gm-tile-check">${CHECK_SVG}</i><i class="gm-tile-want">${STAR_SVG}</i></span>
    <span class="gm-ink" aria-hidden="true">${typeSvg('gm-ink-icon')}</span>
    <span class="gm-marker-ground"></span>
  </span>`;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    onSelect(place.id);
  });
  // Info-bulle : la photo ne se charge qu'au premier survol
  const img = el.querySelector('.gm-pop-img');
  if (img) el.addEventListener('mouseenter', () => { if (!img.style.backgroundImage) img.style.backgroundImage = `url("${thumbOf(place)}")`; });
  // Info-bulle sous le repère quand il n'y a pas la place au-dessus
  el.addEventListener('mouseenter', () => {
    // Bas du repère (point d'ancrage) : ne bouge pas quand l'info-bulle s'ouvre
    // place nécessaire au-dessus = hauteur réelle de l'info-bulle (mesurée une fois) + marge ; sinon dessous
    const map = el.closest('.map')?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const need = (el.__popH || 500) + 24;
    const above = r.bottom - (map?.top || 0) - 40, below = (map?.bottom || window.innerHeight) - r.bottom;
    // mobile : le lieu est recentré à chaque sélection, la pop-over a toujours la place au-dessus
    // déjà ouverte (sélection) : la pop-over garde sa place, elle ne saute pas au survol
    if (!el.classList.contains('is-pop')) el.classList.toggle('pop-below', window.innerWidth >= 900 && above < need && below > above);
    // Ordinateur : la pop-over ne passe jamais sous la colonne de gauche ni hors de la carte. Elle glisse sur le côté
    // (la carte, elle, ne bouge pas) et garde le même écart que les tags du haut avec le bord de la colonne (--sp-12).
    if (window.innerWidth >= 900) {
      const l = el.querySelector('.gm-marker-label');
      el.style.removeProperty('--pop-dx');
      const lr = l?.getBoundingClientRect();
      if (lr?.width > 200) {
        const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sp-12')) || 12;
        const side = document.querySelector('.sidebar')?.getBoundingClientRect();
        const minL = Math.max(map?.left || 0, side && side.width ? side.right : 0) + gap;
        const maxR = (map?.right || window.innerWidth) - gap;
        const dx = lr.left < minL ? minL - lr.left : lr.right > maxR ? maxR - lr.right : 0;
        if (dx) el.style.setProperty('--pop-dx', `${Math.round(dx)}px`);
      }
    }
    requestAnimationFrame(() => {
      const l = el.querySelector('.gm-marker-label'); const h = l?.getBoundingClientRect().height; if (h > 200) el.__popH = h;
      // titre : toujours sur une ligne (on réduit la taille seulement si le nom est très long)
      const t = el.querySelector('.gm-pop-name');
      if (t) {
        t.style.removeProperty('font-size');
        let fs = parseFloat(getComputedStyle(t).fontSize);
        while (fs > 12 && t.scrollWidth > t.clientWidth + 0.5) { fs -= 0.5; t.style.setProperty('font-size', `${fs}px`, 'important'); }
      }
      // chiffres : la plus grande taille qui tient sur une ligne dans sa case
      el.querySelectorAll('.gm-pop-facts b').forEach((b) => {
        b.style.removeProperty('font-size');
        let fs = parseFloat(getComputedStyle(b).fontSize);
        while (fs > 9 && b.scrollWidth > b.clientWidth + 0.5) { fs -= 0.5; b.style.setProperty('font-size', `${fs}px`, 'important'); }
      });
    });
  });
  const bind = (sel, fn) => {
    const node = el.querySelector(sel);
    if (!node) return;
    const go = (e) => { e.stopPropagation(); e.preventDefault(); fn?.(place.id); };
    node.addEventListener('click', go);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') go(e); });
  };
  bind('.gm-pop-flag--done', onToggleVisited);
  bind('.gm-pop-flag--want', onToggleWanted);
  bind('.gm-pop-open', onOpenPlace);
  return el;
}

// Les styles d'info-bulle sont écrits pour :hover ; on les recopie pour la classe .is-pop (ouverte par programme)
let popCssDone = false;
function clonePopCss() {
  if (popCssDone || typeof document === 'undefined') return;
  popCssDone = true;
  const has = /\.gm-marker[\w.-]*:hover/;
  const rep = /(\.gm-marker[\w.-]*):hover/g;
  const walk = (list) => {
    for (let i = list.cssRules.length - 1; i >= 0; i -= 1) {
      const r = list.cssRules[i];
      if (r.cssRules && !r.selectorText) { walk(r); continue; }
      if (!r.selectorText || !has.test(r.selectorText)) continue;
      const sel = r.selectorText.split(',').filter((x) => has.test(x)).map((x) => x.replace(rep, '$1.is-pop')).join(',');
      try { list.insertRule(`${sel}{${r.style.cssText}}`, i + 1); } catch { /* sélecteur non pris en charge */ }
    }
  };
  for (const sh of document.styleSheets) { try { walk(sh); } catch { /* feuille externe */ } }
}

const MapView = forwardRef(function MapView({ markerSize = 'large', onZoomChange, places, selectedId, onSelect, padding, pois, visibleIds, visitedIds, onToggleVisited, wantedIds, onToggleWanted, onOpenPlace, typeFilter = null }, ref) {
  const box = useRef(null);
  const onZoomRef = useRef(onZoomChange);
  onZoomRef.current = onZoomChange;
  const map = useRef(null);
  const markers = useRef({});
  // état courant, lu par les pins de la carte et par les repères « page » créés à la demande
  const stateRef = useRef({});
  stateRef.current = { visited: visitedIds, wanted: wantedIds, visible: visibleIds, selected: selectedId, theme: markerSize, focus: stateRef.current.focus, typeFilter };
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const onToggleRef = useRef(onToggleVisited);
  onToggleRef.current = onToggleVisited;
  const onWantRef = useRef(onToggleWanted);
  onWantRef.current = onToggleWanted;
  const onOpenRef = useRef(onOpenPlace);
  onOpenRef.current = onOpenPlace;

  useImperativeHandle(ref, () => ({
    focusOn(coords, factor = 1.2) {
      const m = map.current;
      if (!m) return;
      const zoom = Math.min(m.getMaxZoom(), m.getZoom() + Math.log2(factor));
      if (window.innerWidth < 900) {
        // Mobile : zoom 130 % (ou le zoom en cours s'il est déjà plus fort), lieu + pop-over centrés
        // entre la barre GuideMe et le panneau blanc du bas ; glissement court (pas de « vol » en arc)
        const z0 = box.current?.__z0 ?? m.__home?.zoom ?? m.getZoom();
        const target = Math.min(m.getMaxZoom(), Math.max(m.getZoom(), z0 + Math.log2(1.3)));
        const bar = document.querySelector('.topbar')?.getBoundingClientRect();
        const panel = document.querySelector('.rail-wrap')?.getBoundingClientRect();
        const h = m.getContainer().clientHeight;
        // sous la barre GuideMe, et sous les filtres actifs posés sur la carte s'il y en a
        const chips = document.querySelector('.map-filters')?.getBoundingClientRect();
        const top = Math.max(bar ? bar.bottom : 70, chips ? chips.bottom + 4 : 0);
        const bottom = panel ? Math.max(0, h - panel.top) : 200;
        // la pop-over s'ouvre au-dessus du pin : on centre l'ensemble pin + pop-over
        m.easeTo({ center: coords, zoom: target, padding: { top, bottom, left: 0, right: 0 }, offset: [0, 62], duration: 420, easing: (t) => 1 - (1 - t) ** 3, essential: true });
      } else {
        // Ordinateur : pin à 30 % du haut de la carte, la pop-over s'ouvre toujours dessous, centrée sous le pin
        const h = m.getContainer().clientHeight;
        // glissement court et régulier (pas de « vol » en arc : moins de tuiles à recharger, pas d'à-coups)
        m.easeTo({ center: coords, zoom, padding: { left: 0, right: 0, ...(padding || {}), top: 0, bottom: Math.round(h * 0.4) }, duration: 550, easing: (t) => 1 - (1 - t) ** 3, essential: true });
      }
    },
    flyTo(coords, zoom = 11.5) {
      map.current?.flyTo({ center: coords, zoom, padding: padding || undefined, speed: 1.4, essential: true });
    },
    fitPoints(points) {
      if (!map.current || !points.length) return;
      const b = new maplibregl.LngLatBounds(points[0], points[0]);
      points.forEach((c) => b.extend(c));
      const pad = padding ? { ...padding, left: (padding.left || 0) + 60, right: (padding.right || 0) + 150, top: (padding.top || 0) + 40 } : 60; // place pour les étiquettes à droite des points
      map.current.fitBounds(b, { padding: pad, maxZoom: 13, duration: 1000 });
    },
    zoomOutMax() {
      const m = map.current;
      if (!m) return;
      const h = m.__home || { center: m.getCenter(), zoom: m.getZoom() };
      // Finistère au centre de la partie visible de la carte (à droite de la colonne sur ordinateur)
      const [[w, s], [e, n]] = FINISTERE_BOUNDS;
      const pad = window.innerWidth >= 900 ? { top: 0, bottom: 0, left: 480, right: 0 } : { top: 70, bottom: 160, left: 0, right: 0 };
      m.flyTo({ center: [(w + e) / 2, (s + n) / 2], zoom: m.getMinZoom(), padding: pad, duration: 900 });
    },
    // Met un territoire en avant (calque couleur) et le cadre dans la partie visible de la carte
    showTerritory(id, color, pad, fitId = null) {
      // Aperçu d'un territoire : aucune info-bulle de lieu ne reste ouverte sur la carte
      box.current?.querySelectorAll('.gm-marker.is-pop').forEach((x) => x.classList.remove('is-pop'));
      if (document.activeElement?.closest?.('.gm-marker')) document.activeElement.blur();
      const m = map.current;
      if (!m || !m.getLayer('territoire-fill')) return;
      if (!TERRITOIRES) { loadZones().then(() => this.showTerritory(id, color, pad, fitId)).catch(() => {}); return; }
      const f = TERRITOIRES.features.find((x) => x.properties.id === id);
      if (!f) return;
      const filter = ['==', ['get', 'id'], id];
      m.setFilter('territoire-fill', filter); m.setFilter('territoire-line', filter);
      const g = GRAND_FILL[id];
      m.setPaintProperty('territoire-fill', 'fill-color', g?.color || color);
      m.setPaintProperty('territoire-line', 'line-color', g?.color || color);
      const fillOp = window.innerWidth < 900 ? ZONE_FILL_MOBILE : (g?.opacity || 0.16);
      m.setPaintProperty('territoire-fill', 'fill-opacity', fillOp);
      m.setPaintProperty('territoire-line', 'line-opacity', 0.9);
      // Liseré blanc du trait de côte masqué : le contour coloré encadre seul la côte
      if (m.getLayer('water_outline')) m.setPaintProperty('water_outline', 'line-opacity', 0);
      const hasEmb = EMBLEMES.includes(id);
      if (hasEmb) m.setFilter('territoire-embleme', filter);
      m.setPaintProperty('territoire-embleme', 'icon-opacity', hasEmb ? EMBLEME_OPACITY[id] : 0);
      // même territoire (retour après un survol de la popup) : on ne coupe pas le survol d'un pays en cours
      const same = m.__terrSel?.id === id;
      m.__terrSel = { id, fill: fillOp, emb: hasEmb ? EMBLEME_OPACITY[id] : 0 };
      if (!same) this.hoverPays(null);
      else if (m.__paysHover) this.hoverPays(...m.__paysHover);
      const ff = (fitId && TERRITOIRES.features.find((x) => x.properties.id === fitId)) || f; // zone à cadrer
      const polys = ff.geometry.type === 'MultiPolygon' ? ff.geometry.coordinates : [ff.geometry.coordinates];
      const b = new maplibregl.LngLatBounds();
      polys.forEach((poly) => poly[0].forEach((c) => b.extend(c)));
      // MapLibre additionne le décalage déjà mémorisé par la carte (colonne de gauche, recadrage précédent)
      // à celui qu'on passe ici : on le remet à zéro sans bouger la vue, sinon la carte part dans la mer.
      const cur = m.getPadding();
      if (cur.left || cur.right || cur.top || cur.bottom) {
        m.stop();
        const c = m.getCanvas();
        const center = m.unproject([c.clientWidth / 2, c.clientHeight / 2]);
        m.jumpTo({ center, padding: { top: 0, right: 0, bottom: 0, left: 0 } });
      }
      // mobile : la carte reste à 100 % (pas de voile sombre autour du territoire)
      // popup de progression (pas de cadrage, pad nul) : voile allégé ; filtre territoire : voile plein
      const voile = window.innerWidth < 900 ? 0 : pad ? 0.5 : VOILE_PROGRESS;
      if (m.getLayer('territoire-voile')) m.setPaintProperty('territoire-voile', 'fill-opacity', voile);
      // les plages (sable) débordent du trait de côte des zones : masquées tant qu'un territoire est affiché
      if (m.getLayer('landcover_sand')) m.setLayoutProperty('landcover_sand', 'visibility', 'none');
      m.__terrSel.voile = voile;
      if (pad) m.fitBounds(b, { padding: pad, maxZoom: 11, duration: 900, essential: true });
      if (m.__terrDiscreet) this.territoryDiscreet(true);
    },
    // Zone du filtre territoire, filtres fermés : mer et carte reviennent à la normale (pas de voile,
    // pas de teinte ni d'emblème), seul reste le contour de la zone, plus fin et plus léger.
    // Filtres ouverts (on = false) : affichage complet de showTerritory.
    territoryDiscreet(on) {
      const m = map.current;
      if (!m || !m.getLayer('territoire-fill')) return;
      m.__terrDiscreet = on;
      const sel = m.__terrSel;
      if (!sel) return;
      m.setPaintProperty('territoire-fill', 'fill-opacity', on ? 0 : sel.fill);
      m.setPaintProperty('territoire-embleme', 'icon-opacity', on ? 0 : sel.emb);
      m.setPaintProperty('territoire-line', 'line-opacity', on ? 0.6 : 0.9);
      m.setPaintProperty('territoire-line', 'line-width', ['interpolate', ['linear'], ['zoom'], 7, on ? 1.2 : 2, 11, on ? 2 : 3]);
      if (m.getLayer('territoire-voile')) m.setPaintProperty('territoire-voile', 'fill-opacity', on ? 0 : sel.voile);
      if (m.getLayer('water_outline')) m.setPaintProperty('water_outline', 'line-opacity', on && !m.getContainer().classList.contains('m-bd') ? 1 : 0);
      if (m.getLayer('landcover_sand')) m.setLayoutProperty('landcover_sand', 'visibility', on ? 'visible' : 'none');
    },
    // Survol d'un pays dans la popup de progression : le grand pays reste sélectionné, le pays survolé
    // ressort (sa couleur, liseré blanc), les autres pays du grand pays sont tracés en pointillés, sans emblème.
    // id null : retour à l'affichage du territoire sélectionné.
    hoverPays(id, color, siblings = []) {
      const m = map.current;
      if (!m || !m.getLayer('pays-survol-fill')) return;
      if (id && !TERRITOIRES) { loadZones().then(() => this.hoverPays(id, color, siblings)).catch(() => {}); return; }
      const on = !!id && TERRITOIRES.features.some((x) => x.properties.id === id);
      m.__paysHover = on ? [id, color, siblings] : null;
      if (on) {
        const f = ['==', ['get', 'id'], id];
        ['pays-survol-fill', 'pays-survol-halo', 'pays-survol-line'].forEach((l) => m.setFilter(l, f));
        m.setFilter('pays-limites', ['in', ['get', 'id'], ['literal', siblings]]);
        m.setPaintProperty('pays-survol-fill', 'fill-color', color || '#fff');
      }
      m.setPaintProperty('pays-survol-fill', 'fill-opacity', on ? 0.62 : 0);
      m.setPaintProperty('pays-survol-halo', 'line-opacity', on ? 0.55 : 0);
      m.setPaintProperty('pays-survol-line', 'line-opacity', on ? 1 : 0);
      m.setPaintProperty('pays-limites', 'line-opacity', on ? 0.6 : 0);
      // le territoire sélectionné s'efface un peu, l'emblème disparaît pendant le survol
      const sel = m.__terrSel;
      if (sel) {
        m.setPaintProperty('territoire-fill', 'fill-opacity', on ? Math.min(sel.fill, 0.18) : sel.fill);
        m.setPaintProperty('territoire-embleme', 'icon-opacity', on ? 0 : sel.emb);
      }
    },
    // Survol d'un type de spot (popup de progression) : voile sombre, seuls les repères de ce type restent visibles
    focusType(tagId) {
      const m = map.current;
      if (!m) return;
      const box = m.getContainer();
      box.classList.toggle('is-focus', !!tagId);
      Object.entries(markers.current).forEach(([id, mk]) => {
        const p = places.find((x) => x.id === id);
        mk.getElement().classList.toggle('is-focus-hit', !!tagId && !!p?.tags?.includes(tagId));
      });
      stateRef.current.focus = tagId || null;
      m.__syncPins?.();
      if (m.getLayer('territoire-voile')) m.setPaintProperty('territoire-voile', 'fill-opacity', tagId ? (window.innerWidth < 900 ? 0.17 : VOILE_PROGRESS) : 0);
    },
    replayIntro() { map.current?.__intro?.(); },
    // Vue par défaut (100 %) : utilisée quand la popup de progression s'ouvre
    // Vue d'ensemble du Finistère à un zoom donné (1 = 100 %), centrée dans l'espace libre (padding)
    homeAt(f = 1, pad) {
      const m = map.current;
      const h = m?.__start || m?.__home;
      if (!h) return;
      m.stop();
      m.easeTo({ center: [-4.29, 48.23] /* milieu du Finistère (de Penmarc'h au nord du Léon) */, zoom: (box.current?.__z0 ?? m.__home.zoom) + Math.log2(f), padding: pad || { top: 0, right: 0, bottom: 0, left: 0 }, duration: 600, easing: (t) => 1 - (1 - t) ** 3 });
    },
    goHome() {
      const m = map.current;
      if (!m?.__home) return;
      m.stop();
      m.easeTo({ center: (m.__start || m.__home).center, zoom: (m.__start || m.__home).zoom, padding: { top: 0, right: 0, bottom: 0, left: 0 }, duration: 700 });
    },
    clearTerritory() {
      const m = map.current;
      if (!m || !m.getLayer('territoire-fill')) return;
      m.setPaintProperty('territoire-fill', 'fill-opacity', 0);
      m.setPaintProperty('territoire-line', 'line-opacity', 0);
      m.setPaintProperty('territoire-embleme', 'icon-opacity', 0);
      m.__terrSel = null;
      m.setPaintProperty('territoire-line', 'line-width', ['interpolate', ['linear'], ['zoom'], 7, 2, 11, 3]);
      this.hoverPays(null);
      if (m.getLayer('landcover_sand')) m.setLayoutProperty('landcover_sand', 'visibility', 'visible');
      if (m.getLayer('territoire-voile')) m.setPaintProperty('territoire-voile', 'fill-opacity', 0);
      if (m.getLayer('water_outline')) m.setPaintProperty('water_outline', 'line-opacity', m.getContainer().classList.contains('m-bd') ? 0 : 1); // thème BD : pas de liseré d'eau
    },
    zoomBy(d) {
      map.current?.easeTo({ zoom: map.current.getZoom() + d, duration: 300 });
    },
    fitFinistere() {
      map.current?.fitBounds(FINISTERE_BOUNDS, { padding: padding || 24, duration: 900 });
    },
    locate() {
      if (!navigator.geolocation) return;
      setGeoPref('on');
      watchMe(true);
    },
    // coupe la géoloc dans l'app (réglage « Ma position » ou mode test) : plus de suivi, plus de point bleu
    stopLocate() {
      setGeoPref('off');
      if (watchRef.current != null) { navigator.geolocation.clearWatch(watchRef.current); watchRef.current = null; }
      map.current?.__me?.remove(); if (map.current) map.current.__me = null;
      emitGeo({ on: false });
    },
    isLocating() { return watchRef.current != null; },
  }));

  // Position de l'utilisateur : suivie en continu dès qu'il a autorisé la géolocalisation,
  // et le point reste affiché en permanence sur la carte.
  const watchRef = useRef(null);
  const flyNext = useRef(false);
  function placeMe(c) {
    const m = map.current;
    if (!m) return;
    if (!m.__me) {
      const el = document.createElement('div');
      el.className = 'gm-me';
      m.__me = new maplibregl.Marker({ element: el }).setLngLat(c).addTo(m);
      el.setAttribute('aria-label', 'Ma position');
    } else m.__me.setLngLat(c);
  }
  function watchMe(fly) {
    if (!navigator.geolocation) return;
    if (fly) flyNext.current = true;
    if (watchRef.current != null) {
      if (fly && map.current?.__me) { map.current.flyTo({ center: map.current.__me.getLngLat(), zoom: 12, padding: padding || undefined }); flyNext.current = false; }
      return;
    }
    watchRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const c = [pos.coords.longitude, pos.coords.latitude];
        placeMe(c); emitGeo({ on: true });
        if (flyNext.current && map.current) { map.current.flyTo({ center: c, zoom: 12, padding: padding || undefined }); flyNext.current = false; }
      },
      (err) => {
        if (err.code !== 1) return; // 1 = refusée par l'utilisateur ou le navigateur
        if (watchRef.current != null) navigator.geolocation.clearWatch(watchRef.current);
        watchRef.current = null; setGeoPref('off'); emitGeo({ on: false, denied: true });
      },
      { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 },
    );
  }
  useEffect(() => {
    if (getGeoPref() !== 'off') navigator.permissions?.query({ name: 'geolocation' }).then((p) => { if (p.state === 'granted') watchMe(false); }).catch(() => {});
    return () => { if (watchRef.current != null) navigator.geolocation.clearWatch(watchRef.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { clonePopCss(); }, []);
  // Survol d'une carte de lieu dans la colonne : le nom du lieu s'affiche sur son repère
  useEffect(() => {
    let cur = null;
    const set = (id) => {
      if (id === cur) return;
      const m0 = map.current;
      if (cur) { const el = markers.current[cur]?.getElement(); el?.classList.remove('is-hinted'); if (el && !el.matches(':hover') && !el.classList.contains('is-selected') && !el.classList.contains('is-pop')) m0?.__release?.(cur); }
      cur = id;
      if (id) m0?.__ensure?.(id)?.getElement().classList.add('is-hinted');
    };
    const over = (e) => set(e.target.closest?.('.place-card[data-id]')?.dataset.id || null);
    document.addEventListener('pointerover', over);
    return () => document.removeEventListener('pointerover', over);
  }, []);

  useEffect(() => {
    const m = new maplibregl.Map({
      container: box.current,
      style: mapStyle(),
      bounds: FINISTERE_BOUNDS,
      // Vue par défaut : tout le Finistère, centré dans la partie visible (à droite de la colonne sur ordinateur), cadré serré
      fitBoundsOptions: { padding: window.innerWidth >= 900 ? { top: 16, bottom: 16, left: 480 + 16, right: 16 } : { top: 80, bottom: 170, left: 12, right: 12 } },
      maxBounds: MAX_BOUNDS,
      minZoom: 6,
      maxZoom: 17,
      maxPitch: 0, // carte 2D
      fadeDuration: 0, // pas de fondu des tuiles : moins de travail pendant le zoom
      refreshExpiredTiles: false,
      // Rendu net sur écrans haute densité, transitions de zoom douces
      // Téléphones : densité limitée à 1,5 (moitié moins de pixels à dessiner qu'en 2, et moins de mémoire,
      // donc moins de risque que le navigateur décharge l'onglet) ; ordinateur : jusqu'à 2
      pixelRatio: Math.min(window.devicePixelRatio || 1, 3), // résolution native de l'écran : textes des villes nets sur mobile
      cooperativeGestures: false,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
    });
    m.touchZoomRotate.disableRotation();
    if (box.current) box.current.__map = m; // accès pour les captures et réglages de carte
    // Fondu blanc le long de la colonne de navigation (sous les repères : inséré juste après le canevas)
    {
      const g = document.createElement('div'); g.className = 'map-side-fade'; m.getCanvasContainer().insertBefore(g, m.getCanvas().nextSibling);
      // Visible seulement tant que la mer occupe le bord gauche : s'efface dès qu'Ouessant touche la colonne
      const side = () => { const q = m.project([-5.14, 48.46]); g.classList.toggle('is-off', q.x < 480 + 12); };
      m.on('move', side); m.once('load', side);
    }
    if (box.current && !box.current.querySelector('.map-veil')) { const v = document.createElement('div'); v.className = 'map-veil'; v.innerHTML = '<span></span>'; box.current.appendChild(v); }
    m.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    // Crédits de la carte : toujours repliés au départ (bouton « i » discret)
    const foldAttrib = () => {
      const a = box.current?.querySelector('.maplibregl-ctrl-attrib');
      if (a) { a.classList.remove('maplibregl-compact-show'); a.removeAttribute('open'); }
    };
    m.once('load', foldAttrib);
    m.once('idle', foldAttrib);
    m.addControl(new maplibregl.ScaleControl({ unit: 'metric', maxWidth: 90 }), 'bottom-left');
    m.on('click', () => onSelectRef.current(null));
    // Trois paliers, comme les cartes de randonnée ou de voyage :
    //  · vue d'ensemble : un point par lieu, tous de la même taille (vert si visité) ;
    //  · zoom local : repères avec pictogramme (coche si visité), sans nom ;
    //  · zoom rapproché : repères + nom. Le survol ou la sélection montrent toujours le nom.
    // Sur petit écran, les repères arrivent un demi-niveau plus tard (moins de place).
    const onZoom = () => {
      const z = m.getZoom();
      const off = window.innerWidth < 900 ? 0.5 : 0;
      const zl = m.__home ? m.__home.zoom + 2 : 11.4; // noms des lieux affichés dès 400 % de la vue par défaut (petits au début)
      const c = box.current?.classList;
      if (!c) return;
      c.toggle('z-dots', z < 9.6 + off);
      c.toggle('z-pins', z >= 9.6 + off && z < zl + off);
      c.toggle('z-labels', z >= zl + off);
      // Niveau de zoom pour l'indicateur (une mise à jour par image au plus)
      if (m.__home) box.current.__z0 = m.__home.zoom; // 100 % = vue par défaut
      // Au-delà de 120 % de la vue par défaut, les points (et petits repères) grossissent progressivement (jusqu'à ×1,6 vers 300 %)
      if (m.__home) {
        const pct = 2 ** (z - m.__home.zoom);
        const k = Math.max(0, Math.min(1, (pct - 1.2) / (3 - 1.2)));
        box.current.style.setProperty('--mk', (1 + 0.6 * k * k * (3 - 2 * k)).toFixed(3));
        box.current.style.setProperty('--zp', pct.toFixed(3)); // niveau de zoom relatif (1 = vue par défaut)
        // Mobile : repères plus petits, de 30 % jusqu'à 200 % de zoom (tailles XS et S), de 15 % au-delà (comme la couche des pins)
        box.current.style.setProperty('--pin-k', window.innerWidth < 900 ? (pct <= 2 ? '0.7' : '0.85') : '1');
      }
      if (!box.current.__raf) box.current.__raf = requestAnimationFrame(() => { box.current.__raf = 0; const zz = m.getZoom(); onZoomRef.current?.({ z: zz, z0: box.current.__z0 ?? zz }); });
      // Anciennes classes (styles existants)
      c.toggle('z-far', z < 9.6 + off);
      c.toggle('z-mid', z >= 9.6 + off && z < zl + off);
    };
    m.on('zoom', onZoom);
    m.once('load', () => {
      // Vue par défaut = 100 % ; on ne peut pas dézoomer en dessous de 70 %
      m.__home = { center: m.getCenter(), zoom: m.getZoom() }; m.__pinTheme?.(stateRef.current.theme); // tailles et décalages calés sur la vraie vue 100 %
      // Vue de départ : 110 % sur ordinateur (100 % reste la référence de l'indicateur de zoom).
      // On entre « dans les nuages » à 100 % puis une courte animation amène à 110 % (m.__intro).
      const desk = window.innerWidth >= 900;
      m.__start = { center: m.__home.center, zoom: m.__home.zoom + (desk ? Math.log2(1.1) : 0) };
      m.setMinZoom(m.__home.zoom + Math.log2(0.7));
      m.__intro = () => {
        // Téléphone : la vue ne bouge pas, les nuages s'écartent (une seule fois : à la toute première visite)
        if (!desk) {
          let seen = false; try { seen = localStorage.getItem('guideme:intro-seen') === '1'; localStorage.setItem('guideme:intro-seen', '1'); } catch (e) { /* stockage indisponible */ }
          if (seen) { m.__cloudOut = 1; m.__placeClouds?.(); return; }
          const t0 = performance.now();
          const step = (t) => { const k = Math.min(1, (t - t0) / 1400); m.__cloudOut = 1 - (1 - k) ** 3; m.__placeClouds?.(); if (k < 1) requestAnimationFrame(step); };
          setTimeout(() => requestAnimationFrame(step), 250);
          return;
        }
        m.stop();
        m.jumpTo({ center: m.__home.center, zoom: m.__home.zoom, padding: { top: 0, right: 0, bottom: 0, left: 0 } });
        m.easeTo({ zoom: m.__start.zoom, duration: 1100, easing: (t) => 1 - (1 - t) ** 3, essential: true });
      };
      // Tout apparaît d'un coup : un voile couvre la carte jusqu'à ce que le thème et les tuiles soient prêts
      const reveal = () => {
        if (m.__revealed) return; m.__revealed = true;
        // mobile : noms de villes et de villages 25 % plus petits
        if (window.innerWidth < 900) ['label_city', 'label_city_capital', 'label_town', 'label_village', 'label_other'].forEach((id) => {
          if (!m.getLayer(id)) return;
          const v = m.getLayoutProperty(id, 'text-size');
          const k = (x) => +(x * 0.75).toFixed(2);
          const nv = typeof v === 'number' ? k(v) : Array.isArray(v) && v[0] === 'interpolate' ? v.map((x, i) => (i >= 4 && i % 2 === 0 && typeof x === 'number' ? k(x) : x)) : v;
          try { m.setLayoutProperty(id, 'text-size', nv); } catch (e) { /* taille non modifiable */ }
        });
        window.__gmMapReady = true; window.dispatchEvent(new Event('gm-map-ready'));
        // relief (ordinateur) : chargé après l'ouverture, sauf en thème BD où il reste masqué
        if (m.getLayer('hillshade')) setTimeout(() => {
          m.__vis = m.__vis || {}; m.__vis.hillshade = 'visible';
          if (!m.getContainer().classList.contains('m-bd')) m.setLayoutProperty('hillshade', 'visibility', 'visible');
        }, 1500);
        // l'ouverture dans les nuages démarre quand l'écran de chargement s'efface
        // popup d'accueil ouverte (ordinateur) : l'ouverture se joue quand on la ferme, pas cachée derrière
        if (window.__gmWelcomeOpen && window.innerWidth >= 900) { m.jumpTo({ center: m.__home.center, zoom: m.__home.zoom }); window.addEventListener('gm-welcome-closed', () => m.__intro(), { once: true }); }
        else if (window.__gmLoaderDone) m.__intro(); else { window.addEventListener('gm-loader-done', () => m.__intro(), { once: true }); m.jumpTo({ center: m.__home.center, zoom: m.__home.zoom }); }
        const v = box.current?.querySelector('.map-veil');
        if (v) { v.classList.add('is-gone'); setTimeout(() => v.remove(), 600); }
      };
      const waitTheme = () => { if (m.__themed) m.once('idle', reveal); else setTimeout(waitTheme, 60); };
      waitTheme();
      setTimeout(reveal, 5000); // filet de sécurité
      onZoom();
      m.addImage('gm-waves', patternImage(drawWaves, 88), { pixelRatio: 2 });
      m.addImage('gm-trees', patternImage(drawTrees, 40), { pixelRatio: 2 });
      m.addLayer({ id: 'water_waves', type: 'fill', source: 'openmaptiles', 'source-layer': 'water', minzoom: 8,
        paint: { 'fill-pattern': 'gm-waves', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0, 9.5, 0.9] } }, 'water_shallow');
      m.addLayer({ id: 'wood_trees', type: 'fill', source: 'openmaptiles', 'source-layer': 'landcover', minzoom: 10.5,
        filter: ['==', ['get', 'class'], 'wood'],
        paint: { 'fill-pattern': 'gm-trees', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 10.5, 0, 12, 1] } }, m.getLayer('hillshade') ? 'hillshade' : undefined);
      // Le Finistère en avant : le reste est grisé, la limite du département est dessinée
      m.addSource('finistere', { type: 'geojson', data: FINISTERE_MASK, tolerance: 0.6 });
      // Tous ces calques passent SOUS les noms de lieux : les textes restent nets et entiers
      const firstLabel = m.getStyle().layers.find((l) => l.type === 'symbol')?.id;
      // Voile blanc léger sur le fond de carte : les repères ressortent mieux
      m.addSource('voile', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[-12, 44], [4, 44], [4, 52], [-12, 52], [-12, 44]]] } } });
      m.addLayer({ id: 'voile', type: 'fill', source: 'voile', paint: { 'fill-color': '#ffffff', 'fill-opacity': 0.22 } }, firstLabel);
      m.addLayer({ id: 'hors-finistere', type: 'fill', source: 'finistere', filter: ['==', ['get', 'role'], 'voisins'],
        paint: { 'fill-color': '#111111', 'fill-opacity': 0.14 } }); // au-dessus des noms : les villes hors Finistère passent sous le voile // hors Finistère : léger voile sombre
      m.addLayer({ id: 'finistere-halo', type: 'line', source: 'finistere', filter: ['==', ['get', 'role'], 'limite'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 4, 12, 8] } }, firstLabel);
      m.addLayer({ id: 'finistere-limite', type: 'line', source: 'finistere', filter: ['==', ['get', 'role'], 'limite'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#7b6cf6', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 2, 12, 3.5], 'line-dasharray': [1.5, 1.6] } }, firstLabel);
      // Noms de villes masqués en vue d'ensemble : ils apparaissent à partir de 111 %
      m.getStyle().layers.filter((l) => /^label_(city|town|village|other)/.test(l.id)).forEach((l) => {
        try { m.setLayerZoomRange(l.id, Math.max(l.minzoom || 0, m.__home.zoom + Math.log2(1.11)), l.maxzoom ?? 24); } catch (e) { /* calque absent */ }
      });
      // Noms de villes hors du Finistère : en retrait (plus transparents)
      m.getStyle().layers.filter((l) => /^label_(city|town|village|other)/.test(l.id)).forEach((l) => {
        try { m.setPaintProperty(l.id, 'text-opacity', ['case', ['within', FINISTERE_ZONE.geometries ? FINISTERE_ZONE.geometries[0] : FINISTERE_ZONE], 1, 0.4]); } catch (e) { /* expression non prise en charge */ }
      });
      // Territoire mis en avant depuis la popup de progression (caché par défaut)
      const EMPTY = { type: 'FeatureCollection', features: [] };
      m.addSource('territoires', { type: 'geojson', data: EMPTY, tolerance: 0.2 });
      // Voile sombre sur toute la carte quand un territoire est mis en avant (il ressort mieux)
      m.addLayer({ id: 'territoire-voile', type: 'fill', source: 'voile', paint: { 'fill-color': '#0b0d12', 'fill-opacity': 0, 'fill-opacity-transition': { duration: 700, delay: 0 } } });
      m.addLayer({ id: 'territoire-fill', type: 'fill', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        paint: { 'fill-color': '#0173BC', 'fill-opacity': 0, 'fill-opacity-transition': { duration: 450 } } });
      m.addLayer({ id: 'territoire-line', type: 'line', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#0173BC', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 2, 11, 3], 'line-opacity': 0, 'line-opacity-transition': { duration: 450 } } });
      // Survol d'un pays dans la popup (grand pays toujours sélectionné) : limites des pays voisins en filigrane,
      // pays survolé teinté de sa couleur avec un liseré blanc lumineux
      m.addLayer({ id: 'pays-limites', type: 'line', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#fff', 'line-width': 1.2, 'line-dasharray': [2, 2], 'line-opacity': 0, 'line-opacity-transition': { duration: 300 } } });
      m.addLayer({ id: 'pays-survol-fill', type: 'fill', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        paint: { 'fill-color': '#fff', 'fill-opacity': 0, 'fill-opacity-transition': { duration: 250 } } });
      m.addLayer({ id: 'pays-survol-halo', type: 'line', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#fff', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 7, 11, 10], 'line-blur': 6, 'line-opacity': 0, 'line-opacity-transition': { duration: 250 } } });
      m.addLayer({ id: 'pays-survol-line', type: 'line', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#fff', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 2.2, 11, 3.2], 'line-opacity': 0, 'line-opacity-transition': { duration: 250 } } });
      // Emblème du grand pays (lion du Léon, bélier de Cornouaille) en filigrane au milieu de sa zone
      m.addSource('territoire-emblemes', { type: 'geojson', data: EMPTY });
      if (m.getLayer('water_outline')) m.setPaintProperty('water_outline', 'line-opacity-transition', { duration: 450 });
      // contours des zones : chargés une fois la carte au repos (ou plus tôt si un filtre de zone les demande)
      const fillZones = () => { loadEmblemes(); return loadZones().then((d) => {
        m.getSource('territoires')?.setData(d);
        m.getSource('territoire-emblemes')?.setData({ type: 'FeatureCollection', features: EMBLEMES.map((id) => ({ type: 'Feature', properties: { id }, geometry: { type: 'Point', coordinates: labelPoint(id) } })) });
      }).catch(() => {}); };
      m.once('idle', () => (window.requestIdleCallback || setTimeout)(fillZones, { timeout: 3000 }));
      m.addLayer({ id: 'territoire-embleme', type: 'symbol', source: 'territoire-emblemes', filter: ['==', ['get', 'id'], ''],
        layout: { 'icon-image': ['concat', 'emb-', ['get', 'id']], 'icon-allow-overlap': true, 'icon-ignore-placement': true,
          'icon-size': ['interpolate', ['exponential', 2], ['zoom'], 7, ['*', EMBLEME_SCALE, 0.25], 9, ['*', EMBLEME_SCALE, 1]] },
        paint: { 'icon-opacity': 0, 'icon-opacity-transition': { duration: 450 } } });
      // emblèmes (~150 Ko) : chargés avec les contours, ils ne servent qu'au filtre de zone
      const loadEmblemes = () => EMBLEMES.forEach((id) => {
        if (m.hasImage(`emb-${id}`)) return;
        const img = new Image();
        img.onload = () => { if (!m.hasImage(`emb-${id}`)) m.addImage(`emb-${id}`, img, { pixelRatio: 2 }); };
        img.src = `${import.meta.env.BASE_URL}territoires/emblemes/${id}.svg`;
      });
      if (zonesPromise) fillZones(); // zones déjà demandées (filtre de zone ouvert très tôt)
      // Préchargement après l'affichage initial
      m.once('idle', () => setTimeout(() => (window.requestIdleCallback || setTimeout)(prefetchTiles), 20000));
      // Attribution repliée par défaut (toujours accessible par le bouton « i »)
      box.current?.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');
    });
    map.current = m;
    if (/[?&]snapshot=1/.test(location.search)) window.__gmMap = m; // capture de l'aperçu (scripts/build-map-preview.cjs)
    box.current.__map = m; // accès pour les tests

    // Repère « élément de page » créé à la demande (survol, sélection, mise en avant depuis la liste)
    const byId = Object.fromEntries(places.map((p) => [p.id, p]));
    const keep = (el) => el.matches(':hover') || ['is-pop', 'is-selected', 'is-hinted'].some((c) => el.classList.contains(c));
    m.__ensure = (id) => {
      if (markers.current[id] || !byId[id]) return markers.current[id];
      const p = byId[id];
      const mk = new maplibregl.Marker({ element: markerEl(p, (x) => onSelectRef.current(x, true), (x) => onToggleRef.current?.(x), (x) => onWantRef.current?.(x), (x) => onOpenRef.current?.(x), stateRef.current.typeFilter), anchor: 'bottom' })
        .setLngLat(p.coords).addTo(m);
      const el = mk.getElement();
      if (p.tags?.includes('ville')) mk.setOffset(m.__offsetAt(id));
      el.setAttribute('aria-label', `${p.shortTitle}${p.available ? '' : ' (bientôt disponible)'}`);
      const st = stateRef.current;
      const v = !!st.visited?.includes(id);
      el.classList.toggle('is-visited', v); el.style.setProperty('--c', v ? '#16a34a' : el.dataset.color);
      el.classList.toggle('is-wanted', !!st.wanted?.includes(id));
      el.classList.toggle('is-hidden', !!st.visible && !st.visible.includes(id));
      el.classList.toggle('is-selected', id === st.selected);
      el.classList.toggle('is-focus-hit', !!st.focus && !!p.tags?.includes(st.focus));
      el.addEventListener('mouseleave', () => setTimeout(() => { if (markers.current[id] && !keep(el)) m.__release(id); }, 260));
      // Pop-over ouverte au survol : les autres repères se figent (plus de survol, plus de mouvement) et pâlissent
      if (p.available && !NO_HOVER) {
        // vrai survol seulement (la sélection simule un mouseenter pour précharger la photo : elle ne doit rien figer)
        el.addEventListener('mouseenter', (e) => { if (!e.isTrusted) return; box.current?.classList.add('is-popping'); m.__syncPins?.(); });
        el.addEventListener('mouseleave', () => { box.current?.classList.remove('is-popping'); m.__syncPins?.(); });
      }
      markers.current[id] = mk;
      m.__syncPins?.();
      return mk;
    };
    // décalage courant d'un lieu (interpolé entre les niveaux calculés), appliqué aux repères « page »
    m.__offsetAt = (id) => {
      const t = m.__pinOff; if (!t) return [0, 0];
      const z = m.getZoom(); const { zs, offs } = t;
      let i = zs.findIndex((x) => x >= z); if (i < 0) return offs[offs.length - 1][id] || [0, 0]; if (i === 0) return offs[0][id] || [0, 0];
      const a = offs[i - 1][id] || [0, 0]; const b = offs[i][id] || [0, 0]; const k = (z - zs[i - 1]) / (zs[i] - zs[i - 1]);
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    };
    m.__offsetMarkers = () => Object.entries(markers.current).forEach(([id, mk]) => { if (byId[id]?.tags?.includes('ville')) { const [x, y] = m.__offsetAt(id); mk.setOffset([x, y]); } });
    m.on('zoom', () => m.__offsetMarkers());
    // Filet de sécurité : le navigateur n'envoie pas toujours « mouseleave » quand la souris quitte vite une grande
    // pop-over (la carte restait figée, pins estompés et non survolables). On vérifie l'état réel au mouvement suivant.
    box.current.addEventListener('mousemove', () => {
      const b0 = box.current;
      if (!b0?.classList.contains('is-popping') || b0.querySelector('.gm-marker:hover')) return;
      b0.classList.remove('is-popping');
      Object.entries(markers.current).forEach(([id, mk]) => { if (!keep(mk.getElement())) m.__release(id); });
      m.__syncPins?.();
    }, { passive: true });
    m.__release = (id) => { const mk = markers.current[id]; if (!mk) return; mk.remove(); delete markers.current[id]; m.__syncPins?.(); };
    // Couche des pins : thème (BD ou icônes), état (visité, to-do), filtre (catégories), opacité (aperçus)
    const pinData = () => ({ type: 'FeatureCollection', features: places.filter((p) => p.available).map((p) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: p.coords },
      properties: { id: p.id, name: p.shortTitle, type: pinType(p, stateRef.current.typeFilter), tags: p.tags || [], st: stateRef.current.visited?.includes(p.id) ? 'v' : stateRef.current.wanted?.includes(p.id) ? 'w' : 'n' } })) });
    m.__pinData = () => m.getSource('gm-places')?.setData(pinData());
    m.__syncPins = () => {
      if (!m.getLayer('gm-pins')) return;
      const st = stateRef.current;
      const vis = st.visible ? ['in', ['get', 'id'], ['literal', st.visible]] : true;
      const flt = ['all', vis, ['!', ['in', ['get', 'id'], ['literal', Object.keys(markers.current)]]]];
      m.setFilter('gm-pins', flt);
      if (m.getLayer('gm-pin-labels')) m.setFilter('gm-pin-labels', flt);
      // estompés : survol des territoires, aperçu d'un type, lieu sélectionné (mobile)
      // d'après l'état réel (un repère retiré pendant le survol laissait la classe is-popping et estompait tout)
      // (pop-over survolée seulement : une pop-over ouverte au clic n'estompe pas les autres pins)
      const popping = !!box.current?.querySelector('.gm-marker.is-available:hover');
      if (!popping) box.current?.classList.remove('is-popping');
      const op = box.current?.classList.contains('is-terr-hover') ? 0.35
        : popping && window.innerWidth >= 900 ? 0.5
        : st.focus ? ['case', ['in', st.focus, ['get', 'tags']], 1, 0.1]
        : st.selected && window.innerWidth < 900 ? 0.8 : 1;
      m.setPaintProperty('gm-pins', 'icon-opacity', op);
      if (m.getLayer('gm-pin-labels')) { m.setPaintProperty('gm-pin-labels', 'icon-opacity', op); m.setPaintProperty('gm-pin-labels', 'text-opacity', op); }
    };
    m.__pinTheme = (theme) => {
      if (!m.getLayer('gm-pins')) return;
      const h = m.__home?.zoom ?? 7.4;
      const base = theme === 'bd' ? (window.innerWidth < 900 ? 0.773 : 0.8) : (window.innerWidth < 900 ? 1.207 : 0.875); // mobile : +15 % puis +20 % // = tailles des repères « page »
      const [lo, hi] = theme === 'bd' ? [0.7, 0.95] : [0.6, 0.92];
      const mobile = window.innerWidth < 900;
      // Mobile : XS (point) jusqu'à 100 %, S de 101 à 200 %, taille normale au-delà de 200 %
      const zx = h + Math.log2(1.005);
      const S = lo * base * 0.7; const L = hi * base * 0.85;
      const stops = mobile ? [[zx - 0.001, 1], [zx, S], [h + 1, S], [h + 1.05, L]] : [[h, lo * base], [h + 0.64, hi * base]];
      const sizeAt = (z) => { if (z <= stops[0][0]) return stops[0][1]; for (let i = 1; i < stops.length; i++) { const [z1, v1] = stops[i]; const [z0, v0] = stops[i - 1]; if (z <= z1) return v0 + ((v1 - v0) * (z - z0)) / (z1 - z0); } return stops[stops.length - 1][1]; };
      const isXs = (z) => mobile && z < zx;
      const diamAt = (z) => (isXs(z) ? XS_PX : (theme === 'bd' ? 44 : 36) * sizeAt(z));
      // Écart entre pins voisins : serré en vue d'ensemble (les pins se chevauchent d’environ 40 % à 100 %),
      // puis complet à partir de 300 % de zoom, où les pins sont grands et bien séparés
      // (ordinateur seulement : sur mobile, points et petits pins gardent leur écart)
      const tight = (z) => (mobile ? 1 : Math.min(1, Math.max(0.6, 0.6 + (0.4 * (z - h)) / Math.log2(3))));
      const gapAt = (z) => (tight(z) < 1 ? diamAt(z) * tight(z) - 2 : diamAt(z));
      const pinImg = ['concat', theme === 'bd' ? 'bd' : 'app', '-', ['get', 'type'], '-', ['get', 'st']];
      m.setLayoutProperty('gm-pins', 'icon-image', mobile ? ['step', ['zoom'], ['concat', 'xs-', ['get', 'st']], zx, pinImg] : pinImg);
      m.setLayoutProperty('gm-pins', 'icon-size', ['interpolate', ['linear'], ['zoom'], ...stops.flat()]);
      PIN_STATES.forEach((st) => { if (!m.hasImage(`xs-${st}`)) m.addImage(`xs-${st}`, drawDot(st), { pixelRatio: 2 }); });
      // Décalage des villes trop proches d'un autre lieu (en px écran, converti dans l'unité de icon-offset)
      const z0 = m.getMinZoom(); const zs = [];
      for (let z = z0; z <= h + 6; z += 0.25) zs.push(+z.toFixed(3));
      if (mobile) zs.push(zx - 0.001, zx);
      zs.sort((a, b) => a - b);
      const offs = pinOffsets(places, zs, gapAt);
      m.__pinOff = { zs, offs };
      const at = (i, f) => { const ids = Object.keys(offs[i]); return ids.length ? ['match', ['get', 'id'], ...ids.flatMap((id) => [id, ['literal', f(offs[i][id], zs[i])]]), ['literal', f([0, 0], zs[i])]] : ['literal', f([0, 0], zs[i])]; };
      const curve = (f) => ['interpolate', ['linear'], ['zoom'], ...zs.flatMap((z, i) => [z, at(i, f)])];
      m.setLayoutProperty('gm-pins', 'icon-offset', curve(([x, y], z) => [x / sizeAt(z), y / sizeAt(z)]));
      if (m.getLayer('gm-pin-labels')) m.setLayoutProperty('gm-pin-labels', 'text-offset', curve(([x, y]) => [x / 13, (theme === 'bd' ? 2.8 : 2.4) + y / 13]));
      m.__offsetMarkers?.();
      const types = [...new Set([...places.map((p) => pinType(p)), ...Object.values(FILTER_TYPE)])];
      types.forEach((t) => PIN_STATES.forEach((st) => {
        const name = `${theme === 'bd' ? 'bd' : 'app'}-${t}-${st}`;
        if (!m.hasImage(name)) drawPin(theme === 'bd' ? 'bd' : 'app', t, st).then((im) => { if (!m.hasImage(name)) m.addImage(name, im, { pixelRatio: 2 }); });
      }));
    };
    const addPins = () => {
      if (m.getSource('gm-places')) return;
      m.addSource('gm-places', { type: 'geojson', data: pinData() });
      const zl = (m.__home?.zoom ?? 9.4) + 2;
      m.addLayer({ id: 'gm-pins', type: 'symbol', source: 'gm-places',
        layout: { 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'icon-anchor': 'center', 'icon-image': '',
        },
        paint: { 'icon-opacity-transition': { duration: 200 } } });
      // Noms des lieux en zoom rapproché : étiquette noire, texte blanc (même rendu que le nom au survol)
      const tok = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
      if (!m.hasImage('gm-label-bg')) {
        const r = 8 * 2, w = 48 * 2, hh = 32 * 2; // rayon --r-sm, image étirable (x2 pour les écrans Retina)
        const cv = document.createElement('canvas'); cv.width = w; cv.height = hh;
        const cx = cv.getContext('2d'); cx.fillStyle = tok('--g-900'); cx.beginPath(); cx.roundRect(0, 0, w, hh, r); cx.fill();
        m.addImage('gm-label-bg', cx.getImageData(0, 0, w, hh), { pixelRatio: 2, stretchX: [[r, w - r]], stretchY: [[r, hh - r]], content: [8, 8, w - 8, hh - 8] });
      }
      m.addLayer({ id: 'gm-pin-labels', type: 'symbol', source: 'gm-places', minzoom: zl,
        layout: { 'text-field': ['get', 'name'], 'text-font': ['Rubik SemiBold'], 'text-size': 13, 'text-anchor': 'top', 'text-offset': [0, 2], 'text-optional': true,
          'icon-image': 'gm-label-bg', 'icon-text-fit': 'both', 'icon-text-fit-padding': [1, 8, 1, 8], 'icon-anchor': 'top', 'icon-offset': [0, 0] },
        paint: { 'text-color': tok('--g-0'), 'icon-opacity-transition': { duration: 200 }, 'text-opacity-transition': { duration: 200 } } }, 'gm-pins');
      m.__pinTheme(stateRef.current.theme);
      m.__syncPins();
      // survol (souris) : le repère « page » prend le relais pour l'info-bulle ; toucher : sélection
      // les repères « page » qui ne servent plus (ni survolés, ni sélectionnés, ni mis en avant) redeviennent des pins
      const tidy = (except) => Object.keys(markers.current).forEach((x) => { const el = markers.current[x].getElement(); if (x !== except && !keep(el)) m.__release(x); });
      m.on('mousemove', 'gm-pins', (e) => { if (box.current?.classList.contains('is-terr-hover') || NO_HOVER || box.current?.classList.contains('is-popping')) return; /* écran tactile : pas de survol (sinon le pin touché est remplacé avant le clic) */ m.getCanvas().style.cursor = 'pointer'; const id = e.features?.[0]?.properties.id; if (id) { tidy(id); m.__ensure(id); } });
      m.on('mouseleave', 'gm-pins', () => { m.getCanvas().style.cursor = ''; setTimeout(() => tidy(null), 300); });
      m.on('click', 'gm-pins', (e) => { const id = e.features?.[0]?.properties.id; if (id) onSelectRef.current(id, true); });
    };
    if (m.loaded()) addPins(); else m.once('load', addPins);
    onZoom();
    return () => m.remove();
  }, [places]);

  // Recadrage quand la place disponible change (panneau latéral, carrousel)
  useEffect(() => {
    if (!map.current || !padding) return;
    map.current.fitBounds(FINISTERE_BOUNDS, { padding, duration: 0 });
  }, [padding?.left, padding?.bottom]); // eslint-disable-line react-hooks/exhaustive-deps

  // Filtre de type : les pins prennent l'icône du filtre ; les repères « page » sont recréés avec la bonne icône
  const filterKey = (typeFilter || []).join();
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    m.__pinData?.();
    Object.keys(markers.current).forEach((id) => m.__release?.(id));
    if (selectedId) m.__ensure?.(selectedId);
  }, [filterKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Points secondaires d'une fiche ouverte (phare, statue, baie…)
  useEffect(() => {
    if (!map.current || !pois?.length) return;
    const list = pois.map((p) => {
      const el = document.createElement('div');
      el.className = 'gm-poi';
      el.innerHTML = '<span class="gm-poi-dot"></span><span class="gm-poi-label"></span>';
      el.lastChild.textContent = p.name;
      const mk = new maplibregl.Marker({ element: el, anchor: 'left' }).setLngLat(p.coords).addTo(map.current);
      el.removeAttribute('aria-label'); el.setAttribute('aria-hidden', 'true');
      return mk;
    });
    return () => list.forEach((mk) => mk.remove());
  }, [pois]);

  // Lieux visités : épingle verte et petite coche
  useEffect(() => {
    Object.entries(markers.current).forEach(([id, mk]) => {
      const el = mk.getElement();
      const v = !!visitedIds?.includes(id);
      el.classList.toggle('is-visited', v);
      el.style.setProperty('--c', v ? '#16a34a' : el.dataset.color);
    });
    map.current?.__pinData?.();
  }, [visitedIds?.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  // « Je veux y aller » : petit drapeau orange sur le repère
  useEffect(() => {
    Object.entries(markers.current).forEach(([id, mk]) => mk.getElement().classList.toggle('is-wanted', !!wantedIds?.includes(id)));
    map.current?.__pinData?.();
  }, [wantedIds?.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  // Repères masqués par le filtre de catégorie
  useEffect(() => {
    Object.entries(markers.current).forEach(([id, mk]) => {
      mk.getElement().classList.toggle('is-hidden', !!visibleIds && !visibleIds.includes(id));
    });
    map.current?.__syncPins?.();
  }, [visibleIds?.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    // un lieu est sélectionné : les autres repères s'estompent un peu (mobile)
    box.current?.classList.toggle('has-pop', !!selectedId);
    const m0 = map.current;
    if (selectedId) m0?.__ensure?.(selectedId);
    m0?.__syncPins?.();
    Object.entries(markers.current).forEach(([id, mk]) => {
      mk.getElement().classList.toggle('is-selected', id === selectedId);
      mk.getElement().classList.remove('is-pop');
      // ancien lieu sélectionné, plus survolé : il redevient un simple pin de la carte
      if (id !== selectedId) setTimeout(() => { const el = mk.getElement(); if (markers.current[id] === mk && !el.matches(':hover') && !el.classList.contains('is-hinted') && !el.classList.contains('is-pop')) m0?.__release?.(id); }, 50);
    });
    // Sélection (clic sur une mini-carte ou un repère) : l'info-bulle s'ouvre, une fois la carte arrivée
    const el = selectedId && markers.current[selectedId]?.getElement();
    if (!el || !el.classList.contains('is-available')) return undefined;
    const desk = window.innerWidth >= 900;
    // la photo se charge dès le clic, pendant que la carte glisse
    if (desk) el.dispatchEvent(new Event('mouseenter'));
    let done = false;
    const open = () => {
      if (done) return; done = true;
      if (!desk) el.dispatchEvent(new Event('mouseenter')); // charge la photo
      if (desk) el.classList.add('pop-below', 'is-pop-in'); // ordinateur : toujours sous le pin (placé à 30 % du haut), en fondu
      el.classList.add('is-pop');
      map.current?.__syncPins?.();
    };
    // ordinateur : on ouvre quand la carte est arrivée (rien ne bouge sous la pop-over) ; mobile : dès le toucher
    const m1 = map.current;
    if (desk) m1?.once('moveend', open);
    const t = setTimeout(open, desk ? 700 : 30);
    return () => { clearTimeout(t); m1?.off('moveend', open); el.classList.remove('is-pop-in'); };
  }, [selectedId]);

  // Une autre info-bulle survolée, ou un clic sur le fond de carte : on referme celle de la sélection
  useEffect(() => {
    const node = box.current;
    if (!node) return undefined;
    const close = (e) => {
      const m = e.target.closest?.('.gm-marker');
      if (e.type === 'mouseover' && (!m || m.classList.contains('is-pop'))) return;
      // toucher la pop-over ouverte (Voir la fiche, to-do, visité) : elle doit rester ouverte pour recevoir le clic
      if (m?.classList.contains('is-pop')) return;
      node.querySelectorAll('.gm-marker.is-pop').forEach((x) => x.classList.remove('is-pop'));
      node.__map?.__syncPins?.();
    };
    node.addEventListener('mouseover', close);
    node.addEventListener('pointerdown', close);
    // demandé ailleurs dans l'app (survol des territoires de la progression) : tout refermer
    const closeAll = () => node.querySelectorAll('.gm-marker.is-pop').forEach((x) => x.classList.remove('is-pop'));
    window.addEventListener('gm:closepops', closeAll);
    // survol des drapeaux de territoires : repères estompés et inactifs
    const terr = (e) => { node.classList.toggle('is-terr-hover', !!e.detail); node.__map?.__syncPins?.(); };
    window.addEventListener('gm:terrhover', terr);
    return () => { node.removeEventListener('mouseover', close); node.removeEventListener('pointerdown', close); window.removeEventListener('gm:closepops', closeAll); window.removeEventListener('gm:terrhover', terr); };
  }, []);

  // Taille des repères choisie par l'utilisateur : petit (point), moyen (point avec pictogramme), gros (repère)
  useEffect(() => {
    const c = box.current?.classList;
    if (!c) return;
    ['small', 'medium', 'large', 'app', 'bd'].forEach((s) => c.toggle(`m-${s}`, s === markerSize));
    map.current?.__pinTheme?.(markerSize);
    // Style BD : les textes de la carte passent dans la typo du logo (Mochiy Pop One)
    let m;
    const fonts = () => {
      if (!m) return false;
      if (!m.__fonts) m.__fonts = Object.fromEntries(m.getStyle().layers.filter((l) => l.layout?.['text-font'] && !l.id.startsWith('gm-pin')).map((l) => [l.id, [l.layout['text-font'], l.layout['text-size']]]));
      // noms de lieux (villes, villages) : 36 % plus petits ; mers et rivières : 20 %
      const small = (v, k) => (typeof v === 'number' ? v * k : Array.isArray(v) && v[0] === 'interpolate' ? v.map((x, i) => (i > 3 && i % 2 === 1 && typeof x === 'number' ? +(x * k).toFixed(2) : x)) : v);
      Object.entries(m.__fonts).forEach(([id, [f, size]]) => {
        try { m.setLayoutProperty(id, 'text-font', markerSize === 'bd' ? ['Mochiy Pop One Regular'] : f); /* tailles d'origine (la réduction prévue pour le thème BD n'a jamais été appliquée : le rendu validé la garde ainsi) */ } catch (e) { /* calque absent */ }
      });
      return true;
    };
    const theme = () => {
      if (!m?.__home) return false; // (fonts() vient de modifier le style : isStyleLoaded() peut être faux)
      const bd = markerSize === 'bd';
      if (!m.__bdOrig) m.__bdOrig = BD_PAINT.map(([id, k]) => [id, k, m.getLayer(id) ? m.getPaintProperty(id, k) : undefined]);
      (bd ? BD_PAINT : m.__bdOrig).forEach(([id, k, v]) => { if (m.getLayer(id)) try { m.setPaintProperty(id, k, v === undefined ? null : v); } catch (e) { /* propriété absente */ } });
      // Thème BD « carte jouet » : le fond est la mer, une couche « terre » (contours IGN) passe au-dessus
      // du dégradé côtier : le bleu ne déborde jamais sur les terres.
      if (bd && !m.getSource('terre-bd')) {
        const first = m.getStyle().layers[1].id; // juste au-dessus du fond
        m.addSource('terre-bd', { type: 'geojson', data: `${import.meta.env.BASE_URL}territoires/terre.json`, tolerance: 0.25 });
        // Dégradé côtier : image pré-calculée (halo bleu autour des terres, îles comprises, sans relier les côtes).
        // Une seule image fixe, posée sur la carte : aucun calcul pendant le zoom.
        m.addSource('cote-bd', { type: 'image', url: `${import.meta.env.BASE_URL}territoires/cote-glow.webp?v=5`, coordinates: [[-6.3, 49.5], [-0.9, 49.5], [-0.9, 46.7], [-6.3, 46.7]] });
        m.addLayer({ id: 'cote-bd', type: 'raster', source: 'cote-bd', paint: { 'raster-opacity': 1, 'raster-resampling': 'linear', 'raster-fade-duration': 0 } }, first);
        // (vagues : dessinées dans le fond de carte, voir plus bas — plus de calque posé sur toute la mer)
        // opacité < 1 : la terre est dessinée dans le même passage que la carte de chaleur, donc bien par-dessus
        m.addLayer({ id: 'terre-bd', type: 'fill', source: 'terre-bd', paint: { 'fill-color': '#e2f2c4', 'fill-opacity': 0.999, 'fill-antialias': true } }, first);
        m.addSource('rive-29', { type: 'geojson', data: `${import.meta.env.BASE_URL}territoires/rive-29.json`, tolerance: 0.25 });
        m.addLayer({ id: 'terre-bd-rive', type: 'line', source: 'terre-bd', layout: { 'line-join': 'round' },
          paint: { 'line-color': '#ffffff', 'line-opacity': 0.35, 'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.6, 10, 1, 14, 1.6] } }, first);
        m.addLayer({ id: 'rive-29', type: 'line', source: 'rive-29', layout: { 'line-join': 'round' },
          paint: { 'line-color': '#ffffff', 'line-opacity': 1, 'line-width': ['interpolate', ['linear'], ['zoom'], 6, 1.6, 10, 3, 14, 5] } }, first);
      }
      // Vue du ciel : 4 gros nuages aux coins de la partie visible (référence : vue 110 %).
      // Performances : chaque nuage est dessiné une seule fois en image (flou compris) ; ensuite on ne fait que
      // le déplacer / l'agrandir (transform, géré par la carte graphique), uniquement quand la carte bouge.
      // La dérive horizontale est une animation CSS (aucun calcul JavaScript en continu).
      if (!m.__clouds) {
        const host = m.getCanvasContainer();
        const o = document.createElement('div');
        o.className = 'gm-sky';
        const rnd = () => Math.random();
        // haut-gauche dans le coin, haut-droite à cheval sur la baie de Morlaix, bas-gauche sur le Cap Sizun, bas-droite sur Concarneau
        const clouds = [[-1, -1, [-5.05, 48.66], 0, 20], [1, -1, [-3.82, 48.78], 300, 12], [-1, 1, [-4.72, 47.8], 0, 25], [1, 1, [-3.86, 47.97], 60, -40]].map(([sx, sy, g, ox, oy]) => ({ sx, sy, g, ox, oy, s: 1.45 + rnd() * 0.25 }));
        // ox / oy : réglage fin de la position à l'ouverture (pixels, vue 90 %)
        const GULLS = [];
        const cloudPath = () => {
          const n = 3 + Math.floor(rnd() * 3), x0 = 40, x1 = 280, base = 112;
          const xs = [x0]; for (let j = 1; j < n; j++) xs.push(x0 + ((x1 - x0) * j) / n + (rnd() - 0.5) * 30); xs.push(x1);
          const ys = xs.map((x, j) => (j === 0 || j === xs.length - 1 ? base - 18 : base - 34 - rnd() * 30));
          let d = `M${x0} ${base} C${x0 - 26} ${base} ${x0 - 22} ${ys[0] - 4} ${x0} ${ys[0]}`;
          for (let j = 1; j < xs.length; j++) {
            const w = xs[j] - xs[j - 1], h = 30 + rnd() * 34 + (j === 1 || j === xs.length - 1 ? 0 : 14);
            d += ` C${(xs[j - 1] - w * 0.15).toFixed(0)} ${(ys[j - 1] - h).toFixed(0)} ${(xs[j] + w * 0.15).toFixed(0)} ${(ys[j] - h).toFixed(0)} ${xs[j].toFixed(0)} ${ys[j].toFixed(0)}`;
          }
          d += ` C${x1 + 22} ${ys[ys.length - 1] + 4} ${x1 + 26} ${base} ${x1} ${base}`;
          const m2 = 3 + Math.floor(rnd() * 3); let px = x1;
          for (let j = 1; j <= m2; j++) { const nx = x1 - ((x1 - x0) * j) / m2, dip = 8 + rnd() * 10; d += ` C${(px - 6).toFixed(0)} ${(base + dip).toFixed(0)} ${(nx + 6).toFixed(0)} ${(base + dip).toFixed(0)} ${nx.toFixed(0)} ${base}`; px = nx; }
          return d + 'Z';
        };
        // image du nuage (2× pour rester net une fois agrandi), flou intégré une fois pour toutes
        const cloudImage = (el) => {
          const d = cloudPath();
          // zones plus transparentes à l'intérieur du nuage (dégradés doux, placés au hasard)
          let grads = '', holes = '';
          for (let h = 0; h < 3; h++) {
            grads += `<radialGradient id="h${h}"><stop offset="0" stop-color="#000" stop-opacity="${(0.35 + rnd() * 0.25).toFixed(2)}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;
            holes += `<ellipse cx="${(70 + rnd() * 180).toFixed(0)}" cy="${(60 + rnd() * 45).toFixed(0)}" rx="${(30 + rnd() * 35).toFixed(0)}" ry="${(18 + rnd() * 20).toFixed(0)}" fill="url(#h${h})"/>`;
          }
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" width="640" height="320"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient>${grads}<filter id="f" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs><mask id="mk"><rect width="320" height="160" fill="#fff"/>${holes}</mask><g filter="url(#f)"><path d="${d}" transform="translate(8 18)" fill="rgba(20,70,110,.14)"/><path d="${d}" fill="url(#lg)" mask="url(#mk)"/></g></svg>`;
          const img = new Image();
          img.onload = () => {
            try {
              const c = document.createElement('canvas'); c.width = 640; c.height = 320;
              c.getContext('2d').drawImage(img, 0, 0); el.src = c.toDataURL('image/png');
            } catch (e) { el.src = img.src; }
          };
          img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        };
        o.innerHTML = clouds.map((cl, i) => `<div class="gm-cloud-pos"><img class="gm-cloud" alt="" style="animation-duration:${(46 + rnd() * 30).toFixed(0)}s;animation-delay:-${(rnd() * 40).toFixed(0)}s;animation-direction:${i % 2 ? 'alternate' : 'alternate-reverse'}"></div>`).join('')
          + GULLS.map(() => '<svg class="gm-gull" viewBox="0 0 22 10"><path d="M1 8 Q6 1 11 7 Q16 1 21 8"/></svg>').join('');
        host.appendChild(o); // devant la carte et les repères (on traverse les nuages en zoomant)
        const els = [...o.children];
        els.slice(0, 4).forEach((el) => cloudImage(el.firstChild));
        let last = '';
        const place = () => {
          if (o.style.display === 'none') return;
          const r = 2 ** (m.getZoom() - m.__home.zoom); // 1 = 100 % ; ouverture à 90 %
          const W = m.getCanvas().clientWidth, H = m.getCanvas().clientHeight;
          const vl = window.innerWidth >= 900 ? Math.min(W * 0.5, 480) : 0; // colonne de navigation
          const vw = W - vl;
          const f = Math.max(m.__cloudOut || 0, Math.max(0, Math.min(1, (r - 1) / 0.1))); // de 100 à 110 % (ou intro mobile) : départ vers les coins
          const op = r < 0.9 ? Math.max(0, (r - 0.7) / 0.2) : 1 - f; // s'estompent en dézoomant, et en partant
          o.style.visibility = op <= 0.01 ? 'hidden' : '';
          if (op > 0.01) {
            const push = f * f * 0.9; // départ rapide en fin de course
            clouds.forEach((cl, i) => {
              const q = m.project(cl.g); // accroché à la carte : en dézoomant il reste à sa place
              const z = r / 0.9; const x = q.x + cl.ox * z + cl.sx * push * vw, y = q.y + cl.oy * z + cl.sy * push * H;
              const sc = cl.s * (r / 0.9) * (1 + f * 0.6); // grossit en zoomant
              els[i].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(sc * 1.3).toFixed(3)}, ${sc.toFixed(3)})`;
            });
          }
          o.style.opacity = op.toFixed(3);
          GULLS.forEach(([lng, lat], j) => { const q = m.project([lng, lat]); els[4 + j].style.transform = `translate3d(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px, 0)`; });
        };
        m.on('move', place); m.on('resize', place); place();
        m.__clouds = o; m.__placeClouds = place;
      }
      // Finistère un peu plus vert (léger voile vert limité au département)
      if (bd && !m.getLayer('finistere-vert')) {
        m.addSource('finistere-zone', { type: 'geojson', data: FINISTERE_ZONE });
        m.addLayer({ id: 'finistere-vert', type: 'fill', source: 'finistere-zone', paint: { 'fill-color': '#a9dc7e', 'fill-opacity': 0.28 } }, m.getStyle().layers.find((l) => l.id === 'natural_earth') ? 'natural_earth' : undefined);
      }
      if (m.getLayer('finistere-vert')) m.setLayoutProperty('finistere-vert', 'visibility', bd ? 'visible' : 'none');
      m.__clouds.style.display = bd ? '' : 'none';
      // couleurs mer / terre du thème BD
      if (!bd && m.getLayer('background')) m.setPaintProperty('background', 'background-pattern', null);
      if (bd) {
        const sea = '#b8e0ff';
        m.setPaintProperty('background', 'background-color', sea); m.getContainer().style.background = sea;
        // Vagues du thème BD, version légère : la couleur de la mer et les vagues forment un seul motif répété
        // par le fond de carte (une seule surface à peindre, aucune géométrie à traiter), au lieu d'un calque
        // de motif posé sur tous les polygones d'eau des tuiles.
        const seaImg = `gm-sea-${sea.slice(1)}`;
        if (!m.hasImage(seaImg)) m.addImage(seaImg, patternImage((ctx, n) => { ctx.fillStyle = sea; ctx.fillRect(0, 0, n, n); drawWavesBD(ctx); }, 40), { pixelRatio: 2 });
        m.setPaintProperty('background', 'background-pattern', seaImg);
      }
      m.__themed = true;
      if (bd) m.__placeClouds?.();
      ['cote-bd', 'water_waves_bd', 'terre-bd', 'terre-bd-rive', 'rive-29'].forEach((id) => { if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', bd ? 'visible' : 'none'); });
      // Carte très épurée : on masque les détails (bâtiments, petites routes, voies ferrées, limites communales)
      const CLEAN = m.getStyle().layers.filter((l) => /^(hillshade|park|building|road_(minor|service|path|major_rail|transit_rail|link)|bridge_(street|service|path|major_rail|transit_rail|link)|boundary_3|highway-name-minor|landuse_residential)/.test(l.id)).map((l) => l.id);
      CLEAN.forEach((id) => { if (!m.__vis) m.__vis = {}; if (!(id in m.__vis)) m.__vis[id] = m.getLayoutProperty(id, 'visibility') || 'visible'; m.setLayoutProperty(id, 'visibility', bd ? 'none' : m.__vis[id]); });
      // L'eau d'OpenMapTiles ne sert plus qu'aux lacs et rivières (au-dessus de la terre)
      if (!('water' in (m.__filt || {}))) { m.__filt = { water: m.getFilter('water') }; }
      m.setFilter('water', bd ? ['all', m.__filt.water, ['!=', ['get', 'class'], 'ocean'], ['!=', ['get', 'class'], 'sea']] : m.__filt.water);
      
      return true;
    };
    // La carte peut ne pas être prête au premier rendu : on réessaie jusqu'à ce qu'elle le soit
    let t;
    const run = () => { m = map.current; if (!m || !m.isStyleLoaded() || !m.__home) { t = setTimeout(run, 250); return; } theme(); fonts(); };
    run();
    return () => clearTimeout(t);
  }, [markerSize]);

  return <div ref={box} className="map" data-pop="t-tall" role="application" aria-label="Carte du Finistère" />; // info-bulle : photo plein cadre, titre sur le fondu
});

export default MapView;
