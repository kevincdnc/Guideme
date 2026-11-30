// Ménage du CSS : retire les règles dont un sélecteur vise une classe qui n'existe nulle part dans le code.
// Une classe est « vivante » si son nom apparaît comme mot entier dans les sources (src/, index.html, scripts/),
// ou si elle commence par un préfixe construit dynamiquement (`prot--${…}`, `is-${…}`…), ou vient de maplibre.
// Usage : node scripts/css-prune.mjs [--write]   (sans --write : simple rapport)
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const CSS = path.join(ROOT, 'src', 'styles.css');
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const f = path.join(d, e.name);
  if (e.isDirectory()) { if (!['node_modules', 'dist', '.git'].includes(e.name)) walk(f); } else if (/\.(jsx?|mjs|cjs|html|json)$/.test(e.name)) files.push(f);
});
['src', 'scripts'].forEach((d) => walk(path.join(ROOT, d)));
files.push(path.join(ROOT, 'index.html'));
const code = files.filter((f) => !f.endsWith('styles.css')).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const words = new Set(code.match(/[A-Za-z_][\w-]*/g));
// préfixes dynamiques : `xxx-${` ou "xxx-" + …
const prefixes = new Set([...code.matchAll(/([A-Za-z][\w-]*)\$\{/g)].map((m) => m[1]).concat([...code.matchAll(/['"]([A-Za-z][\w-]*-)['"]\s*\+/g)].map((m) => m[1])));
const alive = (c) => words.has(c) || c.startsWith('maplibregl-') || [...prefixes].some((p) => c.startsWith(p));

const root = postcss.parse(fs.readFileSync(CSS, 'utf8'));
let removedSel = 0, removedRules = 0; const dead = new Set();
root.walkRules((rule) => {
  if (rule.parent?.type === 'atrule' && /keyframes/.test(rule.parent.name)) return;
  const keep = rule.selectors.filter((sel) => {
    const cls = [...sel.replace(/:not\([^)]*\)/g, '').matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]);
    const d = cls.filter((c) => !alive(c));
    d.forEach((c) => dead.add(c));
    return d.length === 0;
  });
  if (keep.length === rule.selectors.length) return;
  removedSel += rule.selectors.length - keep.length;
  if (keep.length) rule.selectors = keep; else { rule.remove(); removedRules++; }
});
// @media vides après ménage
root.walkAtRules((a) => { if (a.name === 'media' && !a.nodes?.length) a.remove(); });
const before = fs.statSync(CSS).size; const out = root.toString();
console.log(`classes mortes : ${dead.size} · sélecteurs retirés : ${removedSel} · règles retirées : ${removedRules} · ${Math.round(before / 1024)} Ko → ${Math.round(out.length / 1024)} Ko`);
if (process.argv.includes('--list')) console.log([...dead].sort().join(' '));
if (process.argv.includes('--write')) fs.writeFileSync(CSS, out);
