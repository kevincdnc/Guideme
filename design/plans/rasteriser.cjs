// Passes tone / class / line des plans → PNG haute définition (entrée de graver.py)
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
    await p.close();
  }
  await b.close();
})();
