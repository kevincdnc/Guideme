import { FINISTERE_BOUNDS } from '../../data/meta.js';
import MAP_STYLE from '../../data/mapFonts.js';
import LABEL_ZONE from '../../data/finistere-labels.json';

// Style de la carte : fond vectoriel, territoires (Léon / Cornouaille), motifs de vagues et d'arbres, limites.
// Carte vectorielle (tuiles OpenFreeMap, style construit par scripts/build-map-style.mjs) :
// nette à tous les zooms, avec relief ombré. L'attribution complète est déclarée dans le style.
MAP_STYLE.sources.openmaptiles.attribution = '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> · © <a href="https://www.openmaptiles.org/" target="_blank">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank">les contributeurs OpenStreetMap</a>';

// Médaille pleine (même dessin que l'icône medalSolid de l'app)
export const MEDAL_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M8 2l3 6M16 2l-3 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="15" r="6.5" fill="currentColor"/><path d="M12 11.6l1 2.1 2.3.25-1.7 1.6.45 2.25-2.05-1.15-2.05 1.15.45-2.25-1.7-1.6 2.3-.25z" fill="#141414"/></svg>';
// Emblèmes des grands pays (extraits des drapeaux, public/territoires/emblemes/) et leur opacité sur la carte
export const EMBLEMES = ['leon', 'cornouaille'];
// mobile : teinte légère et identique pour les grands pays et les pays (l'emblème reste sur Léon et Cornouaille)
export const ZONE_FILL_MOBILE = 0.2;
// lion noir du Léon plus présent (il paraissait sous le calque jaune) ; bélier blanc de Cornouaille inchangé
export const EMBLEME_OPACITY = { leon: 0.6, cornouaille: 0.8 };
// Bélier plus haut que large : réduit pour peser visuellement autant que le lion
export const EMBLEME_SCALE = ['match', ['get', 'id'], 'cornouaille', 0.8, 1];
// Grands pays : teinte plus foncée et plus couvrante, pour faire ressortir l'emblème
// intérieur plus transparent (la carte se lit dessous), contour de la même couleur, inchangé
export const GRAND_FILL = { leon: { color: '#E6B800', opacity: 0.24 }, cornouaille: { color: '#1E46D8', opacity: 0.22 } };
// Contours des zones (public/territoires/zones.json, ~190 Ko) : chargés à la première utilisation
export let TERRITOIRES = null;
export let zonesPromise = null;
export const loadZones = () => (zonesPromise ||= fetch(`${import.meta.env.BASE_URL}territoires/zones.json`).then((r) => r.json()).then((d) => { TERRITOIRES = d; return d; }));
// Point d'ancrage de l'emblème : centre de gravité du plus grand polygone du territoire
export function labelPoint(id) {
  const f = TERRITOIRES.features.find((x) => x.properties.id === id);
  const polys = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates : [f.geometry.coordinates];
  const area = (r) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  const ring = polys.map((p) => p[0]).sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)))[0];
  let cx = 0, cy = 0; const A = area(ring);
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; const c = p[0] * q[1] - q[0] * p[1]; cx += (p[0] + q[0]) * c; cy += (p[1] + q[1]) * c; });
  return [cx / (6 * A), cy / (6 * A)];
}

