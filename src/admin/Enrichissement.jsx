// Studio › Enrichissement : ce que l'administrateur rapporte du terrain (livres, panneaux, brochures).
// Pour chaque document : notice, résumé, infos extraites (avec leur destination : fiche, pays, lieu à créer,
// Finistère) et inventaire des images (pour proposer la bonne photo au bon moment, libre ou à acheter).
// Données : src/admin/data/enrich/ (les scans eux-mêmes restent privés, hors du dépôt public).
import { useMemo, useState } from 'react';
import { PLACES } from '../data/places.js';
import { GRANDS_PAYS, REGIONS } from '../data/meta.js';
import { DOCUMENTS, DATA, COMMUNE_PAYS } from './data/enrich/documents.js';
import RESERVE from './data/reserve.js';
import { ideaState } from './Reserve.jsx';
import { ENRICHED_REGIONS, BALANCED_REGIONS } from './data/ficheStatus.js';
import { readDrafts, pick } from './drafts.js';
import { extractAtoms, ficheTexts, norm } from './enrichment.js';

const placeOf = (id) => PLACES.find((p) => p.id === id);
const regionLabel = (id) => REGIONS.find((r) => r.id === id)?.label || id;
const docOf = (id) => DOCUMENTS.find((d) => d.id === id);
// Nom court d'un document : nom du premier auteur (sans les compléments entre parenthèses) et année
const short = (d) => `${d.author.split(/\s*[(,;]|\s+et\s+/)[0].trim().split(' ').pop()} ${d.year}`;

// Destination normalisée : une fiche inconnue devient un pays (si c'en est un) ou un lieu à créer
function resolve(d) {
  if (d.kind === 'fiche' && !placeOf(d.id)) return REGIONS.some((r) => r.id === d.id) ? { kind: 'pays', id: d.id } : { kind: 'lieu', name: d.id, commune: d.id };
  if (d.kind === 'territoire') return { kind: 'finistere' };
  return d;
}
const keyOf = (d) => (d.kind === 'fiche' || d.kind === 'pays' ? `${d.kind}:${d.id}` : d.kind === 'lieu' ? `lieu:${d.commune}` : d.kind);
function labelOf(key) {
  const [kind, id] = key.split(/:(.*)/);
  if (kind === 'fiche') return placeOf(id)?.shortTitle || id;
  if (kind === 'pays') return regionLabel(id);
  if (kind === 'lieu') return id;
  return kind === 'bretagne' ? 'Bretagne' : 'Finistère (général)';
}
const CHIP = { fiche: ['fiche', 'Fiche'], pays: ['pays', 'Pays'], lieu: ['new', 'Lieu à créer'], finistere: ['fin', 'Finistère'], bretagne: ['fin', 'Bretagne'] };

function DestChip({ d }) {
  const [cls, label] = CHIP[d.kind];
  const name = d.kind === 'fiche' ? placeOf(d.id)?.shortTitle : d.kind === 'pays' ? regionLabel(d.id) : d.kind === 'lieu' ? (d.name === d.commune ? d.name : `${d.name} (${d.commune})`) : '';
  return <span className={`en-dest en-dest--${cls}`}>{name ? `${label} · ${name}` : label}</span>;
}

// Tout ce qui a été extrait, à plat, avec la destination résolue
function useCorpus() {
  return useMemo(() => {
    const infos = [], photos = [];
    for (const doc of DOCUMENTS) {
      const data = DATA[doc.id] || { infos: [], photos: [] };
      data.infos.forEach((i) => infos.push({ ...i, doc: doc.id, dests: i.dests.map(resolve) }));
      data.photos.forEach((p) => photos.push({ ...p, doc: doc.id, dests: p.dests.map(resolve) }));
    }
    return { infos, photos };
  }, []);
}

