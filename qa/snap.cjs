// Filet de sécurité de la refacto : capture tous les écrans et états de qa/states.cjs, à 7 tailles d'écran,
// et relève pour chacun la position et les styles calculés de chaque élément d'interface.
//   node qa/snap.cjs qa/out/avant            (le site doit tourner : npx vite preview --port 4179)
//   node qa/diff.cjs qa/out/avant qa/out/apres
// Filtres : QA_ONLY=fiche (états dont le nom contient « fiche »), QA_DEV=d,m (tailles d'écran), QA_JOBS=3 (captures en parallèle).
// La carte elle-même (canvas MapLibre) est exclue du relevé de styles, mais comparée au pixel par qa/diff.cjs.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');
const { STATES, VIEWPORTS, SEEDS, settle } = require('./states.cjs');

const OUT = path.resolve(process.argv[2] || 'qa/out/snap');
const URL = process.env.QA_URL || 'http://localhost:4179/Guideme/';
const ONLY = process.env.QA_ONLY;
const DEVS = (process.env.QA_DEV || Object.keys(VIEWPORTS).join(',')).split(',');
const JOBS = Number(process.env.QA_JOBS || 3);
const STUB = path.join(__dirname, 'stub.webp');

const PROPS = ['display', 'position', 'color', 'background-color', 'background-image', 'font-family', 'font-size', 'font-weight',
  'line-height', 'letter-spacing', 'border-top', 'border-bottom', 'border-left', 'border-right', 'border-radius', 'box-shadow',
  'padding', 'margin', 'gap', 'opacity', 'z-index', 'text-transform', 'text-align', 'overflow', 'transform', 'visibility',
  'width', 'height', 'top', 'left', 'flex-direction', 'align-items', 'justify-content', 'white-space', 'text-decoration-line',
  'object-fit', 'cursor', 'pointer-events', 'outline-style', 'filter', 'backdrop-filter', 'transition-duration'];

// Relevé : chaque élément visible hors carte (et ses ::before / ::after) → chemin, boîte arrondie, styles calculés.
function collect(props) {
  const out = [];
  const skip = (el) => el.closest('.maplibregl-canvas-container, canvas, svg defs, .map-preview, .map-veil');
  const pseudo = (el, which) => {
    const cs = getComputedStyle(el, which);
    if (cs.content === 'none' || cs.content === 'normal' || cs.display === 'none') return null;
    const s = {}; for (const k of props) s[k] = cs.getPropertyValue(k);
    s.content = cs.content;
    return s;
  };
  const walk = (el, p) => {
    for (const [i, c] of [...el.children].entries()) {
      if (skip(c)) continue;
      const cls = typeof c.className === 'string' ? c.className.trim().split(/\s+/).filter(Boolean).slice(0, 3).join('.') : '';
      const key = `${p}>${c.tagName.toLowerCase()}${cls ? '.' + cls : ''}[${i}]`;
      const r = c.getBoundingClientRect();
      const cs = getComputedStyle(c);
      if (r.width > 0 && r.height > 0 && cs.visibility !== 'hidden') {
        const s = {}; for (const k of props) s[k] = cs.getPropertyValue(k);
        const t = c.childElementCount === 0 ? (c.textContent || '').trim().slice(0, 60) : '';
        const e = { key, box: [r.x, r.y, r.width, r.height].map(Math.round), s, t };
        const b = pseudo(c, '::before'); const a = pseudo(c, '::after');
        if (b) e.before = b; if (a) e.after = a;
        out.push(e);
      }
      if (!c.matches('.maplibregl-marker')) walk(c, key);
    }
  };
  walk(document.body, 'body');
  return out;
}

