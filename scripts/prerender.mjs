
// Wording : « pépite(s) » et la bonne préposition pour chaque territoire (en Cornouaille, à Ouessant, dans l'Aven…)
const ZONE_IN = { leon: 'dans le Léon', cornouaille: 'en Cornouaille', 'bas-leon': 'dans le Bas Léon', ouessant: 'à Ouessant', 'pays-pagan': 'en Pays Pagan',
  'haut-leon': 'dans le Haut Léon', 'cap-sizun': 'dans le Cap Sizun', 'pays-bigouden': 'en Pays Bigouden', 'penn-sardin': 'en Penn Sardin',
  'pays-de-l-aven': "dans le Pays de l'Aven", 'pays-glazik': 'en Pays Glazik', crozon: "dans la presqu'île de Crozon", poher: 'dans le Poher' };
const inZone = (r) => ZONE_IN[r.id] || `dans le ${r.label}`;
const pep = (n) => `${n} pépite${n > 1 ? 's' : ''}`;
// Plugin Vite : après le build, génère les pages statiques lues par les moteurs de recherche
// avant même le chargement de l'app :
//   - une page par lieu (lieu/<id>/index.html) : titre et description optimisés, balises de partage,
//     données structurées (WebPage, TouristAttraction, BreadcrumbList), fil d'Ariane, contenu
//     complet de la fiche, galerie d'images, adresse, liens internes ;
//   - une page par pays (pays/<id>/index.html), hub qui liste ses lieux ;
//   - l'accueil enrichi (liste de tous les lieux), sitemap.xml (dates et images), robots.txt, 404.html.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { rightsOf } from '../src/lib/photoRights.js';

// Licence libre lue dans un crédit (« Auteur, CC BY-SA 4.0 », « …, domaine public », « CC0 »).
const licenseOf = (credit = '') => {
  let r = /\bCC[ -]?BY(-SA)?[ -]?(\d\.\d)\b/i.exec(credit);
  if (r) return { at: r.index, url: `https://creativecommons.org/licenses/by${r[1] ? '-sa' : ''}/${r[2]}/` };
  r = /\bCC0\b/.exec(credit);
  if (r) return { at: r.index, url: 'https://creativecommons.org/publicdomain/zero/1.0/' };
  r = /domaine public|public domain/i.exec(credit);
  if (r) return { at: r.index, url: 'https://creativecommons.org/publicdomain/mark/1.0/' };
  return null;
};
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Date de dernière modification d'un fichier (git), sinon aujourd'hui
function gitDate(file, first = false) {
  try {
    const out = execSync(`git log ${first ? '--diff-filter=A --format=%cI' : '-1 --format=%cI'} -- "${file}"`, { encoding: 'utf8' }).trim().split('\n');
    return (first ? out[out.length - 1] : out[0]) || new Date().toISOString();
  } catch { return new Date().toISOString(); }
}

