// Aperçu image de la carte mobile (thème BD) → public/map-preview.webp + src/data/mapPreview.json
// Sur téléphone, cette image s'affiche tout de suite à la place de la carte ; la vraie carte (lourde) n'est
// chargée qu'au premier geste. L'image couvre une zone plus grande que l'écran, à l'échelle de la vue
// d'ouverture d'un iPhone (390 px) : elle est recalée au pixel près sur la vue d'ouverture de chaque écran.
// Usage : npm run build && npx vite preview --port 4179 & ; node scripts/build-map-preview.cjs
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const URL = process.env.PREVIEW_URL || 'http://localhost:4179/Guideme/?snapshot=1';
const ROOT = path.join(__dirname, '..');

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.addInitScript(() => { try { sessionStorage.setItem('gm-loader-seen', '1'); localStorage.setItem('guideme:intro-seen', '1'); localStorage.removeItem('guideme:visited'); localStorage.removeItem('guideme:favorites'); } catch (e) { /* */ } });
  await p.goto(URL);
  // la vraie carte se crée au premier geste : appui clavier neutre (Maj)
  await p.waitForTimeout(800); await p.keyboard.press('Shift');
  await p.waitForFunction(() => window.__gmMap && window.__gmMapReady, null, { timeout: 60000 });
  await p.waitForTimeout(2500);
  // vue d'ouverture sur un écran de 390 px : on garde ce centre et ce zoom
  const home = await p.evaluate(() => { const m = window.__gmMap; return { center: m.getCenter().toArray(), zoom: m.getZoom() }; });
  // écran plus grand (mêmes centre et zoom) : l'image couvre aussi les téléphones plus grands
  await p.setViewportSize({ width: 620, height: 800 }); // sans dépasser les limites de la carte (maxBounds)
  await p.addStyleTag({ content: '.welcome,.topbar,.rail-wrap,.map-tools,.maplibregl-control-container,.gm-sky,.map-veil,.brand-loader,.zoom-chip{display:none!important}.gm-marker-label{display:none!important}' });
  await p.evaluate((h) => { const m = window.__gmMap; m.resize(); m.jumpTo({ center: h.center, zoom: h.zoom }); }, home);
  await p.waitForFunction(() => window.__gmMap.loaded() && window.__gmMap.areTilesLoaded(), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(2500);
  const meta = await p.evaluate(() => {
    const m = window.__gmMap; const c = m.getCanvas(); const b = m.getBounds();
    return { west: b.getWest(), north: b.getNorth(), east: b.getEast(), south: b.getSouth(), zoom: m.getZoom(), width: c.clientWidth, height: c.clientHeight };
  });
  const png = path.join(require('os').tmpdir(), 'gm-map-preview.png');
  const box = await p.evaluate(() => { const r = window.__gmMap.getCanvas().getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; });
  await p.screenshot({ path: png, clip: box });
  await b.close();
  execFileSync('python3', ['-I', '-c', `from PIL import Image; Image.open(${JSON.stringify(png)}).convert('RGB').save(${JSON.stringify(path.join(ROOT, 'public', 'map-preview.webp'))}, 'WEBP', quality=72, method=6)`]);
  // empreinte des repères dessinés dans l'image (vérifiée par tests/preview.test.js)
  const { previewKey } = await import('../src/lib/previewKey.js');
  meta.pins = previewKey(JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'placesIndex.json'), 'utf8')));
  fs.writeFileSync(path.join(ROOT, 'src', 'data', 'mapPreview.json'), JSON.stringify(meta, null, 1) + '\n');
  console.log('aperçu :', meta, Math.round(fs.statSync(path.join(ROOT, 'public', 'map-preview.webp')).size / 1024) + ' Ko');
})();
