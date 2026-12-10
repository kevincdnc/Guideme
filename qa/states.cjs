// Catalogue des écrans et états capturés par qa/snap.cjs (filet de sécurité de la refacto).
// Chaque état : nom, chemin pour y arriver depuis la carte, et options :
//   only  : 'd' (ordinateur) ou 'm' (mobile) si l'état n'existe que d'un côté
//   seed  : données de départ ('full' par défaut, 'guest' = premier passage, 'bd' = thème BD)
//   noStart : ne pas passer par l'accueil puis la carte (page autonome, accueil…)
//   query : paramètres d'URL (ex. '?dev=1' pour les comptes simulés) ; ?snapshot=1 est toujours ajouté
//           (il expose la carte aux scripts de capture, sans rien changer à l'affichage)
//   keep  : capturer sans attendre la fin des éléments passagers (badge de zoom, toast)
//   ctx   : options de contexte Playwright en plus (permissions…)
//   core  : état aussi capturé aux tailles d'écran secondaires (360, 600, 768, 900, 1920)

const VISITED = ['pointe-du-raz', 'phare-ar-men', 'locronan', 'concarneau', 'quimper', 'ile-de-sein', 'phare-jument', 'pont-aven', 'douarnenez'];
const TODO = ['menez-hom', 'phare-eckmuhl', 'pointe-du-van', 'tronoen'];
const SEEDS = {
  full: `try{localStorage.setItem('guideme:started','1');localStorage.setItem('guideme:intro-seen','1');
localStorage.setItem('guideme:visited',${JSON.stringify(JSON.stringify(VISITED))});
localStorage.setItem('guideme:favorites',${JSON.stringify(JSON.stringify(TODO))});}catch(e){}`,
  guest: `try{localStorage.setItem('guideme:intro-seen','1');}catch(e){}`,
  bd: `try{localStorage.setItem('guideme:started','1');localStorage.setItem('guideme:intro-seen','1');localStorage.setItem('guideme:markers-mode','bd');
localStorage.setItem('guideme:visited',${JSON.stringify(JSON.stringify(VISITED))});}catch(e){}`,
};
// Géolocalisation refusée une fois pour toutes par le navigateur
const DENIED = `try{const q=navigator.permissions.query.bind(navigator.permissions);navigator.permissions.query=(d)=>d&&d.name==='geolocation'?Promise.resolve({state:'denied',onchange:null,addEventListener(){},removeEventListener(){}}):q(d);}catch(e){}`;

const settle = (q, ms = 700) => q.waitForTimeout(ms);
// Carte prête puis immobile (fin des recentrages animés) : sinon le zoom capturé dépend de l'instant
async function mapStill(q) {
  await q.waitForFunction(() => window.__gmMapReady, null, { timeout: 20000 });
  await q.waitForTimeout(150);
  await q.waitForFunction(() => !window.__gmMap.isMoving() && !window.__gmMap.isEasing(), null, { timeout: 10000 }).catch(() => {});
}
const ficheScroller = () => [...document.querySelectorAll('*')].find((x) => x.closest('.guide, .panel, .sheet') && x.scrollHeight > x.clientHeight + 200 && /auto|scroll/.test(getComputedStyle(x).overflowY));

async function openAccount(q, tab) {
  await q.click('.profile-btn'); await settle(q, 500);
  await q.click('.profile-id'); await q.waitForSelector('.acc-body'); await settle(q, 1200);
  if (tab) { await q.locator('.acc-tabs button').nth(tab).click(); await settle(q, 800); }
}
async function openFilters(q, mob) { await q.click(mob ? '.sheet-filter' : '.side-filter'); await settle(q, 900); }
async function closeFilters(q, mob) { await q.click(mob ? '.mf-cta' : '.mf-close'); await settle(q, 1200); }
async function fiche(q, id, at) {
  await q.goto(`${q.__base}#/lieu/${id}`); await settle(q, 3500);
  if (at != null) { await q.evaluate(`(${ficheScroller})()?.scrollTo(0, (${ficheScroller})().scrollHeight * ${at})`); await settle(q, 900); }
}
// Pins dessinés dans la carte (WebGL) : on repère l'écran du pin voulu grâce à ?snapshot=1.
async function pinPoint(q, id) {
  await q.waitForFunction(() => window.__gmMapReady, null, { timeout: 20000 });
  return q.evaluate((pid) => {
    const m = window.__gmMap;
    const f = m.queryRenderedFeatures({ layers: ['gm-pins'] }).find((x) => x.properties.id === pid) || m.queryRenderedFeatures({ layers: ['gm-pins'] })[0];
    const p = m.project(f.geometry.coordinates); const r = m.getCanvas().getBoundingClientRect();
    return { x: Math.round(r.left + p.x), y: Math.round(r.top + p.y) };
  }, id);
}

