import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';
import SafeImg from './SafeImg.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { sized } from '../lib/img.js';
import { norm, searchText } from '../lib/listLabels.js';
import { PLACES, GRANDS_PAYS, REGIONS, regionOf } from '../data/placesLight.js';

// Explorer : parcourir toutes les pépites par territoire (Léon / Cornouaille → pays → lieux), ou les chercher.
// Ordinateur : pop-over noire sous son bouton (ou à côté de la colonne, depuis la carte).
// Mobile : plein écran.
// Ouvert depuis la barre de la fiche, ou depuis « Afficher toutes les pépites » (popup de progression).
const AVAILABLE = PLACES.filter((p) => p.available);
const listOf = (r) => r.ids.map((id) => AVAILABLE.find((p) => p.id === id)).filter(Boolean);
const PAYS = REGIONS.filter((r) => listOf(r).length);

function Row({ p, visited, current, onPick }) {
  const v = visited.includes(p.id);
  return (
    <li>
      <a className={`xp-place ${current ? 'is-current' : ''} ${v ? 'is-done' : ''}`} href={`${import.meta.env.BASE_URL}lieu/${p.id}/`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onPick(p.id); }} aria-current={current ? 'page' : undefined}>
        <span className="xp-thumb">{(p.thumb || p.hero) && <SafeImg src={sized(p.thumb || p.hero.src, 240)} alt="" loading="lazy" decoding="async" />}</span>
        <span className="xp-name">{p.shortTitle}<small>{p.commune.split(' · ')[0]}</small></span>
        {v && <span className="xp-check" role="img" aria-label="Déjà visité"><Icon name="check" size={12} stroke={3.4} /></span>}
      </a>
    </li>
  );
}

export default function Explorer({ visited, currentId, initialRegion, onPick, onShowRegion, onClose, mobile, anchor }) {
  const start = PAYS.find((r) => r.id === initialRegion) || regionOf(currentId) || PAYS[0];
  const [region, setRegion] = useState(PAYS.includes(start) ? start : PAYS[0]);
  const [q, setQ] = useState('');
  const boxRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    // ordinateur : on peut taper tout de suite ; mobile : pas de clavier qui surgit à l'ouverture
    if (!mobile) inputRef.current?.focus({ preventScroll: true });
    return () => window.removeEventListener('keydown', k);
  }, [onClose, mobile]);
  // Mobile : la puce du pays choisi reste visible dans la rangée
  useEffect(() => {
    if (!mobile) return;
    document.querySelector(`.xp-chips [data-id="${region.id}"]`)?.scrollIntoView({ block: 'nearest', inline: 'center' });
    listRef.current?.scrollTo({ top: 0 });
  }, [region, mobile]);
  const found = useMemo(() => {
    const n = norm(q.trim());
    return n ? AVAILABLE.filter((p) => searchText(p).includes(n)) : null;
  }, [q]);
  const places = listOf(region);
  const done = AVAILABLE.filter((p) => visited.includes(p.id)).length;
  const count = (r) => { const l = listOf(r); return { n: l.filter((p) => visited.includes(p.id)).length, t: l.length }; };

  const search = (
    <label className="xp-search">
      <Icon name="search" size={17} stroke={2.2} />
      <input ref={inputRef} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Un lieu, une commune, un phare…" aria-label="Chercher une pépite" />
      {q && <button className="xp-clear" onClick={() => { setQ(''); inputRef.current?.focus(); }} aria-label="Effacer la recherche"><Icon name="close" size={14} stroke={2.6} /></button>}
    </label>
  );
  const results = found && (
    <div className="xp-results">
      <p className="xp-label">{found.length ? `${found.length} pépite${found.length > 1 ? 's' : ''}` : 'Aucune pépite ne correspond'}</p>
      <ul className="xp-list">{found.map((p) => <Row key={p.id} p={p} visited={visited} current={p.id === currentId} onPick={onPick} />)}</ul>
    </div>
  );
  const footer = (
    <button className="xp-cta" onClick={() => onShowRegion(region)}>
      <Icon name="map" size={17} /> Voir {region.label} sur la carte
    </button>
  );
  const head = (
    <header className="xp-head">
      <div><strong>Explorer</strong><span><b>{done}</b> visitée{done > 1 ? 's' : ''} sur {AVAILABLE.length} pépites</span></div>
      <button className="xp-close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={18} stroke={2.4} /></button>
    </header>
  );

  const body = mobile ? (
    <div className="xp xp--sheet" role="dialog" aria-modal="true" aria-label="Explorer les pépites" ref={boxRef}>
      {head}
      <div className="xp-top">{search}</div>
      {results || (<>
        <div className="xp-chips" role="tablist" aria-label="Territoires">
          {PAYS.map((r) => (
            <button key={r.id} data-id={r.id} role="tab" aria-selected={r === region} className={`xp-chip ${r === region ? 'is-on' : ''}`} onClick={() => setRegion(r)}>
              <span className="xp-flag"><TerritoryFlag region={r} /></span>{r.label}<small>{count(r).t}</small>
            </button>
          ))}
        </div>
        <div className="xp-scroll" ref={listRef}>
          <p className="xp-label">{GRANDS_PAYS.find((g) => g.id === region.parent)?.label} · {count(region).n}/{count(region).t} visitées</p>
          <ul className="xp-list">{places.map((p) => <Row key={p.id} p={p} visited={visited} current={p.id === currentId} onPick={onPick} />)}</ul>
        </div>
        <div className="xp-foot">{footer}</div>
      </>)}
    </div>
  ) : (
    <div className="xp xp--pop" role="dialog" aria-label="Explorer les pépites" ref={boxRef} style={anchor}>
      {head}
      <div className="xp-top">{search}</div>
      {results || (
        <div className="xp-cols">
          <nav className="xp-regions" aria-label="Territoires">
            {GRANDS_PAYS.map((g) => (
              <div key={g.id} className="xp-group">
                <p className="xp-label">{g.label}</p>
                {g.pays.filter((r) => PAYS.includes(r)).map((r) => {
                  const c = count(r);
                  return (
                    <button key={r.id} className={`xp-region ${r === region ? 'is-on' : ''}`} onClick={() => setRegion(r)} aria-pressed={r === region}>
                      <span className="xp-flag"><TerritoryFlag region={r} /></span>
                      <span className="xp-region-name">{r.label}</span>
                      <em>{c.n ? `${c.n}/${c.t}` : c.t}</em>
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
          <div className="xp-places">
            <ul className="xp-list" ref={listRef}>{places.map((p) => <Row key={p.id} p={p} visited={visited} current={p.id === currentId} onPick={onPick} />)}</ul>
            {footer}
          </div>
        </div>
      )}
    </div>
  );
  // Ordinateur : un clic hors de la pop-over la ferme (fond transparent, la page reste visible)
  return createPortal(
    <div className={`xp-backdrop ${mobile ? 'is-sheet' : ''}`} onPointerDown={(e) => e.target === e.currentTarget && onClose()}>{body}</div>,
    document.body,
  );
}
