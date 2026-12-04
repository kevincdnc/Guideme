// Expérience mobile simplifiée : popup d'accueil (règles du jeu), page de filtres plein écran,
// filtres actifs posés sur la carte, ligne « X pépites… / Filtrer » du panneau du bas.
import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import TypeIcon from './TypeIcon.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { Logo, LogoMono, PROT_GROUPS, protKeysOf } from './Protections.jsx';
import { PLACES, TAGS, GRANDS_PAYS } from '../data/placesLight.js';

const BASE = import.meta.env.BASE_URL;
const WELCOME_KEY = 'guideme:welcome-seen';
const TYPES = TAGS.filter((t) => t.id !== 'legende' && PLACES.some((p) => p.tags?.includes(t.id)));

// ---------------------------------------------------------------------------------------------
// Popup d'accueil : une seule fois par appareil, après l'écran de chargement
// ---------------------------------------------------------------------------------------------
export function useWelcome(enabled) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!enabled) return undefined;
    let seen = false;
    try { seen = localStorage.getItem(WELCOME_KEY) === '1'; } catch { /* stockage indisponible */ }
    // TEST : sur mobile, la popup s'affiche à chaque chargement (déclenchement à réajuster plus tard)
    if (seen && window.innerWidth >= 900) return undefined;
    // ordinateur : après le loader ; mobile (pas de loader) : dès que l'aperçu de la carte est là
    const show = () => setOpen(true);
    if (window.__gmLoaderDone || window.innerWidth < 900) { const t = setTimeout(show, 450); return () => clearTimeout(t); }
    window.addEventListener('gm-loader-done', show, { once: true });
    const t = setTimeout(show, 4000); // filet de sécurité
    return () => { window.removeEventListener('gm-loader-done', show); clearTimeout(t); };
  }, [enabled]);
  const close = () => { try { localStorage.setItem(WELCOME_KEY, '1'); } catch { /* ignore */ } setOpen(false); };
  return [open, close];
}

