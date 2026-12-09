// Lancement de Chromium pour les tests. Sur les machines d'intégration continue (sans carte graphique),
// la carte a besoin du rendu WebGL logiciel (SwiftShader), que Chromium n'active plus de lui-même.
const { chromium } = require('playwright');

const CI_ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

module.exports.launch = (opts = {}) => chromium.launch({ ...opts, args: [...(opts.args || []), ...(process.env.CI ? CI_ARGS : [])] });

// Après le premier geste (clic sur « Combien j'en connais ? »), l'ordinateur crée la carte : sur les machines
// d'intégration (WebGL logiciel), cela bloque la page plusieurs secondes. On attend qu'elle ait fini.
module.exports.settle = async (q) => {
  await q.waitForSelector('.maplibregl-canvas', { state: 'attached', timeout: 60000 }).catch(() => {});
  await q.evaluate(() => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 300))));
};
