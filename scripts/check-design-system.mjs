// Contrôle du design system, lancé à chaque compilation (npm run build).
//
// Règle : hors des tokens (src/styles/tokens.css), aucune valeur en dur pour
// les couleurs, tailles de texte, rayons, ombres, espacements, ni de pixel à virgule.
// Les exceptions assumées qui existaient au moment de la mise en place sont listées dans
// design/ds-baseline.json : elles passent, mais toute NOUVELLE valeur en dur bloque la compilation.
//
//   npm run ds:check      vérifie (lancé automatiquement avant chaque build)
//   npm run ds:baseline   met à jour la liste des exceptions (après en avoir supprimé ou validé une)
//
// Modifier un token (ex. « --fs-base: 15px ») est toujours autorisé : c'est le but.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
// Toutes les feuilles de l'appli : src/styles/**/*.css, plus l'animation du logo (générée)
const cssIn = (dir) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? cssIn(path.join(dir, f.name)) : f.name.endsWith('.css') ? [path.join(dir, f.name)] : []));
const CSS_FILES = [...cssIn('src/styles'), 'src/brand-anim.css', 'src/admin/appstats.css', 'src/admin/studio.css'];
const JS_DIRS = ['src'];
const BASELINE = path.join(ROOT, 'design/ds-baseline.json');
const update = process.argv.includes('--update');

const COLOR = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?)\(/;
const DECIMAL_PX = /(?<![\w.-])\d*\.\d+px\b/;
const PX = /(?<![\w.-])\d+(?:\.\d+)?px\b/;
const SPACING = /^(?:margin|padding|gap|row-gap|column-gap|inset)(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?$/;

// Analyse CSS minimale : règles imbriquées dans les @media/@supports, déclarations avec leur sélecteur.
function parseCss(src) {
  src = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  const out = [];
  const stack = [];
  let buf = '';
  let line = 1;
  let startLine = 1;
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (c === '\n') line++;
    if (c === '{') {
      stack.push(buf.trim().replace(/\s+/g, ' '));
      buf = '';
      startLine = line;
    } else if (c === '}') {
      const sel = stack.pop();
      if (buf.trim() && sel !== undefined && !sel.startsWith('@')) addDecls(sel, buf, startLine);
      buf = '';
    } else if (c === ';' && stack.length && !stack[stack.length - 1].startsWith('@') && !/\([^)]*$/.test(buf)) {
      addDecls(stack[stack.length - 1], buf, line);
      buf = '';
    } else buf += c;
  }
  function addDecls(sel, text, ln) {
    const k = text.indexOf(':');
    if (k < 0) return;
    const prop = text.slice(0, k).trim().toLowerCase();
    const value = text.slice(k + 1).replace(/!important/, '').trim().replace(/\s+/g, ' ');
    if (!prop || !value) return;
    const ctx = stack.filter((s) => s.startsWith('@')).join(' ');
    out.push({ sel, prop, value, ctx, line: ln });
  }
  return out;
}

function cssViolations(file) {
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const res = [];
  const inKeyframes = (d) => /@keyframes/.test(d.ctx);
  for (const d of parseCss(src)) {
    if (d.sel.startsWith(':root')) continue; // les tokens eux-mêmes
    if (inKeyframes(d)) continue; // étapes d'animation
    const v = d.value.replace(/var\([^()]*\)/g, 'var()').replace(/url\([^)]*\)/g, 'url()');
    const cats = [];
    if (COLOR.test(v) && !/^url\(\)$/.test(v)) cats.push('couleur');
    if (DECIMAL_PX.test(v)) cats.push('virgule');
    if (d.prop === 'font-size' && PX.test(v)) cats.push('taille-texte');
    if (/^border(?:-[a-z]+)*-radius$/.test(d.prop) && PX.test(v)) cats.push('rayon');
    if (d.prop === 'box-shadow' && PX.test(v) && !/^var\(\)$/.test(v)) cats.push('ombre');
    if (SPACING.test(d.prop) && /(?<![\w.-])(?:[3-9]|\d{2,})(?:\.\d+)?px\b/.test(v) && !/calc\(/.test(v)) cats.push('espacement');
    // une exception par sélecteur (une liste « .a, .b » compte pour chacun), indépendamment du fichier où elle est rangée
    for (const sel of d.sel.split(/,(?![^()]*\))/).map((x) => x.trim()))
      for (const cat of cats) res.push({ key: `${cat} | ${d.ctx ? d.ctx + ' | ' : ''}${sel} | ${d.prop}: ${d.value}`, where: `${file}:${d.line}`, cat });
  }
  return res;
}

function jsViolations() {
  const res = [];
  const walk = (dir) => {
    for (const f of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
      const p = path.join(dir, f.name);
      if (f.isDirectory()) { if (f.name !== 'data') walk(p); continue; }
      if (!/\.(jsx?|mjs)$/.test(f.name)) continue;
      const lines = fs.readFileSync(path.join(ROOT, p), 'utf8').split('\n');
      lines.forEach((l, i) => {
        if (/^\s*(\/\/|\*)/.test(l)) return;
        for (const m of l.matchAll(/['"`](#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?)\([^'"`]*\))['"`]/g))
          res.push({ key: `couleur-js | ${p} | ${m[1]}`, where: `${p}:${i + 1}`, cat: 'couleur-js' });
      });
    }
  };
  JS_DIRS.forEach(walk);
  return res;
}

const all = [...CSS_FILES.flatMap(cssViolations), ...jsViolations()];
const count = (list) => list.reduce((m, v) => m.set(v.key, (m.get(v.key) || 0) + 1), new Map());
const now = count(all);

if (update) {
  const obj = Object.fromEntries([...now.entries()].sort(([a], [b]) => a.localeCompare(b, 'fr')));
  fs.mkdirSync(path.dirname(BASELINE), { recursive: true });
  fs.writeFileSync(BASELINE, JSON.stringify({ _lisezmoi: 'Exceptions au design system existantes (valeurs en dur assumées). Ne pas y ajouter de lignes à la main : créer un token. Mise à jour : npm run ds:baseline', exceptions: obj }, null, 1) + '\n');
  console.log(`design system : ${now.size} exceptions enregistrées dans design/ds-baseline.json`);
  process.exit(0);
}

const base = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, 'utf8')).exceptions : {};
const added = [];
for (const v of all) {
  const allowed = base[v.key] || 0;
  const seen = (added.seen ||= new Map()).get(v.key) || 0;
  added.seen.set(v.key, seen + 1);
  if (seen + 1 > allowed) added.push(v);
}
const gone = Object.keys(base).filter((k) => !now.has(k)).length;

if (added.length) {
  console.error(`\n✗ Design system : ${added.length} valeur(s) en dur ajoutée(s), à remplacer par un token (var(--…)) :\n`);
  for (const v of added) console.error(`  ${v.where}  [${v.cat}]  ${v.key.split(' | ').slice(-1)[0]}`);
  console.error(`\n  Tokens disponibles : src/styles/tokens.css (--fs-*, --sp-*, --r-*, --shadow-*, couleurs --g-*, --y-*…).`);
  console.error(`  Besoin d'une nouvelle valeur ? Ajoute d'abord un token dans :root, puis utilise-le.\n`);
  process.exit(1);
}
console.log(`✓ Design system : aucune nouvelle valeur en dur (${now.size} exceptions connues${gone ? `, ${gone} déjà corrigée(s) : npm run ds:baseline pour les retirer de la liste` : ''}).`);
