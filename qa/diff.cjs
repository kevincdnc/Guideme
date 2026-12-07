// Compare deux relevés de qa/snap.cjs : éléments apparus / disparus, boîtes déplacées, styles changés.
//   node qa/diff.cjs qa/out/avant qa/out/apres [--tol=1]
const fs = require('fs');
const path = require('path');
const [A, B] = process.argv.slice(2).filter((x) => !x.startsWith('--')).map((x) => path.resolve(x));
const TOL = Number((process.argv.find((x) => x.startsWith('--tol=')) || '--tol=1').slice(6));

// Les chemins contiennent l'index de l'enfant : on les simplifie pour suivre un élément même si un voisin invisible bouge.
const norm = (k) => k.replace(/\[\d+\]/g, '');
const index = (list) => {
  const m = new Map();
  for (const e of list) { const k = norm(e.key); const arr = m.get(k) || []; arr.push(e); m.set(k, arr); }
  return m;
};

let total = 0;
for (const f of fs.readdirSync(A).filter((x) => x.endsWith('.json') && x !== 'report.json').sort()) {
  const fb = path.join(B, f);
  if (!fs.existsSync(fb)) { console.log(`✗ ${f} : absent dans ${B}`); total++; continue; }
  const ma = index(JSON.parse(fs.readFileSync(path.join(A, f))));
  const mb = index(JSON.parse(fs.readFileSync(fb)));
  const lines = [];
  for (const [k, la] of ma) {
    const lb = mb.get(k) || [];
    if (la.length !== lb.length) lines.push(`  nombre ${la.length} → ${lb.length} : ${k.slice(-110)}`);
    la.slice(0, lb.length).forEach((ea, i) => {
      const eb = lb[i];
      if (ea.box.some((v, j) => Math.abs(v - eb.box[j]) > TOL)) lines.push(`  boîte ${ea.box} → ${eb.box} : ${k.slice(-90)}`);
      for (const p of Object.keys(ea.s)) if (ea.s[p] !== eb.s[p]) lines.push(`  ${p} « ${ea.s[p]} » → « ${eb.s[p]} » : ${k.slice(-80)}`);
      if (ea.t !== eb.t) lines.push(`  texte « ${ea.t} » → « ${eb.t} » : ${k.slice(-80)}`);
    });
  }
  for (const [k, lb] of mb) if (!ma.has(k)) lines.push(`  nouveau ×${lb.length} : ${k.slice(-110)}`);
  total += lines.length;
  console.log(`${lines.length ? '✗' : '✓'} ${f.replace('.json', '')}${lines.length ? ` : ${lines.length} différence(s)` : ''}`);
  for (const l of lines.slice(0, 25)) console.log(l);
  if (lines.length > 25) console.log(`  … et ${lines.length - 25} autres`);
}
console.log(total ? `\n${total} différence(s) au total` : '\nAucune différence : rendu identique.');
process.exit(total ? 1 : 0);
