// Plans « d'origine » des phares, au crayon gris, sur fond transparent (fond papier à part :
// design/plans/papier.svg). Chaque phare est relevé point par point sur sa meilleure référence
// (plan d'origine, gravure ou carte postale ancienne) : les coordonnées ci-dessous sont celles de
// l'image de référence (en pixels), puis chaque dessin est ramené à la même hauteur.
// Un seul jeu de règles de dessin pour tous : même trait (épaisseur constante à l'écran),
// même modelé (lumière à gauche), mêmes hachures, mêmes assises de pierre, même axe et même sol.
// Usage : node design/plans/build-phares.mjs  → design/plans/phares/<id>.svg
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), 'phares');
fs.mkdirSync(OUT, { recursive: true });

// Trois passes pour la gravure (design/plans/graver.py) : MODE=tone (valeurs), class (nature des surfaces),
// line (traits de contour). Sans MODE : ancien rendu crayon.
const MODE = process.env.MODE || 'crayon';
const CLS = { masonry: '#ff0000', rock: '#00ff00', solid: '#0000ff', sea: '#ffff00', glass: '#ff00ff' };
const INK = MODE === 'class' ? CLS.solid : MODE === 'line' ? '#000000' : '#2e2d2b'; // graphite
const PAPER = MODE === 'tone' ? '#ffffff' : '#ece0c4'; // sous-couche opaque (ton papier) : ce qui est derrière ne transparaît pas
const H = 900; // hauteur commune des dessins (unités du SVG final)
let uid = 0;
let K = 1;

// ---------- Primitives (coordonnées de la référence) ----------
const P = (a) => `M${a.map((p) => p.join(' ')).join(' L')} Z`;
const R = (x1, y1, x2, y2) => P([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]);
const T = (y1, l1, r1, y2, l2, r2) => P([[l1, y1], [r1, y1], [r2, y2], [l2, y2]]); // trapèze haut → bas
const st = (w = 1.8, o = 1) => (MODE === 'tone' || MODE === 'class') ? 'stroke="none"' : MODE === 'line' ? `stroke="#000" stroke-width="${w * 1.1}" stroke-opacity="${Math.min(1, o * 1.15)}" vector-effect="non-scaling-stroke"` : `stroke="${INK}" stroke-width="${w}" stroke-opacity="${o}" vector-effect="non-scaling-stroke"`;
const L = (x1, y1, x2, y2, w = 1, o = 1) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" ${st(w, o)} stroke-linecap="round"/>`;
const PL = (a, w = 1, o = 1) => `<path d="M${a.map((p) => p.join(' ')).join(' L')}" fill="none" ${st(w, o)} stroke-linecap="round" stroke-linejoin="round"/>`;

