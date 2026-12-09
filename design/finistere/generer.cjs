// Forme du Finistère en SVG (pour compositions Figma), d'après scripts/data/29-finistere.geojson
// Source : IGN Admin Express via github.com/gregoiredavid/france-geojson (Licence Ouverte Etalab 2.0).
// Projection équirectangulaire corrigée à 48,2° N ; simplification Douglas-Peucker ; îlots minuscules retirés.
const fs = require('fs'); const path = require('path');
const g = JSON.parse(fs.readFileSync(path.join(__dirname, '../../scripts/data/29-finistere.geojson'), 'utf8'));
const polys = g.geometry.coordinates;
const K = Math.cos(48.2 * Math.PI / 180);
const P = ([lon, lat]) => [lon * K, -lat];
const area = (r) => Math.abs(r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
const dp = (pts, eps) => {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts[pts.length - 1]]; let dmax = 0, idx = 0;
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1e-12;
  for (let i = 1; i < pts.length - 1; i++) { const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + b[0] * a[1] - b[1] * a[0]) / L; if (d > dmax) { dmax = d; idx = i; } }
  if (dmax <= eps) return [a, b];
  return [...dp(pts.slice(0, idx + 1), eps).slice(0, -1), ...dp(pts.slice(idx), eps)];
};
function build(name, eps, minArea, W) {
  const rings = polys.map((p) => p[0].map(P)).filter((r) => area(r) >= minArea).map((r) => { const m = Math.floor(r.length / 2); return [...dp(r.slice(0, m + 1), eps).slice(0, -1), ...dp(r.slice(m), eps)]; }).filter((r) => r.length >= 4);
  const all = rings.flat(); const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const s = W / (x1 - x0); const H = Math.round((y1 - y0) * s);
  const d = rings.map((r) => 'M' + r.map((p) => `${((p[0] - x0) * s).toFixed(1)} ${((p[1] - y0) * s).toFixed(1)}`).join('L') + 'Z').join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n<!-- Finistère (29). Contour : IGN Admin Express, Licence Ouverte Etalab 2.0. Simplifié pour GuideMe.bzh -->\n<path d="${d}" fill="#111111"/>\n</svg>\n`;
  fs.writeFileSync(path.join(__dirname, name), svg);
  console.log(name, `${W}×${H}`, rings.length, 'formes', rings.reduce((a, r) => a + r.length, 0), 'points', Math.round(svg.length / 1024) + ' Ko');
}
build('finistere-simplifie.svg', 0.0025, 0.00002, 1000);   // pour une illustration : contour lissé, grandes îles seulement
build('finistere-detaille.svg', 0.0006, 0.000004, 1000);   // plus fidèle : découpe de la côte et plus d'îles
