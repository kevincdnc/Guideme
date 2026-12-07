// Filet de sécurité de la refacto : capture une quinzaine d'écrans (ordinateur + mobile)
// et relève, pour chaque écran, la position et les styles calculés de chaque élément d'interface.
//   node qa/snap.cjs qa/out/avant            (le site doit tourner : npx vite preview --port 4179)
//   node qa/diff.cjs qa/out/avant qa/out/apres
// La carte elle-même (canvas MapLibre) est exclue du relevé : ses tuiles varient d'un lancement à l'autre.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = path.resolve(process.argv[2] || 'qa/out/snap');
const URL = process.env.QA_URL || 'http://localhost:4179/Guideme/';
const ONLY = process.env.QA_ONLY;
const STUB = path.join(__dirname, 'stub.webp'); // ex. QA_ONLY=compte pour ne relancer qu'un écran

const SEED = `try{localStorage.setItem('guideme:started','1');localStorage.setItem('guideme:intro-seen','1');
localStorage.setItem('guideme:visited',JSON.stringify(['pointe-du-raz','phare-ar-men','locronan','concarneau','quimper','ile-de-sein','phare-jument','pont-aven','douarnenez']));
localStorage.setItem('guideme:favorites',JSON.stringify(['menez-hom','phare-eckmuhl','pointe-du-van','tronoen']));}catch(e){}`;

const PROPS = ['display', 'position', 'color', 'background-color', 'background-image', 'font-family', 'font-size', 'font-weight',
  'line-height', 'letter-spacing', 'border-top', 'border-bottom', 'border-left', 'border-right', 'border-radius', 'box-shadow',
  'padding', 'margin', 'gap', 'opacity', 'z-index', 'text-transform', 'text-align', 'overflow', 'transform', 'visibility'];

// Relevé : chaque élément visible hors carte → chemin, boîte arrondie, styles calculés.
function collect(props) {
  const out = [];
  const skip = (el) => el.closest('.maplibregl-canvas-container, canvas, svg defs, .map-preview, .map-veil');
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
        out.push({ key, box: [r.x, r.y, r.width, r.height].map(Math.round), s, t });
      }
      if (!c.matches('.maplibregl-marker')) walk(c, key);
    }
  };
  walk(document.body, 'body');
  return out;
}

const settle = (q, ms = 700) => q.waitForTimeout(ms);
async function start(q) {
  await q.goto(URL);
  await q.waitForSelector('.wl-cta', { timeout: 30000 });
  await q.click('.wl-cta');
  await q.waitForFunction(() => !document.querySelector('.map--loading'), null, { timeout: 30000 }).catch(() => {});
  await settle(q, 2500);
}
async function openAccount(q, tab) {
  await q.click('.profile-btn'); await settle(q, 500);
  await q.click('.profile-id'); await q.waitForSelector('.acc-body'); await settle(q, 1200);
  if (tab) { await q.locator('.acc-tabs button').nth(tab).click(); await settle(q, 800); }
}

// Chaque écran : nom, et ce qu'il faut faire pour y arriver depuis la carte (mob = mobile ou non).
const SCREENS = [
  ['accueil', async (q) => { await q.goto(URL); await q.waitForSelector('.wl-cta', { timeout: 30000 }); await settle(q, 1500); }, { noStart: true }],
  ['carte', async () => {}],
  ['filtres', async (q, mob) => { await q.click(mob ? '.sheet-filter' : '.side-filter'); await settle(q, 900); }],
  ['filtre-actif', async (q, mob) => {
    await q.click(mob ? '.sheet-filter' : '.side-filter'); await settle(q, 900);
    await q.getByRole('button', { name: 'Phare', exact: true }).click(); await settle(q, 300);
    await q.click(mob ? '.mf-cta' : '.mf-close'); await settle(q, 1200);
  }],
  ['progression', async (q) => { await q.click('.progress-btn'); await settle(q, 900); }],
  ['profil', async (q) => { await q.click('.profile-btn'); await settle(q, 700); }],
  ['compte', async (q) => openAccount(q, 0)],
  ['compte-bas', async (q) => { await openAccount(q, 0); await q.evaluate(() => { const e = document.querySelector('.acc-body'); if (e) e.scrollTop = e.scrollHeight; }); await settle(q, 600); }],
  ['compte-visitees', async (q) => openAccount(q, 1)],
  ['compte-todo', async (q) => openAccount(q, 2)],
  ['compte-reglages', async (q) => openAccount(q, 3)],
  ['partage', async (q) => { await openAccount(q, 0); await q.click('.acc-partage'); await q.waitForFunction(() => !document.querySelector('.share-loading'), null, { timeout: 15000 }).catch(() => {}); await settle(q, 600); }],
  ['fiche', async (q) => { await q.goto(URL + '#/lieu/pointe-du-raz'); await settle(q, 3500); }],
  ['fiche-bas', async (q) => {
    await q.goto(URL + '#/lieu/pointe-du-raz'); await settle(q, 3500);
    await q.evaluate(() => { const e = [...document.querySelectorAll('*')].find((x) => x.closest('.guide, .panel, .sheet') && x.scrollHeight > x.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(x).overflowY)); if (e) e.scrollTop = e.scrollHeight * 0.5; });
    await settle(q, 900);
  }],
  ['page-fiche', async (q) => { await q.goto(URL + 'lieu/phare-ar-men/'); await settle(q, 2500); }, { noStart: true }],
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const report = {};
  for (const [dev, opts] of [['d', { viewport: { width: 1440, height: 900 } }], ['m', { ...devices['iPhone 13'], deviceScaleFactor: 1 }]]) {
    for (const [name, go, o = {}] of SCREENS) {
      if (ONLY && !name.includes(ONLY)) continue;
      const id = `${name}-${dev}`;
      const c = await b.newContext({ ...opts, reducedMotion: 'reduce' });
      await c.addInitScript(SEED);
      // Photos externes (Wikimedia…) : remplacées par une image locale fixe, sinon leur chargement aléatoire fausse la comparaison.
      await c.route(/^https?:\/\/(?!localhost)[^/]+\/.*\.(jpe?g|png|webp|gif|svg)(\?.*)?$/i, (r) => r.fulfill({ path: STUB, contentType: 'image/webp' }));
      const q = await c.newPage();
      const errs = [];
      q.on('pageerror', (e) => errs.push(e.message));
      try {
        if (!o.noStart) await start(q);
        await go(q, dev === 'm');
        await q.screenshot({ path: path.join(OUT, id + '.png') });
        fs.writeFileSync(path.join(OUT, id + '.json'), JSON.stringify(await q.evaluate(collect, PROPS)));
        report[id] = errs.length ? errs : 'ok';
      } catch (e) {
        report[id] = 'ÉCHEC ' + e.message.split('\n')[0];
      }
      console.log(id.padEnd(22), report[id]);
      await c.close();
    }
  }
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 1));
  await b.close();
})();