const STATES = [
  // Accueil et carte
  ['accueil', async (q) => { await q.goto(q.__base); await q.waitForSelector('.wl-cta', { timeout: 30000 }); await settle(q, 1500); }, { noStart: true, core: true }],
  ['carte', async () => {}, { core: true }],
  ['carte-vide', async () => {}, { seed: 'guest' }],
  ['carte-bd', async () => {}, { seed: 'bd' }],
  ['carte-zoom', async (q) => { await q.waitForFunction(() => window.__gmMapReady, null, { timeout: 20000 }); await q.evaluate(() => window.__gmMap.zoomTo(window.__gmMap.getZoom() + 1.5, { duration: 0 })); await settle(q, 2000); }],
  ['pin', async (q, mob) => {
    const pt = await pinPoint(q, 'locronan');
    if (mob) { await q.touchscreen.tap(pt.x, pt.y); await settle(q, 1500); return; }
    await q.mouse.move(pt.x, pt.y); await settle(q, 500);
    await q.hover('.gm-marker'); await settle(q, 1200);
  }],
  ['carte-survol', async (q) => { await q.hover('.place-card >> nth=1'); await settle(q, 800); }, { only: 'd' }],
  ['liste', async (q) => { await q.click('.sheet-handle'); await settle(q, 1200); }, { only: 'm', core: true }],
  ['liste-bas', async (q) => { await q.click('.sheet-handle'); await settle(q, 1200); await q.evaluate(() => { const e = document.querySelector('.sheet-list'); if (e) e.scrollTop = e.scrollHeight; }); await settle(q, 800); }, { only: 'm' }],
  // Filtres
  ['filtres', async (q, mob) => openFilters(q, mob), { core: true }],
  ['filtre-actif', async (q, mob) => {
    await openFilters(q, mob);
    await q.getByRole('button', { name: 'Phare', exact: true }).click(); await settle(q, 300);
    await closeFilters(q, mob);
  }],
  ['filtre-territoire', async (q, mob) => {
    await openFilters(q, mob);
    await q.locator('.terr-fam', { hasText: 'Cornouaille' }).first().click(); await settle(q, 500);
    await q.locator('.terr-subs button', { hasText: 'Cap Sizun' }).first().click(); await settle(q, 600);
    await closeFilters(q, mob);
  }],
  ['filtre-vide', async (q, mob) => {
    await openFilters(q, mob);
    await q.click('.mf-done'); await settle(q, 300);
    // types cochés un à un jusqu'à ne plus avoir de résultat (état « aucune pépite »)
    const chips = q.locator('.mf-sec .mf-chips .tag');
    for (let i = (await chips.count()) - 1; i >= 0 && !(await q.$('.mf-empty')); i--) { await chips.nth(i).click(); await settle(q, 200); if (!(await q.$('.mf-empty'))) await chips.nth(i).click(); }
    await settle(q, 900);
  }],
  // Progression
  ['progression', async (q) => { await mapStill(q); await q.click('.progress-btn'); await settle(q, 900); await mapStill(q); }, { core: true }],
  ['progression-2', async (q) => { await q.click('.progress-btn'); await settle(q, 900); await q.locator('.pm-pager button').nth(1).click(); await settle(q, 900); }, { only: 'm' }],
  ['pepites', async (q) => { await q.click('.progress-btn'); await settle(q, 900); await q.click('.progress-toggle'); await settle(q, 1000); }, { only: 'd' }],
  // Profil et Mon compte
  ['profil', async (q) => { await q.click('.profile-btn'); await settle(q, 700); }, { core: true }],
  ['compte', async (q) => openAccount(q, 0), { core: true }],
  ['compte-bas', async (q) => { await openAccount(q, 0); await q.evaluate(() => { const e = document.querySelector('.acc-body'); if (e) e.scrollTop = e.scrollHeight; }); await settle(q, 600); }],
  ['compte-visitees', async (q) => openAccount(q, 1)],
  ['compte-todo', async (q) => openAccount(q, 2)],
  ['compte-reglages', async (q) => openAccount(q, 3), { core: true }],
  ['compte-vide', async (q) => openAccount(q, 0), { seed: 'guest' }],
  ['partage', async (q) => { await openAccount(q, 0); await q.click('.acc-partage'); await q.waitForFunction(() => !document.querySelector('.share-loading'), null, { timeout: 15000 }).catch(() => {}); await settle(q, 600); }],
  ['defi', async (q) => { await openAccount(q, 0); await q.click('.acc-defi'); await q.waitForFunction(() => !document.querySelector('.share-loading'), null, { timeout: 15000 }).catch(() => {}); await settle(q, 600); }],
  // Comptes (mode test : comptes simulés)
  ['auth', async (q) => { await q.click('.profile-btn'); await q.waitForSelector('.auth'); await settle(q, 600); }, { query: '?dev=1', seed: 'guest', core: true }],
  ['auth-code', async (q) => { await q.click('.profile-btn'); await q.waitForSelector('.auth'); await q.click('.auth-mail'); await q.fill('#auth-email', 'anne@exemple.bzh'); await q.click('.auth-submit'); await q.waitForSelector('.auth-code'); await settle(q, 600); }, { query: '?dev=1', seed: 'guest' }],
  ['auth-erreur', async (q) => { await q.click('.profile-btn'); await q.waitForSelector('.auth'); await q.click('.auth-mail'); await q.click('.auth-submit'); await settle(q, 400); }, { query: '?dev=1', seed: 'guest' }],
  ['auth-prenom', async (q) => {
    await q.click('.profile-btn'); await q.waitForSelector('.auth'); await q.click('.auth-mail'); await q.fill('#auth-email', 'anne@exemple.bzh'); await q.click('.auth-submit');
    await q.waitForSelector('.auth-code'); await q.fill('.auth-code', '123456'); await q.waitForSelector('.auth-input[autocomplete="given-name"]'); await settle(q, 600);
  }, { query: '?dev=1', seed: 'guest' }],
  // Géolocalisation
  ['geo', async (q) => { await q.click('.tool-btn--locate'); await q.waitForSelector('.geo-prompt'); await settle(q, 700); }, { core: true }],
  ['geo-refus', async (q) => { await q.click('.tool-btn--locate'); await q.waitForSelector('.geo-prompt'); await settle(q, 700); }, { init: DENIED }],
  // Fiches
  ['fiche', async (q) => fiche(q, 'pointe-du-raz'), { core: true }],
  ['fiche-bas', async (q) => fiche(q, 'pointe-du-raz', 0.5), { core: true }],
  ['fiche-fin', async (q) => fiche(q, 'pointe-du-raz', 1)],
  ['fiche-phare', async (q) => fiche(q, 'phare-ar-men')],
  ['fiche-phare-bas', async (q) => fiche(q, 'phare-ar-men', 0.35)],
  ['fiche-phare-fin', async (q) => fiche(q, 'phare-ar-men', 0.7)],
  ['fiche-a-voir', async (q) => fiche(q, 'tronoen')],
  ['visite', async (q) => { await fiche(q, 'tronoen'); await q.locator('.visit-btn:visible').first().click(); await q.waitForSelector('.cheer'); await settle(q, 400); }, { keep: true }],
  ['photo', async (q) => { await fiche(q, 'pointe-du-raz'); await q.locator('.hero-strip-item').first().click(); await q.waitForSelector('.lightbox'); await settle(q, 900); }],
  ['itineraire', async (q) => { await fiche(q, 'pointe-du-raz'); await q.locator('.go-btn:visible').first().scrollIntoViewIfNeeded(); await q.locator('.go-btn:visible').first().click(); await settle(q, 700); }],
  // Pages autonomes (référencement)
  ['page-fiche', async (q) => { await q.goto(q.__page('lieu/phare-ar-men/')); await settle(q, 2500); }, { noStart: true, core: true }],
  ['page-fiche-bas', async (q) => { await q.goto(q.__page('lieu/phare-ar-men/')); await settle(q, 2500); await q.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.5)); await settle(q, 900); }, { noStart: true }],
  ['page-pays', async (q) => { await q.goto(q.__page('pays/cap-sizun/')); await settle(q, 2500); }, { noStart: true }],
];

// Tailles d'écran : les deux principales passent tous les états, les autres les états « core ».
// Elles couvrent tous les seuils du CSS : 380, 440, 560, 599/600, 640, 700, 899/900 de large ; 620, 700, 760, 800 de haut.
const VIEWPORTS = {
  d: { label: 'ordinateur 1440', mob: false, opts: { viewport: { width: 1440, height: 900 } } },
  m: { label: 'iPhone 13', mob: true, opts: 'iPhone 13' },
  s: { label: 'petit mobile 360', mob: true, secondary: true, opts: { viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true } },
  p: { label: 'grand mobile 600', mob: true, secondary: true, opts: { viewport: { width: 600, height: 900 }, isMobile: true, hasTouch: true } },
  t: { label: 'tablette 768', mob: true, secondary: true, opts: { viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true } },
  e: { label: 'petit ordinateur 900', mob: false, secondary: true, opts: { viewport: { width: 900, height: 700 } } },
  x: { label: 'grand écran 1920', mob: false, secondary: true, opts: { viewport: { width: 1920, height: 1080 } } },
};

module.exports = { STATES, VIEWPORTS, SEEDS, settle };
