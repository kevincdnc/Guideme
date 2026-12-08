// Mesures de la refacto (notes avant / après) : taille du code, dette CSS, sécurité, poids du site.
//   node scripts/metrics.mjs            (après npm run build pour le poids de dist/)
//   node scripts/metrics.mjs --json     (sortie brute)
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import zlib from 'zlib';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const walk = (d, ext) => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p, ext) : ext.some((x) => p.endsWith(x)) ? [p] : [];
}) : [];
const lines = (f) => fs.readFileSync(f, 'utf8').split('\n').length;
const count = (txt, re) => (txt.match(re) || []).length;

const css = walk(path.join(ROOT, 'src'), ['.css']).filter((f) => !f.includes('/admin/')); // le Studio (outil interne) est mesuré à part
const cssTxt = css.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const noComments = cssTxt.replace(/\/\*[\s\S]*?\*\//g, '');
// Sélecteurs définis plusieurs fois (hors @keyframes)
const sel = new Map();
for (const m of noComments.replace(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, '').matchAll(/([^{}@;]+)\{[^{}]*\}/g)) {
  for (const s of m[1].split(',').map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean)) sel.set(s, (sel.get(s) || 0) + 1);
}
const blockOf = (s) => (s.match(/^\.([a-z0-9-]+)/i) || [])[1];
const byBlock = new Map();
for (const s of sel.keys()) { const b = blockOf(s); if (b) byBlock.set(b, (byBlock.get(b) || 0) + 1); }

const js = walk(path.join(ROOT, 'src'), ['.js', '.jsx']);
const jsTxt = js.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const biggest = js.map((f) => [path.relative(ROOT, f), lines(f)]).sort((a, b) => b[1] - a[1]).slice(0, 6);

let audit = null;
try { audit = JSON.parse(execSync('npm audit --omit=dev --json', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString()).metadata.vulnerabilities; }
catch (e) { try { audit = JSON.parse(e.stdout.toString()).metadata.vulnerabilities; } catch { audit = 'indisponible'; } }

let lint = null;
try { const r = JSON.parse(execSync('npx eslint . -f json', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 }).toString()); lint = { erreurs: r.reduce((n, f) => n + f.errorCount, 0), avertissements: r.reduce((n, f) => n + f.warningCount, 0) }; }
catch (e) { try { const r = JSON.parse(e.stdout.toString()); lint = { erreurs: r.reduce((n, f) => n + f.errorCount, 0), avertissements: r.reduce((n, f) => n + f.warningCount, 0) }; } catch { lint = 'indisponible'; } }

const dist = path.join(ROOT, 'dist', 'assets');
const gz = (f) => zlib.gzipSync(fs.readFileSync(f)).length;
const assets = fs.existsSync(dist) ? fs.readdirSync(dist).map((f) => path.join(dist, f)) : [];
const kb = (n) => Math.round(n / 102.4) / 10;
const sum = (list) => kb(list.reduce((n, f) => n + gz(f), 0));

let baseline = null;
try { baseline = Object.values(JSON.parse(fs.readFileSync(path.join(ROOT, 'design/ds-baseline.json'), 'utf8')).exceptions).reduce((a, b) => a + b, 0); } catch { /* */ }

const m = {
  css: {
    fichiers: css.length, lignes: css.reduce((n, f) => n + lines(f), 0),
    regles: count(noComments, /\{/g), important: count(noComments, /!important/g), media: count(noComments, /@media/g),
    selecteurs_redefinis_3x: [...sel.values()].filter((n) => n >= 3).length,
    selecteurs_redefinis: [...sel.values()].filter((n) => n >= 2).length,
    blocs_les_plus_eclates: [...byBlock].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([b, n]) => `.${b} (${n} sélecteurs)`),
    exceptions_ds: baseline,
  },
  js: {
    fichiers: js.length, lignes: js.reduce((n, f) => n + lines(f), 0), plus_gros: biggest,
    styles_inline: count(jsTxt, /style=\{\{/g), innerHTML: count(jsTxt, /innerHTML|insertAdjacentHTML|dangerouslySetInnerHTML|setHTML\(/g),
    globales_window: count(jsTxt, /window\.__gm/g), proprietes_carte_privees: count(jsTxt, /\bm\.__\w+/g),
    lint,
  },
  securite: { audit_npm_prod: audit, csp: ['dist/index.html', 'index.html'].some((f) => fs.existsSync(path.join(ROOT, f)) && fs.readFileSync(path.join(ROOT, f), 'utf8').includes('Content-Security-Policy')) }, // CSP ajoutée au build (scripts/csp.mjs)
  tests: { fichiers_de_tests: walk(path.join(ROOT, 'src'), ['.test.js', '.test.jsx']).length + walk(path.join(ROOT, 'tests'), ['.test.js', '.test.mjs']).length }, // nombre de tests : npm test
  poids_gzip_ko: assets.length ? {
    js_total: sum(assets.filter((f) => f.endsWith('.js'))), css_total: sum(assets.filter((f) => f.endsWith('.css'))),
    demarrage: sum(assets.filter((f) => /\/(main|boot)-[^/]*\.(js|css)$/.test(f))), hors_admin_js: sum(assets.filter((f) => f.endsWith('.js') && !/\/admin-/.test(f))),
  } : 'faire npm run build',
};
if (process.argv.includes('--json')) console.log(JSON.stringify(m, null, 1));
else for (const [k, v] of Object.entries(m)) console.log(k.padEnd(10), JSON.stringify(v, null, 1).replace(/\n\s*/g, ' '));
