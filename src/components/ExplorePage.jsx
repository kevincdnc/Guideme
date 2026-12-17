// Page Explorer (guideme.bzh/explorer/) : le catalogue de toutes les pépites, en grille de photos.
// Recherche (sans accents), types en tags avec leur nombre, territoire, distinctions, « masquer mes visitées ».
// Les filtres sont gardés dans l'adresse (?q=…&type=phare&t=cap-sizun) : une recherche se partage, et
// chaque ouverture de la page est comptée dans la mesure d'audience (page vue /explorer/).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { PLACES, TAGS, GRANDS_PAYS, REGIONS, RANK, primaryTagOf } from '../data/placesLight.js';
import { TAG_BY_ID, ZONE_SUBJECT, countLabel, norm, searchText } from '../lib/listLabels.js';
import { sized } from '../lib/img.js';
import { trackCta } from '../lib/track.js';
import Icon from './Icon.jsx';
import TypeIcon from './TypeIcon.jsx';
import SafeImg from './SafeImg.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { BrandMark, spinLogo } from './Brand.jsx';
import { Logo, PROT_GROUPS, protKeysOf } from './Protections.jsx';
import ExSelect from './ExSelect.jsx';

const BASE = import.meta.env.BASE_URL;
const rankOf = (id) => { const i = RANK.indexOf(id); return i < 0 ? 999 : i; };
const ALL = PLACES.filter((p) => p.available).sort((a, b) => rankOf(a.id) - rankOf(b.id));
const TERRS = [...GRANDS_PAYS, ...REGIONS];
const terrOf = (id) => TERRS.find((r) => r.id === id) || null;
const inTerr = (r) => (r ? ALL.filter((p) => r.ids.includes(p.id)) : ALL);
// types dans l'ordre d'affichage : Légendaire d'abord, puis du paysage à la ville
const TYPE_ORDER = ['legende', 'nature', 'prehistoire', 'phare', 'histoire', 'ville', 'plage', 'port'];
const TYPES = TAGS.map((t) => ({ ...t, n: ALL.filter((p) => p.tags?.includes(t.id)).length })).filter((t) => t.n)
  .sort((a, b) => (TYPE_ORDER.indexOf(a.id) + 99) % 99 - (TYPE_ORDER.indexOf(b.id) + 99) % 99);
// « Toute la Cornouaille », « Tout le Léon »
const allOf = (r) => { const z = ZONE_SUBJECT[r.id] || r.label; return z.startsWith('La ') ? `Toute la ${z.slice(3)}` : `Tout ${z.replace(/^Le /, 'le ')}`; };
// Labels (Grand Site de France, monument historique, Natura 2000…) : ceux portés par au moins une pépite
const LABELS = PROT_GROUPS.map((g) => ({ ...g, n: ALL.filter((p) => protKeysOf(p).includes(g.key)).length })).filter((g) => g.n);
const FINISTERE = <img src={`${BASE}territoires/finistere.svg`} alt="" />;
const flag = (r) => <span className="crumb-flag"><TerritoryFlag region={r} /></span>;
// choix des menus : Finistère, puis chaque grand pays (Léon, Cornouaille) et ses pays, avec drapeau et nombre
const TERR_OPTIONS = [
  { value: '', text: 'Tout le Finistère', icon: <span className="crumb-flag">{FINISTERE}</span>, n: ALL.length },
  ...GRANDS_PAYS.flatMap((g) => [
    { value: g.id, text: allOf(g), icon: flag(g), n: inTerr(g).length, group: g.label },
    ...g.pays.filter((r) => inTerr(r).length).map((r) => ({ value: r.id, text: r.label, icon: flag(r), n: inTerr(r).length, sub: true })),
  ]),
];
const LABEL_OPTIONS = [
  { value: '', text: 'Tous les labels', icon: <Icon name="medal" size={16} /> },
  ...LABELS.map((g) => ({ value: g.key, text: g.label, icon: <span className="tag-prot-logo"><Logo type={g.key} /></span>, n: g.n })),
];
const plainClick = (e) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1);

