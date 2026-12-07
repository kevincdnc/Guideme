// Carte « Ma carte » (Mon compte, image de partage) → public/account-map.webp + src/data/accountMap.json
// Le fond de carte BD tel qu'il apparaît à 100 % sur un écran d'ordinateur, sans repères ni noms de lieux,
// recadré sur le Finistère. Les pépites cochées sont dessinées par-dessus (src/lib/accountMap.js).
// Usage : npm run build && npx vite preview --port 4179 & ; node scripts/build-account-map.cjs [wide]
// « wide » : version large (tout le Finistère, mer comprise) pour le bloc « Ma carte » de Mon compte
//   → public/account-map-wide.webp + src/data/accountMapWide.json
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const URL = process.env.PREVIEW_URL || 'http://localhost:4179/Guideme/?snapshot=1';
const ROOT = path.join(__dirname, '..');
const DPR = 2;
// zone gardée autour du Finistère (degrés)
const WIDE = process.argv[2] === 'wide';
const CROP = WIDE ? { west: -5.55, east: -2.95, north: 48.82, south: 47.62 } : { west: -5.25, east: -3.3, north: 48.82, south: 47.64 };
const OUT = WIDE ? ['account-map-wide.webp', 'accountMapWide.json'] : ['account-map.webp', 'accountMap.json'];

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: DPR });
  const p = await ctx.newPage();
  await p.addInitScript(() => { try { localStorage.setItem('guideme:started', '1'); localStorage.setItem('guideme:intro-seen', '1'); localStorage.setItem('guideme:markers-mode', 'bd'); } catch (e) { /* */ } });
  await p.goto(URL);
  await p.waitForFunction(() => window.__gmMap && window.__gmMapReady, null, { timeout: 60000 });
  await p.waitForTimeout(1500);
  const home = await p.evaluate(() => { const m = window.__gmMap; return { center: m.__home.center.toArray(), zoom: m.__home.zoom }; });
  await p.evaluate(({ WIDE, C0, ...h }) => {
    const m = window.__gmMap; m.stop();
    m.jumpTo({ center: WIDE ? [(C0.west + C0.east) / 2, (C0.north + C0.south) / 2] : h.center, zoom: h.zoom - (WIDE ? 0.35 : 0), padding: { top: 0, right: 0, bottom: 0, left: 0 } });
    // sans noms de lieux ni étiquettes
    m.getStyle().layers.filter((l) => l.type === 'symbol').forEach((l) => m.setLayoutProperty(l.id, 'visibility', 'none'));
  }, { ...home, WIDE, C0: CROP });
  await p.waitForFunction(() => window.__gmMap.loaded() && window.__gmMap.areTilesLoaded(), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(2500);
  const out = await p.evaluate((C) => new Promise((res) => {
    const m = window.__gmMap; const c = m.getCanvas();
    const a = m.project([C.west, C.north]); const z = m.project([C.east, C.south]);
    m.once('render', () => res({ url: c.toDataURL('image/png'), box: [a.x, a.y, z.x, z.y], zoom: m.getZoom() }));
    m.triggerRepaint();
  }), CROP);
  await b.close();
  const png = path.join(require('os').tmpdir(), 'gm-account-map.png');
  fs.writeFileSync(png, Buffer.from(out.url.split(',')[1], 'base64'));
  const [x1, y1, x2, y2] = out.box.map((v) => Math.round(v * DPR));
  if (x1 < 0 || y1 < 0 || x2 > 1440 * DPR || y2 > 900 * DPR) throw new Error('zone hors écran : ' + out.box.join(', '));
  const dest = path.join(ROOT, 'public', OUT[0]);
  execFileSync('python3', ['-I', '-c', `from PIL import Image; Image.open(${JSON.stringify(png)}).convert('RGB').crop((${x1}, ${y1}, ${x2}, ${y2})).save(${JSON.stringify(dest)}, 'WEBP', quality=78, method=6)`]);
  const meta = { ...CROP, width: x2 - x1, height: y2 - y1 };
  fs.writeFileSync(path.join(ROOT, 'src', 'data', OUT[1]), JSON.stringify(meta, null, 1) + '\n');
  console.log('carte du compte :', meta, Math.round(fs.statSync(dest).size / 1024) + ' Ko');
})();
