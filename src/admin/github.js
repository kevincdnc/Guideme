// Publication depuis le Studio : les modifications sont enregistrées dans le dépôt GitHub du site, en un seul
// commit (src/data/studioPublished.js + les photos ajoutées depuis l'ordinateur dans public/photos/studio/).
// Le site se reconstruit tout seul après chaque commit sur main (.github/workflows/deploy.yml).
// La clé d'accès (jeton GitHub « fine-grained », limité au dépôt, droit Contents en écriture) reste dans cet
// onglet du navigateur : elle n'est jamais écrite dans le code du site.
const KEY = 'guideme:studio:github';
const FILE = 'src/data/studioPublished.js';
const HEADER = `// Modifications de fiches publiées depuis l'admin (/admin, bouton « Publier »).
// Ce fichier est réécrit par le Studio via l'API GitHub : ne pas l'éditer à la main pendant qu'une
// publication est en cours. Les valeurs ci-dessous remplacent les champs des fiches (src/data/places.js).
// Les photos ajoutées depuis le Studio sont dans public/photos/studio/ (chemins relatifs « photos/… »).
`;

// Dépôt, branche et clé : gardés dans ce navigateur (localStorage), pour ne saisir la clé qu'une fois.
// Choix assumé (un seul administrateur) : la clé doit rester limitée au dépôt Guideme (Contents seulement),
// pour qu'une éventuelle faille du site public ne puisse rien toucher d'autre.
const TOKEN_KEY = 'guideme:studio:token';
export function readSettings() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { /* stockage indisponible */ }
  let token = '';
  try {
    token = localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || s.token || '';
    // anciennes versions (clé dans l'onglet, ou dans les réglages) : rangée à sa place définitive
    if (token && !localStorage.getItem(TOKEN_KEY)) localStorage.setItem(TOKEN_KEY, token);
    sessionStorage.removeItem(TOKEN_KEY);
    if (s.token) { delete s.token; localStorage.setItem(KEY, JSON.stringify(s)); }
  } catch { /* stockage indisponible */ }
  return { repo: 'kevincdnc/Guideme', branch: 'main', ...s, token };
}
export function writeSettings({ token, ...s }) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* stockage indisponible */ }
  try { if (token) localStorage.setItem(TOKEN_KEY, token); else localStorage.removeItem(TOKEN_KEY); } catch { /* stockage indisponible */ }
}

