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

const INK = '#2b2824';
const H = 900; // hauteur commune des dessins (unités du SVG final)
let uid = 0;
let K = 1;

// ---------- Primitives (coordonnées de la référence) ----------
const P = (a) => `M${a.map((p) => p.join(' ')).join(' L')} Z`;
const R = (x1, y1, x2, y2) => P([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]);
const T = (y1, l1, r1, y2, l2, r2) => P([[l1, y1], [r1, y1], [r2, y2], [l2, y2]]); // trapèze haut → bas
const st = (w = 1.8, o = 1) => `stroke="${INK}" stroke-width="${w}" stroke-opacity="${o}" vector-effect="non-scaling-stroke"`;
const L = (x1, y1, x2, y2, w = 1, o = 1) => `<path d="M${x1} ${y1} L${x2} ${y2}" fill="none" ${st(w, o)} stroke-linecap="round"/>`;
const PL = (a, w = 1, o = 1) => `<path d="M${a.map((p) => p.join(' ')).join(' L')}" fill="none" ${st(w, o)} stroke-linecap="round" stroke-linejoin="round"/>`;

// Volume maçonné : modelé (dégradé gauche → droite), assises, joints, ombre hachurée à partir de `sx`
function mass(d, { sx = null, stones = 'courses', tone = 1, dark = false } = {}) {
  const id = `c${uid++}`;
  return `<g>
    <clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="url(#vol)" fill-opacity="${Math.min(1, 0.72 * tone)}"/>
    ${dark ? `<path d="${d}" fill="${INK}" fill-opacity=".28"/>` : ''}
    <g clip-path="url(#${id})">
      ${stones === 'courses' ? '<rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#assises)" opacity=".5"/><rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#joints)" opacity=".32"/>' : ''}
      ${stones === 'rough' ? '<rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#bossage)" opacity=".75"/>' : ''}
      ${sx != null ? `<rect x="${sx}" y="-2000" width="6000" height="6000" fill="url(#h)"/><rect x="${sx}" y="-2000" width="6000" height="6000" fill="url(#hx)" opacity=".3"/>` : ''}
    </g>
    <path d="${d}" fill="none" ${st(1.25, 0.9)} stroke-linejoin="round"/>
  </g>`;
}
const dark = (d, o = 0.8) => `<path d="${d}" fill="${INK}" fill-opacity="${o}" ${st(1)}/>`;
const win = (x1, y1, x2, y2, o = 0.8) => dark(R(x1, y1, x2, y2), o);
const archWin = (x1, y1, x2, y2, o = 0.82) => { const r = (x2 - x1) / 2; return dark(`M${x1} ${y2} V${y1 + r} A${r} ${r} 0 0 1 ${x2} ${y1 + r} V${y2} Z`, o); };

// Chaînes d'angle : pierres alternées (longue / courte) le long d'une arête
function quoins(x, y1, y2, dir, long, short, h) {
  let s = '';
  for (let y = y1, i = 0; y < y2 - h * 0.3; y += h, i++) {
    const w = i % 2 ? short : long;
    s += `<path d="${R(dir > 0 ? x : x - w, y, dir > 0 ? x + w : x, Math.min(y + h, y2))}" fill="none" ${st(0.9, 0.75)}/>`;
  }
  return s;
}