// Pictogrammes des repères, selon le type de lieu
export const PIN_ICONS = {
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
export const PIN_COLOR = '#111111';
// Point (lng, lat) dans les terres du Finistère (contour simplifié)
// Pictogramme du repère → icône du set validé
export const PIN_TYPE = { lighthouse: 'phare', beach: 'plage', cliff: 'nature', port: 'port', church: 'histoire', fire: 'prehistoire', town: 'villes' };
// Type d'épingle : icône de la fiche, sinon sa première catégorie (jamais le phare par défaut)
export const TYPE_OF_TAG = { nature: 'nature', phare: 'phare', histoire: 'histoire', plage: 'plage', port: 'port', prehistoire: 'prehistoire', ville: 'villes' };
export const FILTER_TYPE = { ...TYPE_OF_TAG, legende: 'legende' };
// Pictogramme du pin : avec un filtre de type actif, celui du filtre (on demande les phares, on voit des phares) ;
// sinon « ville » d'abord, puis l'icône de la fiche, puis son premier tag connu
export const pinType = (p, filter) => {
  const tags = p.tags || [];
  const hit = filter?.length && tags.find((t) => filter.includes(t) && FILTER_TYPE[t]);
  if (hit) return FILTER_TYPE[hit];
  if (tags.includes('ville')) return 'villes';
  return PIN_TYPE[p.icon] || TYPE_OF_TAG[tags.find((t) => TYPE_OF_TAG[t])] || 'histoire';
};

// Motifs dessinés à la volée (pas de fichier image) : petites vagues sur la mer, arbres sur les forêts.
export function patternImage(draw, size) {
  const r = 2; // net sur écrans haute densité
  const c = document.createElement('canvas');
  c.width = c.height = size * r;
  const ctx = c.getContext('2d');
  ctx.scale(r, r);
  draw(ctx, size);
  return { width: c.width, height: c.height, data: ctx.getImageData(0, 0, c.width, c.height).data };
}
export const drawWaves = (ctx, n) => {
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  const wave = (x, y) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4, y - 4, x + 8, y); ctx.quadraticCurveTo(x + 12, y + 4, x + 16, y); ctx.stroke(); };
  wave(10, 18); wave(n / 2 + 14, n / 2 + 24);
};
// Thème BD : vagues en grille, grosses et très discrètes
export const drawWavesBD = (ctx) => {
  // grille serrée de petites vagues très discrètes (quinconce)
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  const wave = (x, y) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 3.5, y - 3.2, x + 7, y); ctx.quadraticCurveTo(x + 10.5, y + 3.2, x + 14, y); ctx.stroke(); };
  wave(4, 10); wave(24, 30);
};
export const BD_PAINT = [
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
export const drawTrees = (ctx) => {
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
export const NO_HOVER = typeof window !== 'undefined' && !!window.matchMedia?.('(hover: none)').matches;

export const MAX_BOUNDS = typeof window !== 'undefined' && window.innerWidth < 900
  ? [[-6.4, 45.9], [-1.7, 51.1]] // en hauteur, de la marge pour déplacer la carte même dézoomée à 70 % (et voir le Finistère sous la popup)
  : [[-9.5, 47.0], [-1.7, 49.3]]; // à l'ouest, de la marge pour la fiche posée sur la carte

// Précharge en arrière-plan les tuiles du Finistère aux petits zooms (mises en cache par
// l'app hors ligne), pour que le zoom soit immédiat. Désactivé en mode « économie de données ».
// Style de la carte selon l'appareil (perfs) :
//  - relief (tuiles d'altitude, ~100 Ko chacune) limité au niveau 8 en 512 px : il reste très discret (exagération 0,2)
//  - téléphones : pas de relief du tout (moins de données, moins de calcul pour la carte graphique)
export const COARSE = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
// Thème BD, appliqué au style avant la création de la carte (et non après son chargement) : la carte ne
// télécharge que la police BD et ne met ses tuiles en page qu'une fois. La bascule vers Icônes (et retour)
// reste faite par MapView, qui lit les valeurs d'origine dans le style Icônes (appLayer).
export const BD_FONT = ['Mochiy Pop One Regular'];
// Carte très épurée : détails masqués en BD (bâtiments, petites routes, voies ferrées, limites communales)
export const BD_CLEAN = /^(hillshade|park|building|road_(minor|service|path|major_rail|transit_rail|link)|bridge_(street|service|path|major_rail|transit_rail|link)|boundary_3|highway-name-minor|landuse_residential)/;
// L'eau d'OpenMapTiles ne sert plus qu'aux lacs et rivières (au-dessus de la terre)
export const bdWaterFilter = (f) => ['all', f, ['!=', ['get', 'class'], 'ocean'], ['!=', ['get', 'class'], 'sea']];
// Calque tel qu'il est dans le style Icônes (valeurs d'origine pour revenir de BD à Icônes)
let APP_LAYERS = null;
export const appLayer = (id) => (APP_LAYERS ||= mapStyle('app').layers).find((l) => l.id === id);

// bd : sources, calques et couleur de mer propres au thème BD (définis dans MapView)
function applyBD(st, bd) {
  const paint = new Map();
  BD_PAINT.forEach(([id, k, v]) => { if (!paint.has(id)) paint.set(id, {}); paint.get(id)[k] = v; });
  let layers = st.layers.map((l) => {
    let o = l;
    const set = (key, patch) => { o = { ...o, [key]: { ...(o[key] || {}), ...patch } }; };
    if (paint.has(l.id)) set('paint', paint.get(l.id));
    if (l.layout?.['text-font']) set('layout', { 'text-font': BD_FONT });
    if (BD_CLEAN.test(l.id)) set('layout', { visibility: 'none' });
    if (l.id === 'water') o = { ...o, filter: bdWaterFilter(l.filter) };
    if (l.id === 'background') set('paint', { 'background-color': bd.sea });
    return o;
  });
  const ne = layers.findIndex((l) => l.id === 'natural_earth');
  layers = [layers[0], ...bd.under, ...layers.slice(1, ne < 0 ? layers.length : ne), bd.vert, ...(ne < 0 ? [] : layers.slice(ne))];
  return { ...st, sources: { ...st.sources, ...bd.sources }, layers };
}

// Zoom de la vue par défaut (100 %) : même calcul que MapLibre pour cadrer le Finistère avec ces marges
// (tuiles de 512 px, projection Mercator) ; marges = celles de l'app (recadrage de MapView) s'il y en a. Connu avant la création de la carte : les réglages qui en
// dépendent vont dans le style de départ, au lieu de modifier les calques après coup.
export const homePadding = (w) => (w >= 900 ? { top: 16, bottom: 16, left: 480 + 16, right: 16 } : { top: 80, bottom: 170, left: 12, right: 12 });
export function homeZoom(W, H, pad) {
  const p = { top: 0, bottom: 0, left: 0, right: 0, ...(pad || homePadding(W)) };
  const [[w, s], [e, n]] = FINISTERE_BOUNDS;
  const y = (lat) => (1 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / Math.PI) / 2;
  const fx = (e - w) / 360, fy = y(s) - y(n);
  const fit = Math.log2(Math.min((W - p.left - p.right) / (fx * 512), (H - p.top - p.bottom) / (fy * 512)));
  // petit écran : la carte ne peut pas montrer plus que ses limites de déplacement (MAX_BOUNDS), elle zoome
  const [[bw, bs], [be, bn]] = MAX_BOUNDS;
  const fill = Math.log2(Math.max(W / (((be - bw) / 360) * 512), H / ((y(bs) - y(bn)) * 512)));
  return Math.max(fit, fill);
}
// Noms de villes, villages et lieux-dits
const LABELS_FROM = Math.log2(1.4);
const PLACE_LABEL = /^label_(city|town|village|other)/;
const MOBILE_LABELS = ['label_city', 'label_city_capital', 'label_town', 'label_village', 'label_other'];
const smaller = (v) => {
  const k = (x) => +(x * 0.75).toFixed(2);
  return typeof v === 'number' ? k(v) : Array.isArray(v) && v[0] === 'interpolate' ? v.map((x, i) => (i >= 4 && i % 2 === 0 && typeof x === 'number' ? k(x) : x)) : v;
};
// Réglages qui dépendent de l'écran, posés dans le style de départ (chaque modification d'un calque après
// coup obligerait la carte à refaire la mise en page de toutes ses tuiles) :
//  - noms de villes : seulement dans le Finistère, îles et côtes comprises (contour : scripts/build-label-zone.py), à partir de 111 % de la vue par défaut ;
//  - téléphone : noms 25 % plus petits ;
//  - motifs de vagues (Icônes) et d'arbres (images ajoutées par MapView à la demande : styleimagemissing).
function screenStyle(st, { home, mobile }) {
  const layers = [];
  for (const l of st.layers) {
    let o = l;
    if (PLACE_LABEL.test(l.id)) o = { ...o, filter: ['all', l.filter, ['within', LABEL_ZONE]] };
    // Aucun nom sur la carte en vue large : villes, mers, rivières et routes n'apparaissent qu'à partir de 140 %
    // (la police de la carte n'est téléchargée qu'à ce moment-là)
    if (home != null && l.type === 'symbol' && l.layout?.['text-field']) o = { ...o, minzoom: Math.max(l.minzoom || 0, home + LABELS_FROM) };
    if (mobile && MOBILE_LABELS.includes(l.id)) o = { ...o, layout: { ...o.layout, 'text-size': smaller(l.layout['text-size']) } };
    if (l.id === 'water_shallow') layers.push({ id: 'water_waves', type: 'fill', source: 'openmaptiles', 'source-layer': 'water', minzoom: 8,
      paint: { 'fill-pattern': 'gm-waves', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0, 9.5, 0.9] } });
    if (l.id === 'hillshade') layers.push(WOOD_TREES);
    layers.push(o);
  }
  if (!layers.includes(WOOD_TREES)) layers.push(WOOD_TREES);
  return { ...st, layers };
}
const WOOD_TREES = { id: 'wood_trees', type: 'fill', source: 'openmaptiles', 'source-layer': 'landcover', minzoom: 10.5,
  filter: ['==', ['get', 'class'], 'wood'],
  paint: { 'fill-pattern': 'gm-trees', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 10.5, 0, 12, 1] } };

