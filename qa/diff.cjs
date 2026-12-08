// Compare deux relevés de qa/snap.cjs, en deux passes :
//  1. styles : éléments apparus / disparus, boîtes déplacées, styles calculés changés (y compris ::before / ::after) ;
//  2. pixels : chaque capture comparée au pixel près (la carte comprise) ; les écarts sont surlignés en rouge
//     dans <apres>/_diff/<écran>.png.
//   node qa/diff.cjs qa/out/avant qa/out/apres [--tol=1] [--px=0]
//   node qa/diff.cjs qa/out/avant1,qa/out/avant2 qa/out/apres
//   Plusieurs références (séparées par une virgule) : la carte et quelques animations ne sont pas parfaitement
//   reproductibles d'une passe à l'autre ; un écart n'est signalé que s'il diffère de TOUTES les références.
//   --tol : écart toléré sur les boîtes (px) ; --px : nombre de pixels différents toléré par capture
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const [A0, B0] = process.argv.slice(2).filter((x) => !x.startsWith('--'));
const REFS = A0.split(',').map((x) => path.resolve(x));
const A = REFS[0]; const B = path.resolve(B0);
const arg = (k, d) => Number((process.argv.find((x) => x.startsWith(`--${k}=`)) || `--${k}=${d}`).split('=')[1]);
const TOL = arg('tol', 1);
const PX = arg('px', 0);

// Les chemins contiennent l'index de l'enfant : on les simplifie pour suivre un élément même si un voisin invisible bouge.
const norm = (k) => k.replace(/\[\d+\]/g, '');
const index = (list) => {
  const m = new Map();
  for (const e of list) { const k = norm(e.key); const arr = m.get(k) || []; arr.push(e); m.set(k, arr); }
  return m;
};
const styleDiff = (a = {}, b = {}, k, what, add) => {
  for (const p of new Set([...Object.keys(a), ...Object.keys(b)])) if (a[p] !== b[p]) add(`${what}${p}|${k}`, `  ${what}${p} « ${a[p]} » → « ${b[p]} » : ${k.slice(-80)}`);
};
// écarts entre une référence et le relevé à vérifier : identifiant stable → ligne lisible
function compare(fa, fb) {
  const ma = index(JSON.parse(fs.readFileSync(fa)));
  const mb = index(JSON.parse(fs.readFileSync(fb)));
  const out = new Map(); const add = (id, line) => { if (!out.has(id)) out.set(id, line); };
  for (const [k, la] of ma) {
    const lb = mb.get(k) || [];
    if (la.length !== lb.length) add(`n|${k}|${lb.length}`, `  nombre ${la.length} → ${lb.length} : ${k.slice(-110)}`);
    la.slice(0, lb.length).forEach((ea, i) => {
      const eb = lb[i]; const kk = `${k}#${i}`;
      if (ea.box.some((v, j) => Math.abs(v - eb.box[j]) > TOL)) add(`b|${kk}|${eb.box}`, `  boîte ${ea.box} → ${eb.box} : ${k.slice(-90)}`);
      styleDiff(ea.s, eb.s, kk, '', (id, l) => add(id + '|' + l.split(' → ')[1], l));
      if (ea.before || eb.before) styleDiff(ea.before, eb.before, kk, '::before ', (id, l) => add(id + '|' + l.split(' → ')[1], l));
      if (ea.after || eb.after) styleDiff(ea.after, eb.after, kk, '::after ', (id, l) => add(id + '|' + l.split(' → ')[1], l));
      if (ea.t !== eb.t) add(`t|${kk}|${eb.t}`, `  texte « ${ea.t} » → « ${eb.t} » : ${k.slice(-80)}`);
    });
  }
  for (const [k, lb] of mb) if (!ma.has(k)) add(`new|${k}`, `  nouveau ×${lb.length} : ${k.slice(-110)}`);
  return out;
}

