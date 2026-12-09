// Test de parcours : les coches « visité » et « to-do » doivent se refléter partout
// (jauge de la carte, Mon compte, stockage) et survivre à un rechargement.
//   node qa/journey.cjs        (le site doit tourner : npx vite preview --port 4179)
const { devices } = require('playwright');
const { launch, settle } = require('./browser.cjs');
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

  await q.goto(URL); await q.waitForSelector('.wl-cta', { timeout: 30000 }); await q.click('.wl-cta'); await settle(q); await q.waitForTimeout(1500);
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

  const st = await q.evaluate(() => JSON.parse(localStorage.getItem('guideme:progress') || '{}'));
  const on = (m) => Object.keys(m || {}).filter((id) => m[id].on);
  ok('stockage : visité', on(st.visited).join() === 'pointe-du-raz', on(st.visited).join());
  ok('stockage : to-do', on(st.todo).join() === 'phare-ar-men', on(st.todo).join());
  ok('stockage : coches datées', !!st.visited?.['pointe-du-raz']?.at && st.visited?.['phare-ar-men']?.on === false);

  // la popup d'accueil arrive après la carte (2 s après le loader sur ordinateur) : on l'attend puis on la ferme
  await q.goto(URL);
  const cta = await q.waitForSelector('.wl-cta', { timeout: 20000 }).catch(() => null); if (cta) { await cta.click(); await settle(q); await q.waitForTimeout(1200); }
  ok('après rechargement, jauge à 1', count(await gauge()) === 1, await gauge());

  await q.click('.profile-btn'); await q.waitForTimeout(500);
  if (process.env.QA_ACCOUNTS) { await q.click('.auth-guest'); await q.waitForTimeout(400); } // comptes ouverts : « Continuer sans compte »
  await q.click('.profile-id'); await q.waitForSelector('.acc-body'); await q.waitForTimeout(800);
  const hero = await q.textContent('.acc-hero-txt em');
  ok('Mon compte : 1 pépite visitée', hero.trim() === '1', hero);
  await q.locator('.acc-tabs button').nth(2).click(); await q.waitForTimeout(500);
  ok('Mon compte : Ar-Men dans la to-do', (await q.textContent('.acc-body')).includes('Ar-Men'));

  ok('aucune erreur JavaScript', errs.length === 0, errs.join(' | '));
  await c.close();
}

// Reprise des données enregistrées par l'ancienne version (listes simples) : personne ne perd ses coches.
async function migration(b) {
  console.log('\n— Reprise des anciennes données');
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await c.addInitScript(() => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('guideme:intro-seen', '1'); localStorage.setItem('guideme:started', '1'); localStorage.setItem('guideme:visited', JSON.stringify(['locronan', 'quimper', 'pont-aven'])); localStorage.setItem('guideme:favorites', JSON.stringify(['menez-hom'])); localStorage.setItem('guideme:name', 'Anne Le Goff'); localStorage.setItem('guideme:markers-mode', 'bd'); } });
  const q = await c.newPage();
  await q.goto(URL); await q.waitForSelector('.wl-cta', { timeout: 30000 }); await q.click('.wl-cta'); await settle(q); await q.waitForTimeout(1200);
  ok('3 pépites reprises', count(await q.getAttribute('.progress-btn', 'aria-label')) === 3);
  const st = await q.evaluate(() => ({ p: JSON.parse(localStorage.getItem('guideme:progress')), r: JSON.parse(localStorage.getItem('guideme:prefs')), old: localStorage.getItem('guideme:visited') }));
  ok('to-do reprise', st.p.todo['menez-hom']?.on === true);
  ok('prénom et thème repris', st.r.name === 'Anne Le Goff' && st.r.markers === 'bd');
  // comptes ouverts : pas connecté → silhouette (les initiales n'apparaissent qu'une fois connecté)
  if (process.env.QA_ACCOUNTS) ok('silhouette affichée (pas connecté)', !!(await q.$('.profile-btn .avatar-ph')));
  else ok('initiales affichées', (await q.textContent('.profile-btn')).includes('AL'));
  ok('anciennes clés laissées intactes', st.old === JSON.stringify(['locronan', 'quimper', 'pont-aven']));
  await c.close();
}

(async () => {
  const b = await launch();
  await migration(b);
  await run(b, 'd', { viewport: { width: 1440, height: 900 } });
  await run(b, 'm', { ...devices['iPhone 13'], deviceScaleFactor: 1 });
  await b.close();
  const ko = checks.filter(([, v]) => !v).length;
  console.log(ko ? `\n${ko} vérification(s) en échec` : `\nParcours OK (${checks.length} vérifications)`);
  process.exit(ko ? 1 : 0);
})();
