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
    // Crayon gris : les valeurs du dessin deviennent des hachures (traits de mine irréguliers en diagonale,
    // plus serrés dans les sombres), des contre-hachures dans les ombres profondes, et un léger estompage.
    const tmp = (n) => path.join(DIR, f.replace('.svg', `.${n}.png`));
    const trame = (n, angle, seed) => execFileSync('convert', ['-size', `${W}x${H}`, '-seed', String(seed), 'xc:gray50', '-attenuate', '1.5', '+noise', 'Gaussian',
      '-colorspace', 'Gray', '-motion-blur', `0x11+${angle}`, '-auto-level', '-level', '22%,78%', tmp(n)]);
    trame('s1', 58, 3); trame('s2', -32, 7);
    execFileSync('convert', [raw, '-alpha', 'extract', tmp('mask')]);
    execFileSync('convert', [raw, '-background', 'white', '-alpha', 'remove', '-colorspace', 'Gray', '-sigmoidal-contrast', '3x50%', tmp('gray')]);
    execFileSync('convert', [tmp('gray'), '-negate', tmp('dark')]);
    // hachures : encre = (sombre − trame) × 3
    execFileSync('convert', [tmp('dark'), '-evaluate', 'subtract', '12%', '(', tmp('s1'), '-evaluate', 'multiply', '0.8', ')', '-compose', 'Minus_Src', '-composite', '-evaluate', 'multiply', '2.3', tmp('h1')]);
    execFileSync('convert', [tmp('dark'), '-evaluate', 'subtract', '46%', '(', tmp('s2'), '-evaluate', 'multiply', '0.7', ')', '-compose', 'Minus_Src', '-composite', '-evaluate', 'multiply', '2.4', tmp('h2')]);
    execFileSync('convert', [tmp('h1'), tmp('h2'), '-compose', 'Lighten', '-composite', '-blur', '0x0.35', '-negate', tmp('hach')]);
    // estompage : le dessin d'origine, très éclairci, sous les hachures
    execFileSync('convert', [tmp('gray'), '-evaluate', 'multiply', '0.68', '-evaluate', 'add', '32%', tmp('estompe')]);
    execFileSync('convert', [tmp('estompe'), tmp('hach'), '-compose', 'Multiply', '-composite',
      '-attenuate', '0.18', '+noise', 'Gaussian', '+level-colors', '#262626,#f6f3ec',
      tmp('mask'), '-alpha', 'off', '-compose', 'CopyOpacity', '-composite', '-quality', '86', out]);
    ['s1', 's2', 'mask', 'gray', 'dark', 'h1', 'h2', 'hach', 'estompe'].forEach((n) => fs.unlinkSync(tmp(n)));
    fs.unlinkSync(raw);
    console.log('tirage :', path.basename(out), `${W}×${H}`);
  }
  await b.close();
})();
