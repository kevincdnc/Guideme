// Fil d'Ariane de la fiche (ordinateur) : Carte › grand pays › pays › lieu, chaque territoire avec son mini-drapeau.
// Au survol d'un territoire, un menu : drapeau, nom, pépites visitées (pourcentage et barre de progression),
// puis la liste (pays : ses pépites ; grand pays : les plus proches du lieu, hors du pays), et en bas
// « Voir sur la carte » (action principale), puis « Explorer la liste ».
// Un clic sur un territoire ouvre sa page pays (pays/<id>/).
import { useEffect, useMemo, useRef, useState } from 'react';
import { PLACES, grandPaysOf, regionOf } from '../data/placesLight.js';
import { nearbyPlaces } from '../data/links.js';
import { sized } from '../lib/img.js';
import { zoneDe } from '../lib/listLabels.js';
import Icon from './Icon.jsx';
import SafeImg from './SafeImg.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { useAuth } from '../state/index.js';

const BASE = import.meta.env.BASE_URL;
const plainClick = (e) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1);
const AVAILABLE = PLACES.filter((p) => p.available);
const listOf = (r) => r.ids.map((id) => AVAILABLE.find((p) => p.id === id)).filter(Boolean);
const commune = (p) => p.commune.split(' · ')[0];

function Row({ p, km, current, visited, onOpen }) {
  const img = p.thumb || p.hero?.src;
  return (
    <li>
      <a href={`${BASE}lieu/${p.id}/`} className={`crumb-row ${current ? 'is-current' : ''}`} aria-current={current ? 'page' : undefined}
        onClick={(e) => { if (!plainClick(e)) return; e.preventDefault(); if (!current) onOpen(p.id); }}>
        <span className="crumb-row-img skel">{img && <SafeImg src={sized(img, 120)} alt="" loading="lazy" decoding="async" />}</span>
        <span className="crumb-row-txt"><b>{p.shortTitle}</b><small>{km != null ? `à ${Math.max(1, Math.round(km))} km · ` : ''}{commune(p)}</small></span>
        {visited && <span className="crumb-row-done" role="img" aria-label="Visité"><Icon name="check" size={12} stroke={3} /></span>}
      </a>
    </li>
  );
}