function readUrl() {
  const q = new URLSearchParams(location.search);
  return { q: q.get('q') || '', type: TAG_BY_ID[q.get('type')] ? q.get('type') : null, terr: terrOf(q.get('t')), label: LABELS.find((g) => g.key === q.get('label'))?.key || null, medal: q.get('medaille') === '1', hide: q.get('cacher') === 'visitees' };
}

// Boutons « to-do list » et « déjà visité » posés sur la photo, comme sur les cartes du panneau mobile
// (hors du lien de la carte : un bouton ne peut pas être dans un lien)
function Flags({ p, done, want, onDone, onWant }) {
  return (
    <span className="ex-flags">
      <button type="button" className={`ex-flag ex-flag--want ${want ? 'is-on' : ''}`} aria-pressed={!!want} data-track="explorer-todo"
        aria-label={want ? `${p.shortTitle} : retirer de ma to-do list` : `${p.shortTitle} : ajouter à ma to-do list`} title={want ? 'Dans ma to-do list' : 'Ajouter à ma to-do list'}
        onClick={() => onWant(p.id)}><Icon name="star" size={14} stroke={2} /></button>
      <button type="button" className={`ex-flag ex-flag--done ${done ? 'is-on' : ''}`} aria-pressed={!!done} data-track="explorer-visite"
        aria-label={done ? `${p.shortTitle} : déjà visité (retirer)` : `Marquer ${p.shortTitle} comme déjà visité`} title={done ? 'Déjà visité' : 'Marquer comme visité'}
        onClick={() => onDone(p.id)}><Icon name="check" size={14} stroke={2.8} /></button>
    </span>
  );
}