// Une info pour une fiche est-elle déjà sur la fiche ? (mêmes repères que le score d'enrichissement :
// dates, chiffres, noms propres absents du texte de la fiche)
function useNovelty(infos) {
  return useMemo(() => {
    const refs = {};
    const ref = (id) => (refs[id] ??= norm(ficheTexts(placeOf(id)).join(' ')));
    const out = {};
    for (const i of infos) {
      const f = i.dests.find((d) => d.kind === 'fiche');
      if (!f) continue;
      const atoms = extractAtoms(i.text);
      const fresh = atoms.filter((a) => !ref(f.id).includes(a.kind === 'nom' ? a.key : norm(a.key)));
      out[i.id] = atoms.length ? (fresh.length ? { state: 'new', n: fresh.length, of: atoms.length } : { state: 'known' }) : { state: 'unknown' };
    }
    return out;
  }, [infos]);
}

// Idées de la réserve rédigées à partir d'une info (champ `info` de l'idée), avec leur état
function useReserveLinks() {
  return useMemo(() => {
    const drafts = readDrafts();
    const out = {};
    for (const idea of RESERVE) {
      if (!idea.info) continue;
      const original = pick(placeOf(idea.place));
      const value = drafts[idea.place] ? { ...original, ...drafts[idea.place] } : original;
      out[idea.info] = { idea, state: ideaState(idea, value, original) };
    }
    return out;
  }, []);
}

// Notes de lecture : *titre d'œuvre* en italique, `champ` sans les accents graves
const Rich = ({ text }) => text.replace(/`([^`]+)`/g, '$1').split(/\*([^*]+)\*/).map((t, i) => (i % 2 ? <i key={i}>{t}</i> : t));

const RESERVE_LABEL = { todo: 'Rédigée · en réserve', archive: 'Archivée (sous 5)', draft: 'Ajoutée · à publier', live: 'En ligne', out: 'Écartée' };

function InfoRow({ info, ctx, showDoc }) {
  const { novelty, links, openFiche } = ctx;
  const fiche = info.dests.find((d) => d.kind === 'fiche');
  const pays = info.dests.find((d) => d.kind === 'pays');
  const link = links[info.id];
  const nv = novelty[info.id];
  let status;
  if (link) status = <span className={`st-pill${link.state === 'draft' ? ' st-pill--draft' : ''}`}>{link.idea.type === 'note' && link.state === 'todo' ? 'Point à vérifier · en réserve' : RESERVE_LABEL[link.state]}</span>;
  else if (fiche) status = nv.state === 'known' ? <span className="st-pill en-pill--muted">Déjà sur la fiche</span>
    : nv.state === 'new' ? <span className="st-pill st-pill--draft">Neuf pour la fiche · {nv.n} élément{nv.n > 1 ? 's' : ''} absent{nv.n > 1 ? 's' : ''}</span>
      : <span className="st-pill en-pill--muted">À comparer</span>;
  else if (pays) status = <span className="st-pill en-pill--muted">En attente de la page {regionLabel(pays.id)}</span>;
  return (
    <article className="en-info">
      <div className="en-info-top">
        {info.dests.map((d) => <DestChip key={keyOf(d) + (d.name || '')} d={d} />)}
        {info.flag === 'doute' && <span className="en-flag en-flag--doute">À vérifier</span>}
        {info.flag === 'tradition' && <span className="en-flag">Tradition</span>}
        <span className="en-page">{showDoc && `${short(docOf(info.doc))} · `}{info.page ? (/^\d/.test(info.page) ? `p. ${info.page}` : info.page) : ''}</span>
      </div>
      <p><Rich text={info.text} /></p>
      {info.breton && <small lang="br">Texte breton : <em>{info.breton}</em></small>}
      {info.note && <small><Rich text={info.note} /></small>}
      {(status || (fiche && link)) && (
        <div className="en-info-foot">
          {status}
          {link && <button className="st-link" onClick={() => openFiche(link.idea.place)}>Voir l'idée dans la fiche</button>}
        </div>
      )}
    </article>
  );
}

// Légende imprimée sur la carte, sans le numéro d'éditeur : « 3288 - DOUARNENEZ – Les Quais » → « Douarnenez – Les Quais »
function titleOf(p) {
  const m = p.caption.match(/«\s*([^»]+?)\s*»/);
  const t = (m ? m[1] : p.caption).replace(/^[\d?…. ]+[-–—.]\s*/, '').replace(/\s*[-–—]?\s*(ND|LL)\.?(\s*Phot\.?)?\s*$/, '');
  const SMALL = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'et', 'à', 'au', 'aux', 'en', 'sur', 'un', 'une']);
  return t.replace(/(?<![\p{L}])[\p{Lu}'’-]{2,}(?![\p{L}])/gu, (w, at) => {
    const low = w.toLowerCase();
    if (at > 0 && SMALL.has(low)) return low;
    return low.replace(/(^|['’-])(\p{L})/gu, (m, sep, c) => sep + c.toUpperCase());
  });
}
const commons = (q) => `https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search=${encodeURIComponent(q)}`;
const gallica = (q) => `https://gallica.bnf.fr/services/engine/search/sru?operation=searchRetrieve&version=1.2&query=${encodeURIComponent(`(gallica all "${q}")`)}`;