// Attend un écran au repos : polices chargées, carte immobile et tuiles chargées, badge de zoom
// (affiché ~2 s après chaque mouvement) refermé, puis plus aucun élément qui bouge entre deux relevés.
async function stable(q, keep) {
  await q.evaluate(() => document.fonts.ready.then(() => true)).catch(() => {});
  await q.waitForFunction(() => {
    const m = window.__gmMap;
    if (!document.querySelector('.maplibregl-map')) return true;
    return !m || (m.loaded() && m.areTilesLoaded() && !m.isMoving() && !m.isZooming());
  }, null, { timeout: 15000, polling: 200 }).catch(() => {});
  if (!keep) await q.waitForFunction(() => !document.querySelector('.zoom-hud.is-shown, .zoom-chip--mobile.is-shown'), null, { timeout: 8000, polling: 200 }).catch(() => {});
  let prev = '';
  for (let i = 0; i < 20; i++) {
    const cur = JSON.stringify(await q.evaluate(collect, ['display', 'opacity', 'transform']));
    if (cur === prev) break;
    prev = cur; await q.waitForTimeout(350);
  }
}

async function start(q) {
  await q.goto(q.__base);
  await q.waitForSelector('.wl-cta', { timeout: 30000 });
  await q.click('.wl-cta');
  await q.waitForFunction(() => !document.querySelector('.map--loading'), null, { timeout: 30000 }).catch(() => {});
  await settle(q, 2500);
}

async function shoot(b, dev, [name, go, o = {}]) {
  const vp = VIEWPORTS[dev];
  const id = `${name}-${dev}`;
  const opts = typeof vp.opts === 'string' ? { ...devices[vp.opts], deviceScaleFactor: 1 } : vp.opts;
  const c = await b.newContext({ ...opts, reducedMotion: 'reduce', ...(o.ctx || {}) });
  await c.addInitScript(SEEDS[o.seed || 'full']);
  if (o.init) await c.addInitScript(o.init);
  // Photos externes (Wikimedia…) : remplacées par une image locale fixe, sinon leur chargement aléatoire fausse la comparaison.
  await c.route(/^https?:\/\/(?!localhost)[^/]+\/.*\.(jpe?g|png|webp|gif|svg)(\?.*)?$/i, (r) => r.fulfill({ path: STUB, contentType: 'image/webp' }));
  const q = await c.newPage();
  q.__base = URL + (o.query ? o.query + '&snapshot=1' : '?snapshot=1');
  q.__page = (p) => URL + p + '?snapshot=1';
  const errs = [];
  q.on('pageerror', (e) => errs.push(e.message));
  let res;
  try {
    if (!o.noStart) await start(q);
    await go(q, vp.mob);
    await stable(q, o.keep);
    await q.screenshot({ path: path.join(OUT, id + '.png') });
    fs.writeFileSync(path.join(OUT, id + '.json'), JSON.stringify(await q.evaluate(collect, PROPS)));
    res = errs.length ? errs : 'ok';
  } catch (e) {
    res = 'ÉCHEC ' + e.message.split('\n')[0];
  }
  await c.close();
  return [id, res];
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const jobs = [];
  for (const dev of DEVS) {
    const vp = VIEWPORTS[dev];
    for (const st of STATES) {
      const [name, , o = {}] = st;
      if (ONLY && !name.includes(ONLY)) continue;
      if (o.only && o.only !== (vp.mob ? 'm' : 'd')) continue;
      if (vp.secondary && !o.core) continue;
      jobs.push([dev, st]);
    }
  }
  const b = await chromium.launch();
  const report = {};
  const t0 = Date.now();
  let next = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    while (next < jobs.length) {
      const [dev, st] = jobs[next++];
      const [id, res] = await shoot(b, dev, st);
      report[id] = res;
      console.log(id.padEnd(26), Array.isArray(res) ? 'erreur JS : ' + res.join(' | ') : res);
    }
  }));
  const sorted = Object.fromEntries(Object.entries(report).sort());
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(sorted, null, 1));
  await b.close();
  const ko = Object.values(report).filter((v) => v !== 'ok').length;
  console.log(`\n${jobs.length} captures en ${Math.round((Date.now() - t0) / 1000)} s${ko ? `, ${ko} en échec ou avec erreur` : ''}`);
  process.exit(ko ? 1 : 0);
})();
