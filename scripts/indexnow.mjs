// IndexNow (Bing, Yandex, Seznam, Naver…) : signale aux moteurs les pages nouvelles ou modifiées,
// pour qu'ils les explorent sans attendre leur prochain passage. Lancé par le déploiement (.github/workflows/deploy.yml).
//   node scripts/indexnow.mjs list <site>   (avant la mise en ligne) compare dist/sitemap.xml au sitemap en ligne
//                                           et écrit la liste des adresses changées (JSON) sur la sortie
//   (INDEXNOW_TOUT=1 : toutes les adresses, via « Run workflow » sur GitHub)
//   node scripts/indexnow.mjs send <site>   (après la mise en ligne) envoie la liste lue dans INDEXNOW_URLS
// La clé est publique par nature : le fichier public/<clé>.txt prouve aux moteurs que le site nous appartient.
import { readFileSync, readdirSync } from 'node:fs';

const [mode, site] = process.argv.slice(2);
if (!site) { console.error('usage : node scripts/indexnow.mjs list|send https://guideme.bzh/'); process.exit(1); }
const SITE = site.endsWith('/') ? site : `${site}/`;
const KEY = readdirSync(new URL('../public/', import.meta.url)).map((f) => f.match(/^([0-9a-f]{32})\.txt$/)?.[1]).find(Boolean);

// <loc> → <lastmod> d'un sitemap
const entries = (xml) => new Map([...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [m[1], m[2] || '']));

if (mode === 'list') {
  const next = entries(readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8'));
  let live = new Map();
  try {
    const r = await fetch(`${SITE}sitemap.xml`, { signal: AbortSignal.timeout(15000) });
    if (r.ok) live = entries(await r.text());
  } catch { /* site injoignable : toutes les adresses sont signalées */ }
  // Adresses nouvelles ou dont la date de mise à jour a changé (l'accueil change à chaque déploiement : ignoré
  // s'il est seul, pour ne pas solliciter les moteurs sans raison)
  const changed = [...next].filter(([loc, mod]) => live.get(loc) !== mod).map(([loc]) => loc);
  const out = process.env.INDEXNOW_TOUT ? [...next.keys()] : changed.length === 1 && changed[0] === SITE ? [] : changed;
  process.stdout.write(JSON.stringify(out));
} else if (mode === 'send') {
  const urls = JSON.parse(process.env.INDEXNOW_URLS || '[]');
  if (!urls.length) { console.log('IndexNow : aucune page nouvelle ou modifiée'); process.exit(0); }
  if (!KEY) { console.error('IndexNow : clé absente de public/'); process.exit(1); }
  const host = new URL(SITE).host;
  const body = JSON.stringify({ host, key: KEY, keyLocation: `${SITE}${KEY}.txt`, urlList: urls.slice(0, 10000) });
  // Service commun, puis Bing directement s'il est indisponible (erreur 5xx passagère) ; deux essais chacun
  let r;
  for (const api of ['https://api.indexnow.org/indexnow', 'https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow', 'https://www.bing.com/indexnow']) {
    try {
      r = await fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body, signal: AbortSignal.timeout(20000) });
      console.log(`${api} : ${r.status}`);
      if (r.status < 500) break;
    } catch (e) { console.log(`${api} : ${e.message}`); }
    await new Promise((ok) => setTimeout(ok, 10000));
  }
  if (!r) { console.log('::warning::IndexNow injoignable'); process.exit(0); }
  console.log(`IndexNow : ${urls.length} adresse(s) envoyée(s), réponse ${r.status}`);
  urls.forEach((u) => console.log(`  ${u}`));
  // 200 / 202 : reçu. Une erreur n'empêche pas la mise en ligne (déjà faite) : simple avertissement.
  if (r.status >= 300) console.log(`::warning::IndexNow a répondu ${r.status} : ${await r.text()}`);
} else {
  console.error(`mode inconnu : ${mode}`); process.exit(1);
}