function Card({ p, done, want, onDone, onWant, onOpen, eager }) {
  const img = p.thumb || p.hero?.src;
  const type = TAG_BY_ID[primaryTagOf(p)];
  const medals = p.records?.length || 0;
  return (
    <li>
      <a className="ex-card" href={`${BASE}lieu/${p.id}/`} data-track="explorer-fiche" onClick={(e) => { if (plainClick(e)) { e.preventDefault(); onOpen(p.id); } }}>
        <span className="ex-card-img skel">
          {img && <SafeImg src={sized(img, 640)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />}
        </span>
        <b>{p.shortTitle}</b>
        <small>
          {p.commune.split(' · ')[0]}{type && ` · ${type.label}`}
          {medals > 0 && <span className="ex-card-medal" aria-label={`${medals} médaille${medals > 1 ? 's' : ''}`}><Icon name="medalSolid" size={13} /> {medals}</span>}
        </small>
      </a>
      {onDone && <Flags p={p} done={done} want={want} onDone={onDone} onWant={onWant} />}
    </li>
  );
}

export default function ExplorePage({ visited, wanted = [], onToggleVisited, onToggleWanted, onOpen, desktop }) {
  const init = useMemo(readUrl, []);
  const [q, setQ] = useState(init.q);
  const [type, setType] = useState(init.type);
  const [terr, setTerr] = useState(init.terr);
  const [label, setLabel] = useState(init.label);
  const [medal, setMedal] = useState(init.medal);
  const [hide, setHide] = useState(init.hide);
  const inputRef = useRef(null);
  const searched = useRef(false);
  // ordinateur : on peut taper tout de suite ; mobile : pas de clavier qui surgit à l'arrivée
  useEffect(() => { if (desktop) inputRef.current?.focus({ preventScroll: true }); }, [desktop]);
  // filtres → adresse (sans nouvelle entrée dans l'historique)
  useEffect(() => {
    const s = new URLSearchParams();
    if (q.trim()) s.set('q', q.trim());
    if (type) s.set('type', type);
    if (terr) s.set('t', terr.id);
    if (label) s.set('label', label);
    if (medal) s.set('medaille', '1');
    if (hide) s.set('cacher', 'visitees');
    const url = `${BASE}explorer/${s.toString() ? `?${s}` : ''}`;
    if (location.pathname + location.search !== url) history.replaceState(history.state, '', url);
  }, [q, type, terr, label, medal, hide]);
  const onSearch = (v) => {
    setQ(v);
    if (v.trim() && !searched.current) { searched.current = true; trackCta('explorer-recherche'); }
  };

  const base = useMemo(() => {
    const n = norm(q.trim());
    return inTerr(terr).filter((p) => (!n || searchText(p).includes(n)) && (!label || protKeysOf(p).includes(label)) && (!medal || p.records?.length) && (!hide || !visited.includes(p.id)));
  }, [q, terr, label, medal, hide, visited]);
  const list = type ? base.filter((p) => p.tags?.includes(type)) : base;
  const actives = !!(q.trim() || type || terr || label || medal || hide);
  const clear = () => { setQ(''); setType(null); setTerr(null); setLabel(null); setMedal(false); setHide(false); };
  // aucun résultat : le logo, grisé, fait tourner le feu de son phare de temps en temps
  const emptyLogo = useRef(null);
  const empty = !list.length;
  useEffect(() => {
    if (!empty) return undefined;
    const go = () => spinLogo(emptyLogo.current?.querySelector('.brand'));
    const t = setTimeout(go, 300);
    const i = setInterval(go, 3200);
    return () => { clearTimeout(t); clearInterval(i); };
  }, [empty]);

  // Types sur une seule ligne (ordinateur) : autant de tags que la largeur le permet, le reste dans le menu « + ».
  // Une copie invisible de tous les tags sert à mesurer leur largeur.
  const countOf = (t) => (t ? base.filter((p) => p.tags?.includes(t.id)).length : base.length);
  const chip = (t, measure) => {
    const n = countOf(t);
    const on = t ? type === t.id : !type;
    return (
      <button key={t?.id || 'tout'} type="button" className={`tag ex-chip ${on ? 'is-on' : ''}`} tabIndex={measure ? -1 : undefined}
        aria-pressed={measure ? undefined : on} data-track={t && !measure ? `explorer-type-${t.id}` : undefined} disabled={t && !n && !on}
        onClick={measure ? undefined : () => setType(t ? (on ? null : t.id) : null)}>
        {t && <TypeIcon name={t.type} size={16} />}{t ? t.label : 'Tout'}<small>{n}</small>
      </button>
    );
  };
  const typeOptions = [{ value: '', text: 'Tous les types', icon: <Icon name="grid" size={16} />, n: base.length },
    ...TYPES.map((t) => ({ value: t.id, text: t.label, icon: <TypeIcon name={t.type} size={16} />, n: countOf(t) }))];
  const chipsRef = useRef(null);
  const measureRef = useRef(null);
  const [fit, setFit] = useState(TYPES.length);
  const [rowW, setRowW] = useState(0);
  useEffect(() => {
    if (!desktop || !chipsRef.current) return undefined;
    const ro = new ResizeObserver(([e]) => setRowW(e.contentRect.width));
    ro.observe(chipsRef.current);
    return () => ro.disconnect();
  }, [desktop]);
  const countsKey = TYPES.map(countOf).join();
  useLayoutEffect(() => {
    if (!desktop) { setFit(TYPES.length); return; }
    const m = measureRef.current;
    if (!m || !rowW) return;
    const els = [...m.children];
    const gap = parseFloat(getComputedStyle(m).columnGap) || 0;
    const w = els.map((el) => el.getBoundingClientRect().width);
    const more = w.pop();
    const total = w.reduce((a, x) => a + x + gap, -gap);
    if (total <= rowW) { setFit(TYPES.length); return; }
    let used = w[0] + gap + more; // « Tout » et le « + »
    let k = 0;
    while (k < TYPES.length && used + w[k + 1] + gap <= rowW) { used += w[k + 1] + gap; k += 1; }
    setFit(k);
  }, [desktop, rowW, countsKey]);

  return (
    <main className="ex-main">
      <h1 className="ex-h1">Explorer les <span className="ex-h1-mark">pépites du Finistère</span></h1>
      <p className="ex-lead">{ALL.length} pépites racontées, de la Cornouaille au Léon.</p>
      <label className="ex-search">
        <Icon name="search" size={desktop ? 22 : 20} />
        <input ref={inputRef} type="search" value={q} onChange={(e) => onSearch(e.target.value)} placeholder="Un lieu, une commune, un phare…" aria-label="Chercher une pépite" enterKeyHint="search" />
        {q && <button type="button" className="ex-clear" onClick={() => { setQ(''); inputRef.current?.focus(); }} aria-label="Effacer la recherche"><Icon name="close" size={16} stroke={2.6} /></button>}
      </label>
      <div className="ex-filters">
        <div className="ex-chips" role="group" aria-label="Types" ref={chipsRef}>
          {chip(null)}
          {TYPES.slice(0, fit).map((t) => chip(t))}
          {fit < TYPES.length && (
            <ExSelect label="Types de lieux" track="explorer-types-plus" end btnClass="ex-more" on={!!type && TYPES.findIndex((t) => t.id === type) >= fit}
              value={type || ''} onChange={(v) => setType(v || null)} text="Plus de types"
              trigger={<Icon name="plus" size={16} stroke={2.4} />} options={typeOptions} />
          )}
          {desktop && (
            <span className="ex-chips-measure" ref={measureRef} aria-hidden="true">
              {chip(null, true)}{TYPES.map((t) => chip(t, true))}
              <span className="tag ex-sel ex-more"><Icon name="plus" size={16} stroke={2.4} /></span>
            </span>
          )}
        </div>
        <div className="ex-row2">
          <ExSelect label="Territoire" track="explorer-territoire" on={!!terr} value={terr?.id || ''} onChange={(v) => setTerr(terrOf(v))}
            icon={<span className="crumb-flag">{terr ? <TerritoryFlag region={terr} /> : FINISTERE}</span>}
            text={terr ? terr.label : 'Tout le Finistère'} options={TERR_OPTIONS} />
          <ExSelect label="Labels" track="explorer-labels" on={!!label} value={label || ''} onChange={(v) => setLabel(v || null)}
            icon={label ? <span className="tag-prot-logo"><Logo type={label} /></span> : <Icon name="medal" size={15} />}
            text={label ? LABELS.find((g) => g.key === label)?.label : 'Tous les labels'} options={LABEL_OPTIONS} />
          <button type="button" className={`tag ex-sel ${medal ? 'is-on' : ''}`} aria-pressed={medal} data-track="explorer-distinctions" onClick={() => setMedal(!medal)}><Icon name="medalSolid" size={15} /> Médaillées</button>
          {visited.length > 0 && <button type="button" className={`tag ex-sel ${hide ? 'is-on' : ''}`} aria-pressed={hide} data-track="explorer-masquer-visitees" onClick={() => setHide(!hide)}><Icon name="check" size={14} stroke={2.6} /> Masquer mes visitées</button>}
        </div>
      </div>
      <p className="ex-count" aria-live="polite">
        <b>{list.length}</b> {countLabel(type, list.length, q).replace(' à découvrir', '')}
        {actives && <button type="button" className="ex-reset" onClick={clear}>Effacer les filtres</button>}
      </p>
      {!empty ? (
        <ul className="ex-grid">{list.map((p, i) => <Card key={p.id} p={p} done={visited.includes(p.id)} want={wanted.includes(p.id)} onDone={onToggleVisited} onWant={onToggleWanted} onOpen={onOpen} eager={i < 8} />)}</ul>
      ) : (
        <div className="ex-empty" ref={emptyLogo}>
          <BrandMark className="ex-empty-logo" />
          <p><b>Rien à l'horizon avec ces filtres.</b><br />Aucune pépite ne correspond.</p>
          <button type="button" className="tag ex-sel" onClick={clear}><Icon name="close" size={13} stroke={2.6} /> Effacer les filtres</button>
        </div>
      )}
    </main>
  );
}
