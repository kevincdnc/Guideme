// Expérience mobile simplifiée : popup d'accueil (règles du jeu), page de filtres plein écran,
// filtres actifs posés sur la carte, ligne « X pépites… / Filtrer » du panneau du bas.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BrandMark } from './Brand.jsx';
import Icon from './Icon.jsx';
import TypeIcon from './TypeIcon.jsx';
import { TerritoryFlag, preloadFlags } from './Territory.jsx';
import { Logo, PROT_GROUPS, protKeysOf } from './Protections.jsx';
import { PLACES, TAGS, GRANDS_PAYS } from '../data/placesLight.js';
import { prefs, setPref, setApp, when, auth } from '../state/index.js';
import { ZONE_SUBJECT } from '../lib/listLabels.js';

const BASE = import.meta.env.BASE_URL;
export const MAX_FILTERS = 6;
const TYPES = TAGS.filter((t) => t.id !== 'legende' && PLACES.some((p) => p.tags?.includes(t.id)));

// ---------------------------------------------------------------------------------------------
// Popup d'accueil : une seule fois par appareil, après l'écran de chargement
// ---------------------------------------------------------------------------------------------
export function useWelcome(enabled) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!enabled) return undefined;
    // déjà connecté (session ouverte ou gardée sur l'appareil) : pas de popup d'accueil
    const signed = () => {
      if (auth.get().status === 'signed') return true;
      try { return Object.keys(localStorage).some((k) => /^sb-.*-auth-token$|^guideme:demo-auth$/.test(k)); } catch { return false; }
    };
    if (signed()) return undefined;
    const seen = prefs.get().welcomeSeen;
    // TEST : la popup s'affiche à chaque chargement, sur mobile et sur ordinateur (déclenchement à réajuster plus tard)
    void seen;
    // ordinateur : d'abord le produit, carte chargée (le loader tourne jusque-là), puis la popup 1,4 s plus tard ;
    // mobile (pas de loader) : dès que l'aperçu de la carte est là
    if (window.innerWidth >= 900) {
      let t;
      const show = () => { t = setTimeout(() => { if (signed()) return; setOpen(true); setApp({ welcomeOpen: true }); }, 1400); };
      const off = when('loaderDone', show); // le loader attend la carte (12 s au plus)
      return () => { off(); clearTimeout(t); };
    }
    const t = setTimeout(() => { if (signed()) return; setOpen(true); setApp({ welcomeOpen: true }); }, 450);
    return () => clearTimeout(t);
  }, [enabled]);
  const close = () => { setPref({ welcomeSeen: true }); setOpen(false); setApp({ welcomeOpen: false }); };
  return [open, close];
}

// Illustrations des 3 étapes (public/welcome/, dessinées dans Figma) : globe, parchemin des légendes, tampon « Visité ».
// Mobile : une ligne de titre et une de description, d'où un libellé plus court pour l'étape 2 (4e et 5e valeurs).
const STEPS = [['explore', 'Explore', 'Les pépites'], ['devoile', 'Dévoile leurs secrets', 'Histoires & Légendes', 'Dévoile', 'Leurs secrets'], ['coche', 'Coche', 'Tes visites']];
const Alt = ({ d, m }) => (m ? <><span className="wl-only-d">{d}</span><span className="wl-only-m">{m}</span></> : d);

