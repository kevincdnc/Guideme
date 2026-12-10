// Page « Partage » du kit Figma (import html.to.design, largeur 1600) : images de partage dans tous les formats,
// accueil (carte du Finistère en polaroïd) et fiche (photo du lieu en polaroïd). Calques éditables + export JPG/PNG.
const fs = require('fs'); const path = require('path');
const REPO = '/home/user/guideme'; const PUB = path.join(REPO, 'public', 'design-system'); const AS = path.join(PUB, 'partage');
fs.mkdirSync(AS, { recursive: true });
for (const [s, d] of [['public/photos/pointe-du-raz-2.webp', 'pointe-du-raz.webp'], ['public/photos/phare-vieille.webp', 'phare-vieille.webp'], ['public/welcome/coche.svg', 'tampon-visite.svg'], ['public/territoires/leon.svg', 'leon.svg'], ['public/territoires/cornouaille.svg', 'cornouaille.svg']]) fs.copyFileSync(path.join(REPO, s), path.join(AS, d));
const LOGO = fs.readFileSync(path.join(REPO, 'design/figma/svg/marque/logo-guideme.svg'), 'utf8').replace(/class="[^"]*"\s*/g, '');
let lid = 0; const logo = (w) => { lid++; return LOGO.replace(/currentColor/g, '#ffffff').replace(/width="148" height="28"/, `width="${w}" height="${Math.round(w * 56 / 296)}"`).replace(/id="gmb-back"/g, `id="gmb-b${lid}"`).replace(/url\(#gmb-back\)/g, `url(#gmb-b${lid})`); };
const N = JSON.parse(fs.readFileSync(path.join(REPO, 'src/data/placesIndex.json'), 'utf8')).filter((p) => p.available !== false).length;
const C = { y: '#ffb900', ink: '#111111', mute: 'rgba(255,255,255,.62)', paper: '#fbfaf6' };
const MAP = 'partage/carte-finistere.jpg';
const PLACES = {
  raz: { img: 'partage/pointe-du-raz.webp', name: 'Pointe du Raz', chip: 'Grand Site de France', where: 'Plogoff · Cap Sizun', credit: 'Photo GuideMe.bzh' },
  vieille: { img: 'partage/phare-vieille.webp', name: 'Phare de la Vieille', chip: 'Phare', where: 'Plogoff · Raz de Sein', credit: 'Photo GuideMe.bzh' },
};
// ---------- calques ----------
const A = (x, y, st = '') => `position:absolute;left:${x}px;top:${y}px;${st}`;
const bg = (w, h) => `<div data-layer="Fond" style="${A(0, 0, `width:${w}px;height:${h}px;background:${C.ink}`)}"></div>
<div data-layer="Halo jaune" style="${A(-w * 0.25, -h * 0.35, `width:${w * 0.95}px;height:${h * 1.1}px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,185,0,.16),rgba(255,185,0,0))`)}"></div>
<div data-layer="Halo bas" style="${A(w * 0.45, h * 0.55, `width:${w * 0.8}px;height:${h * 0.8}px;border-radius:50%;background:radial-gradient(closest-side,rgba(127,185,240,.10),rgba(127,185,240,0))`)}"></div>`;
const title = (fs_, x, y, w) => `<div data-layer="Titre" style="${A(x, y, `width:${w}px;font:800 ${fs_}px/1.08 Rubik,sans-serif;letter-spacing:-.02em;color:#fff`)}">À la conquête<br><span style="display:inline-block;margin-top:${fs_ * 0.14}px;background:${C.y};color:${C.ink};padding:0 ${fs_ * 0.28}px ${fs_ * 0.1}px;border-radius:${fs_ * 0.2}px;transform:rotate(-1.5deg);box-shadow:${fs_ * 0.08}px ${fs_ * 0.08}px 0 #fff">du Finistère&nbsp;!</span></div>`;
const text = (layer, t, x, y, w, size, color = C.mute, weight = 500, extra = '') => `<div data-layer="${layer}" style="${A(x, y, `width:${w}px;font:${weight} ${size}px/1.35 Inter,sans-serif;color:${color};${extra}`)}">${t}</div>`;
const url = (x, y, size) => `<div data-layer="Adresse" style="${A(x, y, `display:flex;align-items:center;gap:${size * 0.5}px;font:700 ${size}px/1 Inter,sans-serif;color:#fff`)}"><span style="width:${size * 0.5}px;height:${size * 0.5}px;border-radius:50%;background:${C.y}"></span>guideme.bzh</div>`;
const chip = (t, x, y, size) => `<div data-layer="Étiquette" style="${A(x, y, `height:${size * 2.1}px;padding:0 ${size * 0.9}px;display:flex;align-items:center;border-radius:999px;background:${C.y};color:${C.ink};font:700 ${size}px/1 Inter,sans-serif`)}">${t}</div>`;
const seal = (x, y, d, rot = -12) => `<div data-layer="Macaron ${N} pépites" style="${A(x, y, `width:${d}px;height:${d}px;border-radius:50%;background:${C.y};color:${C.ink};transform:rotate(${rot}deg);box-shadow:0 ${d * 0.08}px ${d * 0.2}px rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;justify-content:center`)}"><div style="position:absolute;inset:${d * 0.05}px;border:${Math.max(2, d * 0.02)}px dashed ${C.ink};border-radius:50%;opacity:.8"></div><span style="font:${d * 0.34}px/1 'Mochiy Pop One',sans-serif">${N}</span><span style="font:800 ${d * 0.13}px/1.1 Rubik,sans-serif;margin-top:${d * 0.02}px">pépites</span></div>`;
// polaroïd : image w×h, légende manuscrite ou en capitales
const polaroid = ({ x, y, w, h, rot = -3, img, pos = 'center', cap, capSize, hand = false, tape = true, stamp = false, credit }) => {
  const p = Math.round(w * 0.04); const ch = Math.round(capSize * 2.6);
  return `<div data-layer="Polaroïd" style="${A(x, y, `width:${w + 2 * p}px;height:${h + p + ch}px;background:${C.paper};border-radius:${p * 0.3}px;transform:rotate(${rot}deg);box-shadow:0 ${w * 0.05}px ${w * 0.12}px rgba(0,0,0,.55),0 2px 0 rgba(0,0,0,.2)`)}">
<div data-layer="Image" style="${A(p, p, `width:${w}px;height:${h}px;background:#bfe0fd url(${img}) ${pos}/cover;border-radius:2px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)`)}"></div>
${credit ? `<div data-layer="Crédit photo" style="${A(p, p + h - capSize * 1.6, `width:${w - p}px;text-align:right;font:500 ${capSize * 0.55}px/1 Inter,sans-serif;color:rgba(255,255,255,.85);text-shadow:0 1px 2px rgba(0,0,0,.6)`)}">${credit}</div>` : ''}
<div data-layer="Légende" style="${A(p + capSize * 0.2, p + h + (ch - capSize * 1.2) / 2, `width:${w}px;white-space:nowrap;color:${C.ink};${hand ? `font:${capSize * 1.15}px/1.1 'Mochiy Pop One',sans-serif` : `font:700 ${capSize}px/1.2 Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase`}`)}">${cap}</div>
${tape ? `<div data-layer="Scotch" style="${A(w * 0.5 + p - w * 0.12, -capSize * 0.9, `width:${w * 0.24}px;height:${capSize * 1.9}px;background:rgba(255,224,130,.72);transform:rotate(-4deg);box-shadow:0 1px 2px rgba(0,0,0,.15)`)}"></div>` : ''}
${stamp ? `<img data-layer="Tampon Visité" src="partage/tampon-visite.svg" alt="" style="${A(w * 0.68, h * 0.66, `width:${w * 0.42}px;transform:rotate(-10deg)`)}">` : ''}
</div>`;
};
const frame = (label, w, h, inner, file) => ({ label, w, h, file, html: `<div class="frame" data-frame="${label}" data-file="${file}" style="width:${w}px;height:${h}px;font-family:Inter">${bg(w, h)}${inner}</div>` });
// ---------- accueil ----------
const SUBT = `<b style="color:#fff">${N} pépites</b> à explorer,<br>des légendes à dévoiler.`;
const home = {
  og: frame('Accueil · 1200 × 630', 1200, 630, polaroid({ x: 56, y: 42, w: 500, h: 455, rot: -3, img: MAP, cap: 'Penn-ar-Bed · Finistère', capSize: 17 }) + seal(470, 400, 150) + `<div style="${A(680, 92)}">${logo(220)}</div>` + title(58, 680, 168, 500) + text('Sous-titre', SUBT, 680, 352, 470, 24) + url(680, 470, 22), 'accueil-1200x630'),
  sq: frame('Accueil · carré 1200 × 1200', 1200, 1200, `<div style="${A(80, 72)}">${logo(260)}</div>` + url(900, 84, 24) + polaroid({ x: 190, y: 165, w: 720, h: 650, rot: -2.5, img: MAP, cap: 'Penn-ar-Bed · Finistère', capSize: 22 }) + seal(860, 690, 200) + title(72, 80, 965, 1040), 'accueil-1200x1200'),
  p45: frame('Accueil · portrait 1080 × 1350 (Instagram)', 1080, 1350, `<div style="${A(80, 80)}">${logo(260)}</div>` + title(76, 80, 170, 920) + polaroid({ x: 110, y: 430, w: 790, h: 720, rot: -2.5, img: MAP, cap: 'Penn-ar-Bed · Finistère', capSize: 22 }) + seal(790, 1040, 200) + url(80, 1265, 26), 'accueil-1080x1350'),
  story: frame('Accueil · story 1080 × 1920', 1080, 1920, `<div style="${A(80, 150)}">${logo(300)}</div>` + title(88, 80, 270, 920) + text('Sous-titre', SUBT, 80, 530, 900, 38) + polaroid({ x: 90, y: 760, w: 820, h: 750, rot: -2.5, img: MAP, cap: 'Penn-ar-Bed · Finistère', capSize: 24 }) + seal(790, 1440, 220) + url(80, 1770, 32), 'accueil-1080x1920'),
  pin: frame('Accueil · Pinterest 1000 × 1500', 1000, 1500, `<div style="${A(72, 80)}">${logo(260)}</div>` + title(72, 72, 170, 860) + text('Sous-titre', SUBT, 72, 400, 820, 30) + polaroid({ x: 90, y: 560, w: 740, h: 680, rot: -2.5, img: MAP, cap: 'Penn-ar-Bed · Finistère', capSize: 22 }) + seal(720, 1170, 190) + url(72, 1410, 26), 'accueil-1000x1500'),
};
// ---------- fiche (gabarit : photo principale, type, nom, commune) ----------
const grp = (h) => h.replace(/position:absolute;left:0px;top:0px;/, 'position:relative;');
const fiche = (k) => { const P = PLACES[k];
  const name = (size, x, y, w) => `<div data-layer="Nom du lieu" style="${A(x, y, `width:${w}px;font:800 ${size}px/1.05 Rubik,sans-serif;letter-spacing:-.02em;color:#fff`)}">${P.name}</div>`;
  return {
  og: frame(`Fiche · ${P.name} · 1200 × 630`, 1200, 630, polaroid({ x: 52, y: 60, w: 560, h: 420, rot: -3, img: P.img, cap: P.name, capSize: 18, hand: true, credit: P.credit }) + `<div style="${A(700, 92)}">${logo(200)}</div>` + `<div data-layer="Texte" style="${A(700, 0, 'width:460px;height:630px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:18px')}">${grp(chip(P.chip, 0, 0, 18))}${grp(name(62, 0, 0, 460))}${grp(text('Commune', P.where, 0, 0, 460, 24))}</div>` + url(700, 520, 22), `fiche-${k}-1200x630`),
  sq: frame(`Fiche · ${P.name} · carré 1200 × 1200`, 1200, 1200, `<div style="${A(80, 72)}">${logo(240)}</div>` + url(900, 82, 24) + polaroid({ x: 130, y: 180, w: 860, h: 645, rot: -2.5, img: P.img, cap: P.name, capSize: 26, hand: true, credit: P.credit }) + chip(P.chip, 80, 960, 22) + name(78, 80, 1030, 1040) + text('Commune', P.where, 80, 1125, 900, 28), `fiche-${k}-1200x1200`),
  story: frame(`Fiche · ${P.name} · story 1080 × 1920`, 1080, 1920, `<div style="${A(80, 150)}">${logo(280)}</div>` + chip(P.chip, 80, 300, 30) + name(104, 80, 390, 920) + text('Commune', P.where, 80, 520, 900, 40) + polaroid({ x: 90, y: 790, w: 820, h: 820, rot: -2.5, img: P.img, cap: P.name, capSize: 30, hand: true, credit: P.credit }) + url(80, 1780, 32), `fiche-${k}-1080x1920`),
  }; };
const fr = { raz: fiche('raz'), vieille: fiche('vieille') };
const fig = (f, scale = 1) => `<figure class="fr"><figcaption>${f.label} <span><a href="partage/${f.file}.jpg">JPG</a> · <a href="partage/${f.file}.png">PNG</a></span></figcaption>${f.html}</figure>`;
const sec = (t, note, body) => `<section class="ds-sec"><h2>${t}</h2>${note ? `<p class="ds-note">${note}</p>` : ''}<div class="row">${body}</div></section>`;
const page = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=1600"><meta name="robots" content="noindex"><title>GuideMe · partage</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Rubik:wght@400;500;600;700;800&family=Mochiy+Pop+One&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;background:#ecebe6;color:#111;font:14px/1.45 Inter,system-ui,sans-serif}
.ds{width:1600px;margin:0 auto;padding:56px 64px 96px}.ds-top h1{margin:0;font:700 44px/1.05 Rubik,sans-serif;letter-spacing:-.02em}.ds-top p{margin:8px 0 0;color:#555;font-size:16px;max-width:1000px}
.ds-nav{display:flex;gap:8px;margin-top:20px}.ds-nav a{padding:9px 14px;border-radius:8px;background:#fff;color:#111;text-decoration:none;font-weight:600;border:1px solid rgba(0,0,0,.1)}.ds-nav a.on{background:#111;color:#fff}
.ds-sec{margin-top:64px}.ds-sec>h2{margin:0 0 10px;font:700 26px/1.1 Rubik,sans-serif}.ds-note{margin:0 0 20px;color:#555;font-size:14px;max-width:1100px}
.row{display:flex;flex-wrap:wrap;gap:40px;align-items:flex-start}.fr{margin:0}.fr figcaption{display:flex;justify-content:space-between;gap:12px;margin:0 0 10px;font:600 14px Inter,sans-serif}.fr figcaption span{color:#888;font-weight:500}.fr figcaption a{color:#888}
.frame{position:relative;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,.12)}
table{border-collapse:collapse;font-size:14px;background:#fff;border-radius:8px;overflow:hidden}td,th{padding:10px 14px;border-bottom:1px solid #eee;text-align:left;vertical-align:top}th{background:#111;color:#fff}
</style></head><body><div class="ds">
<header class="ds-top"><h1>Images de partage</h1><p>Ce qui s'affiche quand on partage un lien guideme.bzh (WhatsApp, iMessage, Messenger, LinkedIn, X, Slack…) ou qu'on publie sur les réseaux. Fond noir, le Finistère en polaroïd pour l'accueil, la photo du lieu en polaroïd pour les fiches. Tous les éléments sont des calques éditables (logo, textes, polaroïd, macaron) ; chaque format a son export JPG et PNG.</p>
<nav class="ds-nav"><a href="index.html">Mode d'emploi</a><a href="fondations.html">Fondations</a><a href="web.html">Composants web</a><a href="mobile.html">Composants mobile</a><a href="ecrans.html">Écrans</a><a href="partage.html" class="on">Partage</a><a href="icones.html">Icônes</a></nav></header>
${sec('Formats', '', `<table><tr><th>Format</th><th>Taille</th><th>Utilisé par</th><th>À savoir</th></tr>
<tr><td><b>Paysage (Open Graph)</b></td><td>1200 × 630 (1,91:1)</td><td>WhatsApp, iMessage, Messenger, Facebook, LinkedIn, X, Slack, Discord, Telegram, Google Chat</td><td>Image principale déclarée dans la page (<code>og:image</code>). Affichée en grand. JPG de moins de 300 ko, sinon WhatsApp peut l'ignorer. X recadre en 2:1 (15 px en haut et en bas) : rien d'important au bord.</td></tr>
<tr><td><b>Carré</b></td><td>1200 × 1200 (1:1)</td><td>Vignette quand l'appli n'affiche pas la grande carte (WhatsApp sur certains écrans, X petite carte, SMS), publications Instagram et Facebook</td><td>Déclarée en seconde image dans la page. Le carré recadré au centre de l'image paysage doit aussi rester lisible.</td></tr>
<tr><td><b>Portrait 4:5</b></td><td>1080 × 1350</td><td>Publication Instagram, Facebook, LinkedIn (le plus grand format dans le fil)</td><td>À publier à la main.</td></tr>
<tr><td><b>Story</b></td><td>1080 × 1920 (9:16)</td><td>Stories Instagram et Facebook, statut WhatsApp, TikTok</td><td>Garder 250 px libres en haut et en bas (barres de l'appli).</td></tr>
<tr><td><b>Pinterest</b></td><td>1000 × 1500 (2:3)</td><td>Épingles Pinterest</td><td>À publier à la main.</td></tr></table>`)}
${sec('Accueil · paysage et carré', 'Déclarées sur guideme.bzh : la paysage en premier, la carrée en second.', fig(home.og) + fig(home.sq))}
${sec('Accueil · réseaux sociaux', '', fig(home.p45) + fig(home.story) + fig(home.pin))}
${sec('Fiche · gabarit', 'Une image par fiche, générée automatiquement à la mise en ligne : photo principale du lieu (crédit en bas à droite), type ou label, nom, commune. Exemple : Pointe du Raz.', fig(fr.raz.og) + fig(fr.raz.sq))}
${sec('Fiche · autres exemples', '', fig(fr.vieille.og) + fig(fr.raz.story))}
</div></body></html>`;
fs.writeFileSync(path.join(PUB, 'partage.html'), page);
fs.writeFileSync(path.join(__dirname, 'frames.json'), JSON.stringify([...Object.values(home), ...Object.values(fr.raz), ...Object.values(fr.vieille)].map((f) => ({ file: f.file, w: f.w, h: f.h }))));
console.log('partage.html', Math.round(page.length / 1024), 'ko');
