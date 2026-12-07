// Test de parcours : les coches « visité » et « to-do » doivent se refléter partout
// (jauge de la carte, Mon compte, stockage) et survivre à un rechargement.
//   node qa/journey.cjs        (le site doit tourner : npx vite preview --port 4179)
const { chromium, devices } = require('playwright');
const URL = process.env.QA_URL || 'http://localhost:4179/Guideme/';

const V = '.visit-btn:visible';
const F = '.fav-btn:visible';
const checks = [];
const ok = (name, cond, detail = '') => { checks.push([name, !!cond]); console.log(`${cond ? '✓' : '✗'} ${name}${detail ? ` (${detail})` : ''}`); };
const count = (s) => Number((s || '').match(/(\d+) pépite/)?.[1] ?? NaN);

async function run(b, dev, opts) {
  console.log(`\n— ${dev === 'd' ? 'Ordinateur' : 'Mobile'}`);
  const c = await b.newContext({ ...opts, reducedMotion: 'reduce' });
  await c.addInitScript(() => { try { localStorage.setItem('guideme:intro-seen', '1'); } catch (e) { /* */ } });
  const q = await c.newPage();
  const errs = []; q.on('pageerror', (e) => errs.push(e.message));
  // La jauge n'existe que sur la carte (sur mobile, la fiche la recouvre) : on revient à la carte pour la lire.
  const gauge = async () => { if (!(await q.$('.progress-btn'))) { await q.goto(URL); await q.waitForSelector('.progress-btn', { timeout: 20000 }); } return q.getAttribute('.progress-btn', 'aria-label'); };
  const fiche = async (id) => { await q.goto(`${URL}#/lieu/${id}`); await q.locator(V).first().waitFor({ timeout: 20000 }); await q.waitForTimeout(600); };

  await q.goto(URL); await q.waitForSelector('.wl-cta', { timeout: 30000 }); await q.click('.wl-cta'); await q.waitForTimeout(1500);
  ok('départ à zéro', count(await gauge()) === 0, await gauge());

  await fiche('pointe-du-raz');
  await q.locator(V).first().click(); await q.waitForTimeout(400);
  ok('coche « visité » prise en compte dans la fiche', (await q.locator(V).first().getAttribute('aria-checked')) === 'true');
  ok('jauge à 1', count(await gauge()) === 1, await gauge());

  await fiche('phare-ar-men');
  await q.locator(F).first().click(); await q.waitForTimeout(300);
  ok('ajout à la to-do', (await q.locator(F).first().getAttribute('aria-pressed')) === 'true');
  await q.locator(V).first().click(); await q.waitForTimeout(300);
  ok('visité retire de la to-do', (await q.locator(F).count()) === 0);
  await q.locator(V).first().click(); await q.waitForTimeout(300); // décoche : ar-men n'est plus ni visité ni en to-do
  await q.locator(F).first().click(); await q.waitForTimeout(300);

  const stored = await q.evaluate(() => ({ v: localStorage.getItem('guideme:visited'), f: localStorage.getItem('guideme:favorites') }));
  ok('stockage : visité', (stored.v || '').includes('pointe-du-raz') && !(stored.v || '').includes('phare-ar-men'), stored.v);
  ok('stockage : to-do', (stored.f || '').includes('phare-ar-men'), stored.f);

  await q.goto(URL); await q.waitForTimeout(2500);
  const cta = await q.$('.wl-cta'); if (cta) { await cta.click(); await q.waitForTimeout(1200); }
  ok('après rechargement, jauge à 1', count(await gauge()) === 1, await gauge());

  await q.click('.profile-btn'); await q.waitForTimeout(500);
  await q.click('.profile-id'); await q.waitForSelector('.acc-body'); await q.waitForTimeout(800);
  const hero = await q.textContent('.acc-hero-txt em');
  ok('Mon compte : 1 pépite visitée', hero.trim() === '1', hero);
  await q.locator('.acc-tabs button').nth(2).click(); await q.waitForTimeout(500);
  ok('Mon compte : Ar-Men dans la to-do', (await q.textContent('.acc-body')).includes('Ar-Men'));

  ok('aucune erreur JavaScript', errs.length === 0, errs.join(' | '));
  await c.close();
}

(async () => {
  const b = await chromium.launch();
  await run(b, 'd', { viewport: { width: 1440, height: 900 } });
  await run(b, 'm', { ...devices['iPhone 13'], deviceScaleFactor: 1 });
  await b.close();
  const ko = checks.filter(([, v]) => !v).length;
  console.log(ko ? `\n${ko} vérification(s) en échec` : `\nParcours OK (${checks.length} vérifications)`);
  process.exit(ko ? 1 : 0);
})();