function PhotoCard({ p, showDoc }) {
  const title = titleOf(p);
  const card = p.kind === 'Carte postale';
  const target = p.dests.map((d) => (d.kind === 'fiche' ? placeOf(d.id)?.shortTitle : d.kind === 'pays' ? regionLabel(d.id) : d.kind === 'lieu' ? d.name : null)).filter(Boolean).join(', ');
  return (
    <article className="en-ph">
      <div className="en-ph-img">
        <span>{p.page && /^\d/.test(p.page) ? `p. ${p.page}` : p.page}</span>
        <em>{card ? 'Carte postale' : p.kind || 'Photographie'}{p.publisher ? ` · ${p.publisher.replace(/\s*\(.*$/, '')}` : ''}</em>
      </div>
      <b title={p.caption}>{title}</b>
      <p>{p.shows}</p>
      <span className="en-rights" title={card ? 'Carte ancienne : retrouver un original (Commons, Gallica, Cartolis) plutôt que le scan du livre' : undefined}><i className={`st-dot ${card ? 'st-dot--ok' : 'st-dot--wait'}`} />{card ? 'Domaine public probable' : p.rights || 'Droits à identifier'}</span>
      {(target || p.section) && <p className="en-ph-for">Pour : {p.section || target}</p>}
      <p className="en-ph-links">
        {showDoc && <span>{short(docOf(p.doc))}</span>}
        <a href={commons(title)} target="_blank" rel="noreferrer">Commons</a>
        <a href={gallica(title)} target="_blank" rel="noreferrer">Gallica</a>
      </p>
    </article>
  );
}

const FILTERS = [['fiche', 'Nos fiches'], ['pays', 'Pays'], ['lieu', 'Lieux à créer'], ['finistere', 'Finistère'], ['', 'Tout']];
const matches = (x, f) => !f || x.dests.some((d) => d.kind === f || (f === 'finistere' && d.kind === 'bretagne'));