// Dimensions d'une image WebP locale (en-tête du fichier), pour width/height
function webpSize(file) {
  try {
    const b = fs.readFileSync(file);
    const t = b.toString('ascii', 12, 16);
    if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (t === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  } catch { /* image absente */ }
  return null;
}

export default function prerender({ base, site }) {
  let outDir = 'dist';
  const origin = new URL(site).origin;
  const abs = (u) => (/^https?:/.test(u) ? u : `${origin}${u.startsWith('/') ? '' : '/'}${u}`);
  return {
    name: 'guideme-prerender',
    apply: 'build',
    configResolved(cfg) { outDir = cfg.build.outDir; },
    async closeBundle() {
      const v = `?t=${Date.now()}`;
      const { PLACES, REGIONS, GRANDS_PAYS, TAGS, RANK, regionOf, grandPaysOf } = await import(new URL('../src/data/places.js', import.meta.url).href + v);
      const L = await import(new URL('../src/data/links.js', import.meta.url).href + v);
      const { MOVED } = await import(new URL('../src/data/moved.js', import.meta.url).href + v);
      const { ADDRESSES } = await import(new URL('../src/data/addresses.js', import.meta.url).href + v);
      const { seoTitle, seoDescription, BRAND } = await import(new URL('../src/data/seo.js', import.meta.url).href + v);
      const shell = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const places = PLACES.filter((x) => x.available);
      const pubDir = path.resolve('public');
      // Image de partage de l'accueil (dessinée à la main : design/og/final/og-image.svg, exportée en JPEG 1200 × 630)
      const OG_HOME = `${base}og-image.jpg`;
      const sizeOf = (src) => {
        if (src === OG_HOME) return [1200, 630];
        if (/^https?:/.test(src)) return [1280, 853]; // vignettes Wikimedia en 1280 px de large (3:2 le plus souvent)
        return webpSize(path.join(pubDir, src.replace(base, ''))) || [1280, 853];
      };
      // Métadonnées d'image (Google « Métadonnées d'image ») : auteur, licence et page de la licence,
      // déduits uniquement du crédit et de la page source Commons. Rien n'est affirmé pour une photo
      // sous droits ou dont la licence n'est pas libre et connue (seul le crédit est donné).
      const imageLd = (m, extra = {}) => {
        const o = { '@type': 'ImageObject', url: abs(m.src), ...extra, creditText: m.credit };
        if (rightsOf(m).level !== 'libre') return o;
        const lic = licenseOf(m.credit);
        if (!lic) return o;
        const file = /upload\.wikimedia\.org\/.+?\/[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/.exec(m.src)?.[1];
        const page = m.page || (file ? `https://commons.wikimedia.org/wiki/File:${file}` : null);
        if (!page) return o;
        const author = (m.credit || '').slice(0, lic.at).replace(/^(photo|via)\s+/i, '').replace(/[\s,;(]+$/, '').trim();
        return {
          ...o, license: lic.url, acquireLicensePage: page, copyrightNotice: m.credit,
          ...(author && !/^(wikimedia commons|auteur crédité|inconnu|anonyme)/i.test(author) ? { creator: { '@type': 'Person', name: author } } : {}),
        };
      };
      const ORG = { '@type': 'Organization', '@id': `${site}#org`, name: BRAND, url: site, logo: { '@type': 'ImageObject', url: abs(`${base}icons/icon-512.png`), width: 512, height: 512 } };
      const pageUrl = (p) => `${site}lieu/${p.id}/`;
      const paysUrl = (r) => `${site}pays/${r.id}/`;
      const sitemap = [];

      // En-tête commun : titre, description, canonique, robots, partage
      const head = ({ title, desc, url, img, imgAlt, type = 'website', ld, preload, modified }) => `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
    <link rel="canonical" href="${url}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta property="og:site_name" content="${BRAND}" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:type" content="${type}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:url" content="${url}" />
    ${modified ? `<meta property="article:modified_time" content="${modified}" />` : ''}
    ${img ? `<meta property="og:image" content="${esc(abs(img))}" />
    <meta property="og:image:width" content="${sizeOf(img)[0]}" />
    <meta property="og:image:height" content="${sizeOf(img)[1]}" />
    <meta property="og:image:alt" content="${esc(imgAlt || title)}" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(desc)}" />
    ${img ? `<meta name="twitter:image" content="${esc(abs(img))}" />
    <meta name="twitter:image:alt" content="${esc(imgAlt || title)}" />` : ''}
    ${preload ? `<link rel="preload" as="image" href="${esc(preload)}" fetchpriority="high" />` : ''}
    <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
      const render = (h, body, keepLoader) => shell
        .replace(keepLoader ? /^$/ : /\s*<link rel="preload" as="image" href="[^"]*loader-phare\.webp"[^>]*>/, '')
        .replace(/<title>[\s\S]*?<\/title>/, '')
        .replace(/<meta name="description"[^>]*>/, '')
        .replace('</head>', `${h}\n  </head>`)
        .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
      const write = (rel, html) => { const dir = path.join(outDir, rel); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), html); };
      const crumbsHtml = (items) => `<nav aria-label="Fil d'Ariane"><ol class="seo-crumbs">${items.map((c, i) => `<li>${i < items.length - 1 ? `<a href="${c.href}">${esc(c.name)}</a>` : `<span aria-current="page">${esc(c.name)}</span>`}</li>`).join('')}</ol></nav>`;
      const crumbsLd = (items, id) => ({ '@type': 'BreadcrumbList', '@id': id, itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })) });
      const imgTag = (src, alt, eager) => { const [w, h] = sizeOf(src); return `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`; };
      const typeOf = (p) => TAGS.find((t) => t.id === (p.tags || [])[0]);
      const ranked = (ids) => ids.map((id) => places.find((p) => p.id === id)).filter(Boolean);

      // ---------- Pages de lieux ----------
      for (const p of places) {
        const url = pageUrl(p);
        const region = regionOf(p.id);
        const gp = grandPaysOf(region);
        const a = ADDRESSES[p.id];
        const title = seoTitle(p);
        const desc = seoDescription(p);
        const modified = gitDate(`src/data/places/${p.id}.js`);
        const published = gitDate(`src/data/places/${p.id}.js`, true);
        const { plan } = L.planLinks(p);
        const T = (t) => {
          const only = plan.get(t);
          if (!only) return esc(t);
          return L.splitLinks(t, p.id, new Set(), only).map((x) => (x.id ? `<a href="${base}lieu/${x.id}/">${esc(x.text)}</a>` : esc(x.text))).join('');
        };
        const imgs = [
          ...(p.hero ? [{ src: p.hero.src, caption: p.hero.alt, credit: p.hero.credit, page: p.hero.page, rights: p.hero.rights, ai: p.hero.ai }] : []),
          ...(p.photos || []), ...(p.archives || []),
        ].filter((m, i, arr) => arr.findIndex((x) => x.src === m.src) === i);
        const crumbs = [
          { name: 'Finistère', url: site, href: base },
          ...(gp ? [{ name: gp.label, url: paysUrl(gp), href: `${base}pays/${gp.id}/` }] : []),
          ...(region ? [{ name: region.label, url: paysUrl(region), href: `${base}pays/${region.id}/` }] : []),
          { name: p.shortTitle, url },
        ];
        const story = p.sections.filter((s) => s.paragraphs?.length);
        const anec = p.sections.filter((s) => s.anecdotes && !s.paragraphs);
        const near = L.nearbyPlaces(p, 4);
        const wiki = (p.sources || []).filter((s) => /wikipedia\.org\/wiki\//.test(s.url)).map((s) => s.url);
        const type = typeOf(p);
        const attrTypes = ['TouristAttraction', ...(['phare', 'histoire', 'prehistoire'].includes(type?.id) ? ['LandmarksOrHistoricalBuildings'] : [])];
        const body = `<article class="seo-article">
    ${crumbsHtml(crumbs)}
    <h1>${esc(p.title)}</h1>
    <p>${esc(p.teaser)}</p>
    ${imgs[0] ? `<figure>${imgTag(imgs[0].src, imgs[0].caption, true)}<figcaption>${esc(imgs[0].caption)} · ${esc(imgs[0].credit)}${imgs[0].ai ? ' · Image générée par IA' : ''}</figcaption></figure>` : ''}
    <dl>${(p.facts || []).map((f) => `<dt>${esc(f.value)}</dt><dd>${esc(f.label)}</dd>`).join('')}</dl>
    ${p.records?.length ? `<section><h2>Médailles</h2><ul>${p.records.map((r) => `<li><strong>${esc(r.title)}</strong> ${esc(r.text || '')}${r.more ? ` ${T(r.more)}` : ''}</li>`).join('')}</ul></section>` : ''}
    ${story.map((s, i) => `<section><h2>${esc(i === 0 ? 'Le récit' : s.title)}</h2>${s.paragraphs.map((t) => `<p>${T(t)}</p>`).join('')}</section>`).join('\n    ')}
    ${p.timeline?.length ? `<section><h2>Dates clés</h2><ul>${p.timeline.map((t) => `<li><strong>${esc(t.year)}</strong> ${T(t.text)}</li>`).join('')}</ul></section>` : ''}
    ${anec.map((s) => `<section><h2>${esc(s.title)}</h2><ol>${s.anecdotes.map((x) => `<li><h3>${esc(x.title)}</h3><p>${T(x.text)}</p></li>`).join('')}</ol></section>`).join('')}
    ${p.legends?.length ? `<section><h2>Légendes &amp; contes</h2>${p.legends.map((l) => `<article><h3>${esc(l.title)}</h3><p>${T(l.paragraphs[0])}</p></article>`).join('')}</section>` : ''}
    ${p.funFact ? `<aside><h2>Le savais-tu ?</h2><h3>${esc(p.funFact.title)}</h3><p>${T(p.funFact.text)}</p></aside>` : ''}
    ${p.film ? `<section><h2>Film d'archives : « ${esc(p.film.title)} » (${esc(p.film.year)})</h2><dl>${p.film.details.map((d) => `<dt>${esc(d.label)}</dt><dd>${esc(d.value)}</dd>`).join('')}</dl>${p.film.summary.map((t) => `<p>${esc(t)}</p>`).join('')}<p><a href="${esc(p.film.page)}">Voir le film</a></p></section>` : ''}
    ${imgs.length > 1 ? `<section><h2>En images</h2>${imgs.slice(1).map((m) => `<figure>${imgTag(m.src, m.caption)}<figcaption>${m.year ? `${esc(m.year)} · ` : ''}${esc(m.caption)} · ${esc(m.credit)}${m.ai ? ' · Image générée par IA' : ''}</figcaption></figure>`).join('')}</section>` : ''}
    <section><h2>Y aller</h2>
      ${a ? `<address>${esc(a.line)}${a.commune ? `, ${esc(a.cp)} ${esc(a.commune)}` : ''}, Finistère, Bretagne</address>` : ''}
      ${p.practical?.length ? `<ul>${p.practical.map((t) => `<li><strong>${esc(t.title)}.</strong> ${esc(t.text)}</li>`).join('')}</ul>` : ''}
      <p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${p.coords[1]},${p.coords[0]}" rel="nofollow">Itinéraire vers ${esc(p.shortTitle)}</a></p>
    </section>
    ${near.length ? `<section><h2>À voir autour de ${esc(p.shortTitle)}</h2><ul>${near.map((n) => `<li><a href="${base}lieu/${n.place.id}/">${esc(n.place.title)}</a>, à ${Math.max(1, Math.round(n.km))} km : ${esc(n.place.teaser.split(/(?<=[.!?])\s/)[0])}</li>`).join('')}</ul></section>` : ''}
    ${region ? `<p><a href="${base}pays/${region.id}/">Toutes les pépites ${esc(inZone(region))}</a> · <a href="${base}">Carte des pépites du Finistère</a></p>` : ''}
    <section><h2>Sources</h2><ul>${(p.sources || []).map((s) => `<li><a href="${esc(s.url)}" rel="nofollow noopener">${esc(s.label)}</a></li>`).join('')}</ul></section>
    ${modified ? `<p>Fiche mise à jour le <time datetime="${modified.slice(0, 10)}">${new Date(modified).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time>.</p>` : ''}
  </article>`;
        const ld = {
          '@context': 'https://schema.org',
          '@graph': [
            ORG,
            {
              '@type': 'WebPage', '@id': `${url}#page`, url, name: title, description: desc, inLanguage: 'fr-FR',
              isPartOf: { '@type': 'WebSite', '@id': `${site}#site`, name: BRAND, url: site, publisher: { '@id': `${site}#org` } },
              ...(imgs[0] ? { primaryImageOfPage: imageLd(imgs[0]) } : {}),
              datePublished: published, dateModified: modified,
              publisher: { '@id': `${site}#org` }, author: { '@id': `${site}#org` },
              breadcrumb: { '@id': `${url}#crumbs` }, about: { '@id': `${url}#lieu` },
              speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.seo-article > p'] },
            },
            {
              '@type': attrTypes, '@id': `${url}#lieu`, name: p.shortTitle, alternateName: p.title, description: p.teaser, url,
              image: imgs.slice(0, 8).map((m) => imageLd(m, { caption: m.caption, width: sizeOf(m.src)[0], height: sizeOf(m.src)[1] })),
              geo: { '@type': 'GeoCoordinates', latitude: p.coords[1], longitude: p.coords[0] },
              hasMap: `https://www.openstreetmap.org/?mlat=${p.coords[1]}&mlon=${p.coords[0]}#map=14/${p.coords[1]}/${p.coords[0]}`,
              address: { '@type': 'PostalAddress', streetAddress: a?.line, postalCode: a?.cp, addressLocality: a?.commune || p.commune.split(' · ')[0], addressRegion: 'Bretagne', addressCountry: 'FR' },
              containedInPlace: region
                ? { '@type': 'AdministrativeArea', name: region.label, url: paysUrl(region), containedInPlace: { '@type': 'AdministrativeArea', name: 'Finistère', containedInPlace: { '@type': 'AdministrativeArea', name: 'Bretagne' } } }
                : { '@type': 'AdministrativeArea', name: 'Finistère' },
              ...(wiki.length ? { sameAs: wiki } : {}),
              ...(p.labels?.length ? { keywords: p.labels.join(', ') } : {}),
              ...(type ? { touristType: type.label } : {}),
            },
            crumbsLd(crumbs, `${url}#crumbs`),
          ],
        };
        write(path.join('lieu', p.id), render(head({ title, desc, url, img: imgs[0]?.src, imgAlt: imgs[0]?.caption, type: 'article', ld, preload: imgs[0]?.src, modified }), body));
        sitemap.push({ url, lastmod: modified, images: imgs.slice(0, 10) });
      }

      // ---------- Pages « pays » (hubs) ----------
      // Page pays (version A validée) : même barre noire et même fil d'Ariane (drapeaux, « / ») que les fiches,
      // grille de cartes photo : nom du spot, commune · type, accroche sur 2 lignes, lien « Voir la fiche ».
      // Styles : la feuille de l'app (jetons du design system) + le bloc « Page pays » de pages.css.
      const appCss = fs.readdirSync(path.join(outDir, 'assets')).find((x) => /^boot-.*\.css$/.test(x));
      const LOGO = fs.readFileSync('src/assets/logo-guideme.svg', 'utf8')
        .replace(/<svg width="296" height="56"/, '<svg class="brand-logo" width="148" height="28" role="img" aria-hidden="true" focusable="false"')
        .replace(/fill="#F2F2F2"/g, 'fill="currentColor"')
        .replace(/fill="#FEFEFE" fill-opacity="0.95"/g, 'fill="currentColor"')
        .replace(/fill="#909194"/g, 'fill="currentColor" fill-opacity="0.55"')
        .replace(/fill="#05070D"/g, 'style="fill:var(--logo-bg, #111)"')
        .replace(/stroke="#05070D"/g, 'style="stroke:var(--logo-bg, #111)"');
      // deux logos sur la page (barre ordinateur, barre mobile) : identifiants propres à chacun, sinon les dégradés
      // du logo visible pointent vers ceux du logo masqué et ne s'affichent pas (faisceau du phare absent)
      const logo = (k) => LOGO.replace(/id="([^"]+)"/g, `id="$1-${k}"`).replace(/#([A-Za-z][\w-]*)\)/g, `#$1-${k})`).replace(/href="#([^"]+)"/g, `href="#$1-${k}"`);
      const flagImg = (r, cls = '') => {
        const parent = grandPaysOf(r);
        const src = r.flag ? `${base}territoires/${r.id}.svg` : parent?.flag ? `${base}territoires/${parent.id}.svg` : `${base}territoires/finistere.svg`;
        return `<img class="terr-flag ${r.flag && r.parent === 'cornouaille' ? 'terr-flag--raw' : ''} ${cls}" src="${src}" alt="" width="20" height="14">`;
      };
      const MAP_ICO = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/></svg>';
      const paysCrumbs = (r, parent) => {
        const sep = '<span class="crumb-sep" aria-hidden="true">/</span>';
        const terr = (x, cur) => (cur
          ? `<span aria-current="page" class="crumb-terr-btn"><span class="crumb-flag">${flagImg(x)}</span>${esc(x.label)}</span>`
          : `<a href="${base}pays/${x.id}/"><span class="crumb-flag">${flagImg(x)}</span>${esc(x.label)}</a>`);
        return `<nav class="crumbs" aria-label="Fil d'Ariane"><a href="${base}">${MAP_ICO.replace(/17/g, '14')} Carte</a>${parent ? `${sep}${terr(parent)}` : ''}${sep}${terr(r, true)}</nav>`;
      };
      // photo de profil par défaut, toujours affichée (incite à créer un compte) : mène à l'app
      const PFP = `<div class="profile"><a class="profile-btn" href="${base}" aria-label="Me connecter"><svg class="avatar-ph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="7.6" r="3.4"/><path d="M5.5 19.5c1.2-3.3 3.6-5 6.5-5s5.3 1.7 6.5 5"/></svg></a></div>`;
      const paysBar = (r, parent) => `<header class="brand-bar fiche-bar pays-bar"><a class="brand" href="${base}" aria-label="GuideMe.bzh, accueil"><span class="brand-svg">${logo('d')}</span></a><div class="crumbs-slot">${paysCrumbs(r, parent)}</div><a class="bar-btn" href="${base}">${MAP_ICO} Carte</a>${PFP}</header>
  <header class="topbar topbar--fiche pays-topbar"><a class="brand" href="${base}" aria-label="GuideMe.bzh, accueil"><span class="brand-svg">${logo('m')}</span></a><a class="bar-btn" href="${base}">${MAP_ICO.replace(/17/g, '14')} Carte</a>${PFP}</header>`;
      const card = (p) => `<li class="pays-card"><a class="pays-card-img" href="${base}lieu/${p.id}/" tabindex="-1" aria-hidden="true">${p.hero ? imgTag(p.hero.src, p.hero.alt) : ''}</a><h2><a href="${base}lieu/${p.id}/">${esc(p.shortTitle)}</a></h2><p class="pays-card-meta">${esc(p.commune.split(' · ')[0])}${typeOf(p) ? ` · ${esc(typeOf(p).label)}` : ''}</p><p class="pays-card-txt">${esc(p.teaser)}</p><a class="pays-card-more" href="${base}lieu/${p.id}/">Voir la fiche <span aria-hidden="true">›</span><span class="sr-only"> ${esc(p.shortTitle)}</span></a></li>`;
      let hubs = 0;
      const hub = (r, list, parent) => {
        hubs += 1;
        const url = paysUrl(r);
        const n = list.length;
        const title = [`Que voir ${inZone(r)} ? ${pep(n)} à découvrir | ${BRAND}`, `${r.label} : ${pep(n)} à découvrir | ${BRAND}`].find((t) => t.length <= 65) || `${r.label} | ${BRAND}`;
        let desc = `${pep(n)} à voir ${inZone(r)} (Finistère) : ${list.slice(0, 4).map((p) => p.shortTitle).join(', ')}… Histoire, anecdotes et infos pratiques.`;
        if (desc.length > 155) desc = `${pep(n)} à voir ${inZone(r)} (Finistère) : ${list.slice(0, 2).map((p) => p.shortTitle).join(', ')}… Histoire, anecdotes et infos pratiques.`;
        const crumbs = [{ name: 'Finistère', url: site, href: base }, ...(parent ? [{ name: parent.label, url: paysUrl(parent), href: `${base}pays/${parent.id}/` }] : []), { name: r.label, url }];
        const subs = r.pays?.filter((x) => x.ids.some((id) => places.some((p) => p.id === id)));
        const body = `${paysBar(r, parent)}
  <main class="pays">
    <nav class="pays-crumbs" aria-label="Fil d'Ariane">${paysCrumbs(r, parent)}</nav>
    <h1>Que voir ${esc(inZone(r))}&nbsp;${flagImg(r, 'pays-h1-flag')}&nbsp;?</h1>
    <p class="pays-lead">${pep(n)} ${esc(inZone(r))}, ${parent ? `${esc(inZone(parent))}, ` : ''}dans le Finistère, racontées par GuideMe.bzh : leur histoire, leurs anecdotes, des photos d'archives et les infos pratiques pour y aller.</p>
    ${subs?.length ? `<ul class="pays-subs" aria-label="Les pays ${r.id === 'leon' ? 'du' : 'de'} ${esc(r.label)}">${subs.map((x) => `<li><a class="tag" href="${base}pays/${x.id}/">${flagImg(x)}${esc(x.label)}</a></li>`).join('')}</ul>` : ''}
    <ol class="pays-cards">${list.map(card).join('')}</ol>
    <p class="pays-end"><a href="${base}">Voir toutes les pépites sur la carte du Finistère</a></p>
  </main>`;
        const ld = {
          '@context': 'https://schema.org',
          '@graph': [
            ORG,
            { '@type': 'CollectionPage', '@id': `${url}#page`, url, name: title, description: desc, inLanguage: 'fr-FR', publisher: { '@id': `${site}#org` }, breadcrumb: { '@id': `${url}#crumbs` }, mainEntity: { '@id': `${url}#list` } },
            { '@type': 'ItemList', '@id': `${url}#list`, name: `Que voir ${inZone(r)}`, numberOfItems: n, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: pageUrl(p), name: p.shortTitle })) },
            crumbsLd(crumbs, `${url}#crumbs`),
          ],
        };
        const img = list.find((p) => p.hero)?.hero;
        write(path.join('pays', r.id), render(`${head({ title, desc, url, img: img?.src, imgAlt: img?.alt, ld })}\n    ${appCss ? `<link rel="stylesheet" href="${base}assets/${appCss}" />` : ''}`, body).replace('<html lang="fr">', '<html lang="fr" class="gm-static">'));
        const lastmod = list.map((p) => gitDate(`src/data/places/${p.id}.js`)).sort().pop();
        sitemap.push({ url, lastmod, images: [] });
      };
      REGIONS.forEach((r) => { const list = ranked(r.ids); if (list.length) hub(r, list, grandPaysOf(r)); });
      GRANDS_PAYS.forEach((g) => { const list = ranked(g.ids); if (list.length) hub(g, list, null); });

      // ---------- Liens de territoire (guideme.bzh/cap-sizun/, aussi /capsizun/) ----------
      // L'appli s'y ouvre filtrée sur le territoire (titre « À la conquête du … », popup dédiée) : liens à
      // envoyer aux collectivités. La page a son propre aperçu de partage ; la page indexée reste pays/<id>/.
      const landing = async (r, list) => {
        const { zoneDe } = await import(new URL('../src/lib/listLabels.js', import.meta.url).href + v);
        const subject = zoneDe(r.id) || `du ${r.label}`;
        const title = `À la conquête ${subject} ! | ${BRAND}`;
        const desc = `${pep(list.length)} à conquérir ${inZone(r)} : ${list.slice(0, 3).map((p) => p.shortTitle).join(', ')}… Histoire, légendes et infos pratiques, sur la carte de GuideMe.bzh.`;
        const img = list.find((p) => p.hero)?.hero;
        const body = `<article class="seo-article"><h1>${esc(title.split(' | ')[0])}</h1><ul>${list.map((p) => `<li><a href="${base}lieu/${p.id}/">${esc(p.title)}</a></li>`).join('')}</ul><p><a href="${base}pays/${r.id}/">Que voir ${esc(inZone(r))} ?</a></p></article>`;
        const ld = { '@context': 'https://schema.org', '@graph': [ORG] };
        const html = render(head({ title, desc, url: paysUrl(r), img: img?.src, imgAlt: img?.alt, ld }), body, true)
          .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${site}${r.id}/"`);
        write(r.id, html);
        if (r.id.includes('-')) write(r.id.replace(/-/g, ''), html);
      };
      for (const r of [...GRANDS_PAYS, ...REGIONS]) { const list = ranked(r.ids); if (list.length) await landing(r, list); }

      // ---------- Accueil : contenu indexable ----------
      {
        const n = places.length;
        const title = `Que voir dans le Finistère ? ${pep(n)} à découvrir | ${BRAND}`;
        const desc = 'Carte interactive des pépites à voir dans le Finistère : pointe du Raz, phares, île de Sein, Locronan… Histoire, anecdotes, archives et guide audio.';
        const body = `<article class="seo-article">
    <h1>Que voir dans le Finistère ?</h1>
    <p>GuideMe.bzh raconte les pépites du Finistère : leur histoire, leurs anecdotes insolites, des photos d'archives, un guide audio et les infos pratiques pour y aller. ${n} spots à découvrir sur la carte.</p>
    ${GRANDS_PAYS.map((g) => `<section><h2><a href="${base}pays/${g.id}/">${esc(g.label)}</a></h2>${g.pays.filter((r) => ranked(r.ids).length).map((r) => `<h3><a href="${base}pays/${r.id}/">${esc(r.label)}</a></h3><ul>${ranked(r.ids).map((p) => `<li><a href="${base}lieu/${p.id}/">${esc(p.title)}</a> · ${esc(p.commune.split(' · ')[0])}</li>`).join('')}</ul>`).join('')}</section>`).join('')}
  </article>`;
        const ld = {
          '@context': 'https://schema.org',
          '@graph': [
            ORG,
            { '@type': 'WebSite', '@id': `${site}#site`, url: site, name: BRAND, description: desc, inLanguage: 'fr-FR', publisher: { '@id': `${site}#org` } },
            { '@type': 'ItemList', name: 'Que voir dans le Finistère', numberOfItems: n, itemListElement: places.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: pageUrl(p), name: p.shortTitle })) },
          ],
        };
        // Téléphone : la photo de la première carte de lieu (le plus grand élément affiché) est demandée tout de
        // suite, sans attendre l'app (même ordre et même taille que la liste : RANK, vignette 640 px)
        const rank = (id) => { const i = RANK.indexOf(id); return i < 0 ? 999 : i; };
        const first = [...places].sort((a, b) => rank(a.id) - rank(b.id))[0];
        const m = String(first?.thumb || first?.hero?.src || '').match(/^(.*\/photos\/(?:studio\/)?)([^/]+\.webp)$/);
        const railImg = m ? `<link rel="preload" as="image" href="${esc(`${m[1]}w640/${m[2]}`)}" type="image/webp" media="(max-width: 899px)" fetchpriority="high" />` : '';
        fs.writeFileSync(path.join(outDir, 'index.html'), render(`${head({ title, desc, url: site, img: OG_HOME, imgAlt: 'GuideMe.bzh : à la conquête du Finistère, la carte des pépites du Penn-ar-bed', ld })}\n    ${railImg}`, body, true));
        sitemap.unshift({ url: site, lastmod: gitDate('src/data/places'), images: [] });
      }

      // ---------- Confidentialité et mentions légales (lien demandé par Google pour la connexion) ----------
      {
        const url = `${site}confidentialite/`;
        const title = `Confidentialité et mentions légales | ${BRAND}`;
        const desc = 'Les données gardées par GuideMe.bzh (compte, progression, mesure d\'audience sans cookie), pourquoi, combien de temps, et comment exercer tes droits.';
        const mail = '<a href="mailto:contact@guideme.bzh">contact@guideme.bzh</a>';
        const body = `<header class="seo-top"><a class="seo-brand" href="${base}">GuideMe<span>.bzh</span></a><a class="seo-map" href="${base}">Voir la carte</a></header>
  <article class="seo-article">
    <h1>Confidentialité</h1>
    <p><em>Mise à jour : 10 décembre 2026</em></p>
    <p>En bref : GuideMe.bzh garde le moins de données possible, n'affiche pas de publicité et ne vend ni ne partage tes données. Sans compte, ta progression reste sur ton appareil.</p>

    <h2>Qui est responsable</h2>
    <p>Kevin Cudennec, éditeur de GuideMe.bzh (pour la société GuideMe.bzh, en cours de création). Contact : ${mail}.</p>

    <h2>Sans compte</h2>
    <p>Tes pépites visitées, ta to-do list et tes réglages (prénom, affichage de ta position…) sont enregistrés dans ton navigateur (stockage local), sur ton appareil. Ils ne sont pas envoyés à GuideMe. Ta position, si tu l'actives, sert à te placer sur la carte et à connaître ta ville (voir « Ta ville » plus bas) : ta position précise n'est ni enregistrée ni transmise à GuideMe.</p>

    <h2>Ta ville</h2>
    <p>Quand tu actives ta position, GuideMe demande le nom de ta commune à l'API Géo de l'État (geo.api.gouv.fr), en lui envoyant ta position arrondie à environ 100 mètres. Seule la commune est gardée : sur ton appareil, dans ton compte si tu en as un, et dans la mesure d'audience ci-dessous (pour savoir d'où viennent les joueurs).</p>

    <h2>Avec un compte</h2>
    <ul>
      <li><strong>Données gardées</strong> : ton adresse e-mail, ton prénom, et si tu te connectes avec Google, ton nom et ta photo de profil transmis par Google ; ta progression (pépites cochées « visité » ou « to-do », avec leur date), ton camp Léon ou Cornouaille et ta commune si tu as activé ta position.</li>
      <li><strong>Pourquoi</strong> : te connecter et retrouver ta progression sur tous tes appareils (fonctionnement du service que tu demandes).</li>
      <li><strong>Combien de temps</strong> : tant que ton compte existe. Quand tu le supprimes, ton compte et ta progression sont effacés aussitôt.</li>
      <li><strong>Où</strong> : chez Supabase, qui héberge les comptes de GuideMe dans un centre de données de l'Union européenne.</li>
    </ul>

    <h2>Connexion avec Google</h2>
    <p>Si tu choisis « Continuer avec Google », Google te demande ton accord puis transmet à GuideMe ton nom, ton adresse e-mail et ta photo de profil. GuideMe ne reçoit pas ton mot de passe et n'a accès à rien d'autre dans ton compte Google. La façon dont Google traite tes données est décrite dans ses <a href="https://policies.google.com/privacy?hl=fr" rel="noreferrer">règles de confidentialité</a>.</p>

    <h2>Mesure d'audience</h2>
    <p>Pour savoir quelles pages et quelles pépites intéressent, et d'où viennent les visiteurs, GuideMe compte les visites avec son propre outil, conçu pour respecter les conditions d'exemption de consentement de la CNIL :</p>
    <ul>
      <li>pas de cookie, pas d'adresse IP, pas d'e-mail ni de nom ;</li>
      <li>ton navigateur tire au hasard un identifiant, que GuideMe ne garde que sous forme d'empreinte ; le pays est estimé d'après le fuseau horaire ; de la page d'où tu viens, seul le nom du site est gardé (ex. instagram.com) ;</li>
      <li>sont comptés : les pages vues, les fiches ouvertes, les pépites cochées, les clics sur quelques boutons (dont le vote Léon ou Cornouaille), la commune quand tu actives ta position, le type d'appareil (mobile, tablette, ordinateur) ;</li>
      <li>ces chiffres servent uniquement à des statistiques, ne sont jamais croisés avec un compte ni transmis à qui que ce soit, et sont supprimés au bout de 25 mois.</li>
    </ul>
    <p>Tu peux t'y opposer sur cet appareil : <button type="button" class="seo-map" id="gm-optout">Ne plus compter mes visites</button></p>

    <h2>Services extérieurs</h2>
    <p>Pour afficher certains contenus, ton navigateur se connecte directement à d'autres services, qui reçoivent alors ton adresse IP comme pour tout site web :</p>
    <ul>
      <li><strong>Hébergement du site</strong> : GitHub Pages (GitHub, Inc., États-Unis).</li>
      <li><strong>Carte</strong> : fonds de carte OpenFreeMap, relief Amazon Web Services.</li>
      <li><strong>Ta commune</strong> : API Géo de l'État (geo.api.gouv.fr), seulement si tu actives ta position.</li>
      <li><strong>Photos</strong> : Wikimedia Commons et fonds d'archives, cités sous chaque photo.</li>
      <li><strong>Vidéos</strong> : lecteurs officiels de YouTube (mode sans cookie), Vimeo, Dailymotion ou Facebook. La plupart ne se chargent que lorsque tu lances la vidéo ; les films d'archives Vimeo s'affichent avec la fiche.</li>
    </ul>

    <h2>Cookies</h2>
    <p>GuideMe ne dépose aucun cookie publicitaire ni de mesure d'audience. Il utilise le stockage local de ton navigateur uniquement pour faire fonctionner l'app : ta progression, tes réglages, ta session de connexion et l'identifiant de mesure décrit plus haut. Tu peux tout effacer depuis les réglages de ton navigateur (données du site guideme.bzh).</p>

    <h2>Tes droits</h2>
    <p>Tu peux accéder à tes données, les corriger, les récupérer, les faire effacer, t'opposer à leur utilisation ou la limiter. Pour supprimer ton compte : <strong>Mon compte › Réglages › Supprimer mon compte</strong>. Pour tout le reste, écris à ${mail} : réponse sous un mois au plus tard. Si tu estimes que tes droits ne sont pas respectés, tu peux adresser une réclamation à la <a href="https://www.cnil.fr/fr/plaintes" rel="noreferrer">CNIL</a>.</p>

    <h2>Mentions légales</h2>
    <dl>
      <dt>Éditeur</dt><dd>Kevin Cudennec, pour la société GuideMe.bzh (en cours de création) · ${mail}</dd>
      <dt>Directeur de la publication</dt><dd>Kevin Cudennec</dd>
      <dt>Hébergeur</dt><dd>GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis</dd>
    </dl>
    <p><a href="${base}">Retour à la carte des pépites du Finistère</a></p>
  </article>`;
        const ld = { '@context': 'https://schema.org', '@graph': [ORG, { '@type': 'WebPage', '@id': `${url}#page`, url, name: title, description: desc, inLanguage: 'fr-FR', publisher: { '@id': `${site}#org` } }] };
        write('confidentialite', render(head({ title, desc, url, ld }), body));
      }

      // ---------- Explorer : catalogue de toutes les pépites (l'app s'y ouvre, filtres dans l'adresse) ----------
      {
        const n = places.length;
        const url = `${site}explorer/`;
        const title = `Explorer les ${n} pépites du Finistère | ${BRAND}`;
        const desc = 'Toutes les pépites du Finistère en un coup d\'œil : phares, sites naturels, patrimoine, légendes… Cherche un lieu, une commune, et filtre par type ou par territoire.';
        const rank = (id) => { const i = RANK.indexOf(id); return i < 0 ? 999 : i; };
        const list = [...places].sort((a, b) => rank(a.id) - rank(b.id));
        const body = `<article class="seo-article"><h1>Explorer les pépites du Finistère</h1><ul>${list.map((p) => `<li><a href="${base}lieu/${p.id}/">${esc(p.title)}</a> · ${esc(p.commune.split(' · ')[0])}</li>`).join('')}</ul></article>`;
        const ld = { '@context': 'https://schema.org', '@graph': [ORG, { '@type': 'CollectionPage', '@id': `${url}#page`, url, name: title, description: desc, inLanguage: 'fr-FR', publisher: { '@id': `${site}#org` } }, { '@type': 'ItemList', numberOfItems: n, itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: pageUrl(p), name: p.shortTitle })) }] };
        write('explorer', render(head({ title, desc, url, img: OG_HOME, ld }), body));
        sitemap.push({ url, lastmod: gitDate('src/data/places'), images: [] });
      }

      // ---------- Anciennes fiches fusionnées : page de redirection ----------
      // anciennes adresses de pays renommés : /pays/aven/ et /aven/ → nouvelle adresse
      const { REGION_ALIASES } = await import(new URL('../src/data/meta.js', import.meta.url).href + v);
      for (const [from, to] of Object.entries(REGION_ALIASES)) {
        for (const [dir, url] of [[path.join('pays', from), `pays/${to}/`], [from, `${to}/`]]) {
          write(dir, `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${BRAND}</title><meta name="robots" content="noindex"><link rel="canonical" href="${site}${url}"><meta http-equiv="refresh" content="0; url=${base}${url}"><script>location.replace('${base}${url}' + location.search + location.hash)</script></head><body><p><a href="${base}${url}">Ce pays a changé d'adresse : continuer</a></p></body></html>\n`);
        }
      }
      for (const [from, to] of Object.entries(MOVED)) {
        const dest = `${site}lieu/${to}/`;
        write(path.join('lieu', from), `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${BRAND}</title><meta name="robots" content="noindex"><link rel="canonical" href="${dest}"><meta http-equiv="refresh" content="0; url=${base}lieu/${to}/"><script>location.replace('${base}lieu/${to}/' + location.search + location.hash)</script></head><body><p><a href="${base}lieu/${to}/">Cette fiche a rejoint une autre fiche : continuer</a></p></body></html>\n`);
      }

      // ---------- 404 (GitHub Pages) ----------
      fs.writeFileSync(path.join(outDir, '404.html'), shell
        .replace(/<title>[\s\S]*?<\/title>/, `<title>Page introuvable | ${BRAND}</title>`)
        .replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>')
        .replace('<div id="root"></div>', `<div id="root"><article class="seo-article"><h1>Page introuvable</h1><p><a href="${base}">Retour à la carte des pépites du Finistère</a></p></article></div>`));

      // ---------- sitemap.xml (avec images) et robots.txt ----------
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemap.map((s) => `  <url><loc>${s.url}</loc><lastmod>${s.lastmod}</lastmod>${s.images.map((m) => `<image:image><image:loc>${esc(abs(m.src))}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`);
      fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: ${base}admin/\n\nSitemap: ${site}sitemap.xml\n`);
      // ---------- llms.txt : présentation du site pour les assistants IA (format llmstxt.org), invisible pour les visiteurs ----------
      const llms = [
        `# ${BRAND}`, '',
        `> Guide gratuit et ludique du Finistère (Bretagne) : ${places.length} lieux remarquables (pointes, phares, chapelles, mégalithes, ports…) racontés en français, avec leur histoire, leurs anecdotes, leurs légendes et des infos pratiques. Le visiteur coche les lieux qu'il a vus et part à la conquête du Finistère.`, '',
        'Les textes sont rédigés à partir de sources citées sur chaque fiche (Wikipédia, base Mérimée, archives de l’INA, sites officiels) et de recherches sur le terrain. Les faits établis sont distingués des traditions et des légendes. Les photos sont libres de droits (Wikimedia Commons), avec auteur et licence ; les images générées par IA sont signalées. Chaque fiche indique sa date de mise à jour.', '',
        ...GRANDS_PAYS.flatMap((g) => {
          const rs = g.pays.filter((r) => ranked(r.ids).length);
          if (!rs.length) return [];
          return [`## ${g.label}`, '', `- [Tous les lieux : ${g.label}](${paysUrl(g)})`, ...rs.flatMap((r) => [`- [${r.label}](${paysUrl(r)})`, ...ranked(r.ids).map((p) => `  - [${p.title}](${pageUrl(p)}) : ${p.teaser.split(/(?<=[.!?])\s/)[0]}`)]), ''];
        }),
        '## Optional', '', `- [Plan du site](${site}sitemap.xml)`, '',
      ].join('\n');
      fs.writeFileSync(path.join(outDir, 'llms.txt'), llms);
      console.log(`prerender : ${places.length} pages de lieux, ${hubs} pages de pays, accueil, sitemap.xml (${sitemap.length} URL)`);
    },
  };
}
