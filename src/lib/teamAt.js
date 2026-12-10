// Camp (Léon ou Cornouaille) d'une position [lng, lat], d'après les contours des territoires (zones.json)
import { loadZones } from '../components/map/theme.js';
import { TEAMS } from '../state/validate.js';

// rayon lancé vers l'est : un point est dans un anneau s'il en croise le bord un nombre impair de fois
function inRing([x, y], ring) {
  let ins = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ins = !ins;
  }
  return ins;
}
const inPoly = (p, rings) => inRing(p, rings[0]) && !rings.slice(1).some((r) => inRing(p, r));
function inGeom(p, g) {
  if (g.type === 'Polygon') return inPoly(p, g.coordinates);
  if (g.type === 'MultiPolygon') return g.coordinates.some((rings) => inPoly(p, rings));
  return false;
}

export async function teamAt(p) {
  const d = await loadZones().catch(() => null);
  const f = d?.features.find((x) => TEAMS.includes(x.properties.id) && inGeom(p, x.geometry));
  return f?.properties.id || null;
}
