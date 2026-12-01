// Passes tone / class / line des plans → PNG haute définition (entrée de dessiner.py).
// La passe line est aussi exportée en tracés (<id>.lines.json : polylignes en pixels, épaisseur, opacité)
// pour que chaque trait soit redessiné à la main par dessiner.py.
// Usage : node design/plans/rasteriser.cjs <dossier de sortie> [hauteur px]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, 'phares');
const OUT = process.argv[2]; const H = +(process.argv[3] || 2800);
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const f of fs.readdirSync(DIR).filter((x) => /\.(tone|class|line)\.svg$/.test(x))) {
    const svg = fs.readFileSync(path.join(DIR, f), 'utf8');
    const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const W = Math.round((H * +w) / +h);
    const p = await b.newPage({ viewport: { width: W, height: H } });
    const bg = f.includes('.class.') ? '#000' : '#fff';
    const crisp = f.includes('.class.') ? '<style>svg *{shape-rendering:crispEdges}</style>' : ''; // codes de surface : pas d'anticrénelage
    await p.setContent(`${crisp}<body style="margin:0;background:${bg}">${svg.replace(/width="[\d.]+" height="[\d.]+"/, `width="${W}" height="${H}"`)}</body>`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, f.replace('.svg', '.png')) });
    if (f.includes('.line.')) {
      const lines = await p.evaluate(() => {
        const out = [];
        for (const el of document.querySelectorAll('svg path, svg line, svg circle, svg rect, svg polyline')) {
          const cs = getComputedStyle(el);
          if (!cs.stroke || cs.stroke === 'none' || el.closest('defs, clipPath, pattern')) continue;
          const sw = parseFloat(cs.strokeWidth) || 1, op = parseFloat(cs.strokeOpacity || 1);
          if (op <= 0) continue;
          const m = el.getScreenCTM();
          const L = el.getTotalLength ? el.getTotalLength() : 0;
          if (!L) continue;
          const sx = Math.hypot(m.a, m.b);
          const n = Math.max(2, Math.ceil((L * sx) / 3));
          // découpe aux « M » : on suit la longueur et on coupe quand le point saute
          let cur = [], prev = null;
          for (let i = 0; i <= n; i++) {
            const pt = el.getPointAtLength((L * i) / n);
            const x = m.a * pt.x + m.c * pt.y + m.e, y = m.b * pt.x + m.d * pt.y + m.f;
            if (prev && Math.hypot(x - prev[0], y - prev[1]) > 8) { if (cur.length > 1) out.push({ p: cur, w: sw, o: op }); cur = []; }
            cur.push([+x.toFixed(1), +y.toFixed(1)]); prev = [x, y];
          }
          if (cur.length > 1) out.push({ p: cur, w: sw, o: op });
        }
        return out;
      });
      fs.writeFileSync(path.join(OUT, f.replace('.line.svg', '.lines.json')), JSON.stringify(lines));
    }
    await p.close();
  }
  await b.close();
})();