// region : lien de territoire (guideme.bzh/cap-sizun/) : textes, nombre de pépites et drapeau de ce territoire
export function Welcome({ onClose, region = null }) {
  const n = PLACES.filter((p) => p.available && (!region || region.ids.includes(p.id))).length;
  const subject = region ? ZONE_SUBJECT[region.id] || region.label : null; // « Le Cap Sizun »
  const what = region ? subject.replace(/^Le /, 'le ').replace(/^La /, 'la ').replace(/^L'/, "l'") : 'le Finistère';
  const [out, setOut] = useState(false);
  const [cur, setCur] = useState(() => Math.max(0, TYPES.findIndex((t) => t.type === 'phare')));
  const leave = () => { setOut(true); setTimeout(onClose, 260); };
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && leave();
    window.addEventListener('keydown', k);
    // carrousel des types : le type du milieu est en blanc avec son nom, puis on passe au suivant
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const t = reduce ? 0 : setInterval(() => setCur((c) => (c + 1) % TYPES.length), 1800);
    return () => { window.removeEventListener('keydown', k); clearInterval(t); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const L = TYPES.length;
  // l'icône qui fait le tour (sortie à gauche, réapparition à droite) est replacée sans animation
  const maxD = Math.floor(L / 2);
  return (
    <div className={`welcome ${out ? 'is-out' : ''}`} role="dialog" aria-modal="true" aria-labelledby="welcome-title" onPointerDown={(e) => e.target === e.currentTarget && leave()}>
      <div className="wl-card">
        <header className="wl-head">
          <BrandMark className="wl-logo" />
          <span className="wl-hello" role="img" aria-label="Demat (bonjour)"><span className="emoji wl-wave" aria-hidden="true">👋</span><img src={`${BASE}territoires/${region ? region.id : 'finistere'}.svg`} alt="" width="28" height="20" /></span>
        </header>
        <div className="wl-sp" />
        <h2 id="welcome-title" className="wl-title">Connais-tu vraiment<br /><span className="wl-mark">{what}&nbsp;?</span></h2>
        <p className="wl-lead">{region ? <><b>{n} pépites</b> à conquérir, des siècles d'histoire et de légendes.</> : <><b>{n} pépites</b> du bout du monde, des siècles d'histoire et de légendes.</>}</p>
        <div className="wl-sp" />
        <ol className="wl-steps">
          {STEPS.map(([img, t, sub, tm, sm], i) => (
            <li key={img}><i>{i + 1}</i><img className="wl-ill" src={`${BASE}welcome/${img}.svg?v=2`} alt="" width="212" height="161" decoding="async" /><span className="wl-step-t"><b><Alt d={t} m={tm} /></b><span><Alt d={sub} m={sm} /></span></span></li>
          ))}
        </ol>
        <div className="wl-sp wl-sp-steps" />
        <div className="wl-types" role="group" aria-label="Types de pépites">
          {TYPES.map((t, i) => {
            let d = (((i - cur) % L) + L) % L; if (d > maxD) d -= L; // d de -(L-1-maxD) à maxD, sans ambiguïté
            // l'emplacement caché (d = maxD) est placé à gauche : l'icône sort en glissant et en s'effaçant,
            // puis réapparaît à droite (d = maxD - 1) sans traverser, en fondu
            const hidden = d === maxD;
            const jump = d === maxD - 1;
            if (hidden) d -= L;
            return (
              <span key={t.id} className={`wl-type ${d === 0 ? 'is-on' : ''} ${jump ? 'is-jump' : ''}`} style={{ '--d': d, opacity: hidden || Math.abs(d) > 2 ? 0 : 1 }}>
                <TypeIcon name={t.type} size={d === 0 ? 24 : 19} mono={d === 0 ? null : '#0d0d0d'} />
              </span>
            );
          })}
        </div>
        <p className="wl-type-label" aria-live="polite">{TYPES[cur]?.plural || TYPES[cur]?.label}</p>
        <div className="wl-sp" />
        {/* le défi (l'objectif des 100 % est devenu l'étape 4) */}
        <p className="wl-dare">{subject || 'Le Penn-ar-Bed'}, c’est chez toi&nbsp;?<b>Alors montre-le&nbsp;! <span className="emoji" aria-hidden="true">😜</span></b></p>
        <div className="wl-sp" />
        <button className="wl-cta" data-track="accueil-cta" onClick={leave}>Je commence ma conquête <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></button>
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
  prots.forEach((k) => { const g = PROT_GROUPS.find((x) => x.key === k); if (g) out.push({ key: `prot-${k}`, label: g.label, icon: <span className="tag-prot-logo is-color"><Logo type={k === 'mh' ? 'mh-classe' : k} dark /></span>, remove: () => onProts(prots.filter((x) => x !== k)) }); });
  return out;
}

const ActiveChip = ({ f }) => (
  <button className="tag is-active mf-chip" onClick={f.remove} aria-label={`Retirer le filtre ${f.label}`}>
    {f.icon}<span>{f.label}</span><Icon name="close" size={13} stroke={2.6} />
  </button>
);

// Filtres actifs posés sur la carte, sous la barre GuideMe : un toucher retire le filtre.
// Au-delà de 2 filtres, le 3e tag devient « +N » et ouvre la page des filtres
export function MapFilters({ actives, onMore }) {
  if (!actives.length) return null;
  const many = actives.length > 2;
  const shown = many ? actives.slice(0, 2) : actives;
  return (
    <div className="map-filters" role="toolbar" aria-label="Filtres actifs">
      {shown.map((f) => <ActiveChip key={f.key} f={f} />)}
      {many && (
        <button className="tag is-active mf-chip mf-more" onClick={onMore} aria-label={`${actives.length - 2} autre${actives.length - 2 > 1 ? 's' : ''} filtre${actives.length - 2 > 1 ? 's' : ''} : ouvrir les filtres`}>
          <Icon name="plus" size={14} stroke={2.6} />{actives.length - 2}
        </button>
      )}
    </div>
  );
}

// Ligne du panneau : phrase mise à jour avec les filtres (une ligne) + bouton « Filtrer » avec pastille
export function SheetRow({ count, label, nActive, onOpen }) {
  return (
    <div className="sheet-row">
      <p className="sheet-row-txt"><b>{count}</b> {label}</p>
      <button className={`sheet-filter ${nActive ? 'is-on' : ''}`} data-track="filtres" onClick={onOpen} aria-label={nActive ? `Filtrer (${nActive} filtre${nActive > 1 ? 's' : ''} actif${nActive > 1 ? 's' : ''})` : 'Filtrer'}>
        <Icon name="sliders" size={16} stroke={2.2} />Filtrer{nActive > 0 && <span className="sheet-filter-n">{nActive}</span>}
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Territoires : deux tags famille (Léon, Cornouaille). Un clic choisit la famille et déplie ses pays
// juste en dessous, dans un bloc dont la pointe vise la famille ; un clic sur un pays affine (la famille
// reste cerclée) ; re-cliquer le pays revient à la famille, re-cliquer la famille efface et replie.
// sm : tags compacts (colonne ordinateur)
// ---------------------------------------------------------------------------------------------
export function TerrPicker({ zone, onZone, sm = false }) {
  const fams = GRANDS_PAYS.filter((g) => g.pays.some((r) => r.ids.some((id) => PLACES.some((p) => p.id === id))));
  const open = fams.find((g) => g.id === zone || g.pays.some((r) => r.id === zone)) || null;
  const famRefs = useRef({});
  const [ax, setAx] = useState(24);
  useLayoutEffect(() => {
    const el = open && famRefs.current[open.id];
    if (el) setAx(el.offsetLeft + Math.min(el.offsetWidth / 2, 28) - 6);
  }, [open?.id]); // eslint-disable-line react-hooks/exhaustive-deps -- recalcul seulement quand la famille ouverte change
  // Drapeaux des pays chargés dès l'ouverture des filtres : ils s'affichent d'un coup quand une famille se déplie
  useEffect(() => { preloadFlags(fams.flatMap((g) => g.pays)); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- une fois
  const cls = `tag ${sm ? 'tag--sm ' : ''}tag--zone`;
  return (
    <div className="terr-pick">
      <div className="terr-fams">
        {fams.map((g) => {
          const on = zone === g.id, part = open?.id === g.id && !on;
          return (
            <button key={g.id} ref={(el) => { famRefs.current[g.id] = el; }} className={`${cls} terr-fam ${on ? 'is-active' : ''} ${part ? 'is-part' : ''}`}
              aria-pressed={on} aria-expanded={open?.id === g.id} onClick={() => onZone(open?.id === g.id && on ? null : g)}>
              <span className="tag-zone-flag"><TerritoryFlag region={g} /></span>{g.label}
            </button>
          );
        })}
      </div>
      {open && (
        <div className="terr-subs" style={{ '--ax': `${ax}px` }}>
          {open.pays.filter((r) => r.ids.some((id) => PLACES.some((p) => p.id === id))).map((r) => {
            const on = zone === r.id;
            return (
              <button key={r.id} className={`${cls} ${on ? 'is-active' : ''}`} aria-pressed={on} onClick={() => onZone(on ? open : r)}>
                <span className="tag-zone-flag"><TerritoryFlag region={r} /></span>{r.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Page de filtres plein écran
// ---------------------------------------------------------------------------------------------
// panel : version ordinateur, dans la colonne de gauche (croix en haut à droite, toutes les distinctions)
export function FiltersPage({ tag, zone, types, prots, actives, count, visitedCount, wantedCount, onTag, onZone, onTypes, onProts, onClear, onClose, panel = false, legend = false, onLegend, protGroups }) {
  const [out, setOut] = useState(false);
  const leave = () => { setOut(true); setTimeout(onClose, 280); };
  const toggle = (arr, id) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);

  const terrSec = (
    <section className="mf-sec">
      <h3>Territoires</h3>
      <TerrPicker zone={zone} onZone={onZone} />
    </section>
  );
  // 6 filtres au plus : au-delà, les filtres non choisis sont grisés (on peut toujours en retirer ou en échanger un)
  const full = actives.length >= MAX_FILTERS;
  const prot = (protGroups || PROT_GROUPS).filter((g) => PLACES.some((p) => protKeysOf(p).includes(g.key)));
  return (
    <div className={`mfilters ${panel ? 'mfilters--panel' : ''} ${out ? 'is-out' : ''} ${full ? 'is-full' : ''} ${zone ? 'has-zone' : ''} ${tag ? 'has-tag' : ''}`} role="dialog" aria-modal={panel ? undefined : 'true'} aria-label="Filtrer les pépites">
      <header className="mf-head">
        <h2>Filtrer</h2>
        <button className="mf-clear" onClick={onClear} disabled={!actives.length}>Effacer les filtres</button>
        <button className="mf-close" onClick={leave} aria-label="Fermer les filtres"><Icon name="close" size={18} stroke={2.4} /></button>
      </header>
      <div className="mf-body">
        {/* pas de filtres actifs en tête (ordinateur comme mobile) : ils sont déjà sélectionnés (en noir) dans la liste */}
        {full && <p className="mf-max">{MAX_FILTERS} filtres maximum : retire un filtre pour en choisir un autre.</p>}
        {/* Mes listes : to-do et déjà visités, en tags compacts */}
        <h3 className="mf-label">Mes listes</h3>
        <div className="mf-chips mf-lists">
          <button className={`tag mf-done ${tag === 'visited' ? 'is-on' : ''}`} aria-pressed={tag === 'visited'} onClick={() => onTag(tag === 'visited' ? null : 'visited')}>
            <Icon name="check" size={16} stroke={2.8} />Visitées<span className="mf-n">{visitedCount}</span>
          </button>
          <button className={`tag mf-want ${tag === 'wanted' ? 'is-on' : ''}`} aria-pressed={tag === 'wanted'} onClick={() => onTag(tag === 'wanted' ? null : 'wanted')}>
            <Icon name="star" size={16} stroke={2.2} />Ma to-do list<span className="mf-n">{wantedCount}</span>
          </button>
        </div>
        {/* Territoires avant les types (ordinateur comme mobile) */}
        {terrSec}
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
        <button className={`mf-cta ${count ? '' : 'is-empty'}`} onClick={leave} disabled={panel && !count}>
          {count ? `Voir ${count === 1 ? 'la pépite' : `les ${count} pépites`}` : panel ? 'Aucune pépite avec ces filtres' : 'Aucune pépite par ici'}
        </button>
        {!count && <p className="mf-empty">Modifie tes filtres pour poursuivre l'exploration.</p>}
      </footer>
    </div>
  );
}