function styles() {
  let total = 0;
  for (const f of fs.readdirSync(A).filter((x) => x.endsWith('.json') && x !== 'report.json').sort()) {
    const fb = path.join(B, f);
    if (!fs.existsSync(fb)) { console.log(`✗ ${f} : absent dans ${B}`); total++; continue; }
    // l'identifiant inclut la valeur obtenue : un écart ne compte que s'il est le même face à chaque référence
    const per = REFS.filter((r) => fs.existsSync(path.join(r, f))).map((r) => compare(path.join(r, f), fb));
    const lines = [...per[0]].filter(([id]) => per.every((m) => m.has(id))).map(([, l]) => l);
    total += lines.length;
    if (lines.length) {
      console.log(`✗ ${f.replace('.json', '')} : ${lines.length} différence(s)`);
      for (const l of lines.slice(0, 25)) console.log(l);
      if (lines.length > 25) console.log(`  … et ${lines.length - 25} autres`);
    }
  }
  return total;
}

// Décodage et comparaison dans Chromium (pas de dépendance d'image côté Node).
async function pixels() {
  const files = fs.readdirSync(A).filter((x) => x.endsWith('.png')).sort();
  const b = await chromium.launch();
  const q = await b.newPage();
  const out = path.join(B, '_diff');
  fs.rmSync(out, { recursive: true, force: true });
  let bad = 0;
  for (const f of files) {
    const fb = path.join(B, f);
    if (!fs.existsSync(fb)) { console.log(`✗ ${f} : capture absente`); bad++; continue; }
    const refs = REFS.map((r) => path.join(r, f)).filter((x) => fs.existsSync(x)).map((x) => fs.readFileSync(x));
    const db = fs.readFileSync(fb);
    if (refs.some((d) => d.equals(db))) continue;
    const r = await q.evaluate(async ([as, c]) => {
      const load = (s) => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = 'data:image/png;base64,' + s; });
      const ias = await Promise.all(as.map(load)); const ib = await load(c);
      const bad = ias.find((ia) => ia.width !== ib.width || ia.height !== ib.height);
      if (bad) return { size: `${bad.width}×${bad.height} → ${ib.width}×${ib.height}` };
      const cv = document.createElement('canvas'); cv.width = ib.width; cv.height = ib.height;
      const x = cv.getContext('2d', { willReadFrequently: true });
      const pas = ias.map((ia) => { x.drawImage(ia, 0, 0); return x.getImageData(0, 0, cv.width, cv.height); });
      x.drawImage(ib, 0, 0); const pb = x.getImageData(0, 0, cv.width, cv.height);
      let n = 0; let x0 = 1e9; let y0 = 1e9; let x1 = -1; let y1 = -1;
      const o = x.createImageData(cv.width, cv.height);
      for (let i = 0; i < pb.data.length; i += 4) {
        // pixel différent de toutes les références
        const diff = pas.every((pa) => Math.max(Math.abs(pa.data[i] - pb.data[i]), Math.abs(pa.data[i + 1] - pb.data[i + 1]), Math.abs(pa.data[i + 2] - pb.data[i + 2])) > 16);
        const g = (pb.data[i] + pb.data[i + 1] + pb.data[i + 2]) / 3;
        if (diff) {
          n++; const p = i / 4; const px = p % cv.width; const py = (p - px) / cv.width;
          x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py);
          o.data.set([255, 0, 0, 255], i);
        } else o.data.set([g, g, g, 90], i);
      }
      if (!n) return { n };
      x.putImageData(o, 0, 0);
      return { n, box: `${x0},${y0} → ${x1},${y1}`, png: cv.toDataURL('image/png').split(',')[1] };
    }, [refs.map((d) => d.toString('base64')), db.toString('base64')]);
    if (r.size) { console.log(`✗ ${f} : taille ${r.size}`); bad++; continue; }
    if (r.n > PX) {
      bad++;
      fs.mkdirSync(out, { recursive: true });
      fs.writeFileSync(path.join(out, f), Buffer.from(r.png, 'base64'));
      console.log(`✗ ${f.replace('.png', '')} : ${r.n} pixels différents (${r.box})`);
    }
  }
  await b.close();
  return [bad, files.length];
}

(async () => {
  console.log('— Styles et positions');
  const s = styles();
  console.log(s ? `${s} différence(s) de styles` : 'Aucune différence de styles.');
  console.log('\n— Pixels');
  const [p, n] = await pixels();
  console.log(p ? `${p} capture(s) différente(s) sur ${n} : voir ${path.relative(process.cwd(), path.join(B, '_diff'))}/` : `${n} captures identiques au pixel près.`);
  process.exit(s || p ? 1 : 0);
})();
