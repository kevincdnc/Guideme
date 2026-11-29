// Plans « d'origine » des phares, au crayon gris, sur fond transparent (le fond papier est à part :
// design/plans/papier.svg). Un seul jeu de règles de dessin pour tous les phares : même trait,
// mêmes hachures d'ombre (lumière venant de la gauche), même appareil de pierre, même axe et
// même ligne de sol. Usage : node design/plans/build-phares.mjs  → design/plans/phares/<id>.svg
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.join(path.dirname(new URL(import.meta.url).pathname), 'phares');
fs.mkdirSync(OUT, { recursive: true });

const INK = '#2b2824';
let uid = 0;

// ---------- Primitives ----------
const pts = (a) => `M${a.map((p) => p.join(' ')).join(' L')} Z`;
const trap = (y1, y2, l1, r1, l2, r2) => pts([[l1, y1], [r1, y1], [r2, y2], [l2, y2]]); // haut (y1) → bas (y2)
const rect = (x, y, w, h) => pts([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);

// Corps maçonné : remplissage léger, assises de pierre, ombre hachurée à droite, contour
function mass(d, { cx, shade = 0.34, step = 11, stones = true, tone = 0.1, hatch = 'h', joints = true }) {
  const id = `c${uid++}`;
  return `<g>
    <clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="url(#vol)" fill-opacity="${Math.min(1, tone * 6)}"/>
    <g clip-path="url(#${id})">
      ${stones ? `<rect x="0" y="0" width="2000" height="3000" fill="url(#assises${step})" opacity=".55"/>` : ''}
      ${stones && joints ? `<rect x="0" y="0" width="2000" height="3000" fill="url(#joints${step})" opacity=".35"/>` : ''}
      <rect x="${cx + shade * 100}" y="0" width="2000" height="3000" fill="url(#${hatch})" opacity="1"/>
      <rect x="${cx + shade * 100 + 2}" y="0" width="2000" height="3000" fill="url(#hx)" opacity=".35"/>
    </g>
    <path d="${d}" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
  </g>`;
}

const line = (x1, y1, x2, y2, w = 1, o = 1) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="${w}" stroke-opacity="${o}" fill="none" stroke-linecap="round"/>`;
const win = (cx, y, w = 7, h = 16, arch = false) => arch
  ? `<path d="M${cx - w / 2} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${y + w / 2} V${y + h} Z" fill="${INK}" fill-opacity=".78" stroke="${INK}" stroke-width="1"/>`
  : `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" fill="${INK}" fill-opacity=".78" stroke="${INK}" stroke-width="1"/>`;
const door = (cx, yb, w, h) => `<path d="M${cx - w / 2} ${yb} V${yb - h + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${yb - h + w / 2} V${yb} Z" fill="${INK}" fill-opacity=".82" stroke="${INK}" stroke-width="1.2"/>`;

// Chaînes d'angle (pierres alternées le long d'une arête verticale)
function quoins(x, y1, y2, dir, size = 12, step = 14) {
  let s = '';
  for (let y = y1, i = 0; y < y2 - 2; y += step, i++) {
    const w = i % 2 ? size * 0.6 : size;
    s += `<rect x="${dir > 0 ? x : x - w}" y="${y}" width="${w}" height="${step}" fill="none" stroke="${INK}" stroke-width=".8" stroke-opacity=".7"/>`;
  }
  return s;
}

// Lanterne vitrée + coupole + paratonnerre : mêmes proportions pour tous
function lantern(cx, yBase, w, { h = 40, dome = 0.55, vane = true, panes = 4 } = {}) {
  const x = cx - w / 2;
  let s = '';
  // soubassement de la lanterne
  s += mass(rect(x - 3, yBase - 8, w + 6, 8), { cx, shade: (w / 2) * 0.35 / 100, stones: false, tone: 0.2 });
  // vitrage : montants
  const yg = yBase - 8 - h;
  s += `<rect x="${x}" y="${yg}" width="${w}" height="${h}" fill="${INK}" fill-opacity=".06" stroke="${INK}" stroke-width="1.5"/>`;
  for (let i = 1; i < panes; i++) s += line(x + (w * i) / panes, yg, x + (w * i) / panes, yg + h, 1.1, 0.9);
  s += line(x, yg + h * 0.5, x + w, yg + h * 0.5, 0.7, 0.6);
  // garde-corps autour de la lanterne
  s += line(x - 9, yBase - 8, x + w + 9, yBase - 8, 1.3);
  s += line(x - 9, yBase - 20, x + w + 9, yBase - 20, 1);
  for (let xi = x - 9; xi <= x + w + 9.1; xi += (w + 18) / 8) s += line(xi, yBase - 20, xi, yBase - 8, 0.8, 0.85);
  // coupole
  const dh = w * dome;
  const dd = `M${x - 4} ${yg} A${w / 2 + 4} ${dh} 0 0 1 ${x + w + 4} ${yg} Z`;
  s += mass(dd, { cx, shade: (w / 2) * 0.3 / 100, stones: false, tone: 0.16 });
  // boule, tige, girouette
  const yt = yg - dh;
  s += `<circle cx="${cx}" cy="${yt - 4}" r="3.2" fill="${INK}" fill-opacity=".25" stroke="${INK}" stroke-width="1.1"/>`;
  if (vane) {
    s += line(cx, yt - 7, cx, yt - 38, 1.3);
    s += line(cx - 9, yt - 26, cx + 9, yt - 26, 1.1);
    s += `<path d="M${cx} ${yt - 34} L${cx + 13} ${yt - 31} L${cx} ${yt - 28} Z" fill="${INK}" fill-opacity=".55" stroke="${INK}" stroke-width=".8"/>`;
  }
  return s;
}

// Rochers : masse irrégulière, contre-hachurée, sombre
function rock(d, cracks = []) {
  const id = `r${uid++}`;
  return `<g>
    <clipPath id="${id}"><path d="${d}"/></clipPath>
    <path d="${d}" fill="url(#vol)" fill-opacity="1"/>
    <path d="${d}" fill="${INK}" fill-opacity=".16"/>
    ${cracks.map((c) => `<path d="${c}" fill="none" stroke="${INK}" stroke-width="1.3" stroke-opacity=".8" stroke-linejoin="round"/>`).join('')}
    <g clip-path="url(#${id})"><rect x="-500" y="-500" width="3000" height="3000" fill="url(#h)" opacity=".9"/><rect x="-500" y="-500" width="3000" height="3000" fill="url(#hx)" opacity=".55"/></g>
    <path d="${d}" fill="none" stroke="${INK}" stroke-width="1.7" stroke-linejoin="round"/>
  </g>`;
}

// Mer d'origine des plans : quelques traits horizontaux
function sea(x1, x2, y) {
  let s = '';
  for (let i = 0; i < 4; i++) { const yy = y + i * 7; s += line(x1 + i * 18, yy, x2 - i * 18, yy, 0.8, 0.5 - i * 0.1); }
  return s;
}

// Habillage commun : définitions, filtre « crayon », axe et ligne de sol
function svg(id, [x0, y0, w, h], inner, { axis, ground }) {
  const steps = [9, 10, 11, 12, 14];
  const defs = `<defs>
    <linearGradient id="vol" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${INK}" stop-opacity=".07"/><stop offset=".35" stop-color="${INK}" stop-opacity=".1"/><stop offset=".7" stop-color="${INK}" stop-opacity=".24"/><stop offset="1" stop-color="${INK}" stop-opacity=".42"/></linearGradient>
    <pattern id="h" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(55)"><line x1="0" y1="0" x2="0" y2="3.6" stroke="${INK}" stroke-width=".95" stroke-opacity=".62"/></pattern>
    <pattern id="hx" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><line x1="0" y1="0" x2="0" y2="5" stroke="${INK}" stroke-width=".8" stroke-opacity=".5"/></pattern>
    ${steps.map((s) => `<pattern id="assises${s}" width="400" height="${s}" patternUnits="userSpaceOnUse"><line x1="0" y1="${s - 0.5}" x2="400" y2="${s - 0.5}" stroke="${INK}" stroke-width=".6" stroke-opacity=".7"/></pattern>
    <pattern id="joints${s}" width="${s * 2.4}" height="${s * 2}" patternUnits="userSpaceOnUse"><line x1="${s * 0.6}" y1="0" x2="${s * 0.6}" y2="${s}" stroke="${INK}" stroke-width=".55"/><line x1="${s * 1.8}" y1="${s}" x2="${s * 1.8}" y2="${s * 2}" stroke="${INK}" stroke-width=".55"/></pattern>`).join('')}
    <filter id="crayon" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="4" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="9" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.25" result="ga"/>
      <feComposite in="d" in2="ga" operator="in"/>
    </filter>
  </defs>`;
  const guides = `${line(axis, y0 + 6, axis, ground + 8, 0.6, 0.35).replace('fill="none"', 'fill="none" stroke-dasharray="10 4 2 4"')}
    ${line(x0 + 6, ground, x0 + w - 6, ground, 0.9, 0.6)}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" width="${w}" height="${h}" data-phare="${id}">
  ${defs}
  <g filter="url(#crayon)" stroke-linecap="round">
    ${guides}
    ${inner}
  </g>
</svg>`;
}

// ---------- Phares (coordonnées relevées sur les plans d'origine fournis) ----------
const PHARES = {};

// Eckmühl (1897) : tour octogonale effilée sur un soubassement carré à porte cintrée, contreforts
// pointus au pied, couronnement à mâchicoulis, chambre de veille, lanterne et coupole de cuivre.
PHARES['phare-eckmuhl'] = () => {
  const cx = 170; let s = '';
  // soubassement carré en bossage
  s += mass(rect(82, 842, 176, 123), { cx: cx - 100 * 0.34 + 88 * 0.35, step: 14 });
  s += mass(rect(76, 832, 188, 12), { cx: cx - 34 + 94 * 0.35, stones: false, tone: 0.18 });
  s += door(cx, 965, 34, 58);
  s += line(cx - 22, 907, cx + 22, 907, 1, 0.6);
  // gradins
  s += mass(trap(800, 832, 110, 230, 100, 240), { cx: cx - 34 + 70 * 0.35, step: 10, joints: false });
  s += line(104, 816, 236, 816, 1, 0.8);
  // fût
  s += mass(trap(330, 800, 137, 203, 120, 220), { cx: cx - 34 + 50 * 0.35, step: 11 });
  // pans de l'octogone
  s += line(cx - 14, 330, cx - 22, 800, 0.8, 0.55) + line(cx + 14, 330, cx + 22, 800, 0.8, 0.55);
  // contreforts pointus au pied du fût
  s += mass(pts([[118, 800], [131, 712], [144, 800]]), { cx: 131 - 34 + 13 * 0.35, stones: false, tone: 0.16 });
  s += mass(pts([[196, 800], [209, 712], [222, 800]]), { cx: 209 - 34 + 13 * 0.35, stones: false, tone: 0.16 });
  [336, 414, 492, 572, 652, 732].forEach((y) => { s += win(cx, y, 7, 18); });
  // mâchicoulis : consoles et arcs
  s += mass(trap(292, 330, 124, 216, 137, 203), { cx: cx - 34 + 46 * 0.35, stones: false, tone: 0.12 });
  for (let i = 0; i < 6; i++) { const x = 128 + i * 14.3; s += `<path d="M${x} 318 A7 7 0 0 1 ${x + 14} 318" fill="none" stroke="${INK}" stroke-width="1"/>` + win(x + 7, 318, 8, 9); }
  s += mass(rect(118, 262, 104, 30), { cx: cx - 34 + 52 * 0.35, step: 10, joints: false });
  // chambre de veille
  s += mass(rect(141, 226, 58, 36), { cx: cx - 34 + 29 * 0.35, step: 9, joints: false });
  s += win(cx, 236, 8, 16);
  s += lantern(cx, 226, 44, { h: 36 });
  return svg('phare-eckmuhl', [60, 60, 220, 925], s, { axis: cx, ground: 965 });
};

// Ar-Men (1881) : socle carré de maçonnerie sur la roche, petite tour d'escalier accolée,
// fût cylindrique légèrement conique, corniche et galerie, lanterne.
PHARES['phare-ar-men'] = () => {
  const cx = 200; let s = '';
  s += rock('M36 992 L52 972 L74 966 L92 950 L310 950 L328 962 L350 966 L368 992 Z', ['M92 950 L110 972 L100 992', 'M310 950 L296 974 L306 992', 'M200 950 L208 970 L196 992']);
  s += mass(rect(62, 828, 276, 122), { cx: cx - 34 + 138 * 0.35, step: 14 });
  s += mass(rect(56, 818, 288, 12), { cx: cx - 34 + 144 * 0.35, stones: false, tone: 0.18 });
  // tour d'escalier accolée (côté est)
  s += mass(rect(262, 728, 46, 92), { cx: 285 - 34 + 23 * 0.35, step: 11 });
  s += mass(rect(258, 720, 54, 9), { cx: 285 - 34 + 27 * 0.35, stones: false, tone: 0.18 });
  s += door(285, 818, 16, 30);
  // fût
  s += mass(trap(300, 820, 152, 248, 138, 262), { cx: cx - 34 + 60 * 0.35, step: 11 });
  s += door(cx, 818, 20, 34);
  [352, 432, 512, 592, 672, 752].forEach((y) => { s += win(cx, y, 8, 18); });
  // corniche + galerie
  s += mass(trap(286, 300, 136, 264, 150, 250), { cx: cx - 34 + 64 * 0.35, stones: false, tone: 0.2 });
  s += line(130, 286, 270, 286, 1.4) + line(130, 268, 270, 268, 1.1);
  for (let x = 130; x <= 270.1; x += 14) s += line(x, 268, x, 286, 0.8, 0.85);
  // chambre de veille
  s += mass(rect(166, 240, 68, 46), { cx: cx - 34 + 34 * 0.35, step: 9, joints: false });
  s += win(cx, 252, 9, 20);
  s += lantern(cx, 240, 50, { h: 40 });
  return svg('phare-ar-men', [40, 120, 330, 875], s, { axis: cx, ground: 948 });
};

// La Vieille (1887) : tour carrée en granit à chaînes d'angle, sur un gros rocher, palier et
// porte à mi-hauteur du rocher, couronnement à mâchicoulis et parapet, lanterne carrée et coupole.
PHARES['phare-vieille'] = () => {
  const cx = 200; let s = '';
  s += rock('M18 985 L34 952 L52 948 L66 912 L84 902 L92 866 L104 850 L106 806 L118 790 L118 712 L284 712 L286 758 L300 770 L304 812 L322 828 L326 868 L344 882 L352 916 L368 930 L384 985 Z',
    ['M118 790 L150 812 L142 860 L172 900 L160 985', 'M92 866 L122 880 L114 930', 'M286 758 L262 800 L276 846 L250 880 L262 985', 'M304 812 L320 850 L300 892', 'M66 912 L90 930 L80 985', 'M352 916 L330 940 L340 985', 'M200 760 L214 800 L198 840']);
  // soubassement (maçonnerie liée au rocher)
  s += mass(trap(640, 716, 124, 276, 116, 284), { cx: cx - 34 + 80 * 0.35, step: 12 });
  s += line(112, 640, 288, 640, 1.4);
  s += door(cx, 712, 18, 34);
  // fût carré
  s += mass(trap(232, 640, 140, 260, 132, 268), { cx: cx - 34 + 66 * 0.35, step: 11 });
  s += quoins(140, 232, 640, 1) + quoins(260, 232, 640, -1);
  [262, 330, 398, 466, 534, 598].forEach((y) => { s += win(cx, y, 9, 20); });
  // mâchicoulis
  s += mass(trap(198, 232, 126, 274, 140, 260), { cx: cx - 34 + 74 * 0.35, stones: false, tone: 0.12 });
  for (let i = 0; i < 7; i++) { const x = 130 + i * 20; s += `<path d="M${x} 228 L${x + 4} 205 M${x + 16} 205 L${x + 20} 228" stroke="${INK}" stroke-width="1" fill="none"/>` + win(x + 10, 214, 9, 12); }
  // parapet
  s += mass(rect(122, 176, 156, 24), { cx: cx - 34 + 78 * 0.35, step: 12, joints: false });
  // lanterne
  s += lantern(cx, 176, 46, { h: 34, dome: 0.5 });
  return svg('phare-vieille', [10, 80, 380, 910], s, { axis: cx, ground: 985 });
};

// La Jument (1911) : tour octogonale effilée sur un soubassement plein ancré dans la roche,
// fenêtres sur la face, couronnement en encorbellement, galerie, lanterne et coupole.
PHARES['phare-jument'] = () => {
  const cx = 200; let s = '';
  s += rock('M64 992 L80 972 L100 966 L114 948 L286 948 L300 964 L322 970 L338 992 Z', ['M114 948 L130 972 L120 992', 'M286 948 L272 970 L282 992', 'M200 948 L190 972 L204 992']);
  // soubassement
  s += mass(trap(800, 948, 126, 274, 118, 282), { cx: cx - 34 + 78 * 0.35, step: 14 });
  s += line(118, 800, 282, 800, 1.5);
  s += line(cx - 28, 800, cx - 34, 948, 0.8, 0.5) + line(cx + 28, 800, cx + 34, 948, 0.8, 0.5);
  // fût octogonal
  s += mass(trap(262, 800, 146, 254, 132, 268), { cx: cx - 34 + 60 * 0.35, step: 11 });
  s += line(cx - 22, 262, cx - 28, 800, 0.8, 0.55) + line(cx + 22, 262, cx + 28, 800, 0.8, 0.55);
  s += door(cx, 798, 18, 30);
  [292, 352, 412, 472, 532, 592, 652, 712].forEach((y) => { s += win(cx - 9, y, 6, 13) + win(cx + 9, y, 6, 13); });
  // encorbellement
  s += mass(trap(228, 262, 128, 272, 146, 254), { cx: cx - 34 + 72 * 0.35, stones: false, tone: 0.12 });
  for (let i = 0; i < 8; i++) s += line(134 + i * 19, 232, 136 + i * 19, 258, 0.9, 0.8);
  s += mass(rect(124, 212, 152, 18), { cx: cx - 34 + 76 * 0.35, stones: false, tone: 0.18 });
  // chambre de veille
  s += mass(rect(160, 166, 80, 46), { cx: cx - 34 + 40 * 0.35, step: 9, joints: false });
  s += win(cx, 178, 10, 22);
  s += lantern(cx, 166, 58, { h: 42 });
  return svg('phare-jument', [60, 40, 280, 955], s, { axis: cx, ground: 946 });
};

// Tévennec (1875) : maison-phare sur son îlot ; logis à toit en croupe et cheminée,
// tour carrée accolée côté ouest portant la lanterne. Rien d'ajouté après coup.
PHARES['phare-tevennec'] = () => {
  const cx = 125; let s = '';
  s += rock('M0 760 L14 732 L36 724 L48 690 L72 676 L84 648 L112 636 L130 614 L370 614 L378 640 L398 650 L404 684 L420 700 L420 760 Z',
    ['M84 648 L120 668 L108 706 L140 738 L132 760', 'M130 614 L176 640 L168 690', 'M378 640 L350 668 L362 712 L336 760', 'M48 690 L70 712 L58 760', 'M250 614 L262 650 L240 690 L258 760', 'M404 684 L384 706 L396 760']);
  // terrasse
  s += mass(rect(52, 594, 318, 20), { cx: 211 - 34 + 159 * 0.35, step: 10 });
  // logis
  s += mass(rect(158, 468, 200, 126), { cx: 258 - 34 + 100 * 0.35, step: 11 });
  s += quoins(158, 468, 594, 1, 10, 12) + quoins(358, 468, 594, -1, 10, 12);
  s += line(150, 466, 366, 466, 1.6);
  s += mass(pts([[150, 466], [366, 466], [334, 418], [182, 418]]), { cx: 258 - 34 + 108 * 0.35, step: 6, joints: false, tone: 0.16 });
  s += mass(rect(318, 392, 20, 32), { cx: 328 - 34 + 10 * 0.35, step: 8, joints: false });
  s += mass(rect(314, 386, 28, 7), { cx: 328 - 34 + 14 * 0.35, stones: false, tone: 0.2 });
  s += door(258, 594, 24, 50) + line(240, 534, 276, 534, 0.9, 0.7);
  s += win(200, 504, 16, 38) + win(316, 504, 16, 38);
  // tour carrée accolée
  s += mass(rect(92, 330, 66, 264), { cx: cx - 34 + 33 * 0.35, step: 11 });
  s += quoins(92, 330, 594, 1, 10, 12) + quoins(158, 330, 466, -1, 10, 12);
  s += win(cx, 372, 10, 22) + win(cx, 452, 10, 22) + win(cx, 532, 10, 22);
  s += mass(rect(86, 318, 78, 13), { cx: cx - 34 + 39 * 0.35, stones: false, tone: 0.2 });
  s += line(84, 318, 166, 318, 1.3) + line(84, 304, 166, 304, 1);
  for (let x = 84; x <= 166.1; x += 10.25) s += line(x, 304, x, 318, 0.8, 0.85);
  s += lantern(cx, 318, 40, { h: 36 });
  return svg('phare-tevennec', [0, 200, 420, 570], s, { axis: cx, ground: 612 });
};

for (const [id, f] of Object.entries(PHARES)) {
  uid = 0;
  fs.writeFileSync(path.join(OUT, `${id}.svg`), f());
}
console.log('plans :', Object.keys(PHARES).join(', '));