// Menu d'un territoire : en-tête avec la progression, liste, puis les accès (carte, puis Explorer)
// La progression (« X visitées », pourcentage, barre) ne s'affiche qu'une fois connecté : un visiteur qui arrive
// sur une fiche voit un menu simple.
function Menu({ r, all, label, rows, visited, onMap, onExplore }) {
  const signed = useAuth().status === 'signed';
  const n = all.filter((p) => visited.includes(p.id)).length;
  const pct = all.length ? Math.round((n / all.length) * 100) : 0;
  return (
    <span className="crumb-pop" role="menu">
      <span className="crumb-pop-head">
        <span className="crumb-pop-flag"><TerritoryFlag region={r} /></span>
        <span className="crumb-pop-name"><b>{r.label}</b><small>{all.length} pépite{all.length > 1 ? 's' : ''}{signed && <> · <em>{n} visitée{n > 1 ? 's' : ''}</em></>}</small></span>
        {signed && <span className="crumb-pop-pct">{pct}&nbsp;%</span>}
        {signed && <span className="crumb-pop-bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>}
      </span>
      <span className="crumb-pop-label">{label}</span>
      <ul className={rows.length > 5 ? 'is-scroll' : ''}>{rows}</ul>
      <span className="crumb-pop-foot">
        <button type="button" className="crumb-pop-cta" data-track="fil-carte" onClick={onMap}><Icon name="map" size={16} /> Voir sur la carte</button>
        <a className="crumb-pop-ghost" data-track="fil-explorer" href={`${BASE}explorer/?t=${r.id}`} onClick={(e) => { if (plainClick(e)) { e.preventDefault(); onExplore(r); } }}><Icon name="search" size={15} /> Explorer la liste</a>
      </span>
    </span>
  );
}

export default function FicheCrumbs({ place, visited, onMap, onMapRegion, onOpen: open, onExplore }) {
  // Après un choix dans un menu (autre fiche), le menu se referme : on retire le focus et on masque les menus
  // jusqu'à ce que la souris quitte le territoire survolé.
  const [shut, setShut] = useState(false);
  const onOpen = (id) => { document.activeElement?.blur(); setShut(true); open(id); };
  const region = regionOf(place.id);
  const gp = grandPaysOf(region);
  const spots = useMemo(() => (region ? listOf(region) : []), [region]);
  const gpAll = useMemo(() => (gp ? gp.pays.flatMap(listOf) : []), [gp]);
  const around = useMemo(() => (gp ? nearbyPlaces(place, 40).filter(({ place: p }) => gp.ids.includes(p.id) && !region.ids.includes(p.id)).slice(0, 5) : []), [place, gp, region]);
  const sep = <span className="crumb-sep" aria-hidden="true">/</span>;
  const terr = (r, menu) => (
    <span className="crumb-terr" onMouseLeave={() => setShut(false)}>
      <a className="crumb-terr-btn" href={`${BASE}pays/${r.id}/`} aria-haspopup="true"><span className="crumb-flag"><TerritoryFlag region={r} /></span>{r.label}</a>
      {menu}
    </span>
  );
  return (
    <nav className={`crumbs ${shut ? 'is-shut' : ''}`} aria-label="Fil d'Ariane">
      <a href={BASE} onClick={(e) => { if (plainClick(e)) { e.preventDefault(); onMap(); } }}>Carte</a>
      {gp && <>{sep}{terr(gp, (
        <Menu r={gp} all={gpAll} visited={visited} label="Les plus proches d'ici"
          rows={around.map(({ place: p, km }) => <Row key={p.id} p={p} km={km} visited={visited.includes(p.id)} onOpen={onOpen} />)}
          onMap={() => onMapRegion(gp)} onExplore={onExplore} />
      ))}</>}
      {region && <>{sep}{terr(region, (
        <Menu r={region} all={spots} visited={visited} label={`Les pépites ${zoneDe(region.id) || `de ${region.label}`}`}
          rows={spots.map((p) => <Row key={p.id} p={p} current={p.id === place.id} visited={visited.includes(p.id)} onOpen={onOpen} />)}
          onMap={() => onMapRegion(region)} onExplore={onExplore} />
      ))}</>}
      {sep}<span aria-current="page">{place.shortTitle}</span>
    </nav>
  );
}

// Mobile : fil d'Ariane sous les photos (Carte › grand pays › pays › lieu), en petit et sans drapeaux.
// Un tap sur un territoire ouvre le même menu que sur ordinateur (à la largeur de la colonne, jamais coupé) ;
// un tap ailleurs ou un second tap le referme.
export function MobileCrumbs({ place, visited = [], onMap, onMapRegion, onOpen, onExplore }) {
  const region = regionOf(place.id);
  const gp = grandPaysOf(region);
  const spots = useMemo(() => (region ? listOf(region) : []), [region]);
  const gpAll = useMemo(() => (gp ? gp.pays.flatMap(listOf) : []), [gp]);
  const [openId, setOpenId] = useState(null);
  const nav = useRef(null);
  const around = useMemo(() => (gp && openId === gp.id ? nearbyPlaces(place, 40).filter(({ place: p }) => gp.ids.includes(p.id) && !region.ids.includes(p.id)).slice(0, 5) : []), [place, gp, region, openId]);
  useEffect(() => { setOpenId(null); }, [place.id]);
  useEffect(() => {
    if (!openId) return undefined;
    const out = (e) => { if (!nav.current?.contains(e.target)) setOpenId(null); };
    const esc = (e) => { if (e.key === 'Escape') setOpenId(null); };
    document.addEventListener('pointerdown', out);
    window.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', out); window.removeEventListener('keydown', esc); };
  }, [openId]);
  const shut = (fn) => (...a) => { setOpenId(null); fn?.(...a); };
  const sep = <span className="crumb-sep" aria-hidden="true">/</span>;
  const terr = (r, menu) => (
    <span className={`crumb-terr ${openId === r.id ? 'is-open' : ''}`}>
      <a href={`${BASE}pays/${r.id}/`} aria-haspopup="true" aria-expanded={openId === r.id}
        onClick={(e) => { if (!plainClick(e)) return; e.preventDefault(); setOpenId((o) => (o === r.id ? null : r.id)); }}>{r.label}</a>
      {openId === r.id && menu}
    </span>
  );
  return (
    <nav className="mcrumbs" ref={nav} aria-label="Fil d'Ariane">
      <a href={BASE} data-track="fil-carte" onClick={(e) => { if (plainClick(e)) { e.preventDefault(); onMap(); } }}>Carte</a>
      {gp && <>{sep}{terr(gp, (
        <Menu r={gp} all={gpAll} visited={visited} label="Les plus proches d'ici"
          rows={around.map(({ place: p, km }) => <Row key={p.id} p={p} km={km} visited={visited.includes(p.id)} onOpen={shut(onOpen)} />)}
          onMap={shut(() => onMapRegion(gp))} onExplore={shut(onExplore)} />
      ))}</>}
      {region && <>{sep}{terr(region, (
        <Menu r={region} all={spots} visited={visited} label={`Les pépites ${zoneDe(region.id) || `de ${region.label}`}`}
          rows={spots.map((p) => <Row key={p.id} p={p} current={p.id === place.id} visited={visited.includes(p.id)} onOpen={shut(onOpen)} />)}
          onMap={shut(() => onMapRegion(region))} onExplore={shut(onExplore)} />
      ))}</>}
      {sep}<span aria-current="page">{place.shortTitle}</span>
    </nav>
  );
}
