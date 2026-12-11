// Aperçu image de la carte BD sur ordinateur → public/map-preview-desk.webp + src/data/mapPreviewDesk.json
// Au premier chargement, cette image s'affiche tout de suite à la place de la carte (sous le loader et la popup
// d'accueil), puis la vraie carte la remplace en fondu dès qu'elle est prête. L'image couvre une zone plus grande
// qu'un écran de 1440 × 900, à l'échelle de sa vue d'ouverture : elle est recalée sur la vue de chaque écran
// (src/lib/mapPreview.js). Seul le fond de carte est capturé (les repères apparaissent avec la vraie carte).
// Usage : npm run build && npx vite preview --port 4179 & ; node scripts/build-map-preview-desk.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const URL = process.env.PREVIEW_URL || 'http://localhost:4179/Guideme/?snapshot=1';
const ROOT = path.join(__dirname, '..');
const W = 2560; const H = 1440; // zone couverte (écrans larges compris)

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.addInitScript(() => { try { localStorage.setItem('guideme:started', '1'); localStorage.setItem('guideme:intro-seen', '1'); localStorage.removeItem('guideme:markers-mode'); } catch (e) { /* */ } });
  await p.goto(URL);
  // la vraie carte se crée au premier geste : appui clavier neutre (Maj)
  await p.waitForTimeout(800); await p.keyboard.press('Shift');
  await p.waitForFunction(() => window.__gmMap && window.__gmMapReady, null, { timeout: 60000 });
  await p.waitForTimeout(1500);
  // vue d'ouverture (100 %) d'un écran de 1440 × 900 : même centre et même zoom sur un canevas plus grand
  const home = await p.evaluate(() => { const h = window.__gmState.home; return { center: h.center.toArray(), zoom: h.zoom }; });
  await p.setViewportSize({ width: W, height: H });
  await p.evaluate((h) => { const m = window.__gmMap; m.setMaxBounds(null); m.setMinZoom(0); m.resize(); m.stop(); m.jumpTo({ center: h.center, zoom: h.zoom, padding: { top: 0, right: 0, bottom: 0, left: 0 } });
    // relief : la vraie carte ne l'affiche que 1,5 s après son ouverture
    if (m.getLayer('hillshade')) m.setLayoutProperty('hillshade', 'visibility', 'none');
    // repères : dessinés par la vraie carte (avec les coches de l'utilisateur), pas figés dans l'image
    ['gm-pins', 'gm-pin-labels'].forEach((id) => { if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', 'none'); }); }, home);
  await p.waitForFunction(() => window.__gmMap.loaded() && window.__gmMap.areTilesLoaded(), null, { timeout: 30000 }).catch(() => {});
  await p.waitForTimeout(3000);
  // image du canevas, lue pendant le rendu (le tampon de dessin est encore disponible à ce moment-là)
  const out = await p.evaluate(() => new Promise((res) => {
    const m = window.__gmMap; const c = m.getCanvas(); const bb = m.getBounds();
    m.once('render', () => res({ url: c.toDataURL('image/png'), meta: { west: bb.getWest(), north: bb.getNorth(), east: bb.getEast(), south: bb.getSouth(), zoom: m.getZoom(), width: c.clientWidth, height: c.clientHeight } }));
    m.triggerRepaint();
  }));
  await b.close();
  const png = path.join(require('os').tmpdir(), 'gm-map-preview-desk.png');
  fs.writeFileSync(png, Buffer.from(out.url.split(',')[1], 'base64'));
  const dest = path.join(ROOT, 'public', 'map-preview-desk.webp');
  execFileSync('python3', ['-I', '-c', `from PIL import Image; Image.open(${JSON.stringify(png)}).convert('RGB').resize((${out.meta.width}, ${out.meta.height}), Image.LANCZOS).save(${JSON.stringify(dest)}, 'WEBP', quality=70, method=6)`]);
  fs.writeFileSync(path.join(ROOT, 'src', 'data', 'mapPreviewDesk.json'), JSON.stringify(out.meta, null, 1) + '\n');
  console.log('aperçu ordinateur :', out.meta, Math.round(fs.statSync(dest).size / 1024) + ' Ko');
})();
