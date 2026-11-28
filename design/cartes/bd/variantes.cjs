// 4 pistes pour le thème BD (maquettes) : appliquées par-dessus le thème BD en prod.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const D = __dirname;
const VIEWS = [[[-4.3, 48.25], 1], [[-4.4, 48.3], 2.4]];
const V = [
  { id: '1-sticker', title: '1. Sticker en relief', desc: 'Les terres sont découpées comme un autocollant : liseré blanc épais et ombre portée vert sapin décalée. La Bretagne « flotte » sur la mer, effet jouet très net.' },
  { id: '2-pays-puzzle', title: '2. Puzzle des pays', desc: 'Chaque pays du Finistère prend une couleur pastel différente, séparé par un trait blanc, comme les pièces d’un puzzle ou d’un plateau de jeu. Renforce l’idée de conquête.' },
  { id: '3-bocage', title: '3. Bocage dessiné', desc: 'Terres crème, forêts en petits arbres ronds dessinés partout, mer pastel à pois. Rendu de livre illustré pour enfants, très doux.' },
  { id: '4-ciel', title: '4. Vue du ciel', desc: 'Petits nuages blancs qui flottent au-dessus de la mer, mouettes, mer lagon dégradée : on survole le Finistère comme dans un jeu d’aventure.' },
];
function apply(id, zones) {
  const m = document.querySelector('.map').__map;
  const P = (l, k, v) => { try { if (m.getLayer(l)) m.setPaintProperty(l, k, v); } catch (e) {} };
  const before = 'terre-bd';
  if (id === '1-sticker') {
    m.addLayer({ id: 'terre-ombre', type: 'fill', source: 'terre-bd', paint: { 'fill-color': '#4f8a48', 'fill-opacity': 0.999, 'fill-translate': [5, 7], 'fill-translate-anchor': 'viewport' } }, 'terre-bd-rive');
    m.moveLayer('terre-bd', 'terre-bd-rive');
    P('terre-bd-rive', 'line-width', ['interpolate', ['linear'], ['zoom'], 6, 2.5, 10, 4.5, 14, 7]);
  }
  if (id === '2-pays-puzzle') {
    const cols = { 'cap-sizun': '#cde8ff', 'pays-bigouden': '#ffd6d1', 'douarnenez-porzay': '#ffe7b3', 'concarneau-aven': '#e3d5ff', brest: '#d1f0d4', abers: '#fff1c2', 'haut-leon': '#d6f2ee' };
    m.addSource('pz', { type: 'geojson', data: { type: 'FeatureCollection', features: zones.features.filter((f) => cols[f.properties.id]) } });
    m.addLayer({ id: 'pz', type: 'fill', source: 'pz', paint: { 'fill-color': ['match', ['get', 'id'], ...Object.entries(cols).flat(), '#eee'], 'fill-opacity': 0.75 } }, 'natural_earth');
    m.addLayer({ id: 'pz-l', type: 'line', source: 'pz', layout: { 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 3 } }, 'natural_earth');
    P('landcover_wood', 'fill-opacity', 0.35); P('landcover_grass', 'fill-opacity', 0.2);
  }
  if (id === '3-bocage') {
    P('terre-bd', 'fill-color', '#f6efd6');
    const c = document.createElement('canvas'); c.width = c.height = 56; const x = c.getContext('2d');
    const tree = (a, b) => { x.fillStyle = 'rgba(90,140,70,.25)'; x.beginPath(); x.ellipse(a + 2, b + 6, 7, 3, 0, 0, 7); x.fill(); x.fillStyle = '#7cc466'; x.beginPath(); x.arc(a, b, 8, 0, 7); x.fill(); x.fillStyle = '#a8dc90'; x.beginPath(); x.arc(a - 2.5, b - 2.5, 3.2, 0, 7); x.fill(); };
    tree(14, 14); tree(42, 40);
    m.addImage('arbres', { width: 56, height: 56, data: x.getImageData(0, 0, 56, 56).data }, { pixelRatio: 2 });
    P('landcover_wood', 'fill-pattern', 'arbres'); P('landcover_wood', 'fill-opacity', 1); try { m.setLayerZoomRange('landcover_wood', 0, 24); } catch (e) {} P('landcover_grass', 'fill-color', '#e6f0c4');
    const d = document.createElement('canvas'); d.width = d.height = 24; const y = d.getContext('2d'); y.fillStyle = 'rgba(255,255,255,.35)'; y.beginPath(); y.arc(6, 6, 2, 0, 7); y.fill(); y.beginPath(); y.arc(18, 18, 2, 0, 7); y.fill();
    m.addImage('pois', { width: 24, height: 24, data: y.getImageData(0, 0, 24, 24).data }, { pixelRatio: 2 });
    P('water_waves_bd', 'fill-pattern', 'pois'); m.setPaintProperty('background', 'background-color', '#9fd8f0');
  }
  if (id === '4-ciel') {
    m.setPaintProperty('background', 'background-color', '#8fe0e6');
    P('cote-bd', 'heatmap-color', ['interpolate', ['linear'], ['heatmap-density'], 0, 'rgba(40,170,200,0)', 0.4, 'rgba(40,170,200,.4)', 1, 'rgba(30,150,190,.8)']);
    const host = m.getCanvasContainer(); const o = document.createElement('div');
    o.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:1';
    const cloud = (x, y, s) => `<svg style="position:absolute;left:${x}px;top:${y}px;filter:drop-shadow(0 14px 6px rgba(20,60,90,.18))" width="${120 * s}" height="${60 * s}" viewBox="0 0 120 60"><path d="M20 50 Q0 50 6 36 Q4 20 24 22 Q30 4 52 10 Q66 -2 82 12 Q104 8 104 28 Q120 32 112 46 Q108 52 96 50Z" fill="#fff" opacity=".93"/></svg>`;
    const gull = (x, y) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="22" height="10" viewBox="0 0 22 10"><path d="M1 8 Q6 1 11 7 Q16 1 21 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`;
    o.innerHTML = cloud(540, 120, 1.1) + cloud(620, 560, 0.8) + cloud(860, 420, 0.7) + cloud(1000, 680, 1) + gull(700, 300) + gull(730, 318) + gull(640, 470);
    host.appendChild(o);
  }
}
(async () => {
  const zones = JSON.parse(fs.readFileSync(path.join(D, '../../../public/territoires/zones.json'), 'utf8'));
  const b = await chromium.launch(); const shots = [];
  for (const v of V) for (const [i, [c, z]] of VIEWS.entries()) {
    const p = await b.newPage({ viewport: { width: 1400, height: 820 }, deviceScaleFactor: 1.5 });
    await p.addInitScript(() => { localStorage.setItem('guideme:markers-mode', 'bd'); localStorage.setItem('guideme:visited', JSON.stringify(['pointe-du-van', 'audierne'])); localStorage.setItem('guideme:favorites', JSON.stringify(['phare-ile-vierge'])); });
    await p.goto('http://localhost:4173/Guideme/'); await p.waitForTimeout(4500);
    await p.evaluate(([c, z]) => { const m = document.querySelector('.map').__map; m.jumpTo({ center: c, zoom: m.__home.zoom + Math.log2(z), padding: { left: 480, top: 0, right: 0, bottom: 0 } }); }, [c, z]);
    await p.waitForTimeout(1500);
    await p.evaluate(apply.toString().replace(/^function apply/, '(function apply') + `)(${JSON.stringify(v.id)}, ${JSON.stringify(zones)})`);
    await p.waitForTimeout(2000); await p.mouse.move(1300, 790);
    const f = `${v.id}-${i}.png`; await p.screenshot({ path: path.join(D, f), clip: { x: 480, y: 0, width: 920, height: 820 } }); shots.push(f); await p.close();
  }
  const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;padding:24px;font-family:Inter,sans-serif;background:#f4f3ee;width:1880px}section{background:#fff;border-radius:16px;padding:16px;margin-bottom:18px}h2{margin:0 0 4px}p{margin:0 0 10px;color:#555}div{display:flex;gap:12px}img{width:918px;border-radius:10px}</style>${V.map((v) => `<section><h2>${v.title}</h2><p>${v.desc}</p><div><img src="${v.id}-0.png"><img src="${v.id}-1.png"></div></section>`).join('')}`;
  fs.writeFileSync(path.join(D, 'planche.html'), html);
  const p = await b.newPage({ viewport: { width: 1928, height: 800 } }); await p.goto('file://' + path.join(D, 'planche.html')); await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(D, 'planche.png'), fullPage: true }); await b.close(); console.log('ok');
})();
