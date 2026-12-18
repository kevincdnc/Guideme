// Comptes (mode test ?dev=1, comptes simulés sur l'appareil) : connexion par code, prénom, fusion de la
// progression, déconnexion ; sans mode test ni comptes configurés, l'avatar garde son menu habituel.
const { devices } = require('playwright');
const { launch, settle } = require('./browser.cjs');
const URL = process.env.QA_URL || 'http://localhost:4179/Guideme/';
const SHOT = process.env.QA_SHOTS; // dossier où enregistrer les captures des écrans de connexion
(async () => {
  const b = await launch(); let ko = 0;
  const ok = (n, c, d = '') => { if (!c) ko++; console.log(`${c ? '✓' : '✗'} ${n}${d ? ` (${d})` : ''}`); };
  for (const [dev, opts] of [['d', { viewport: { width: 1440, height: 900 } }], ['m', { ...devices['iPhone 13'] }]]) {
    console.log(`\n— ${dev === 'd' ? 'Ordinateur' : 'Mobile'}`);
    const c = await b.newContext({ ...opts, reducedMotion: 'reduce' });
    await c.addInitScript(() => { if (!sessionStorage.getItem('s')) { sessionStorage.setItem('s', '1'); localStorage.setItem('guideme:intro-seen', '1'); localStorage.setItem('guideme:visited', JSON.stringify(['locronan'])); } });
    const q = await c.newPage(); const errs = []; q.on('pageerror', (e) => errs.push(e.message));
    const shot = async (n) => { if (SHOT) await q.screenshot({ path: `${SHOT}/auth-${n}-${dev}.png` }); };
    await q.goto(URL + '?dev=1'); await q.waitForSelector('.wl-cta', { timeout: 30000 }); await q.click('.wl-cta'); await settle(q); await q.waitForTimeout(1500);
    await q.click('.profile-btn'); await q.waitForSelector('.auth', { timeout: 10000 });
    ok('avatar (pas connecté) → connexion', true); await q.waitForTimeout(400); await shot('1-depart');
    await q.click('.auth-mail'); await q.click('.auth-submit'); await q.waitForTimeout(200);
    ok('e-mail vide refusé', (await q.textContent('.auth .geo-denied')).includes('valide'));
    await q.fill('#auth-email', 'anne@exemple.bzh'); await q.click('.auth-submit'); await q.waitForSelector('.auth-code');
    await q.waitForTimeout(300); await shot('2-code');
    await q.fill('.auth-code', '111111'); await q.waitForSelector('.auth .geo-denied');
    ok('mauvais code refusé', (await q.textContent('.auth .geo-denied')).includes('code'));
    await shot('3-erreur');
    await q.fill('.auth-code', '123456'); await q.waitForSelector('.auth-input[autocomplete="given-name"]', { timeout: 10000 });
    ok('nouveau compte : prénom demandé', true); await q.waitForTimeout(300); await shot('4-prenom');
    await q.fill('.auth-input[autocomplete="given-name"]', 'Anne'); await q.click('.auth-submit'); await q.waitForTimeout(500);
    ok('pop-up fermée', !(await q.$('.auth')));
    ok('initiale sur l\'avatar', (await q.textContent('.profile-btn')).trim() === 'A');
    ok('progression gardée (1 pépite)', /1 pépite/.test(await q.getAttribute('.progress-btn', 'aria-label')));
    await q.waitForTimeout(1800);
    const db = await q.evaluate(() => JSON.parse(localStorage.getItem('guideme:demo-profiles') || '{}'));
    const row = db['demo-anne@exemple.bzh'];
    ok('progression envoyée au compte', row?.progress?.visited?.locronan?.on === true && row.name === 'Anne');
    await q.click('.profile-btn'); await q.waitForTimeout(400);
    ok('menu : e-mail du compte', (await q.textContent('.profile-id')).includes('anne@exemple.bzh'));
    await q.click('.profile-id'); await q.waitForSelector('.acc-body'); await q.locator('.acc-tabs button').nth(3).click(); await q.waitForTimeout(400);
    await shot('5-reglages');
    ok('Réglages : compte affiché', (await q.textContent('.acc-settings')).includes('anne@exemple.bzh'));
    // un autre appareil a coché une autre pépite : à la reconnexion, les deux sont gardées
    await q.click('.acc-settings .acc-partage'); await q.waitForTimeout(400);
    ok('déconnecté', (await q.textContent('.acc-settings')).includes('Se connecter'));
    ok('déconnecté : silhouette sur l\'avatar (plus d\'initiales)', !!(await q.$('.profile-btn .avatar-ph')) && !(await q.$('.profile-btn .profile-initials')));
    await q.evaluate(() => { const db = JSON.parse(localStorage.getItem('guideme:demo-profiles')); db['demo-anne@exemple.bzh'].progress.visited.quimper = { on: true, at: new Date().toISOString() }; localStorage.setItem('guideme:demo-profiles', JSON.stringify(db)); });
    await q.click('.acc-set-btn'); await q.click('.auth-mail'); await q.fill('#auth-email', 'anne@exemple.bzh'); await q.click('.auth-submit'); await q.waitForSelector('.auth-code');
    await q.fill('.auth-code', '123456'); await q.waitForSelector('.auth', { state: 'detached', timeout: 10000 });
    await q.waitForTimeout(500);
    const vis = await q.evaluate(() => Object.entries(JSON.parse(localStorage.getItem('guideme:progress')).visited).filter(([, m]) => m.on).map(([id]) => id).sort().join());
    ok('reconnexion : progression fusionnée', vis === 'locronan,quimper', vis);
    // suppression du compte (Réglages) : le compte disparaît, la progression de l'appareil reste
    q.once('dialog', (d) => d.accept());
    await q.getByRole('button', { name: 'Supprimer', exact: true }).click(); await q.waitForTimeout(600);
    const gone = await q.evaluate(() => !JSON.parse(localStorage.getItem('guideme:demo-profiles') || '{}')['demo-anne@exemple.bzh']);
    ok('compte supprimé', gone && (await q.textContent('.acc-settings')).includes('Se connecter'));
    ok('Réglages : lien Confidentialité', !!(await q.$('.acc-settings a[href$="confidentialite/"]')));
    ok('aucune erreur JavaScript', !errs.length, errs.join(' | '));
    await c.close();
  }
  // Sans mode test : comptes fermés (Supabase pas branché) → menu habituel ; comptes ouverts → connexion
  // (QA_ACCOUNTS=1 quand le build a les variables Supabase, voir .github/workflows/deploy.yml)
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); const q = await c.newPage();
  const logs = []; q.on('pageerror', (e) => logs.push('erreur : ' + e.message)); q.on('crash', () => logs.push('onglet planté'));
  q.on('framenavigated', (f) => f === q.mainFrame() && logs.push('navigation : ' + f.url()));
  await q.goto(URL); await q.waitForSelector('.wl-cta', { timeout: 30000 }); await q.click('.wl-cta'); await settle(q); await q.waitForTimeout(1200);
  // diagnostic si l'avatar n'apparaît pas (échec vu seulement sur la machine d'intégration)
  if (!(await q.waitForSelector('.profile-btn', { timeout: 20000 }).catch(() => null))) {
    console.log('✗ avatar introuvable', logs.join(' | '));
    console.log(await q.evaluate(() => {
      const b = document.querySelector('.profile-btn');
      if (!b) return `pas de .profile-btn · ${document.querySelectorAll('.profile').length} .profile · ${document.querySelector('.brand-bar')?.outerHTML.slice(0, 400)}`;
      const r = b.getBoundingClientRect(); const chain = [];
      for (let e = b; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility !== 'visible' || +cs.opacity < 1) chain.push(`${e.tagName}.${e.className} d=${cs.display} v=${cs.visibility} o=${cs.opacity}`); }
      return `.profile-btn ${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}×${Math.round(r.height)} · ${chain.join(' | ')} · html=${document.documentElement.className} body=${document.body.className}`;
    }).catch((e) => 'page illisible : ' + e.message));
    await q.screenshot({ path: 'qa-avatar.png' }).catch(() => {});
  }
  // diagnostic si l'avatar bouge sans cesse (clic impossible : « waiting for element to be stable »)
  const avatarTrace = async () => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      pts.push(await q.evaluate(() => {
        const e = document.querySelector('.profile-btn'); const r = e.getBoundingClientRect(); const an = [];
        for (let x = e; x; x = x.parentElement) for (const a of x.getAnimations ? x.getAnimations() : []) an.push(`${x.tagName}.${x.className}:${a.animationName || a.transitionProperty || 'anim'}:${a.playState}`);
        return `${r.x.toFixed(1)},${r.y.toFixed(1)} ${r.width.toFixed(1)}×${r.height.toFixed(1)} ${an.join(' ; ')}`;
      }).catch((err) => 'illisible : ' + err.message));
      await q.waitForTimeout(200);
    }
    return pts.join('\n  ');
  };
  // Sur la machine d'intégration (sans carte graphique), la carte peut retenir l'affichage : Playwright attend alors
  // une image qui ne vient pas, alors que l'avatar est visible et immobile. Dans ce cas seulement, on vérifie
  // nous-mêmes qu'il est immobile, puis on clique directement dessus.
  try { await q.click('.profile-btn', { timeout: 15000 }); } catch (e) {
    const trace = await avatarTrace(); const pos = trace.split('\n  ').map((l) => l.split(' ').slice(0, 2).join(' '));
    if (pos.some((l) => l.startsWith('illisible')) || new Set(pos).size !== 1) {
      console.log('✗ avatar instable, positions successives :\n  ' + trace, '\n', logs.join(' | '));
      await q.screenshot({ path: 'qa-avatar.png' }).catch(() => {});
      throw e;
    }
    console.log('  (affichage retenu, avatar immobile en ' + pos[0] + ' : clic direct)');
    await q.$eval('.profile-btn', (btn) => btn.click());
  }
  await q.waitForTimeout(500);
  if (process.env.QA_ACCOUNTS) {
    console.log('\n— Visiteur, comptes ouverts');
    // l'écran de connexion est chargé à la demande : on lui laisse le temps d'arriver (machine d'intégration lente)
    await q.waitForSelector('.auth', { timeout: 8000 }).catch(() => {});
    ok('avatar (pas connecté) → connexion', !!(await q.$('.auth')) && !(await q.$('.profile-menu')));
    ok('silhouette sur l\'avatar', !!(await q.$('.profile-btn .avatar-ph')));
    await q.click('.auth-guest'); await q.waitForTimeout(400);
    ok('« Continuer sans compte » → menu habituel', !!(await q.$('.profile-menu')) && !(await q.$('.auth')));
  } else {
    console.log('\n— Visiteur sans comptes ouverts');
    ok('avatar → menu habituel', !!(await q.$('.profile-menu')) && !(await q.$('.auth')));
  }
  await b.close(); process.exit(ko ? 1 : 0);
})();