async function gh(s, path, opts = {}) {
  const r = await fetch(`https://api.github.com/repos/${s.repo}${path}`, {
    ...opts,
    headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${s.token}`, 'X-GitHub-Api-Version': '2022-11-28', ...(opts.body ? { 'Content-Type': 'application/json' } : {}) },
  });
  if (!r.ok) {
    let msg = '';
    try { msg = (await r.json()).message || ''; } catch { /* ignore */ }
    const why = r.status === 401 ? 'clé refusée (expirée ou mal copiée)'
      : /rate limit/i.test(msg) ? 'GitHub limite le nombre d\'essais : patiente quelques minutes et réessaie'
      : r.status === 403 ? 'cette clé n\'a pas le droit d\'écrire dans le dépôt (permission « Contents : Read and write »)'
        : r.status === 404 ? 'dépôt introuvable avec cette clé (nom du dépôt, ou dépôt non sélectionné dans la clé)'
          : r.status === 409 || r.status === 422 ? 'le dépôt a changé pendant la publication : réessaie'
            : `erreur ${r.status}`;
    throw new Error(/rate limit/i.test(msg) ? why : `${why}${msg ? ` — ${msg}` : ''}`);
  }
  return r.status === 204 ? null : r.json();
}

// Vérifie la clé : lecture du dépôt et droit d'écriture
export async function testAccess(s) {
  const repo = await gh(s, '');
  if (!repo.permissions?.push) throw new Error('la clé permet de lire le dépôt mais pas d\'y écrire (permission « Contents : Read and write »)');
  return repo.full_name;
}

const b64utf8 = (str) => { const bytes = new TextEncoder().encode(str); let bin = ''; bytes.forEach((b) => { bin += String.fromCharCode(b); }); return btoa(bin); };
const shortHash = async (str) => { const h = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(str)); return [...new Uint8Array(h)].slice(0, 5).map((b) => b.toString(16).padStart(2, '0')).join(''); };

// Lit la version en ligne des modifications publiées (pour ne rien écraser de ce qui a été publié ailleurs)
async function readPublished(s, ref) {
  try {
    const f = await gh(s, `/contents/${FILE}?ref=${ref}`);
    const txt = new TextDecoder().decode(Uint8Array.from(atob(f.content.replace(/\n/g, '')), (ch) => ch.charCodeAt(0)));
    const body = txt.slice(txt.indexOf('export default') + 'export default'.length).trim().replace(/;\s*$/, '');
    return JSON.parse(body);
  } catch { return {}; }
}

/**
 * Publie les brouillons : un commit sur la branche, avec les photos locales en fichiers.
 * Renvoie { sha, url, drafts } — `drafts` : brouillons dont les photos locales pointent désormais vers le site.
 */
export async function publish(s, drafts, names, base) {
  // si le dépôt bouge pendant l'envoi (une autre mise à jour au même moment), on repart de la
  // nouvelle version et on réessaie tout seul, sans rien perdre
  for (let i = 0; ; i++) {
    try { return await publishOnce(s, drafts, names, base); } catch (e) {
      if (i >= 3 || !/a changé pendant/.test(e.message)) throw e;
      await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
    }
  }
}
async function publishOnce(s, drafts, names, base) {
  const ref = await gh(s, `/git/ref/heads/${s.branch}`);
  const head = ref.object.sha;
  const commit = await gh(s, `/git/commits/${head}`);
  const published = await readPublished(s, head);
  const tree = [];
  const nextDrafts = {};
  const localSrc = {}; // adresse définitive → image locale, pour l'affichage avant la mise en ligne
  for (const [id, d] of Object.entries(drafts)) {
    const out = { ...d };
    const shown = { ...d };
    const moved = {};
    const fix = async (x) => {
      if (!x || typeof x.src !== 'string' || !x.src.startsWith('data:')) return [x, x];
      const [meta, data] = x.src.split(',');
      const ext = /image\/png/.test(meta) ? 'png' : /image\/jpe?g/.test(meta) ? 'jpg' : 'webp';
      const name = `photos/studio/${id}-${await shortHash(data)}.${ext}`;
      const blob = await gh(s, '/git/blobs', { method: 'POST', body: JSON.stringify({ content: data, encoding: 'base64' }) });
      tree.push({ path: `public/${name}`, mode: '100644', type: 'blob', sha: blob.sha });
      const { local, ...rest } = x; // eslint-disable-line no-unused-vars
      localSrc[base + name] = x.src;
      moved[x.src] = name;
      return [{ ...rest, src: name }, { ...rest, src: base + name }];
    };
    if (d.hero) [out.hero, shown.hero] = await fix(d.hero);
    if (d.photos) {
      const pairs = await Promise.all(d.photos.map(fix));
      out.photos = pairs.map((p) => p[0]);
      shown.photos = pairs.map((p) => p[1]);
    }
    if (d.archives) {
      const pairs = await Promise.all(d.archives.map(fix));
      out.archives = pairs.map((p) => p[0]);
      shown.archives = pairs.map((p) => p[1]);
    }
    // ordre de la galerie : les images locales prennent leur adresse définitive
    if (d.galleryOrder) {
      out.galleryOrder = d.galleryOrder.map((x) => moved[x] || x);
      shown.galleryOrder = d.galleryOrder.map((x) => (moved[x] ? base + moved[x] : x));
    }
    published[id] = { ...(published[id] || {}), ...out };
    nextDrafts[id] = shown;
  }
  const content = `${HEADER}export default ${JSON.stringify(published, null, 1)};\n`;
  const fileBlob = await gh(s, '/git/blobs', { method: 'POST', body: JSON.stringify({ content: b64utf8(content), encoding: 'base64' }) });
  tree.push({ path: FILE, mode: '100644', type: 'blob', sha: fileBlob.sha });
  const newTree = await gh(s, '/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: commit.tree.sha, tree }) });
  const message = `Admin : ${names.length > 1 ? `${names.length} fiches` : 'fiche'} ${names.join(', ')}\n\nPublié depuis l'admin (/admin).`;
  const c = await gh(s, '/git/commits', { method: 'POST', body: JSON.stringify({ message, tree: newTree.sha, parents: [head] }) });
  await gh(s, `/git/refs/heads/${s.branch}`, { method: 'PATCH', body: JSON.stringify({ sha: c.sha, force: false }) });
  return { sha: c.sha, url: `https://github.com/${s.repo}/commit/${c.sha}`, drafts: nextDrafts, localSrc };
}

// État de la mise en ligne (si la clé a le droit « Actions : Read ») : 'queued' | 'in_progress' | 'success' | 'failure' | null
export async function deployStatus(s, sha) {
  try {
    const r = await gh(s, `/actions/runs?head_sha=${sha}&per_page=1`);
    const run = r.workflow_runs?.[0];
    if (!run) return { state: 'queued' };
    return { state: run.status === 'completed' ? run.conclusion : run.status, url: run.html_url };
  } catch { return null; }
}
