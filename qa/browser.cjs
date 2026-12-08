// Lancement de Chromium pour les tests. Sur les machines d'intégration continue (sans carte graphique),
// la carte a besoin du rendu WebGL logiciel (SwiftShader), que Chromium n'active plus de lui-même.
const { chromium } = require('playwright');

const CI_ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

module.exports.launch = (opts = {}) => chromium.launch({ ...opts, args: [...(opts.args || []), ...(process.env.CI ? CI_ARGS : [])] });