// Rocher : masse contre-hachurée, contour et fissures
function rock(d, cracks = []) {
  const id = `r${uid++}`;
  return `<g>
    <clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="url(#vol)"/>
    <path d="${d}" fill="${INK}" fill-opacity=".14"/>
    <g clip-path="url(#${id})"><rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#h)" opacity=".9"/><rect x="-2000" y="-2000" width="6000" height="6000" fill="url(#hx)" opacity=".5"/></g>
    ${cracks.map((c) => PL(c, 1, 0.75)).join('')}
    <path d="${d}" fill="none" ${st(1.3, 0.9)} stroke-linejoin="round"/>
  </g>`;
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
    <path d="${d}" fill="none" ${st(0.95, 0.7)} stroke-linejoin="round"/></g>` + strata.map((c) => PL(c, 0.7, 0.55)).join('');
}

// Habillage : défs (hachures et assises de densité constante à l'écran), filtre « crayon », axe, sol
function svg(id, [x0, y0, x1, y1], inner, { axis, ground, gx0, gx1 }) {
  K = H / (y1 - y0);
  const W = (x1 - x0) * K;
  const inv = `scale(${1 / K})`;
  const defs = `<defs>
    <linearGradient id="vol" x1="0" x2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".1"/><stop offset=".35" stop-color="${INK}" stop-opacity=".16"/><stop offset=".7" stop-color="${INK}" stop-opacity=".38"/><stop offset="1" stop-color="${INK}" stop-opacity=".58"/></linearGradient>
    <pattern id="h" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="${inv} rotate(55)"><line x1="0" y1="0" x2="0" y2="3.6" stroke="${INK}" stroke-width=".95" stroke-opacity=".6"/></pattern>
    <pattern id="hx" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="${inv} rotate(-35)"><line x1="0" y1="0" x2="0" y2="5" stroke="${INK}" stroke-width=".8" stroke-opacity=".5"/></pattern>
    <pattern id="assises" width="400" height="9" patternUnits="userSpaceOnUse" patternTransform="${inv}"><line x1="0" y1="8.6" x2="400" y2="8.6" stroke="${INK}" stroke-width=".55" stroke-opacity=".75"/></pattern>
    <pattern id="joints" width="22" height="18" patternUnits="userSpaceOnUse" patternTransform="${inv}"><line x1="5" y1="0" x2="5" y2="9" stroke="${INK}" stroke-width=".5"/><line x1="16" y1="9" x2="16" y2="18" stroke="${INK}" stroke-width=".5"/></pattern>
    <pattern id="bossage" width="30" height="22" patternUnits="userSpaceOnUse" patternTransform="${inv}"><path d="M1 1 H14 V10 H1 Z M16 1 H29 V10 H16 Z M-7 12 H7 V21 H-7 Z M9 12 H22 V21 H9 Z M24 12 H37 V21 H24 Z" fill="${INK}" fill-opacity=".06" stroke="${INK}" stroke-width=".7" stroke-opacity=".8"/></pattern>
    <filter id="crayon" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="9" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.45 1.12" result="ga"/>
      <feComposite in="d" in2="ga" operator="in"/>
    </filter>
  </defs>`;
  const guides = `<path d="M${axis} ${y0 + 2 / K} V${ground + 6 / K}" fill="none" ${st(0.6, 0.35)} stroke-dasharray="10 4 2 4"/>
    ${L(gx0, ground, gx1, ground, 0.9, 0.6)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(1)} ${H}" width="${W.toFixed(0)}" height="${H}" data-phare="${id}">
  ${defs}
  <g filter="url(#crayon)" stroke-linecap="round">
    <g transform="scale(${K}) translate(${-x0} ${-y0})">
      ${guides}
      ${inner}
    </g>
  </g>
</svg>`;
}

// Lanterne générique (vitrage à montants, croisillons éventuels)
function lanternGlass(x1, y1, x2, y2, panes = 3, lattice = false) {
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

const PHARES = {};

// Eckmühl (1897) — élévation d'origine, planche « Phare d'Eckmühl » (624 × 1028 px)
PHARES['phare-eckmuhl'] = () => {
  const cx = 170; let s = '';
  s += mass(R(77, 961, 262, 968), { stones: null, tone: 1.2 });
  s += mass(R(88, 952, 252, 961), { stones: null, tone: 1.1 });
  s += mass(T(852, 97, 242, 952, 95, 244), { sx: 212, stones: 'rough' });
  s += archWin(153, 900, 183, 952, 0.85);
  for (let i = 0; i <= 6; i++) { const a = Math.PI * (1 - i / 6); s += L(168 + 17 * Math.cos(a), 917 - 17 * Math.sin(a), 168 + 27 * Math.cos(a), 917 - 27 * Math.sin(a), 0.9, 0.85); }
  s += mass(R(91, 838, 248, 852), { stones: null, tone: 1.2 });
  for (let x = 96; x < 244; x += 9.5) s += win(x, 843, x + 5, 850, 0.7);
  s += mass(T(800, 106, 232, 838, 98, 240), { sx: 214 });
  s += L(102, 818, 236, 818, 1.1, 0.9);
  s += L(108, 795, 230, 795, 1.3);
  s += mass(T(320, 129, 210, 795, 110, 228));
  s += mass(T(320, 199, 210, 795, 205, 228), { sx: 150 });
  s += mass(P([[113, 772], [125, 735], [137, 772]]), { stones: null, tone: 1.3 });
  s += mass(P([[200, 772], [212, 732], [226, 772]]), { stones: null, tone: 1.4, sx: 210 });
  s += L(110, 772, 228, 772, 1, 0.8);
  [322, 408, 494, 580, 666, 752].forEach((y) => { s += win(165, y, 173, y + 20); });
  s += mass(T(278, 118, 222, 320, 129, 210), { stones: null, tone: 1.1, sx: 205 });
  [134, 152, 171, 189, 206].forEach((x) => { s += archWin(x - 6.5, 284, x + 6.5, 304, 0.85); });
  s += mass(R(115, 272, 225, 279), { stones: null, tone: 1.3 });
  s += mass(P([[119, 272], [119, 251], [131, 251], [131, 257], [210, 257], [210, 251], [222, 251], [222, 272]]), { sx: 205 });
  [140, 155, 170, 185, 200].forEach((x) => { s += win(x - 3, 262, x + 3, 268, 0.75); });
  s += mass(R(135, 215, 205, 221), { stones: null, tone: 1.3 });
  s += mass(R(140, 221, 200, 251), { sx: 190, stones: null });
  s += win(143, 227, 152, 249, 0.75) + win(162, 227, 179, 249, 0.85) + win(188, 227, 197, 249, 0.75);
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
  s += rock(P([[57, 434], [62, 424], [70, 420], [92, 418], [118, 419], [140, 417], [160, 419], [178, 418], [185, 425], [188, 434]]),
    [[[92, 418], [96, 426], [90, 434]], [[140, 417], [136, 427], [142, 434]], [[160, 419], [166, 428]]]);
  s += mass(R(62, 352, 112, 418), { stones: 'rough' });
  s += mass(R(112, 352, 125, 418), { stones: 'rough', sx: 112, tone: 1.2 });
  s += mass(R(125, 352, 145, 418), { stones: 'rough' });
  s += mass(R(145, 352, 150, 418), { stones: null, dark: true });
  s += mass(R(150, 352, 180, 418), { stones: 'rough', sx: 172 });
  s += L(61, 352, 181, 352, 1.6);
  s += mass(R(115, 308, 140, 352), { sx: 132 });
  s += win(116, 333, 128, 352, 0.25);
  s += mass(T(200, 82, 123, 352, 79, 126), { sx: 110 });
  [202, 223, 245, 267, 290, 312].forEach((y) => { s += win(100, y, 104.5, y + 8); });
  s += mass(T(192, 80, 128, 200, 82, 126), { stones: null, tone: 1.4, sx: 116 });
  s += mass(R(88, 177, 118, 192), { stones: null, sx: 110 });
  s += win(99, 180, 106, 190, 0.7);
  s += L(85, 177, 121, 177, 1.3);
  s += lanternGlass(91, 155, 114, 177, 3);
  s += mass('M89 156 C89 148 96 144 102.5 144 C109 144 116 148 116 156 Z', { stones: null, tone: 1.2, sx: 110 });
  s += L(102.5, 144, 102.5, 132, 1.2) + L(99, 137, 106, 137, 1);
  return svg('phare-ar-men', [50, 128, 196, 438], s, { axis: cx, ground: 418, gx0: 52, gx1: 194 });
};

// La Vieille (1887) — gravure (élévation), recoupée avec le plan « Élévation Nord »
PHARES['phare-vieille'] = () => {
  const cx = 148; let s = '';
  // rocher : silhouette d'ensemble puis blocs relevés sur la gravure
  s += rock(P([[18, 455], [24, 440], [40, 428], [40, 420], [52, 392], [62, 362], [84, 334], [100, 322], [148, 314], [198, 314], [216, 330],
    [232, 336], [254, 350], [262, 384], [268, 396], [292, 412], [318, 440], [332, 455]]));
  s += boulder([[18, 455], [24, 440], [40, 430], [50, 455]]);
  s += boulder([[34, 455], [40, 420], [52, 392], [62, 362], [84, 334], [108, 320], [128, 332], [136, 372], [128, 412], [134, 455]],
    [[[56, 392], [80, 400], [96, 392]], [[48, 425], [76, 434], [104, 428]], [[90, 350], [108, 360]]]);
  s += boulder([[118, 334], [148, 316], [198, 316], [216, 334], [224, 372], [210, 408], [176, 420], [140, 412], [126, 382]],
    [[[134, 360], [170, 368], [206, 358]], [[146, 392], [184, 398]]]);
  s += boulder([[206, 320], [232, 336], [254, 350], [262, 384], [246, 404], [216, 402], [222, 366]], [[[226, 360], [248, 372]]]);
  s += boulder([[124, 455], [132, 420], [170, 412], [208, 404], [238, 420], [248, 455]], [[[150, 436], [196, 430], [232, 440]]]);
  s += boulder([[236, 455], [242, 412], [268, 396], [292, 412], [318, 440], [332, 455]], [[[262, 424], [290, 430], [312, 446]]]);
  s += mass(R(90, 270, 206, 320), { sx: 182 });
  s += mass(R(88, 263, 210, 270), { stones: null, tone: 1.3 });
  s += win(143, 273, 157, 320, 0.8);
  s += win(122, 290, 128, 298, 0.75) + win(169, 290, 175, 298, 0.75);
  s += mass(T(110, 109, 186, 263, 108, 190), { sx: 170 });
  s += quoins(109, 112, 263, 1, 8, 5, 6) + quoins(187, 112, 263, -1, 8, 5, 6);
  [[117, 135], [150, 167], [180, 197], [213, 230]].forEach(([a, b]) => { s += win(143.5, a, 152.5, b); });
  s += archWin(142, 243, 154, 263, 0.85);
  s += mass(T(97, 102, 195, 110, 109, 186), { stones: null, tone: 1.1, sx: 175 });
  [118, 134, 150, 166, 182].forEach((x) => { s += win(x - 4, 99, x + 4, 108, 0.82); });
  s += mass(R(102, 92, 195, 97), { stones: null, tone: 1.3 });
  s += mass(P([[104, 92], [104, 79], [114, 79], [114, 83], [184, 83], [184, 79], [193, 79], [193, 92]]), { sx: 178, stones: null });
  s += mass(R(130, 72, 168, 79), { stones: null, tone: 1.3 });
  s += lanternGlass(136, 52, 162, 72, 3);
  s += L(132, 52, 166, 52, 1.2);
  s += mass('M135 52 C135 42 142 38 149 38 C156 38 163 42 163 52 Z', { stones: null, tone: 1.2, sx: 156 });
  s += L(149, 38, 149, 22, 1.2) + L(145, 27, 153, 27, 1.1);
  return svg('phare-vieille', [12, 16, 336, 460], s, { axis: cx, ground: 455, gx0: 14, gx1: 334 });
};

// La Jument (1911) — plan d'origine (élévation), recoupé avec la photo de 1911
PHARES['phare-jument'] = () => {
  const cx = 62.5; let s = '';
  s += rock(P([[16, 362], [22, 352], [26, 348], [99, 348], [104, 354], [110, 362]]), [[[40, 348], [44, 356], [40, 362]], [[80, 348], [76, 356], [82, 362]]]);
  s += mass(R(26, 297, 99, 348), { sx: 62, stones: 'rough' });
  s += mass(T(273, 30, 95, 297, 28, 97), { sx: 78 });
  s += L(28, 285, 97, 285, 0.9, 0.8);
  s += mass(T(140, 38, 89, 273, 32, 93), { sx: 77 });
  s += L(50, 140, 47, 273, 0.8, 0.6) + L(77, 140, 79, 273, 0.8, 0.6);
  [[150, 156], [168, 174], [186, 192], [204, 210], [222, 228], [240, 246]].forEach(([a, b]) => { s += win(60.5, a, 64.5, b, 0.8); });
  s += archWin(57, 262, 68, 273, 0.85);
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
  return svg('phare-jument', [10, 46, 116, 366], s, { axis: cx, ground: 348, gx0: 12, gx1: 114 });
};

// Tévennec (1875) — plan d'origine « Élévation Sud » (tour au milieu du pignon) ; haut de tour d'après la photo
PHARES['phare-tevennec'] = () => {
  const cx = 405; let s = '';
  s += rock(P([[300, 300], [310, 288], [322, 284], [330, 272], [342, 266], [470, 266], [480, 272], [492, 280], [500, 290], [510, 300]]),
    [[[342, 266], [350, 280], [344, 300]], [[400, 266], [394, 282], [404, 300]], [[470, 266], [462, 284], [470, 300]]]);
  s += mass(R(338, 172, 383, 266));
  s += mass(R(428, 172, 474, 266), { sx: 452 });
  s += quoins(338, 172, 266, 1, 7, 4, 6) + quoins(474, 172, 266, -1, 7, 4, 6);
  s += mass(R(330, 166, 345, 172), { stones: null, tone: 1.3 }) + mass(R(466, 166, 482, 172), { stones: null, tone: 1.3 });
  s += mass(P([[332, 166], [383, 136], [383, 146], [342, 172]]), { stones: null, tone: 1.4 });
  s += mass(P([[480, 166], [428, 136], [428, 146], [470, 172]]), { stones: null, tone: 1.4, sx: 440 });
  const baie = (x1, y1, x2, y2) => `<path d="${R(x1 - 2, y1 - 2, x2 + 2, y2 + 2)}" fill="none" ${st(1, 0.8)}/>` + win(x1, y1, x2, y2, 0.75);
  s += baie(360, 164, 372, 187) + baie(357, 203, 373, 230) + baie(434, 164, 447, 188) + baie(432, 203, 448, 230);
  s += mass(R(382, 118, 428, 266), { sx: 414 });
  s += quoins(382, 120, 266, 1, 7, 4, 6) + quoins(428, 120, 266, -1, 7, 4, 6);
  s += baie(398, 180, 410, 207) + win(400, 136, 408, 150, 0.75);
  s += mass(R(372, 110, 438, 118), { stones: null, tone: 1.3, sx: 420 });
  s += L(372, 100, 438, 100, 1.1);
  for (let x = 372; x <= 438.1; x += 6.6) s += L(x, 100, x, 110, 0.7, 0.85);
  s += mass(R(392, 102, 418, 110), { stones: null, tone: 1.3 });
  s += lanternGlass(395, 82, 415, 102, 3);
  s += mass('M392 83 C392 76 398 72 405 72 C412 72 418 76 418 83 Z', { stones: null, tone: 1.2, sx: 412 });
  s += L(405, 72, 405, 60, 1.2) + L(401, 64, 409, 64, 1.1);
  return svg('phare-tevennec', [296, 56, 514, 304], s, { axis: cx, ground: 266, gx0: 300, gx1: 510 });
};

for (const [id, f] of Object.entries(PHARES)) {
  uid = 0;
  fs.writeFileSync(path.join(OUT, `${id}.svg`), f());
}
console.log('plans :', Object.keys(PHARES).join(', '));
