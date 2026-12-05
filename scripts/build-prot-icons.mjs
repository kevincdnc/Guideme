// Icônes des distinctions → src/data/protIcons.js
// Source : design/distinctions/v2/<Nom> <variante>.svg (dessins GuideMe, 199 × 199), trois variantes :
//   « White&dark »    → mono  : une couleur (currentColor), gris dans la popover de la carte
//   « White&colored » → light : en couleur, pour fond clair (fiche, menus)
//   « dark&colored »  → dark  : couleurs vives, pour fond noir (info-bulles)
// Le carré de fond (blanc ou noir) est retiré : les logos prennent la couleur du bloc qui les porte.
// Usage : node scripts/build-prot-icons.mjs
import fs from 'node:fs';
import path from 'node:path';

const DIR = new URL('../design/distinctions/v2/', import.meta.url).pathname;
const KEYS = { 'Monument Historique': 'mh', 'Grand site de france': 'grand-site', 'Conservatoir du litoral': 'conservatoire', 'Patrimoine Culturel Immateriel': 'pci', 'Petite cité caractere': 'pcc', Natura2000: 'natura2000',
  'Jardin Remarquable': 'jardin', 'Musée de France': 'musee-france', Ramsar: 'ramsar', 'plus beau village de france': 'pbvf', 'ville art&histoire': 'vah' };
const VARIANTS = { 'White&dark': 'mono', 'White&colored': 'light', 'dark&colored': 'dark' };

const out = {};
for (const file of fs.readdirSync(DIR)) {
  const name = file.normalize('NFC').replace(/\.svg$/, '');
  const v = Object.keys(VARIANTS).find((k) => name.endsWith(k));
  const base = v && name.slice(0, -v.length).trim();
  const key = KEYS[base];
  if (!key) { console.warn('ignoré :', file); continue; }
  let svg = fs.readFileSync(path.join(DIR, file), 'utf8');
  const inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
    .replace(/<rect width="198\.041" height="198\.041" fill="(white|black)"\/>\s*/, '');
  const body = VARIANTS[v] === 'mono' ? inner.replace(/(fill|stroke)="black"/g, '$1="currentColor"') : inner;
  (out[key] ||= {})[VARIANTS[v]] = body.replace(/\s*\n\s*/g, '');
}
const js = `// Généré par scripts/build-prot-icons.mjs depuis design/distinctions/v2 (ne pas modifier à la main).
// Trois variantes par distinction (viewBox 0 0 199 199) : mono (currentColor), light (couleur sur fond clair),
// dark (couleur vive sur fond noir).
export const PROT_ICONS = ${JSON.stringify(out, null, 1)};
`;
fs.writeFileSync(new URL('../src/data/protIcons.js', import.meta.url), js);
console.log(Object.entries(out).map(([k, v]) => `${k}: ${Object.keys(v).join('/')}`).join('\n'));
