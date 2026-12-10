// Géolocalisation : bouton « Me localiser », réglage « Ma position » de Mon compte, mode test (?dev=1).
const { launch, settle } = require('./browser.cjs');
const URL = process.env.QA_URL || 'http://localhost:4179/Guideme/';
(async () => {
  const b = await launch(); let ko = 0;
  const ok = (n, c) => { if (!c) ko++; console.log(`${c ? '✓' : '✗'} ${n}`); };
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, permissions: ['geolocation'], geolocation: { latitude: 48.04, longitude: -4.7 } });
  await c.addInitScript(() => localStorage.setItem('guideme:intro-seen', '1'));
  const q = await c.newPage(); const errs = []; q.on('pageerror', (e) => errs.push(e.message));
  await q.goto(URL + '?dev=1'); await q.waitForSelector('.wl-cta', { timeout: 30000 }); await q.click('.wl-cta'); await settle(q); await q.waitForTimeout(2500);
  ok('position suivie d\'office (autorisation déjà donnée)', !!(await q.$('.gm-me')));
  await q.click('.tool-btn--locate'); await q.waitForTimeout(600);
  ok('mode test : recliquer coupe la géoloc', !(await q.$('.gm-me')));
  ok('préférence enregistrée « off »', (await q.evaluate(() => JSON.parse(localStorage.getItem('guideme:prefs')).geo)) === 'off');
  // en mode test, un visiteur qui touche l'avatar arrive sur la connexion : compte simulé (code 123456)
  await q.click('.profile-btn'); await q.waitForSelector('.auth');
  await q.click('.auth-mail'); await q.fill('#auth-email', 'geo@exemple.bzh'); await q.click('.auth-submit'); await q.waitForSelector('.auth-code');
  await q.fill('.auth-code', '123456'); await q.waitForSelector('.auth-input[autocomplete="given-name"]');
  await q.fill('.auth-input[autocomplete="given-name"]', 'Géo'); await q.click('.auth-submit'); await q.waitForTimeout(500);
  await q.click('.profile-btn'); await q.waitForTimeout(400); await q.click('.profile-id'); await q.waitForSelector('.acc-body');
  await q.locator('.acc-tabs button').nth(3).click(); await q.waitForTimeout(400);
  ok('réglage « Ma position » éteint', (await q.getAttribute('.switch', 'aria-checked')) === 'false');
  await q.click('.switch'); await q.waitForTimeout(1500);
  ok('réglage rallumé', (await q.getAttribute('.switch', 'aria-checked')) === 'true');
  ok('point bleu revenu', !!(await q.$('.gm-me')));
  ok('aucune erreur JavaScript', !errs.length);
  await b.close(); process.exit(ko ? 1 : 0);
})();