// Deux colonnes : infos extraites et photos, filtrables par type de destination
function Matter({ infos, photos, ctx, showDoc, filter: initial = 'fiche', withFilter = true }) {
  const [filter, setFilter] = useState(initial);
  const [onlyNew, setOnlyNew] = useState(false);
  const fi = infos.filter((i) => matches(i, filter) && (!onlyNew || ctx.links[i.id] || ctx.novelty[i.id]?.state === 'new' || !i.dests.some((d) => d.kind === 'fiche')));
  const fp = photos.filter((p) => matches(p, filter));
  return (
    <>
      {withFilter && (
        <div className="en-toolbar">
          <div className="st-chips">
            {FILTERS.map(([k, l]) => (
              <button key={k} className={filter === k ? 'is-on' : ''} onClick={() => setFilter(k)}>
                {l} <span className="en-count">{infos.filter((i) => matches(i, k)).length}</span>
              </button>
            ))}
          </div>
          {(filter === 'fiche' || filter === '') && (
            <label className="en-check"><input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} /> Masquer ce qui est déjà sur nos fiches</label>
          )}
        </div>
      )}
      <div className="en-cols">
        <section>
          <h2 className="en-h2">Infos extraites <em>{fi.length}</em></h2>
          <div className="st-card en-list">
            {fi.length ? fi.map((i) => <InfoRow key={i.id} info={i} ctx={ctx} showDoc={showDoc} />) : <p className="en-empty">Aucune info pour ce filtre.</p>}
          </div>
        </section>
        <section>
          <h2 className="en-h2">Photos et cartes <em>{fp.length}</em></h2>
          <div className="st-card">
            {fp.length ? <div className="en-photos">{fp.map((p) => <PhotoCard key={p.id} p={p} showDoc={showDoc} />)}</div> : <p className="en-empty">Aucune image pour ce filtre.</p>}
          </div>
        </section>
      </div>
    </>
  );
}

function countsByKind(list) {
  const c = { fiche: new Set(), pays: new Set(), lieu: new Set(), finistere: 0 };
  list.forEach((x) => x.dests.forEach((d) => { if (d.kind === 'finistere' || d.kind === 'bretagne') c.finistere++; else c[d.kind].add(keyOf(d)); }));
  return c;
}
function DestSummary({ items }) {
  const c = countsByKind(items);
  return (
    <div className="en-nums">
      {c.fiche.size > 0 && <span className="en-dest en-dest--fiche">{c.fiche.size} fiches</span>}
      {c.pays.size > 0 && <span className="en-dest en-dest--pays">{c.pays.size} pays</span>}
      {c.lieu.size > 0 && <span className="en-dest en-dest--new">{c.lieu.size} lieux à créer</span>}
      {c.finistere > 0 && <span className="en-dest en-dest--fin">{c.finistere} Finistère</span>}
    </div>
  );
}

// Couverture : jamais copiée dans le dépôt (public, droits de l'éditeur), seulement affichée depuis un catalogue.
// Ordre d'essai : `cover` de la notice, Open Library puis Amazon par l'ISBN ; à défaut, la vignette grise.
const isbn10 = (isbn13) => {
  const d = isbn13.slice(3, 12);
  const k = (11 - ([...d].reduce((s, c, i) => s + Number(c) * (10 - i), 0) % 11)) % 11;
  return d + (k === 10 ? 'X' : k);
};
const coverUrls = (doc) => {
  const isbn = (doc.isbn || '').replace(/[^0-9X]/gi, '');
  return [doc.cover, isbn && `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`,
    (isbn.length === 10 || (isbn.length === 13 && isbn.startsWith('978'))) && `https://images-na.ssl-images-amazon.com/images/P/${isbn.length === 10 ? isbn : isbn10(isbn)}.01.L.jpg`].filter(Boolean);
};
function Cover({ doc, size }) {
  const urls = coverUrls(doc);
  const [n, setN] = useState(0);
  const cls = `en-cover${size ? ` en-cover--${size}` : ''}`;
  // Une image de 1 px (Amazon sans couverture) compte comme absente
  const next = (e) => (e.currentTarget.naturalWidth > 10 ? null : setN((i) => i + 1));
  if (n < urls.length) return <img className={`${cls} en-cover--img`} src={urls[n]} alt={`Couverture : ${doc.title}`} loading="lazy" referrerPolicy="no-referrer" onLoad={next} onError={() => setN((i) => i + 1)} />;
  return <div className={cls}><b>{doc.type}</b><span>{doc.year}</span></div>;
}

