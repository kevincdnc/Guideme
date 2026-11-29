// Audit SEO des pages générées (dist/) : grille pondérée sur 100 points, moyenne des pages de lieux
// + critères du site. Usage : node scripts/seo-audit.mjs [dossier dist] [--detail]
import fs from 'node:fs';
import path from 'node:path';

const dist = process.argv[2] || 'dist';
const detail = process.argv.includes('--detail');
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const meta = (h, attr, name) => (h.match(new RegExp(`<meta[^>]*${attr}="${name}"[^>]*content="([^"]*)"`)) || [])[1];
const sitemap = read(path.join(dist, 'sitemap.xml'));
const robots = read(path.join(dist, 'robots.txt'));

function ld(h) {
  const out = [];
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); out.push(...(j['@graph'] || [j])); } catch { out.push({ invalid: true }); }
  }
  return out;
}
const types = (o) => [].concat(o['@type'] || []);

function page(file, url) {
  const h = read(file);
  const body = (h.split('<body')[1] || '');
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = meta(h, 'name', 'description') || '';
  const imgs = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const words = strip(body).split(' ').filter((w) => w.length > 1).length;
  const intLinks = new Set([...body.matchAll(/href="[^"]*\/lieu\/([\w-]+)\/"/g)].map((m) => m[1]));
  const data = ld(h);
  const attr = data.find((o) => types(o).includes('TouristAttraction'));
  const crumbs = data.find((o) => types(o).includes('BreadcrumbList'));
  const C = [
    ['Titre de 30 à 65 caractères', 4, title.length >= 30 && title.length <= 65],
    ['Meta description de 70 à 160 caractères', 4, desc.length >= 70 && desc.length <= 160],
    ['URL canonique absolue', 3, /<link rel="canonical" href="https?:\/\//.test(h)],
    ['Meta robots (aperçu grande image)', 2, /name="robots"[^>]*max-image-preview:large/.test(h)],
    ['Page dans le sitemap avec date de mise à jour', 3, sitemap.includes(`<loc>${url}</loc><lastmod>`)],
    ['Images de la page dans le sitemap', 2, /image:image/.test(sitemap)],
    ['og:locale et og:site_name', 2, /og:locale/.test(h) && /og:site_name/.test(h)],
    ['og:image absolue', 3, /og:image" content="https?:\/\//.test(h)],
    ['og:image:alt / dimensions', 1, /og:image:alt/.test(h)],
    ['Balises Twitter complètes', 2, /twitter:title/.test(h) && /twitter:image/.test(h)],
    ['Préchargement de l\'image principale (LCP)', 2, /rel="preload" as="image"[^>]*(upload\.wikimedia|\/photos\/)/.test(h)],
    ['Un seul H1', 3, (body.match(/<h1\b/g) || []).length === 1],
    ['Au moins 4 intertitres H2', 3, (body.match(/<h2\b/g) || []).length >= 4],
    ['Au moins 800 mots de contenu', 5, words >= 800],
    ['Toutes les images ont un alt', 3, imgs.length > 0 && imgs.every((i) => /alt="[^"]+"/.test(i))],
    ['Au moins 3 images dans le HTML', 3, imgs.length >= 3],
    ['Images avec largeur et hauteur (CLS)', 2, imgs.length > 0 && imgs.every((i) => /width=/.test(i) && /height=/.test(i))],
    ['Au moins 3 liens vers d\'autres fiches', 5, intLinks.size >= 3],
    ['Fil d\'Ariane visible avec liens', 3, /<nav[^>]*aria-label="Fil d'Ariane"/.test(body)],
    ['Adresse visible', 3, /<address/.test(body)],
    ['Lien vers la page du pays', 5, /href="[^"]*\/pays\/[\w-]+\/"/.test(body)],
    ['JSON-LD valide', 3, data.length > 0 && !data.some((o) => o.invalid)],
    ['TouristAttraction avec coordonnées', 3, !!attr?.geo],
    ['Adresse avec code postal', 3, !!attr?.address?.postalCode],
    ['Au moins 3 images absolues dans le JSON-LD', 3, Array.isArray(attr?.image) && attr.image.length >= 3 && attr.image.every((i) => /^https?:/.test(i.url || i))],
    ['BreadcrumbList', 5, !!crumbs],
    ['sameAs (Wikipédia…)', 3, !!attr?.sameAs?.length],
    ['containedInPlace (pays, Finistère)', 2, !!attr?.containedInPlace],
    ['Accès public / gratuité', 1, attr && ('publicAccess' in attr || 'isAccessibleForFree' in attr)],
    ['WebPage avec dateModified et éditeur', 2, data.some((o) => types(o).includes('WebPage') && o.dateModified && o.publisher)],
  ];
  return C;
}

const site = (() => {
  const home = read(path.join(dist, 'index.html'));
  const homeBody = home.split('<body')[1] || '';
  const homeLinks = new Set([...homeBody.matchAll(/href="[^"]*\/lieu\/([\w-]+)\/"/g)].map((m) => m[1]));
  const ht = (home.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  return [
    ['Accueil : contenu indexable avec liens vers toutes les fiches', 5, homeLinks.size >= 10],
    ['Accueil : titre avec mots-clés (Finistère, que voir…)', 2, /Finistère/.test(ht) && ht.length <= 65 && /(voir|visiter|spots|incontournables)/i.test(ht)],
    ['robots.txt : sitemap + /admin/ exclu', 1, /Sitemap:/.test(robots) && /Disallow: .*admin/.test(robots)],
    ['Pages « pays » (hubs) générées', 2, fs.existsSync(path.join(dist, 'pays'))],
  ];
})();

const lieux = fs.readdirSync(path.join(dist, 'lieu'));
const base = (sitemap.match(/<loc>([^<]*)<\/loc>/) || [])[1] || '';
let total = 0; const fails = {};
for (const id of lieux) {
  const C = page(path.join(dist, 'lieu', id, 'index.html'), `${base}lieu/${id}/`);
  const max = C.reduce((s, c) => s + c[1], 0);
  const got = C.reduce((s, c) => s + (c[2] ? c[1] : 0), 0);
  total += (got / max) * 90;
  C.filter((c) => !c[2]).forEach((c) => { fails[c[0]] = (fails[c[0]] || 0) + 1; });
}
const pageScore = total / lieux.length;
const siteMax = site.reduce((s, c) => s + c[1], 0);
const siteScore = (site.reduce((s, c) => s + (c[2] ? c[1] : 0), 0) / siteMax) * 10;
site.filter((c) => !c[2]).forEach((c) => { fails[c[0]] = 'site'; });
console.log(`Score SEO : ${Math.round(pageScore + siteScore)}/100  (pages de lieux ${pageScore.toFixed(1)}/90 · site ${siteScore.toFixed(1)}/10 · ${lieux.length} pages)`);
if (detail) Object.entries(fails).forEach(([k, v]) => console.log(`  ✗ ${k}${v === 'site' ? '' : ` (${v} pages)`}`));
