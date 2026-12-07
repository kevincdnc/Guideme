// Image de partage « Ma conquête » (post 1080 × 1350, story 1080 × 1920), dessinée dans le navigateur.
// Couleurs et polices : tokens du design system (lus sur :root), rien en dur.
// Contenu : logo, drapeau du Finistère, pourcentage conquis, carte BD avec les pépites cochées, appel à jouer.
import logoSvg from '../assets/logo-guideme.svg?raw';
import { ACCOUNT_MAP, mapPoint } from './accountMap.js';

const BASE = import.meta.env.BASE_URL;
export const SHARE_FORMATS = {
  post: { w: 1080, h: 1350, label: 'Post' },
  story: { w: 1080, h: 1920, label: 'Story' },
};

// hermine du drapeau (même dessin que l'icône « hermine », boîte 65 × 100)
const HERMINE = ['M32.4 0L39.4 14.1L32.4 28.2L25.5 14.1Z', 'M0 32.4L14.1 25.5L28.2 32.4L14.1 39.4Z', 'M37 32.4L51.1 25.5L65.2 32.4L51.1 39.4Z', 'M32.8 37.5L54 82.5L43 79.5L32.7 100L22.3 79.5L11 82.5Z'];

const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.decoding = 'async'; i.onload = () => res(i); i.onerror = rej; i.src = src; });
let assets = null;
function loadAssets() {
  assets ||= Promise.all([
    loadImg(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(logoSvg)}`),
    loadImg(`${BASE}territoires/finistere.svg`),
    loadImg(`${BASE}account-map.webp`),
  ]).catch((e) => { assets = null; throw e; });
  return assets;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

// { format, pct, done, total, visited: [places], others: [places] } → Blob PNG
export async function renderShareImage({ format = 'post', pct, done, total, visited, others }) {
  const F = SHARE_FORMATS[format];
  const story = format === 'story';
  const css = getComputedStyle(document.documentElement);
  const t = (n) => css.getPropertyValue(n).trim();
  const C = { bg: t('--g-900'), white: t('--g-0'), mute: t('--white-a60'), faint: t('--white-a8'), line: t('--white-a15'), green: t('--green-400'), greenDot: t('--green-500'), yellow: t('--y-500'), ink: t('--g-900'), dotLine: t('--g-400') };
  const fontTitle = t('--font-title'); const font = t('--font');
  await Promise.all([document.fonts.load(`800 100px ${fontTitle}`), document.fonts.load(`700 100px ${fontTitle}`), document.fonts.load(`600 40px ${font}`), document.fonts.load(`500 40px ${font}`)]).catch(() => {});
  const [logo, flag, map] = await loadAssets();

  const c = document.createElement('canvas'); c.width = F.w; c.height = F.h;
  const ctx = c.getContext('2d');
  const P = 72; const W = F.w - P * 2;

  // fond : noir de la marque, halo doré en haut (comme la popup d'accueil), semis d'hermines discret
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, F.w, F.h);
  const g = ctx.createRadialGradient(F.w * 0.2, 0, 0, F.w * 0.2, 0, F.w * 0.9);
  g.addColorStop(0, C.yellow); g.addColorStop(1, C.bg);
  ctx.globalAlpha = 0.22; ctx.fillStyle = g; ctx.fillRect(0, 0, F.w, F.h); ctx.globalAlpha = 1;
  const herm = HERMINE.map((d) => new Path2D(d));
  ctx.fillStyle = C.faint;
  for (let y = 0, row = 0; y < F.h; y += 150, row++) for (let x = (row % 2) * 90 - 30; x < F.w; x += 180) {
    ctx.save(); ctx.translate(x, y); ctx.scale(0.42, 0.42); herm.forEach((p) => ctx.fill(p)); ctx.restore();
  }

  // en-tête : logo, drapeau du Finistère
  const top = story ? 140 : 72;
  const lh = 60; ctx.drawImage(logo, P, top, (logo.width / logo.height) * lh, lh);
  const fh = 76; const fw = (flag.width / flag.height) * fh;
  ctx.drawImage(flag, F.w - P - fw, top - 8, fw, fh);

  // score
  let y = top + (story ? 230 : 150);
  ctx.fillStyle = C.mute; ctx.font = `600 30px ${font}`; ctx.textBaseline = 'alphabetic';
  ctx.fillText('MA CONQUÊTE DU BOUT DU MONDE', P, y);
  y += story ? 230 : 180;
  ctx.fillStyle = C.green; ctx.font = `800 ${story ? 230 : 180}px ${fontTitle}`;
  const num = String(pct); ctx.fillText(num, P - 6, y);
  const nw = ctx.measureText(num).width;
  ctx.font = `800 ${story ? 120 : 96}px ${fontTitle}`; ctx.fillText('%', P + nw + 6, y);
  y += story ? 80 : 66;
  ctx.fillStyle = C.white; ctx.font = `700 ${story ? 60 : 52}px ${fontTitle}`;
  ctx.fillText('du Finistère conquis', P, y);
  y += story ? 64 : 54;
  ctx.font = `500 34px ${font}`; ctx.fillStyle = C.green;
  const a = `${done}`; ctx.fillText(a, P, y);
  ctx.fillStyle = C.mute; ctx.fillText(` pépite${done > 1 ? 's' : ''} visitée${done > 1 ? 's' : ''} sur ${total}`, P + ctx.measureText(a).width, y);

  // carte : fond BD et pépites (cochées en vert, les autres en blanc)
  const ctaH = 96;
  const my = y + (story ? 64 : 44);
  const mh = F.h - my - ctaH - (story ? 210 : 72) - 32;
  const s = W / ACCOUNT_MAP.width; // la largeur de l'image remplit la carte
  const ih = ACCOUNT_MAP.height * s;
  const off = Math.max(0, Math.min(ih - mh, (ih - mh) * 0.35)); // on rogne surtout le bas (mer)
  ctx.save(); roundRect(ctx, P, my, W, mh, 40); ctx.clip();
  ctx.drawImage(map, P, my - off, W, ih);
  const dot = (p, r, fill, stroke, lw) => {
    const [x, yy] = mapPoint(p.coords); const X = P + x * s; const Y = my - off + yy * s;
    ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke();
  };
  others.forEach((p) => dot(p, 6, C.white, C.dotLine, 2));
  visited.forEach((p) => dot(p, 14, C.greenDot, C.white, 5));
  ctx.restore();
  ctx.strokeStyle = C.line; ctx.lineWidth = 2; roundRect(ctx, P, my, W, mh, 40); ctx.stroke();

  // appel à jouer
  const cy = my + mh + 32;
  ctx.fillStyle = C.yellow; roundRect(ctx, P, cy, W, ctaH, 24); ctx.fill();
  ctx.fillStyle = C.ink; ctx.textBaseline = 'middle';
  ctx.font = `700 38px ${fontTitle}`; ctx.fillText('Et toi, combien en connais-tu ?', P + 36, cy + ctaH / 2 + 2);
  ctx.font = `600 32px ${font}`; ctx.textAlign = 'right'; ctx.fillText('guideme.bzh', P + W - 36, cy + ctaH / 2 + 2);
  ctx.textAlign = 'left';
  if (story) { ctx.fillStyle = C.mute; ctx.font = `500 30px ${font}`; ctx.textAlign = 'center'; ctx.fillText('Les pépites du bout du monde, à cocher une à une', F.w / 2, cy + ctaH + 70); ctx.textAlign = 'left'; }

  return new Promise((res) => c.toBlob(res, 'image/png'));
}