const SORTS = [['date', "Date d'ajout"], ['note', "Note d'enrichissement"]];
const added = (doc) => `${doc.scanned}#${String(DOCUMENTS.indexOf(doc)).padStart(3, '0')}`;
// Filtre de la liste : livres scannés et envoyés par l'équipe (origin: 'scan') ou lus en ligne par Claude
const ORIGINS = [['', 'Tous', () => true], ['scan', 'Mes scans', (d) => d.origin === 'scan'], ['web', 'Lus en ligne', (d) => d.origin !== 'scan']];
const fmtDate = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });

function Documents({ corpus, ctx, onOpen }) {
  const [sort, setSort] = useState('date');
  const [origin, setOrigin] = useState('');
  const docs = DOCUMENTS.filter((d) => ORIGINS.find(([k]) => k === origin)[2](d)).sort((x, y) => (sort === 'note' ? (y.rating?.score ?? -1) - (x.rating?.score ?? -1) : 0) || added(y).localeCompare(added(x)));
  const lieux = new Set(corpus.infos.concat(corpus.photos).flatMap((x) => x.dests.filter((d) => d.kind === 'lieu').map(keyOf)));
  const fresh = corpus.infos.filter((i) => ctx.links[i.id]?.state === 'todo' || (!ctx.links[i.id] && ctx.novelty[i.id]?.state === 'new')).length;
  return (
    <>
      <div className="st-kpis">
        {[[DOCUMENTS.length, 'documents lus'], [corpus.infos.length, 'infos extraites'], [fresh, 'infos neuves pour nos fiches'], [corpus.photos.length, 'photos inventoriées'], [lieux.size, 'lieux à créer cités']].map(([v, l]) => (
          <div key={l} className="st-kpi"><b>{v}</b><span>{l}</span></div>
        ))}
      </div>
      <div className="en-docs-head">
        <h2 className="en-h2">Documents <em>{docs.length}</em></h2>
        <div className="st-chips" role="group" aria-label="Filtrer les documents">
          {ORIGINS.map(([k, l, ok]) => (
            <button key={k} className={origin === k ? 'is-on' : ''} onClick={() => setOrigin(k)}>
              {l} <span className="en-count">{DOCUMENTS.filter(ok).length}</span>
            </button>
          ))}
        </div>
        <div className="st-seg" role="group" aria-label="Trier les documents">
          {SORTS.map(([k, l]) => <button key={k} className={sort === k ? 'is-on' : ''} onClick={() => setSort(k)}>{l}</button>)}
        </div>
      </div>
      <table className="st-table en-table en-doclist">
        <thead><tr><th>Document</th><th>Ajouté le</th><th>Note</th><th>Matière</th><th>Destinations</th></tr></thead>
        <tbody>
          {docs.map((doc) => {
            const data = DATA[doc.id];
            return (
              <tr key={doc.id} className="en-row" onClick={() => onOpen(doc.id)}>
                <td>
                  <div className="en-docline">
                    <Cover doc={doc} size="sm" />
                    <div><b>{doc.title}</b><small>{doc.author} · {doc.year}{doc.pages ? ` · ${doc.pages} p.` : ''}</small></div>
                  </div>
                </td>
                <td>{fmtDate(doc.scanned)}</td>
                <td>{doc.rating ? <span className="st-pill st-pill--draft">{doc.rating.score}/5</span> : '–'}</td>
                <td>{data.infos.length} infos<small>{data.photos.length} photos</small></td>
                <td><DestSummary items={[...data.infos, ...data.photos].map((x) => ({ ...x, dests: x.dests.map(resolve) }))} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

function Book({ doc, corpus, ctx }) {
  const infos = corpus.infos.filter((i) => i.doc === doc.id);
  const photos = corpus.photos.filter((p) => p.doc === doc.id);
  return (
    <>
      <div className="st-card en-head">
        <Cover doc={doc} size="big" />
        <div>
          <h1>{doc.title}</h1>
          <p className="en-meta">{doc.author} · {doc.publisher} · {doc.year}{doc.pages ? ` · ${doc.pages} pages` : ''}{doc.isbn && <> · ISBN {doc.isbn}</>}{doc.url && <> · <a href={doc.url} target="_blank" rel="noreferrer">Lire en ligne</a></>}</p>
          <p className="en-meta">Images : {doc.iconography}{doc.missing ? ` · ${doc.missing}` : ''}</p>
          <p className="en-sum"><b>Résumé. </b>{doc.summary}</p>
          <p className="en-new"><b>Ce qu'il apporte de neuf : </b>{doc.novelty}</p>
          {doc.rating && (
            <>
              <p className="en-new"><b>Note d'enrichissement : {doc.rating.score}/5. </b>{doc.rating.verdict}</p>
              {doc.rating.criteria.map(([k, v]) => <p key={k} className="en-meta"><b>{k} : </b>{v}</p>)}
            </>
          )}
          <DestSummary items={[...infos, ...photos]} />
        </div>
      </div>
      <Matter infos={infos} photos={photos} ctx={ctx} />
    </>
  );
}

// Tableau par destination : Finistère, puis Léon et Cornouaille (pays, puis leurs fiches)
function stats(corpus, ctx) {
  const s = {};
  const add = (x, kind) => x.dests.forEach((d) => {
    const k = keyOf(d);
    const r = (s[k] ??= { infos: 0, fresh: 0, photos: 0, docs: new Set(), names: new Set() });
    r[kind]++; r.docs.add(x.doc);
    if (d.kind === 'lieu') r.names.add(d.name);
    if (kind === 'infos' && d.kind === 'fiche' && (ctx.links[x.id]?.state === 'todo' || (!ctx.links[x.id] && ctx.novelty[x.id]?.state === 'new'))) r.fresh++;
  });
  corpus.infos.forEach((i) => add(i, 'infos'));
  corpus.photos.forEach((p) => add(p, 'photos'));
  return s;
}

function Bar({ v, max }) { return <div className="en-bar"><i style={{ flexBasis: `${Math.round((v / (max || 1)) * 100)}%` }} /></div>; }

function ByDest({ corpus, ctx, onOpen }) {
  const s = useMemo(() => stats(corpus, ctx), [corpus, ctx]);
  const zero = { infos: 0, fresh: 0, photos: 0, docs: new Set() };
  const get = (key) => s[key] || zero;
  const top = Object.entries(s).filter(([k]) => k.startsWith('fiche:')).sort((a, b) => (b[1].infos + b[1].photos) - (a[1].infos + a[1].photos))[0];
  const max = top ? top[1].infos + top[1].photos : 1;
  const docs = (r) => [...r.docs].map((id) => short(docOf(id))).join(', ') || '—';
  const vol = (r) => `${r.infos + r.photos} éléments réunis (${r.infos} infos, ${r.photos} photos)`;
  const row = (key, sub, indent) => {
    const r = get(key);
    const empty = !r.infos && !r.photos;
    return (
      <tr key={key} className={empty ? 'en-row is-empty' : 'en-row'} onClick={empty ? undefined : () => onOpen(key)}>
        <td>{indent && <span className="en-indent">↳ </span>}<b>{labelOf(key)}</b><small>{sub}</small></td>
        <td className="en-num">{r.infos}</td>
        <td className="en-num">{key.startsWith('fiche:') ? (r.fresh || '—') : '—'}</td>
        <td className="en-num">{r.photos}</td>
        <td>{docs(r)}</td>
        <td title={vol(r)}><Bar v={r.infos + r.photos} max={max} /></td>
      </tr>
    );
  };
  // Ligne d'un pays : total de ses fiches, avancement, et la matière propre à la page du pays
  const paysRow = (p) => {
    const fiches = p.ids.map((id) => get(`fiche:${id}`));
    const t = fiches.reduce((a, r) => ({ infos: a.infos + r.infos, fresh: a.fresh + r.fresh, photos: a.photos + r.photos }), { infos: 0, fresh: 0, photos: 0 });
    const own = get(`pays:${p.id}`);
    const enr = ENRICHED_REGIONS.includes(p.id);
    const bal = BALANCED_REGIONS.includes(p.id);
    return (
      <tr key={`pays:${p.id}`} className="en-row en-pays" onClick={own.infos || own.photos ? () => onOpen(`pays:${p.id}`) : undefined}>
        <td><b>{p.label}</b><small>{p.ids.length} fiche{p.ids.length > 1 ? 's' : ''} · {own.infos + own.photos ? `${own.infos + own.photos} éléments pour la page du pays (à écrire)` : 'page du pays à écrire'}</small></td>
        <td className="en-num">{t.infos}</td>
        <td className="en-num">{t.fresh || '—'}</td>
        <td className="en-num">{t.photos}</td>
        <td colSpan={2}>
          <span className={enr ? 'en-step is-ok' : 'en-step'}>{enr ? '✓ ' : ''}Enrichi</span>
          <span className={bal ? 'en-step is-ok' : 'en-step'}>{bal ? '✓ ' : ''}Équilibré</span>
        </td>
      </tr>
    );
  };
  return (
    <>
      <p className="st-page-lead">Toute la matière réunie (livres, archives, web), rangée là où elle servira. Clique sur une ligne pour la voir.</p>
      <p className="st-page-lead en-legend">
        <b>Infos</b> : tout ce qui a été relevé pour la fiche. <b>Pas sur la fiche</b> : infos neuves encore en attente ; c'est normal qu'il en reste
        après l'équilibrage, on ne garde que les meilleures (15 anecdotes et 5 légendes au plus), le reste attend en réserve.
        <b> Matière réunie</b> : volume collecté comparé à la fiche la plus documentée ({top ? labelOf(top[0]) : '—'}), ce n'est pas un avancement.
      </p>
      <table className="st-table en-table">
        <thead><tr><th>Destination</th><th>Infos</th><th>Pas sur la fiche</th><th>Photos</th><th>Documents</th><th>Matière réunie</th></tr></thead>
        <tbody>
          <tr className="en-group"><td colSpan={6}>Finistère</td></tr>
          {row('finistere', 'thèmes généraux')}
          {row('bretagne', 'contexte breton')}
          {GRANDS_PAYS.map((g) => [
            <tr key={g.id} className="en-group"><td colSpan={6}>{g.label}</td></tr>,
            ...g.pays.flatMap((p) => [
              paysRow(p),
              ...p.ids.filter((id) => s[`fiche:${id}`]).map((id) => row(`fiche:${id}`, 'fiche', true)),
            ]),
          ])}
        </tbody>
      </table>
    </>
  );
}

function Lieux({ corpus, ctx, onOpen }) {
  const s = useMemo(() => stats(corpus, ctx), [corpus, ctx]);
  const rows = Object.entries(s).filter(([k]) => k.startsWith('lieu:')).map(([k, r]) => ({ k, r, commune: k.slice(5) }))
    .sort((a, b) => (b.r.infos + b.r.photos) - (a.r.infos + a.r.photos));
  return (
    <>
      <p className="st-page-lead">Lieux du Finistère sans fiche, rangés par commune et classés par matière réunie : les premiers sont à moitié écrits.</p>
      <table className="st-table en-table">
        <thead><tr><th>Commune</th><th>Infos</th><th>Photos</th><th>Cité par</th><th>Matière</th></tr></thead>
        <tbody>{rows.map(({ k, r, commune }) => (
          <tr key={k} className="en-row" onClick={() => onOpen(k)}>
            <td><b>{commune}</b><small>{COMMUNE_PAYS[commune] ? regionLabel(COMMUNE_PAYS[commune]) : 'Autre pays'} · {[...r.names].filter((n) => n !== commune).slice(0, 4).join(', ') || 'la commune'}{r.names.size > 5 ? '…' : ''}</small></td>
            <td className="en-num">{r.infos}</td>
            <td className="en-num">{r.photos}</td>
            <td>{[...r.docs].map((id) => short(docOf(id))).join(', ')}</td>
            <td><Bar v={r.infos + r.photos} max={rows[0].r.infos + rows[0].r.photos} /></td>
          </tr>
        ))}</tbody>
      </table>
    </>
  );
}

function Destination({ dkey, corpus, ctx }) {
  const has = (x) => x.dests.some((d) => keyOf(d) === dkey);
  const infos = corpus.infos.filter(has);
  const photos = corpus.photos.filter(has);
  const [kind, id] = dkey.split(/:(.*)/);
  return (
    <>
      <h1>{labelOf(dkey)}</h1>
      <p className="st-page-lead">
        {kind === 'fiche' && <>Matière pour la fiche. <button className="st-link" onClick={() => ctx.openFiche(id)}>Ouvrir la fiche</button></>}
        {kind === 'pays' && 'Matière pour la page du pays (à écrire).'}
        {kind === 'lieu' && `Lieu sans fiche${COMMUNE_PAYS[id] ? ` (${regionLabel(COMMUNE_PAYS[id])})` : ''} : matière pour créer la fiche.`}
        {(kind === 'finistere' || kind === 'bretagne') && 'Thèmes généraux : pages pays, introductions, anecdotes partagées.'}
      </p>
      <Matter infos={infos} photos={photos} ctx={ctx} showDoc filter="" withFilter={false} />
    </>
  );
}

export default function Enrichissement({ openFiche }) {
  const corpus = useCorpus();
  const novelty = useNovelty(corpus.infos);
  const links = useReserveLinks();
  const ctx = useMemo(() => ({ novelty, links, openFiche }), [novelty, links, openFiche]);
  const [view, setView] = useState({ tab: 'docs' });
  const s = useMemo(() => stats(corpus, ctx), [corpus, ctx]);
  const nLieux = Object.keys(s).filter((k) => k.startsWith('lieu:')).length;
  const nDest = Object.keys(s).filter((k) => !k.startsWith('lieu:')).length;
  const TABS = [['docs', 'Documents', DOCUMENTS.length], ['dest', 'Par destination', nDest], ['lieux', 'Lieux à créer', nLieux]];
  const crumb = view.doc || view.dest;
  return (
    <div className="st-page">
      {crumb ? (
        <p className="en-crumb"><button className="st-link" onClick={() => setView({ tab: view.tab })}>Enrichissement</button> › {view.doc ? 'Documents' : TABS.find((t) => t[0] === view.tab)[1]}</p>
      ) : (
        <>
          <h1>Enrichissement</h1>
          <p className="st-page-lead">Ce que tu rapportes du terrain : livres, panneaux, brochures. Chaque info trouve sa destination, chaque photo son moment.</p>
          <div className="en-tabs" role="tablist">
            {TABS.map(([id, label, n]) => (
              <button key={id} role="tab" aria-selected={view.tab === id} className={view.tab === id ? 'is-on' : ''} onClick={() => setView({ tab: id })}>{label}<span>{n}</span></button>
            ))}
          </div>
        </>
      )}
      {view.doc && <Book doc={docOf(view.doc)} corpus={corpus} ctx={ctx} />}
      {view.dest && <Destination dkey={view.dest} corpus={corpus} ctx={ctx} />}
      {!crumb && view.tab === 'docs' && <Documents corpus={corpus} ctx={ctx} onOpen={(doc) => setView({ tab: 'docs', doc })} />}
      {!crumb && view.tab === 'dest' && <ByDest corpus={corpus} ctx={ctx} onOpen={(dest) => setView({ tab: 'dest', dest })} />}
      {!crumb && view.tab === 'lieux' && <Lieux corpus={corpus} ctx={ctx} onOpen={(dest) => setView({ tab: 'lieux', dest })} />}
    </div>
  );
}
