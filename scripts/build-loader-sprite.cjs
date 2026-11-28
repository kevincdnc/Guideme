// Pré-rendu de l'animation du phare (écran de chargement) en planche d'images :
// l'animation est ensuite jouée par la carte graphique (transform + steps), donc fluide même pendant le chargement.
//   npx vite preview --port 4173 &  puis  node scripts/build-loader-sprite.cjs
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const OUT = process.argv[2] || '/tmp/spr';
const FRAMES = 50, DUR = 2000;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2 });
  await p.goto('http://localhost:4173/Guideme/'); await p.waitForTimeout(600);
  const box = await p.evaluate(() => {
    const el = document.querySelector('.brand-loader-logo');
    document.querySelector('.brand-loader').style.animation = 'none';
    el.style.animation = 'none'; el.style.opacity = 1;
    el.classList.add('is-spinning');
    document.getAnimations().forEach((a) => a.pause());
    const r = el.querySelector('svg').getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  });
  const pad = { x: 30, y: 26 };
  const clip = { x: box.x - pad.x, y: box.y - pad.y, width: box.w + pad.x * 2, height: box.h + pad.y * 2 };
  for (let i = 0; i < FRAMES; i++) {
    const t = (i / (FRAMES - 1)) * DUR;
    await p.evaluate((t) => document.querySelector('.brand-loader-logo').getAnimations({ subtree: true }).forEach((a) => { a.currentTime = t; }), t);
    await p.screenshot({ path: path.join(OUT, `f${String(i).padStart(2, '0')}.png`), clip });
  }
  fs.writeFileSync(path.join(OUT, 'meta.json'), JSON.stringify({ clip, box, pad, FRAMES }));
  await b.close(); console.log(clip);
})();
