// Vérifie que la politique de sécurité (CSP) ne bloque rien : carte, fiche avec vidéo, photo en grand,
// page fiche prérendue, sur ordinateur et téléphone. Échoue au premier blocage relevé.
// Usage : npm run build && npx vite preview --port 4179 --strictPort, puis node qa/csp.cjs
const { devices } = require('playwright');
const { launch } = require('./browser.cjs');
const BASE = process.env.QA_URL || 'http://localhost:4179/Guideme/';

(async () => {
  const b = await launch();
  const issues = [];
  for (const [label, opts] of [['ordinateur', { viewport: { width: 1440, height: 900 } }], ['téléphone', devices['iPhone 13']]]) {
    const c = await b.newContext(opts);
    await c.addInitScript(() => { try { localStorage.setItem('guideme:started', '1'); localStorage.setItem('guideme:intro-seen', '1'); } catch (e) { /* */ } });
    const q = await c.newPage();
    q.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) issues.push(`${label} : ${m.text().slice(0, 220)}`); });
    // erreurs de notre code seulement (les lecteurs vidéo intégrés ont leurs propres erreurs, hors de notre page)
    const host = new URL(BASE).host;
    q.on('pageerror', (e) => { if (String(e.stack || '').includes(host)) issues.push(`${label} : erreur ${e.message}`); });
    await q.goto(`${BASE}?snapshot=1`);
    // la vraie carte ne se charge qu'au premier geste (téléphone et ordinateur) : on en simule un,
    // une fois l'app affichée (un geste plus tôt n'est pas encore écouté)
    await q.waitForSelector('.sidebar, .topbar', { timeout: 30000 }).catch(() => {});
    // (le bouton de la pop-up d'accueil s'il est là, comme un vrai visiteur ; sinon souris et molette)
    const cta = await q.waitForSelector('.wl-cta', { timeout: 10000 }).catch(() => null);
    if (cta) await cta.click().catch(() => {});
    else { await q.mouse.move(700, 450).catch(() => {}); await q.mouse.wheel(0, 1).catch(() => {}); }
    // carte prête (ses tuiles, son relief et ses polices passent alors par la CSP) ; lente en rendu logiciel
    await q.waitForFunction(() => window.__gmMapReady, null, { timeout: 60000 }).catch(() => issues.push(`${label} : carte pas prête en 60 s`));
    await q.waitForTimeout(1500);
    // fiche avec vidéo Vimeo, puis photo en grand
    await q.goto(`${BASE}?snapshot=1#/lieu/ile-de-sein`);
    await q.waitForTimeout(3000);
    await q.evaluate(() => { const s = [...document.querySelectorAll('*')].find((x) => x.scrollHeight > x.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(x).overflowY)); if (s) s.scrollTop = s.scrollHeight; });
    await q.waitForTimeout(2000);
    const frames = await q.evaluate(() => [...document.querySelectorAll('iframe')].map((f) => f.src));
    if (label === 'ordinateur') console.log('lecteurs vidéo trouvés :', frames.length);
    const img = q.locator('.guide img').first();
    if (await img.count()) { await img.click({ force: true }).catch(() => {}); await q.waitForTimeout(800); }
    // le défilement a lancé la création de la carte (ordinateur, premier geste) : on la laisse finir,
    // le rendu logiciel des machines d'intégration bloque la page plusieurs secondes
    await q.waitForFunction(() => window.__gmMapReady, null, { timeout: 60000 }).catch(() => {});
    // page fiche prérendue (référencement)
    await q.goto(`${BASE}lieu/phare-ar-men/`, { timeout: 60000 });
    await q.waitForTimeout(2500);
    await c.close();
  }
  await b.close();
  if (issues.length) { console.log('✗ CSP :\n  ' + [...new Set(issues)].join('\n  ')); process.exit(1); }
  console.log('✓ CSP : aucun blocage (carte, fiche avec vidéo, photo, page fiche ; ordinateur et téléphone)');
})();
