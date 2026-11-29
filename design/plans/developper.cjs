// « Développement » des plans en tirages anciens : rendu du SVG sur fond transparent, puis
// contraste en courbe, grain argentique, douceur d'optique et virage sépia (ImageMagick).
// Usage : node design/plans/developper.cjs  → design/plans/phares/<id>.webp (fond transparent)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const DIR = path.join(__dirname, 'phares');
(async () => {
  const b = await chromium.launch();
  for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.svg'))) {
    const svg = fs.readFileSync(path.join(DIR, f), 'utf8');
    const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const H = 1400, W = Math.round((H * +w) / +h);
    const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.setContent(`<body style="margin:0;background:transparent">${svg.replace(/width="[\d.]+" height="[\d.]+"/, `width="${W}" height="${H}"`)}</body>`);
    await p.waitForTimeout(400);
    const raw = path.join(DIR, f.replace('.svg', '.raw.png'));
    await p.screenshot({ path: raw, omitBackground: true });
    await p.close();
    const out = path.join(DIR, f.replace('.svg', '.webp'));
    execFileSync('convert', [raw,
      '(', '+clone', '-alpha', 'extract', ')',                 // masque du phare
      '(', '-clone', '0', '-alpha', 'off',
        '-colorspace', 'Gray', '-sigmoidal-contrast', '4x50%',   // tonalités d'un tirage
        '-attenuate', '0.5', '+noise', 'Gaussian',                // grain argentique
        '-blur', '0x0.5',                                          // douceur d'optique
        '+level-colors', '#21170e,#f4e6c8',                        // virage sépia
      ')',
      '-delete', '0', '-swap', '0,1', '-compose', 'CopyOpacity', '-composite',
      '-quality', '84', out]);
    fs.unlinkSync(raw);
    console.log('tirage :', path.basename(out), `${W}×${H}`);
  }
  await b.close();
})();