// Volume maçonné : modelé (dégradé gauche → droite), assises, joints, ombre hachurée à partir de `sx`
let rockId = 0; // n° de bloc de rocher (passe class : canal rouge)
let part = 0; // n° de volume (passe class : canal vert) ; 64+ = paroi plane
function mass(d, { sx = null, stones = 'courses', tone = 1, dark = false, grad = 'vol', white = false, glass = false, flat = false } = {}) {
  const id = `c${uid++}`;
  if (MODE === 'class') { part += 1; const g = (flat ? 64 : 0) + (part % 63) + 1, bl = Math.floor(part / 63); return `<path d="${d}" fill="${glass ? CLS.glass : `rgb(255,${g},${bl})`}"/>`; } // n° de volume : vert + bleu
  if (MODE === 'line') return `<path d="${d}" fill="#fff" ${st(1, 0.9)} stroke-linejoin="round"/>`; // fond blanc : masque les traits cachés
  if (MODE === 'tone') return `<g><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${white ? '#fff' : PAPER}"/>
    <path d="${d}" fill="${flat ? '#000' : `url(#${grad})`}" fill-opacity="${flat ? 0.12 * tone : Math.min(1, (white ? 0.5 : 0.72) * tone)}"/>${dark ? `<path d="${d}" fill="#000" fill-opacity=".28"/>` : ''}
    <g clip-path="url(#${id})">${sx != null ? `<rect x="${sx}" y="-2000" width="6000" height="6000" fill="#000" fill-opacity=".22"/>` : ''}</g></g>`;
  return `<g>
    <clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="${white ? '#fcf8ee' : PAPER}"/>
    <path d="${d}" fill="url(#${grad})" fill-opacity="${Math.min(1, 0.72 * tone)}"/>
    ${dark ? `<path d="${d}" fill="${INK}" fill-opacity=".28"/>` : ''}
    <g clip-path="url(#${id})">
      ${stones === 'courses' ? '<rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#assises)" opacity=".3"/><rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#joints)" opacity=".18"/>' : ''}
      ${grain(d)}
      ${stones === 'rough' ? '<rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#bossage)" opacity=".75"/>' : ''}
      ${stones === 'pave' ? '<rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#pave)" opacity=".9"/>' : ''}
      ${sx != null ? `<rect x="${sx}" y="-2000" width="6000" height="6000" fill="${INK}" fill-opacity=".16"/><rect x="${sx}" y="-2000" width="6000" height="6000" fill="url(#h)" opacity=".45"/>` : ''}
    </g>
    <path d="${d}" fill="none" ${st(0.8, 0.28)} stroke-linejoin="round"/>
  </g>`;
}
const dark = (d, o = 0.8) => MODE === 'class' ? `<path d="${d}" fill="${CLS.solid}"/>` : MODE === 'line' ? `<path d="${d}" fill="none" ${st(1)}/>` : `<path d="${d}" fill="${INK}" fill-opacity="${MODE === 'tone' ? Math.max(o, 0.85) : o}" ${st(1)}/>`;
const win = (x1, y1, x2, y2, o = 0.8) => dark(R(x1, y1, x2, y2), o);
const archWin = (x1, y1, x2, y2, o = 0.82) => { const r = (x2 - x1) / 2; return dark(`M${x1} ${y2} V${y1 + r} A${r} ${r} 0 0 1 ${x2} ${y1 + r} V${y2} Z`, o); };

const archPath = (x1, y1, x2, y2) => { const r = (x2 - x1) / 2; return `M${x1} ${y2} V${y1 + r} A${r} ${r} 0 0 1 ${x2} ${y1 + r} V${y2} Z`; };
// Baie à encadrement de pierre : chambranle clair, ouverture sombre, ébrasement éclairé à droite,
// appui saillant et son ombre portée
function fwin(x1, y1, x2, y2, { arch = false } = {}) {
  const w = x2 - x1, f = Math.max(w * 0.22, 0.9);
  const shape = (a, b, c, d) => (arch ? archPath(a, b, c, d) : R(a, b, c, d));
  const top = arch ? y1 + w / 2 : y1;
  if (MODE === 'class') return `<path d="${shape(x1 - f, y1 - f, x2 + f, y2 + f * 1.3)}" fill="${CLS.masonry}"/><path d="${shape(x1, y1, x2, y2)}" fill="${CLS.solid}"/>`;
  if (MODE === 'tone') return `<path d="${shape(x1 - f, y1 - f, x2 + f, y2 + f * 0.3)}" fill="#fff"/><path d="${shape(x1, y1, x2, y2)}" fill="#000" fill-opacity=".85"/>`
    + `<path d="M${x1} ${y2} V${top} ${arch ? '' : `H${x2}`} V${y1 + w * 0.32} ${arch ? '' : `H${x1 + w * 0.3}`} V${y2} Z" fill="#000" fill-opacity=".1"/>`
    + `<path d="${R(x1 - f * 1.5, y2 + f * 1.3, x2 + f * 1.5, y2 + f * 2.6)}" fill="#000" fill-opacity=".35"/>`;
  return `<path d="${shape(x1 - f, y1 - f, x2 + f, y2 + f * 0.3)}" fill="${INK}" fill-opacity=".1" ${st(0.85, 0.85)}/>`
    + `<path d="${shape(x1, y1, x2, y2)}" fill="#fbf6ea" ${st(0.9, 0.95)}/>`
    + `<path d="M${x1} ${y2} V${top} ${arch ? '' : `H${x2}`} V${y1 + w * 0.32} ${arch ? '' : `H${x1 + w * 0.3}`} V${y2} Z" fill="${INK}" fill-opacity=".42"/>`
    + `<path d="${R(x1 - f * 1.5, y2 + f * 0.3, x2 + f * 1.5, y2 + f * 1.3)}" fill="${INK}" fill-opacity=".18" ${st(0.8, 0.8)}/>`;
}
// Ombre portée sous une saillie (corniche, galerie, encorbellement)
const shade = (x1, y1, x2, y2) => MODE === 'class' || MODE === 'line' ? '' : MODE === 'tone' ? `<path d="${R(x1, y1, x2, y2)}" fill="#000" fill-opacity=".5"/>` : `<path d="${R(x1, y1, x2, y2)}" fill="${INK}" fill-opacity=".14"/><path d="${R(x1, y1, x2, y2)}" fill="url(#h)" opacity=".9"/>`;
// Mer d'origine des plans : traits horizontaux interrompus
function sea(x1, x2, y, gap, rows = 3) {
  if (MODE === 'class') return `<path d="${R(x1 - 200, y - gap * 0.4, x2 + 200, y + gap * rows * 7)}" fill="${CLS.sea}"/>`;
  if (MODE === 'line') return `<path d="${R(x1 - 200, y + gap * 0.3, x2 + 200, y + gap * rows * 7)}" fill="#fff"/>`; // le rocher plonge sous l'eau : ses contours s'arrêtent à la mer
  if (MODE !== 'crayon') return '';
  let s = '';
  for (let i = 0; i < rows; i++) {
    const yy = y + i * gap, inset = i * gap * 2.2;
    let x = x1 + inset;
    const seg = (x2 - x1) / 7;
    while (x < x2 - inset) { const l = seg * (0.55 + ((x * 7.3) % 1) * 0.4); s += L(x, yy, Math.min(x + l, x2 - inset), yy, 0.8, 0.55 - i * 0.12); x += l + seg * 0.25; }
  }
  return s;
}

// Chaînes d'angle : pierres alternées (longue / courte) le long d'une arête
function quoins(x, y1, y2, dir, long, short, h) {
  let s = '';
  for (let y = y1, i = 0; y < y2 - h * 0.3; y += h, i++) {
    const w = i % 2 ? short : long;
    s += `<path d="${R(dir > 0 ? x : x - w, y, dir > 0 ? x + w : x, Math.min(y + h, y2))}" fill="none" ${st(0.9, 0.75)}/>`;
  }
  return s;
}

// Contour organique : chaque arête du relevé est subdivisée avec un léger déplacement aléatoire
// (fractal, reproductible), puis lissée en courbes — un rocher n'a pas d'arêtes rectilignes.
function organic(pts, rough = 0.06) {
  let seed = Math.round(pts.reduce((a, p) => a + p[0] * 3.1 + p[1] * 7.7, 0)) % 233280;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; };
  let q = pts.map((p) => [...p]);
  for (let it = 0; it < 3; it++) {
    const n = [];
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i + 1) % q.length];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const nx = -(b[1] - a[1]) / (L || 1), ny = (b[0] - a[0]) / (L || 1);
      const k = rnd() * L * rough * (it === 0 ? 1.6 : 1);
      n.push(a, [(a[0] + b[0]) / 2 + nx * k + rnd() * L * 0.04, (a[1] + b[1]) / 2 + ny * k + rnd() * L * 0.04]);
    }
    q = n;
  }
  // lissage : courbes passant par les milieux
  const m = (i) => { const a = q[i % q.length], b = q[(i + 1) % q.length]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  let d = `M${m(0).map((v) => v.toFixed(2)).join(' ')}`;
  for (let i = 1; i <= q.length; i++) { const c = q[i % q.length], e = m(i); d += ` Q${c[0].toFixed(2)} ${c[1].toFixed(2)} ${e[0].toFixed(2)} ${e[1].toFixed(2)}`; }
  return d + ' Z';
}
const ORG = (pts) => (MODE === 'crayon' ? P(pts) : organic(pts, 0.05));
// Fissure organique (polyligne ouverte, légèrement sinueuse)
function crackPath(c) {
  let seed = Math.round(c.reduce((a, p) => a + p[0] * 5.3 + p[1] * 2.9, 0)) % 233280;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 - 0.5; };
  const out = [c[0]];
  for (let i = 1; i < c.length; i++) {
    const a = c[i - 1], b = c[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    for (let k = 1; k <= 3; k++) out.push([a[0] + (b[0] - a[0]) * k / 4 + rnd() * L * 0.12, a[1] + (b[1] - a[1]) * k / 4 + rnd() * L * 0.12]);
    out.push(b);
  }
  return out;
}

// Rocher : masse contre-hachurée, contour et fissures
function rock(d, cracks = []) {
  const id = `r${uid++}`;
  if (MODE !== 'crayon') cracks = cracks.map(crackPath);
  if (MODE === 'class') { rockId = (rockId % 80) + 1; return `<path d="${d}" fill="rgb(${rockId},255,0)"/>`; }
  if (MODE === 'line') return `<path d="${d}" fill="#fff"/>` + cracks.map((c) => PL(c, 0.9, 0.7)).join('') + `<path d="${d}" fill="none" ${st(1.2, 1)} stroke-linejoin="round"/>`;
  if (MODE === 'tone') return `<g><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fff"/><path d="${d}" fill="url(#vol)" fill-opacity=".8"/><path d="${d}" fill="#000" fill-opacity=".1"/>
    <g clip-path="url(#${id})"><path d="${d}" fill="url(#rockv)"/></g></g>`;
  return `<g>
    <clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="${PAPER}"/>
    <path d="${d}" fill="url(#vol)"/>
    <path d="${d}" fill="${INK}" fill-opacity=".24"/><path d="${d}" fill="url(#vol)"/>
    <g clip-path="url(#${id})"><rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#h)" opacity=".25"/>${mottle(d)}<path d="${d}" fill="url(#rockv)"/></g>
    ${cracks.map((c) => PL(c, 0.8, 0.45)).join('')}
    <path d="${d}" fill="none" ${st(1, 0.6)} stroke-linejoin="round"/>
  </g>`;
}

// Texture marbrée de roche, limitée à la boîte englobante du tracé
function bbox(d) {
  const n = (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
  const xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
function grain(d) { const [a, b, c, e] = bbox(d); return `<rect x="${a}" y="${b}" width="${c - a}" height="${e - b}" filter="url(#grain)"/>`; }
function mottle(d) { const [a, b, c, e] = bbox(d); const r = (f) => `<rect x="${a}" y="${b}" width="${c - a}" height="${e - b}" filter="url(#${f})"/>`; return r('eclats') + r('veines') + `<rect x="${a}" y="${b}" width="${c - a}" height="${e - b}" filter="url(#mottle)"/><rect x="${a}" y="${b}" width="${c - a}" height="${e - b}" filter="url(#grain)"/><rect x="${a}" y="${b}" width="${c - a}" height="${e - b}" filter="url(#grain)"/>`; }
// Facette de rocher : ton propre (0 clair → 1 sombre), modelé vertical, texture, contour léger
function facet(pts, tone, cracks = []) {
  const id = `f${uid++}`;
  const d = MODE === 'crayon' ? P(pts) : organic(pts, 0.07);
  cracks = MODE === 'crayon' ? cracks : cracks.map(crackPath);
  if (MODE === 'class') { rockId = (rockId % 80) + 1; return `<path d="${d}" fill="rgb(${rockId},255,0)"/>`; }
  if (MODE === 'line') return `<path d="${d}" fill="#fff"/>` + cracks.map((c) => PL(c, tone > 0.5 ? 1.4 : 1, 0.8)).join('') + `<path d="${d}" fill="none" ${st(1, 0.9)} stroke-linejoin="round"/>`;
  if (MODE === 'tone') return `<g><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fff"/><path d="${d}" fill="#000" fill-opacity="${(0.05 + tone * 0.7).toFixed(2)}"/>
    <g clip-path="url(#${id})"><path d="${d}" fill="url(#rockv)"/></g></g>`;
  return `<g><clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="${PAPER}"/>
    <path d="${d}" fill="${INK}" fill-opacity="${(0.03 + tone * 0.78).toFixed(2)}"/>
    <g clip-path="url(#${id})">${mottle(d)}<path d="${d}" fill="url(#rockv)"/>${tone > 0.5 ? `<rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#h)" opacity=".3"/>` : ''}</g>
    ${cracks.map((c) => PL(c, tone > 0.5 ? 2 : 1.1, tone > 0.5 ? 0.9 : 0.7)).join('')}
    <path d="${d}" fill="none" ${st(0.9, 0.75)} stroke-linejoin="round"/></g>`;
}

// Bloc de rocher : masse arrondie, ombre hachurée sur sa moitié droite, strates
function boulder(pts, strata = []) {
  const xs = pts.map((p) => p[0]);
  const cxb = (Math.min(...xs) + Math.max(...xs)) / 2;
  const d = `M${pts.map((p) => p.join(' ')).join(' L')} Z`;
  const id = `b${uid++}`;
  const sx = cxb + (Math.max(...xs) - cxb) * 0.1;
  return `<g><clipPath id="${id}"><path d="${d}"/></clipPath>
    <g clip-path="url(#${id})"><rect x="${sx}" y="-2000" width="6000" height="6000" fill="url(#h)" opacity=".8"/></g>
    <path d="${d}" fill="none" ${st(0.8, 0.4)} stroke-linejoin="round"/></g>` + strata.map((c) => PL(c, 0.6, 0.35)).join('');
}

// Habillage : défs (hachures et assises de densité constante à l'écran), filtre « crayon », axe, sol
function svg(id, [x0, y0, x1, y1], inner, { axis, ground, gx0, gx1 }) {
  K = H / (y1 - y0);
  const W = (x1 - x0) * K;
  const inv = `scale(${1 / K})`;
  const defs = `<defs>
    <linearGradient id="vol" x1="0" x2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".3"/><stop offset=".16" stop-color="${INK}" stop-opacity=".08"/><stop offset=".45" stop-color="${INK}" stop-opacity=".16"/><stop offset=".74" stop-color="${INK}" stop-opacity=".5"/><stop offset="1" stop-color="${INK}" stop-opacity=".72"/></linearGradient>
    <pattern id="h" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="${inv} rotate(55)"><line x1="0" y1="0" x2="0" y2="3.6" stroke="${INK}" stroke-width=".95" stroke-opacity=".6"/></pattern>
    <pattern id="hx" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="${inv} rotate(-35)"><line x1="0" y1="0" x2="0" y2="5" stroke="${INK}" stroke-width=".8" stroke-opacity=".5"/></pattern>
    <pattern id="assises" width="400" height="9" patternUnits="userSpaceOnUse" patternTransform="${inv}"><line x1="0" y1="8.6" x2="400" y2="8.6" stroke="${INK}" stroke-width=".55" stroke-opacity=".75"/></pattern>
    <pattern id="joints" width="22" height="18" patternUnits="userSpaceOnUse" patternTransform="${inv}"><line x1="5" y1="0" x2="5" y2="9" stroke="${INK}" stroke-width=".5"/><line x1="16" y1="9" x2="16" y2="18" stroke="${INK}" stroke-width=".5"/></pattern>
    <pattern id="bossage" width="30" height="22" patternUnits="userSpaceOnUse" patternTransform="${inv}"><path d="M1 1 H14 V10 H1 Z M16 1 H29 V10 H16 Z M-7 12 H7 V21 H-7 Z M9 12 H22 V21 H9 Z M24 12 H37 V21 H24 Z" fill="${INK}" fill-opacity=".06" stroke="${INK}" stroke-width=".7" stroke-opacity=".8"/></pattern>
    <pattern id="pave" width="9" height="5.4" patternUnits="userSpaceOnUse" patternTransform="${inv}"><path d="M0 .3 H9 M0 2.9 H9 M2 .3 V2.9 M6.5 2.9 V5.4" fill="none" stroke="${INK}" stroke-width=".7" stroke-opacity=".95"/><rect x="2.6" y=".9" width="3.2" height="1.4" fill="${INK}" fill-opacity=".08"/><rect x="0" y="3.4" width="5.8" height="1.4" fill="${INK}" fill-opacity=".05"/></pattern>
    <linearGradient id="fondu" x1="0" x2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".34"/><stop offset=".2" stop-color="${INK}" stop-opacity=".06"/><stop offset=".42" stop-color="${INK}" stop-opacity=".18"/><stop offset=".64" stop-color="${INK}" stop-opacity=".6"/><stop offset=".82" stop-color="${INK}" stop-opacity=".66"/><stop offset="1" stop-color="${INK}" stop-opacity=".74"/></linearGradient>
    <linearGradient id="rockv" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fffaf0" stop-opacity=".35"/><stop offset=".45" stop-color="#fffaf0" stop-opacity="0"/><stop offset="1" stop-color="${INK}" stop-opacity=".3"/></linearGradient>
    <filter id="mottle" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${(K * 0.1).toFixed(4)}" numOctaves="3" seed="2"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.17  0 0 0 0 0.16  0 0 0 0 0.14  0 0 0 1.2 -0.5"/>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${(K * 0.22).toFixed(4)}" numOctaves="3" seed="5"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.17  0 0 0 0 0.16  0 0 0 0 0.14  0 0 0 0.85 -0.34"/>
    </filter>
    <filter id="veines" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="turbulence" baseFrequency="${(K * 0.03).toFixed(4)} ${(K * 0.09).toFixed(4)}" numOctaves="3" seed="8"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 0 0.05  -9 0 0 0 0.95"/>
    </filter>
    <filter id="eclats" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="${(K * 0.035).toFixed(4)} ${(K * 0.16).toFixed(4)}" numOctaves="4" seed="21"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 .97  0 0 0 0 .9  0 0 0 1.8 -1.02"/>
    </filter>
    <filter id="crayon" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceGraphic" stdDeviation=".55" result="flou"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="halo"/>
      <feComposite in="flou" in2="halo" operator="arithmetic" k1="0" k2=".9" k3=".12" k4="0" result="doux"/>
      <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="11" result="bruit"/>
      <feColorMatrix in="bruit" type="matrix" values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .55 -.18" result="grainfilm"/>
      <feComposite in="grainfilm" in2="SourceAlpha" operator="in" result="grainphare"/>
      <feMerge><feMergeNode in="doux"/><feMergeNode in="grainphare"/></feMerge>
    </filter>
  </defs>`;
  const guides = MODE === 'crayon' ? `${L(gx0, ground, gx1, ground, 0.8, 0.4)}` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(1)} ${H}" width="${W.toFixed(0)}" height="${H}" data-phare="${id}">
  ${defs}
  <g ${MODE === 'crayon' ? 'filter="url(#crayon)"' : ''} stroke-linecap="round">
    <g transform="scale(${K}) translate(${-x0} ${-y0})">
      ${guides}
      ${inner}
    </g>
  </g>
</svg>`;
}

// Lanterne générique (vitrage à montants, croisillons éventuels)
function lanternGlass(x1, y1, x2, y2, panes = 3, lattice = false) {
  if (MODE === 'class') return `<path d="${R(x1, y1, x2, y2)}" fill="${CLS.glass}"/>`;
  if (MODE === 'tone') return `<path d="${R(x1, y1, x2, y2)}" fill="#fff"/><path d="${R(x1, y1, x2, y2)}" fill="url(#vol)" fill-opacity=".55"/>`;
  let s = `<path d="${R(x1, y1, x2, y2)}" fill="${INK}" fill-opacity=".05" ${st(1.5)}/>`;
  for (let i = 1; i < panes; i++) { const x = x1 + ((x2 - x1) * i) / panes; s += L(x, y1, x, y2, 1.1, 0.9); }
  if (lattice) {
    const n = panes * 2;
    for (let i = 0; i < n; i++) {
      const a = x1 + ((x2 - x1) * i) / n, b = x1 + ((x2 - x1) * (i + 1)) / n;
      s += L(a, y1 + (y2 - y1) * 0.25, b, y1 + (y2 - y1) * 0.6, 0.6, 0.7) + L(b, y1 + (y2 - y1) * 0.25, a, y1 + (y2 - y1) * 0.6, 0.6, 0.7);
    }
  }
  return s;
}

// Appareil de pierre dessiné pierre à pierre : moellons irréguliers (ou pierre de taille si `regular`),
// assises réglées, joints décalés ; sur un volume rond (`round`), les pierres se resserrent vers les bords.
// `u` : taille d'une pierre dans les unités du relevé. Passe line : contours ; passe tone : chaque pierre
// a sa propre valeur et un joint ombré dessous / à droite (lumière en haut à gauche).
function rubble(x1, y1, x2, y2, u = 1, { regular = false, round = false } = {}) {
  if (MODE !== 'line' && MODE !== 'tone') return '';
  let s = '', seed = Math.round(x1 * 7 + y1 * 3 + u * 100);
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const cx = (x1 + x2) / 2, r = (x2 - x1) / 2;
  const X = (p) => (round ? cx + r * Math.sin((p - 0.5) * Math.PI) : x1 + p * (x2 - x1));
  const sw = (round ? (Math.PI * r) : (x2 - x1));
  for (let y = y1 + 0.5 * u, row = 0; y < y2 - 2 * u; row++) {
    const h = (regular ? 10.5 : 8 + rnd() * 6) * u;
    const hh = Math.min(h, y2 - y - 0.6 * u);
    let p = regular ? (row % 2) * -0.5 * (22 * u) / sw : -rnd() * (14 * u) / sw;
    while (p < 1) {
      const w = (regular ? 22 + rnd() * 6 : 8 + rnd() * 20) * u / sw;
      const a = X(Math.max(p, 0)), b = X(Math.min(p + w, 1));
      if (b - a > 1.2 * u) {
        const j = () => (rnd() - 0.5) * (regular ? 0.35 : 2.2) * u, k = (regular ? 1.2 : 2) * u;
        const d = `M${a + k} ${y + j()} L${b - k + j()} ${y + j()} Q${b} ${y} ${b} ${y + k} L${b + j()} ${y + hh - k} Q${b} ${y + hh} ${b - k} ${y + hh} L${a + k} ${y + hh + j()} Q${a} ${y + hh} ${a} ${y + hh - k} L${a + j()} ${y + k} Z`;
        if (MODE === 'line') s += `<path d="${d}" fill="none" ${st(0.55, 0.65)}/>`;
        else s += `<path d="${d}" fill="#000" fill-opacity="${(0.02 + rnd() * 0.14).toFixed(3)}"/>`
          + `<path d="M${a + k} ${y + hh} L${b - k} ${y + hh} M${b} ${y + k} L${b} ${y + hh - k}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="${(0.9 * u).toFixed(2)}"/>`;
      }
      p += w + (1.3 * u) / sw;
    }
    y += h + 1.3 * u;
  }
  return s;
}
// Marches vues de face (passe « line »)
function steps(x1, y1, x2, y2, n) {
  if (MODE !== 'line') return '';
  let s = '';
  for (let i = 1; i < n; i++) { const y = y1 + ((y2 - y1) * i) / n; s += L(x1, y, x2, y, 0.7, 0.85); }
  return s;
}

const PHARES = {};

// Eckmühl (1897) — élévation d'origine, planche « Phare d'Eckmühl » (624 × 1028 px)
PHARES['phare-eckmuhl'] = () => {
  const cx = 170; let s = '';
  s += mass(R(77, 961, 262, 968), { stones: null, tone: 1.2 });
  s += mass(R(88, 952, 252, 961), { stones: null, tone: 1.1 });
  s += mass(T(852, 97, 242, 952, 95, 244), { sx: 212, stones: null }) + rubble(97, 853, 243, 951, 0.75, { round: true });
  s += archWin(153, 900, 183, 952, 0.85);
  for (let i = 0; i <= 6; i++) { const a = Math.PI * (1 - i / 6); s += L(168 + 17 * Math.cos(a), 917 - 17 * Math.sin(a), 168 + 27 * Math.cos(a), 917 - 27 * Math.sin(a), 0.9, 0.85); }
  s += mass(R(91, 838, 248, 852), { stones: null, tone: 1.2 });
  for (let x = 96; x < 244; x += 9.5) s += win(x, 843, x + 5, 850, 0.7);
  s += mass(T(800, 106, 232, 838, 98, 240), { sx: 214 });
  s += L(102, 818, 236, 818, 1.1, 0.9);
  s += L(108, 795, 230, 795, 1.3);
  s += mass(T(320, 129, 210, 795, 110, 228), { grad: 'fondu', tone: 1.2 });
  s += mass(T(320, 199, 210, 795, 205, 228), { sx: 150 });
  s += mass(P([[113, 772], [125, 735], [137, 772]]), { stones: null, tone: 1.3 });
  s += mass(P([[200, 772], [212, 732], [226, 772]]), { stones: null, tone: 1.4, sx: 210 });
  s += L(110, 772, 228, 772, 1, 0.8);
  [322, 408, 494, 580, 666, 752].forEach((y) => { s += fwin(165, y, 173, y + 20); });
  s += shade(129, 320, 210, 330) + shade(97, 852, 242, 859);
  s += mass(T(278, 118, 222, 320, 129, 210), { stones: null, tone: 1.1, sx: 205 });
  [134, 152, 171, 189, 206].forEach((x) => { s += archWin(x - 6.5, 284, x + 6.5, 304, 0.85); });
  s += mass(R(115, 272, 225, 279), { stones: null, tone: 1.3 });
  s += mass(P([[119, 272], [119, 251], [131, 251], [131, 257], [210, 257], [210, 251], [222, 251], [222, 272]]), { sx: 205 });
  [140, 155, 170, 185, 200].forEach((x) => { s += win(x - 3, 262, x + 3, 268, 0.75); });
  s += mass(R(135, 215, 205, 221), { stones: null, tone: 1.3 });
  s += mass(R(140, 221, 200, 251), { sx: 190, stones: null });
  s += shade(140, 221, 200, 225);
  s += fwin(143.5, 228, 151.5, 248) + fwin(163, 228, 178, 248) + fwin(188.5, 228, 196.5, 248);
  s += lanternGlass(144, 172, 196, 213, 4, true);
  s += mass(R(141, 163, 199, 171), { stones: null, tone: 1.2 });
  s += mass('M143 164 C143 140 158 134 170 134 C182 134 197 140 197 164 Z', { stones: null, tone: 1.1, sx: 186 });
  [152, 161, 170, 179, 188].forEach((x) => { s += `<path d="M${x} 164 Q${x + (x - 170) * 0.15} 145 170 134" fill="none" ${st(0.7, 0.7)}/>`; });
  s += `<circle cx="170" cy="126" r="5" fill="${INK}" fill-opacity=".25" ${st(1.1)}/>`;
  s += L(170, 121, 170, 86, 1.3) + L(161, 96, 179, 96, 1.1);
  s += dark(P([[170, 88], [181, 91], [170, 94]]), 0.55);
  return svg('phare-eckmuhl', [62, 78, 278, 978], s, { axis: cx, ground: 968, gx0: 66, gx1: 274 });
};

// Ar-Men (1881) — plan d'origine (élévation), recoupé avec la carte postale ND
PHARES['phare-ar-men'] = () => {
  const cx = 102.5; let s = '';
  s += mass(R(62, 352, 180, 418), { sx: 158, flat: true }) + rubble(62, 352.5, 145, 418, 0.48) + rubble(150, 352.5, 180, 418, 0.48);
  s += shade(145, 352, 150, 418);
  s += L(112, 352, 112, 418, 0.9, 0.7) + L(125, 352, 125, 418, 0.9, 0.7) + L(145, 352, 145, 418, 0.9, 0.8) + L(150, 352, 150, 418, 0.9, 0.8);
  s += L(62, 356, 180, 356, 0.8, 0.7);
  s += L(61, 352, 181, 352, 1.6);
  s += rock(ORG([[46, 440], [52, 428], [60, 420], [70, 414], [88, 416], [104, 411], [124, 414], [142, 410], [160, 414], [176, 412], [186, 418], [194, 428], [200, 440]]),
    [[[70, 414], [76, 426], [68, 440]], [[124, 414], [118, 428], [128, 440]], [[160, 414], [168, 426], [162, 440]], [[88, 416], [100, 424], [112, 422]]]);
  s += sea(36, 210, 432, 3.2);
  s += mass(R(115, 308, 140, 352), { sx: 132, flat: true }) + rubble(115, 308.5, 140, 352, 0.4);
  s += win(116, 333, 128, 352, 0.25);
  s += mass(T(200, 82, 123, 352, 79, 126), { grad: 'fondu', tone: 1.35 });
  [202, 223, 245, 267, 290, 312].forEach((y) => { s += fwin(100, y, 104.5, y + 8); });
  s += shade(82, 200, 123, 205.5);
  s += mass(T(192, 80, 128, 200, 82, 126), { stones: null, tone: 1.4, sx: 116 });
  s += mass(R(88, 177, 118, 192), { stones: null, sx: 110 });
  s += fwin(99, 180, 106, 189);
  s += L(85, 177, 121, 177, 1.3);
  s += lanternGlass(91, 155, 114, 177, 3);
  s += mass('M89 156 C89 148 96 144 102.5 144 C109 144 116 148 116 156 Z', { stones: null, tone: 1.2, sx: 110 });
  s += L(102.5, 144, 102.5, 132, 1.2) + L(99, 137, 106, 137, 1);
  return svg('phare-ar-men', [34, 128, 212, 446], s, { axis: cx, ground: 432, gx0: 36, gx1: 210 });
};

// La Vieille (1887) — relevé sur la planche 27 de l'atlas des phares (élévation) : tour carrée à chaînes
// d'angle, quatre baies à arc segmentaire et porte, mâchicoulis sur cinq consoles, plate-forme à dés d'angle,
// lanterne à coupole ; soubassement carré en moellons avec escalier central et descente à droite ; rocher.
PHARES['phare-vieille'] = () => {
  const cx = 423; let s = '';
  const xl = (y) => 318 - ((y - 318) / (755 - 318)) * 18; // fruit léger de la tour
  const xr = (y) => 528 + ((y - 318) / (755 - 318)) * 17;
  // rocher (en premier : le soubassement s'y pose)
  s += facet([[112, 1290], [124, 1238], [150, 1205], [150, 1120], [175, 1060], [205, 1000], [240, 925], [300, 880], [370, 872], [560, 900], [640, 898], [692, 948], [702, 1008], [782, 1058], [842, 1100], [872, 1150], [930, 1250], [950, 1290]], 0.55); // fond : pas de jour entre les blocs
  s += facet([[120, 1290], [128, 1244], [180, 1212], [300, 1230], [420, 1240], [432, 1290]], 0.5, [[[200, 1230], [230, 1262], [222, 1290]]]);
  s += facet([[175, 1160], [205, 1000], [240, 925], [300, 880], [370, 872], [415, 930], [430, 1010], [410, 1100], [360, 1190], [300, 1232], [220, 1240], [160, 1205]], 0.18,
    [[[240, 925], [262, 1000], [250, 1080], [270, 1160]], [[370, 872], [350, 960], [372, 1040]], [[300, 1232], [320, 1170], [300, 1110]]]);
  s += facet([[160, 1205], [150, 1120], [175, 1060], [205, 1000], [190, 1120], [220, 1240]], 0.42);
  s += facet([[415, 930], [470, 925], [530, 958], [580, 1000], [605, 1060], [592, 1140], [560, 1192], [470, 1205], [420, 1150], [405, 1060], [430, 1010]], 0.1,
    [[[470, 925], [455, 1000], [470, 1080]], [[580, 1000], [540, 1060], [550, 1140]]]);
  s += facet([[560, 905], [640, 898], [692, 948], [702, 1008], [782, 1058], [842, 1100], [872, 1150], [930, 1250], [948, 1290], [820, 1290], [762, 1205], [645, 1170], [600, 1100], [605, 1060], [580, 1000], [560, 960]], 0.62,
    [[[640, 898], [650, 980], [700, 1060]], [[702, 1008], [680, 1080], [720, 1150]], [[782, 1058], [770, 1120], [800, 1180]]]);
  s += facet([[405, 1215], [520, 1182], [622, 1172], [702, 1200], [762, 1262], [782, 1290], [420, 1290]], 0.35,
    [[[520, 1182], [540, 1240], [520, 1290]], [[622, 1172], [650, 1230], [640, 1290]]]);
  // descente d'escalier taillée dans le rocher, à droite
  for (let k = 0; k < 9; k++) { const x = 630 + k * 21, y = 1162 + k * 14; s += PL([[x, y], [x + 21, y], [x + 21, y + 14]], 0.8, 0.8); }
  s += sea(80, 1000, 1290, 7, 3);
  // soubassement : bandeau à dés, corps en moellons, deux jours, escalier central, rampe à droite
  s += mass(R(255, 792, 590, 912), { flat: true, tone: 1, sx: 545 }) + rubble(255, 792, 590, 912, 1);
  s += mass(R(540, 780, 592, 912), { flat: true, tone: 1.6 }) + steps(545, 790, 588, 905, 9);
  s += mass(R(248, 756, 597, 792), { flat: true, tone: 0.9, sx: 560 });
  for (let x = 252; x < 594; x += 23) s += L(x, 760, x, 788, 0.7, 0.7);
  s += mass(R(400, 762, 447, 912), { flat: true, tone: 2, dark: true }) + steps(402, 765, 445, 910, 16);
  s += fwin(351, 822, 363, 848) + fwin(484, 822, 496, 848);
  // tour : fût en pierre de taille, chaînes d'angle harpées, baies et porte
  s += mass(P([[318, 318], [528, 318], [545, 756], [300, 756]]), { flat: true, tone: 1, sx: 505 });
  for (let y = 322, i = 0; y < 752; y += 27, i++) {
    const w = i % 2 ? 26 : 42, a = xl(y), b = xr(y), h = Math.min(25, 752 - y);
    s += mass(R(a, y, a + w, y + h), { flat: true, tone: 0.5, stones: null }) + mass(R(b - w, y, b, y + h), { flat: true, tone: 1.4, stones: null });
    // pierres d'angle en léger relief : arête basse et flanc droit dans l'ombre, ombre portée sur le mur
    if (MODE === 'tone') s += `<path d="${R(a, y + h - 2, a + w, y + h)}" fill="#000" fill-opacity=".22"/><path d="${R(a + w - 1.6, y, a + w, y + h)}" fill="#000" fill-opacity=".16"/><path d="${R(a + w, y + 2, a + w + 2.5, y + h + 1)}" fill="#000" fill-opacity=".12"/>`
      + `<path d="${R(b - w, y + h - 2, b, y + h)}" fill="#000" fill-opacity=".28"/><path d="${R(b - w, y + h, b - 1, y + h + 2.5)}" fill="#000" fill-opacity=".1"/>`;
  }
  [[332, 384], [424, 476], [516, 568], [606, 658]].forEach(([a, b]) => {
    s += fwin(410, a, 435, b) + PL([[400, a - 2], [410, a - 10], [435, a - 10], [445, a - 2]], 0.9, 0.9);
  });
  s += fwin(407, 702, 438, 756, { arch: true }) + PL([[385, 700], [400, 680], [445, 680], [460, 700]], 0.9, 0.9);
  // mâchicoulis : cinq consoles, jours ombrés entre elles
  s += mass(R(321, 282, 525, 318), { flat: true, tone: 3.2, stones: null }) + shade(320, 284, 526, 318); // fond des mâchicoulis, dans l'ombre
  [331, 377, 423, 469, 515].forEach((x) => { s += mass(`M${x - 12} 282 H${x + 12} V306 Q${x + 12} 318 ${x} 318 Q${x - 12} 318 ${x - 12} 306 Z`, { flat: true, tone: 0.8, stones: null, sx: x + 4 }); });
  // plate-forme, dés d'angle et parapet
  s += mass(R(289, 256, 553, 284), { flat: true, tone: 0.8, stones: null, sx: 520 });
  s += L(289, 263, 553, 263, 0.8, 0.8);
  s += mass(R(314, 232, 530, 256), { flat: true, tone: 0.6, stones: null });
  s += mass(R(294, 220, 315, 256), { flat: true, tone: 0.7, stones: null }) + mass(R(529, 220, 550, 256), { flat: true, tone: 1.3, stones: null });
  // lanterne : soubassement circulaire, vitrage à montants, coupole, boule et girouette
  s += mass(R(366, 198, 476, 232), { tone: 1, stones: null, sx: 455 });
  s += L(362, 206, 480, 206, 1, 0.9);
  s += lanternGlass(381, 142, 460, 198, 5);
  s += mass('M376 146 C376 120 398 108 420.5 108 C443 108 465 120 465 146 Z', { tone: 1.1, stones: null, sx: 445 });
  s += L(374, 146, 467, 146, 1.1);
  s += `<circle cx="420.5" cy="100" r="7" fill="${MODE === 'line' ? '#fff' : MODE === 'class' ? 'rgb(255,60,0)' : '#bbb'}" ${st(1)}/>`;
  s += L(420.5, 93, 420.5, 52, 1.1) + L(410, 66, 431, 66, 0.9) + PL([[420.5, 56], [430, 60], [420.5, 63]], 0.8);
  return svg('phare-vieille', [90, 40, 990, 1300], s, { axis: cx, ground: 1290, gx0: 92, gx1: 988 });
};


// La Jument (1911) — plan d'origine (élévation), recoupé avec la photo de 1911
PHARES['phare-jument'] = () => {
  const cx = 62.5; let s = '';
  s += mass(R(26, 297, 99, 348), { stones: null, grad: 'fondu', tone: 1.2 }) + rubble(26, 297.5, 99, 348, 0.27, { regular: true, round: true });
  s += rock(ORG([[8, 368], [14, 358], [22, 350], [32, 345], [48, 347], [62, 343], [78, 346], [92, 344], [102, 350], [110, 358], [116, 368]]),
    [[[32, 345], [36, 356], [30, 368]], [[62, 343], [58, 356], [64, 368]], [[92, 344], [96, 356], [90, 368]]]);
  s += sea(0, 124, 362, 2.4);
  s += mass(T(273, 30, 95, 297, 28, 97), { sx: 78 });
  s += L(28, 285, 97, 285, 0.9, 0.8);
  s += mass(T(140, 38, 89, 273, 32, 93), { grad: 'fondu', tone: 1.3 });
  s += L(50, 140, 47, 273, 0.8, 0.6) + L(77, 140, 79, 273, 0.8, 0.6);
  [[150, 156], [168, 174], [186, 192], [204, 210], [222, 228], [240, 246]].forEach(([a, b]) => { s += fwin(60.6, a, 64.4, b); });
  s += archWin(57, 262, 68, 273, 0.85);
  s += shade(38, 140, 89, 145);
  s += mass(T(132, 33, 91, 140, 38, 89), { stones: null, tone: 1.2, sx: 79 });
  for (let x = 36; x < 90; x += 6) s += L(x, 133, x + 0.6, 139, 0.8, 0.8);
  s += mass(R(33, 112, 91, 132), { sx: 79 });
  [42, 52, 62, 72, 82].forEach((x) => { s += win(x - 1.8, 117, x + 1.8, 127, 0.8); });
  s += mass(R(31, 102, 93, 112), { stones: null, tone: 1.3, sx: 80 });
  s += mass(R(45, 87, 82, 95), { stones: null, tone: 1.3 });
  s += L(41, 87, 86, 87, 1.2) + L(41, 81, 86, 81, 1);
  for (let x = 41; x <= 86; x += 5.6) s += L(x, 81, x, 87, 0.7, 0.8);
  s += lanternGlass(50, 72, 77, 87, 3);
  s += mass(P([[48, 72], [79, 72], [70, 62], [57, 62]]), { stones: null, tone: 1.2, sx: 70 });
  s += L(63.5, 62, 63.5, 50, 1.2) + L(60, 55, 67, 55, 1);
  return svg('phare-jument', [0, 46, 124, 372], s, { axis: cx, ground: 362, gx0: 2, gx1: 122 });
};

// Tévennec (1875) — plan d'origine « Élévation Sud » (tour au milieu du pignon) ; haut de tour d'après la photo
PHARES['phare-tevennec'] = () => {
  const cx = 405; let s = '';
  s += mass(P([[338, 266], [338, 168], [383, 142], [383, 266]]), { tone: 0.22, white: true, stones: null, flat: true });
  s += mass(P([[474, 266], [474, 168], [428, 142], [428, 266]]), { tone: 0.6, white: true, stones: null, flat: true });
  s += quoins(338, 174, 266, 1, 7, 4, 6) + quoins(474, 174, 266, -1, 7, 4, 6);
  s += mass(R(330, 166, 345, 172), { stones: null, tone: 1.3 }) + mass(R(466, 166, 482, 172), { stones: null, tone: 1.3 });
  s += mass(P([[332, 166], [383, 136], [383, 146], [342, 172]]), { stones: null, tone: 1.4 });
  s += mass(P([[480, 166], [428, 136], [428, 146], [470, 172]]), { stones: null, tone: 1.4, sx: 440 });
  const baie = (x1, y1, x2, y2) => fwin(x1, y1, x2, y2);

  s += baie(360, 164, 372, 187) + baie(357, 203, 373, 230) + baie(434, 164, 447, 188) + baie(432, 203, 448, 230);
  s += mass(R(382, 118, 428, 266), { sx: 414, tone: 1.45, flat: true });
  s += quoins(382, 120, 266, 1, 7, 4, 6) + quoins(428, 120, 266, -1, 7, 4, 6);
  s += baie(398, 180, 410, 207) + baie(400, 134, 408, 150);
  s += shade(382, 118, 428, 123);
  s += rock(ORG([[284, 336], [292, 318], [304, 306], [316, 296], [326, 284], [334, 272], [346, 262], [372, 264], [404, 260], [440, 264], [466, 261], [478, 268], [490, 278], [502, 292], [514, 308], [524, 336]]),
    [[[334, 272], [348, 290], [340, 312], [352, 336]], [[404, 262], [398, 286], [410, 310], [402, 336]], [[466, 262], [458, 288], [470, 312], [462, 336]], [[304, 306], [322, 318], [314, 336]], [[502, 292], [490, 312], [500, 336]]]);
  s += sea(276, 532, 330, 3.6, 2);
  s += mass(R(372, 110, 438, 118), { stones: null, tone: 1.3, sx: 420 });
  s += L(372, 100, 438, 100, 1.1);
  for (let x = 372; x <= 438.1; x += 6.6) s += L(x, 100, x, 110, 0.7, 0.85);
  s += mass(R(392, 102, 418, 110), { stones: null, tone: 1.3 });
  s += lanternGlass(395, 82, 415, 102, 3);
  s += mass('M392 83 C392 76 398 72 405 72 C412 72 418 76 418 83 Z', { stones: null, tone: 1.2, sx: 412 });
  s += L(405, 72, 405, 60, 1.2) + L(401, 64, 409, 64, 1.1);
  return svg('phare-tevennec', [274, 56, 534, 342], s, { axis: cx, ground: 330, gx0: 276, gx1: 532 });
};

for (const [id, f] of Object.entries(PHARES)) {
  uid = 0; rockId = 0; part = 0;
  fs.writeFileSync(path.join(OUT, MODE === 'crayon' ? `${id}.svg` : `${id}.${MODE}.svg`), f());
}
console.log('plans :', Object.keys(PHARES).join(', '));
