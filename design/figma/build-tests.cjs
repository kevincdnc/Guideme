// Page « Tests » du kit Figma (import html.to.design, largeur 1600) : derniers essais à ajuster dans Figma.
// Connexion v3, motifs bretons (hermine / triskel), popup géoloc v2. Les popups sont des captures « figées »
// (styles calculés en ligne) produites par les scripts de maquette ; entrée : dossier passé en argument.
const fs = require('fs'); const path = require('path');
const SRC = process.argv[2]; const PUB = '/home/user/guideme/public/design-system';
const L = JSON.parse(fs.readFileSync(path.join(SRC, 'login.json'), 'utf8'));
const G = JSON.parse(fs.readFileSync(path.join(SRC, 'geo.json'), 'utf8'));
const card = (label, html, w) => `<figure class="fr" style="width:${w}px"><figcaption>${label}</figcaption><div class="frame" data-frame="${label}">${html}</div></figure>`;
const sec = (t, note, body) => `<section class="ds-sec"><h2>${t}</h2>${note ? `<p class="ds-note">${note}</p>` : ''}<div class="row">${body}</div></section>`;
const VN = { h: 'Hermines', t: 'Triskels', m: 'Mélange' };
const ST = { grille: '1 · Grille sobre', trait: '2 · Trait fin', accent: '3 · Points + accent jaune', trame: '4 · Trame dégradée' };
const page = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=1600"><meta name="robots" content="noindex"><title>GuideMe · tests</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Rubik:wght@400;500;600;700;800&family=Mochiy+Pop+One&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;background:#ecebe6;color:#111;font:14px/1.45 Inter,system-ui,sans-serif}
.ds{width:1600px;margin:0 auto;padding:56px 64px 96px}.ds-top h1{margin:0;font:700 44px/1.05 Rubik,sans-serif;letter-spacing:-.02em}.ds-top p{margin:8px 0 0;color:#555;font-size:16px;max-width:1000px}
.ds-nav{display:flex;gap:8px;margin-top:20px}.ds-nav a{padding:9px 14px;border-radius:8px;background:#fff;color:#111;text-decoration:none;font-weight:600;border:1px solid rgba(0,0,0,.1)}.ds-nav a.on{background:#111;color:#fff}
.ds-sec{margin-top:64px}.ds-sec>h2{margin:0 0 10px;font:700 26px/1.1 Rubik,sans-serif}.ds-note{margin:0 0 20px;color:#555;font-size:14px;max-width:1100px}
.row{display:flex;flex-wrap:wrap;gap:40px;align-items:flex-start}.fr{margin:0}.fr figcaption{font-weight:600;margin-bottom:10px;color:#333}
.sub{width:100%;font:700 18px Rubik,sans-serif;margin:8px 0 -16px}
.tile{display:block;width:420px;height:280px;border-radius:16px}</style></head><body><main class="ds">
<header class="ds-top"><h1>Tests en cours</h1><p>Derniers essais à ajuster directement dans Figma : popups de connexion, motifs bretons (tes SVG hermine et triskel) et popup géoloc. Chaque popup est en calques éditables.</p>
<nav class="ds-nav"><a href="index.html">Mode d'emploi</a><a href="fondations.html">Fondations</a><a href="web.html">Composants web</a><a href="mobile.html">Composants mobile</a><a href="ecrans.html">Écrans</a><a href="partage.html">Partage</a><a href="tests.html" class="on">Tests</a><a href="icones.html">Icônes</a></nav></header>
${sec('Connexion · popup 1 (clic sur la photo de profil)', 'Logo GuideMe centré, motif breton derrière (ici style 1 « Grille sobre ») : hermines, triskels, mélange. Ordinateur puis mobile (le mobile n\'affiche que Google).',
  ['h', 't', 'm'].map((k) => card(`Popup 1 · ${VN[k]} · ordinateur`, L[`${k}a-d`], 340)).join('') + ['h', 't', 'm'].map((k) => card(`Popup 1 · ${VN[k]} · mobile`, L[`${k}a-m`], 390)).join(''))}
${sec('Connexion · popup 2 (10e lieu coché)', 'Version B : photo du 10e lieu coché en carré contour blanc, vrai tampon « Visité », une ligne sous le titre, atouts en vert.',
  card('Popup 2 · ordinateur', L['hb-d'], 400) + card('Popup 2 · mobile', L['hb-m'], 390))}
${sec('Motifs bretons', 'Tes SVG hermine et triskel, 4 styles × 3 variantes, sur fond noir. Fichiers SVG : <a href="motifs/">motifs/</a>.',
  Object.keys(ST).map((st) => `<div class="sub">${ST[st]}</div>` + ['h', 't', 'm'].map((v) => `<figure class="fr"><figcaption>${VN[v]}</figcaption><img class="tile" data-layer="Motif ${st} ${VN[v]}" src="motifs/motif-${st}-${v}.svg" alt=""></figure>`).join('')).join(''))}
${sec('Trame large · 6 tests (sigles plus gros, plus espacés)', 'Une seule couleur, fond noir.', ['Trame large', 'Trame XL', 'Diagonale large', 'Halo central large', 'Grille droite', 'Taille fixe, fondu'].map((t, i) => `<figure class="fr"><figcaption>${i + 1} · ${t}</figcaption><img class="tile" style="width:560px;height:360px" data-layer="Trame large ${i + 1}" src="motifs/trame-xl-${i + 1}.svg" alt=""></figure>`).join(''))}
${sec('Trame dégradée · 6 tests', 'Hermines agrandies pour équilibrer les triskels, fond noir ; tests 5 et 6 en couleur.', ['Trame rééquilibrée', 'Trame serrée', 'Diagonale', 'Halo central', 'Couleur : triskels jaunes', 'Couleur : fondu jaune → gris'].map((t, i) => `<figure class="fr"><figcaption>${i + 1} · ${t}</figcaption><img class="tile" style="width:560px;height:360px" data-layer="Trame ${i + 1}" src="motifs/trame-test-${i + 1}.svg" alt=""></figure>`).join(''))}
${sec('Popup géoloc · 3 pistes', 'Avant le choix du camp (2 sélecteurs) puis Léon choisi : barre plus haute avec les %, VS au partage, lien jaune. Pourcentages d\'exemple.',
  [['A', 'Motif hermines + triskels · pin point noir'], ['B', 'Fond Gwenn-ha-Du · pin hermine'], ['C', 'Halo + liseré · pin triskel']].map(([v, t]) => `<div class="sub">${v} · ${t}</div>` + card(`Géoloc ${v} · avant`, G[`${v}0`], 320) + card(`Géoloc ${v} · camp choisi`, G[`${v}1`], 320)).join(''))}
</main></body></html>`;
fs.writeFileSync(path.join(PUB, 'tests.html'), page);
// lien « Tests » dans la navigation des autres pages
for (const f of ['index', 'fondations', 'web', 'mobile', 'ecrans', 'icones', 'partage']) {
  const p = path.join(PUB, f + '.html'); let s = fs.readFileSync(p, 'utf8');
  if (!s.includes('href="tests.html"')) { s = s.replace(/(<a href="partage\.html"[^>]*>Partage<\/a>)/, '$1<a href="tests.html">Tests</a>'); fs.writeFileSync(p, s); }
}
console.log('ok', (page.length / 1024).toFixed(0), 'Ko');