export function mapStyle(theme, screen = {}, bd = null) {
  // planche d'icônes locale : le seul point des villes, au lieu de toute la planche d'OpenFreeMap (scripts/build-map-sprite.py)
  const st = { ...MAP_STYLE, sources: { ...MAP_STYLE.sources }, sprite: new URL(`${import.meta.env.BASE_URL}sprite/gm`, location.href).href };
  if (COARSE) {
    delete st.sources.terrain;
    st.layers = MAP_STYLE.layers.filter((l) => l.source !== 'terrain');
  } else if (st.sources.terrain) {
    // tuiles de 512 px : 4 fois moins de tuiles d'altitude pour le même relief discret ;
    // relief masqué au départ, allumé une fois la carte affichée (il ne retarde plus l'ouverture)
    st.sources.terrain = { ...st.sources.terrain, maxzoom: 8, tileSize: 512 };
    st.layers = MAP_STYLE.layers.map((l) => (l.id === 'hillshade' ? { ...l, layout: { ...l.layout, visibility: 'none' } } : l));
  }
  const out = screenStyle(st, screen);
  return theme === 'bd' && bd ? applyBD(out, bd) : out;
}

// Préchargement des tuiles du Finistère pour le hors-ligne : seulement sur ordinateur, en wifi ou filaire,
// et bien après l'ouverture (il ne doit jamais ralentir le premier affichage).
export async function prefetchTiles() {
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
