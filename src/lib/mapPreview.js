// Calage de l'aperçu image de la carte (mobile) sur la vue d'ouverture de la vraie carte, sans charger la carte :
// même calcul que maplibre (projection Web Mercator, tuiles de 512 px, « fitBounds » avec marges).
import META from '../data/mapPreview.json';
import META_DESK from '../data/mapPreviewDesk.json';
import { FINISTERE_BOUNDS } from '../data/meta.js';

const world = (z) => 512 * 2 ** z;
const project = (lng, lat, z) => [
  ((lng + 180) / 360) * world(z),
  ((1 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) / Math.PI) / 2) * world(z),
];

// Vue d'ouverture : la carte cadre FINISTERE_BOUNDS avec les marges passées par App (mobile)
export const MOBILE_FIT_PADDING = { top: 90, bottom: 200, left: 28, right: 28 }; // = padding de App (mobile, sans fiche)
// Ordinateur : marges de la vue d'ouverture (= padding de App sur ordinateur : Finistère à droite de la colonne de 480 px)
export const DESK_FIT_PADDING = { top: 60, bottom: 60, left: 480 + 40, right: 60 };
export function homeCamera(W, H, pad = MOBILE_FIT_PADDING, bounds = FINISTERE_BOUNDS) {
  const [[w, s], [e, n]] = bounds;
  const [x1, y1] = project(w, n, 0); const [x2, y2] = project(e, s, 0);
  const scale = Math.min((W - pad.left - pad.right) / (x2 - x1), (H - pad.top - pad.bottom) / (y2 - y1));
  const zoom = Math.log2(scale);
  // centre de l'écran, en pixels « monde » au zoom trouvé (les marges décalent le cadre)
  const cx = ((x1 + x2) / 2) * scale - (pad.left - pad.right) / 2;
  const cy = ((y1 + y2) / 2) * scale - (pad.top - pad.bottom) / 2;
  return { zoom, cx, cy };
}

// Position et taille de l'image dans un écran W × H (desk : aperçu ordinateur, public/map-preview-desk.webp)
export function previewRect(W, H, desk = false) {
  const meta = desk ? META_DESK : META;
  const { zoom, cx, cy } = homeCamera(W, H, desk ? DESK_FIT_PADDING : MOBILE_FIT_PADDING);
  const k = 2 ** (zoom - meta.zoom);
  const [ix, iy] = project(meta.west, meta.north, zoom);
  return { left: ix - (cx - W / 2), top: iy - (cy - H / 2), width: meta.width * k, height: meta.height * k };
}