export function Welcome({ onClose }) {
  const n = PLACES.filter((p) => p.available).length;
  const [out, setOut] = useState(false);
  const [cur, setCur] = useState(0);
  const leave = () => { setOut(true); setTimeout(onClose, 260); };
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && leave();
    window.addEventListener('keydown', k);
    // carrousel des types : le type du milieu grossit et affiche son nom, puis on passe au suivant
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t = reduce ? 0 : setInterval(() => setCur((c) => (c + 1) % TYPES.length), 1600);
    return () => { window.removeEventListener('keydown', k); clearInterval(t); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const L = TYPES.length;
  return (
    <div className={`welcome ${out ? 'is-out' : ''}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title" onPointerDown={(e) => e.target === e.currentTarget && leave()}>
      <div className="welcome-card">
        <header className="welcome-top">
          {/* le logo GuideMe avec le feu du phare qui tourne, en médaillon ; bandes du Gwenn-ha-du sur les côtés */}
          <span className="welcome-wing" aria-hidden="true" />
          <div className="welcome-badge"><div className="welcome-sprite" aria-hidden="true"><img src={`${BASE}loader-phare.webp`} alt="" /></div></div>
          <span className="welcome-wing is-right" aria-hidden="true" />
        </header>
        <div className="welcome-body">
          <p className="welcome-hello"><img src={`${BASE}territoires/finistere.svg`} alt="" />Demat ! Bienvenue au bout du monde</p>
          <h2 id="welcome-title">Connais-tu vraiment le Finistère ?</h2>
          <p className="welcome-lead"><b>{n} pépites</b> spectaculaires et insolites du Penn-ar-Bed, sélectionnées avec passion.</p>
          <div className="welcome-carousel" aria-label="Types de pépites">
            {TYPES.map((t, i) => {
              let d = i - cur; if (d > L / 2) d -= L; if (d < -L / 2) d += L;
              return (
                <span key={t.id} className={`welcome-type ${d === 0 ? 'is-on' : ''}`} style={{ '--d': d, opacity: Math.abs(d) > 2 ? 0 : 1 }}>
                  <span className="welcome-pin"><TypeIcon name={t.type} size={d === 0 ? 26 : 18} /></span>
                  <em>{t.label}</em>
                </span>
              );
            })}
          </div>
          <ol className="welcome-steps">
            <li><b>1</b><span>Explore<br />la carte</span></li>
            <li><b>2</b><span>Coche<br />tes visites</span></li>
            <li><b>3</b><span>Vise<br />les 100 %</span></li>
          </ol>
          <button className="welcome-cta" onClick={leave}>Je relève le défi <span aria-hidden="true">😜</span></button>
          <p className="welcome-share">Partage ton score avec <b>#guidemebzh</b></p>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Filtres actifs (liste commune à la carte, au panneau et à la page de filtres)
// ---------------------------------------------------------------------------------------------
export function activeFilters({ tag, zone, types, prots, onTag, onZone, onTypes, onProts }) {
  const zr = zone ? [...GRANDS_PAYS, ...GRANDS_PAYS.flatMap((g) => g.pays)].find((r) => r.id === zone) : null;
  const out = [];
  if (tag === 'visited') out.push({ key: 'visited', label: 'Visitées', icon: <Icon name="check" size={14} stroke={2.8} />, remove: () => onTag(null) });
  if (tag === 'wanted') out.push({ key: 'wanted', label: 'To-do', icon: <Icon name="star" size={14} stroke={2.2} />, remove: () => onTag(null) });
  if (zr) out.push({ key: `zone-${zr.id}`, label: zr.label, icon: <span className="tag-zone-flag"><TerritoryFlag region={zr} /></span>, remove: () => onZone(null) });
  types.forEach((id) => { const t = TAGS.find((x) => x.id === id); if (t) out.push({ key: `type-${id}`, label: t.label, icon: <TypeIcon name={t.type} size={15} />, remove: () => onTypes(types.filter((x) => x !== id)) }); });
  prots.forEach((k) => { const g = PROT_GROUPS.find((x) => x.key === k); if (g) out.push({ key: `prot-${k}`, label: g.label, icon: <span className="tag-prot-logo is-mono"><LogoMono type={k === 'mh' ? 'mh-classe' : k} /></span>, remove: () => onProts(prots.filter((x) => x !== k)) }); });
  return out;
}

const ActiveChip = ({ f }) => (
  <button className="tag is-active mf-chip" onClick={f.remove} aria-label={`Retirer le filtre ${f.label}`}>
    {f.icon}<span>{f.label}</span><Icon name="close" size={13} stroke={2.6} />
  </button>
);

// Filtres actifs posés sur la carte, sous la barre GuideMe : un toucher retire le filtre
export function MapFilters({ actives }) {
  if (!actives.length) return null;
  return <div className="map-filters" role="toolbar" aria-label="Filtres actifs">{actives.map((f) => <ActiveChip key={f.key} f={f} />)}</div>;
}

// Ligne du panneau : phrase mise à jour avec les filtres (une ligne) + bouton « Filtrer » avec pastille
export function SheetRow({ count, label, nActive, onOpen }) {
  return (
    <div className="sheet-row">
      <p className="sheet-row-txt"><b>{count}</b> {label}</p>
      <button className={`sheet-filter ${nActive ? 'is-on' : ''}`} onClick={onOpen} aria-label={nActive ? `Filtrer (${nActive} filtre${nActive > 1 ? 's' : ''} actif${nActive > 1 ? 's' : ''})` : 'Filtrer'}>
        <Icon name="sliders" size={16} stroke={2.2} />Filtrer{nActive > 0 && <span className="sheet-filter-n">{nActive}</span>}
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Page de filtres plein écran
// ---------------------------------------------------------------------------------------------
export function FiltersPage({ tag, zone, types, prots, actives, count, visitedCount, wantedCount, onTag, onZone, onTypes, onProts, onClear, onClose }) {
  const [out, setOut] = useState(false);
  const leave = () => { setOut(true); setTimeout(onClose, 280); };
  const toggle = (arr, id) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);
  const zoneChip = (r, main) => {
    const on = zone === r.id;
    return (
      <button key={r.id} className={`tag tag--zone ${main ? 'mf-main' : ''} ${on ? 'is-active' : ''}`} aria-pressed={on} onClick={() => onZone(on ? null : r)}>
        <span className="tag-zone-flag"><TerritoryFlag region={r} /></span>{r.label}
      </button>
    );
  };
  const prot = PROT_GROUPS.filter((g) => PLACES.some((p) => protKeysOf(p).includes(g.key)));
  return (
    <div className={`mfilters ${out ? 'is-out' : ''}`} role="dialog" aria-modal="true" aria-label="Filtrer les pépites">
      <header className="mf-head">
        <h2>Filtrer</h2>
        <button className="mf-clear" onClick={onClear} disabled={!actives.length}>Effacer les filtres</button>
      </header>
      <div className="mf-body">
        {actives.length > 0 && <div className="mf-actives">{actives.map((f) => <ActiveChip key={f.key} f={f} />)}</div>}
        {/* Mes listes : to-do et déjà visités, en tags compacts */}
        <h3 className="mf-label">Mes listes</h3>
        <div className="mf-chips mf-lists">
          <button className={`tag mf-want ${tag === 'wanted' ? 'is-on' : ''}`} aria-pressed={tag === 'wanted'} onClick={() => onTag(tag === 'wanted' ? null : 'wanted')}>
            <Icon name="star" size={16} stroke={2.2} />Ma to-do list<span className="mf-n">{wantedCount}</span>
          </button>
          <button className={`tag mf-done ${tag === 'visited' ? 'is-on' : ''}`} aria-pressed={tag === 'visited'} onClick={() => onTag(tag === 'visited' ? null : 'visited')}>
            <Icon name="check" size={16} stroke={2.8} />Visitées<span className="mf-n">{visitedCount}</span>
          </button>
        </div>
        <section className="mf-sec">
          <h3>Types de pépites</h3>
          <div className="mf-chips">
            {TYPES.map((t) => {
              const on = types.includes(t.id);
              return <button key={t.id} className={`tag ${on ? 'is-active' : ''}`} aria-pressed={on} onClick={() => onTypes(toggle(types, t.id))}><TypeIcon name={t.type} size={16} />{t.label}</button>;
            })}
          </div>
        </section>
        <section className="mf-sec">
          <h3>Territoires</h3>
          {GRANDS_PAYS.map((g) => (
            <div key={g.id} className="mf-chips">
              {zoneChip(g, true)}
              {g.pays.filter((r) => r.ids.some((id) => PLACES.find((p) => p.id === id))).map((r) => zoneChip(r, false))}
            </div>
          ))}
        </section>
        <section className="mf-sec">
          <h3>Distinctions</h3>
          <div className="mf-chips">
            {prot.map((g) => {
              const on = prots.includes(g.key);
              return <button key={g.key} className={`tag ${on ? 'is-active' : ''}`} aria-pressed={on} onClick={() => onProts(toggle(prots, g.key))}><span className="tag-prot-logo"><Logo type={g.key} dark={on} /></span>{g.label}</button>;
            })}
          </div>
        </section>
      </div>
      <footer className="mf-foot">
        <button className={`mf-cta ${count ? '' : 'is-empty'}`} onClick={leave}>
          {count ? `Voir ${count === 1 ? 'la pépite' : `les ${count} pépites`}` : 'Aucune pépite par ici'}
        </button>
        {!count && <p className="mf-empty">Modifie tes filtres pour poursuivre l'exploration.</p>}
      </footer>
    </div>
  );
}
