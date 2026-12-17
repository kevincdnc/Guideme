// Fil d'Ariane de la fiche (ordinateur) : Carte › grand pays › pays › lieu, chaque territoire avec son mini-drapeau.
// Au survol du pays : la liste de ses spots. Au survol du grand pays : les lieux les plus proches hors du pays,
// et l'accès à l'Explorer. Un clic sur un territoire montre ses spots sur la carte (pas encore de page dédiée).
import { useMemo } from 'react';
import { PLACES, TAGS, grandPaysOf, primaryTagOf, regionOf } from '../data/placesLight.js';
import { nearbyPlaces } from '../data/links.js';
import Icon from './Icon.jsx';
import TypeIcon from './TypeIcon.jsx';
import { TerritoryFlag } from './Territory.jsx';

const BASE = import.meta.env.BASE_URL;
const typeOf = (p) => TAGS.find((t) => t.id === primaryTagOf(p))?.type;
const plainClick = (e) => !(e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1);

function Row({ p, km, current, visited, onOpen }) {
  return (
    <li>
      <a href={`${BASE}lieu/${p.id}/`} className={`crumb-row ${current ? 'is-current' : ''}`} aria-current={current ? 'page' : undefined}
        onClick={(e) => { if (!plainClick(e)) return; e.preventDefault(); if (!current) onOpen(p.id); }}>
        <span className="crumb-row-ico"><TypeIcon name={typeOf(p)} size={16} /></span>
        <span className="crumb-row-txt">{p.shortTitle}{km != null && <small>{km < 1 ? 'à moins d\'1 km' : `à ${Math.round(km)} km`}</small>}</span>
        {visited && <span className="crumb-row-done" aria-label="Visité"><Icon name="check" size={12} stroke={3} /></span>}
      </a>
    </li>
  );
}

export default function FicheCrumbs({ place, visited, onMap, onMapRegion, onOpen, onExplore, exploreRef }) {
  const region = regionOf(place.id);
  const gp = grandPaysOf(region);
  const spots = useMemo(() => (region ? region.ids.map((id) => PLACES.find((p) => p.id === id)).filter((p) => p?.available) : []), [region]);
  const around = useMemo(() => (gp ? nearbyPlaces(place, 40).filter(({ place: p }) => gp.ids.includes(p.id) && !region.ids.includes(p.id)).slice(0, 6) : []), [place, gp, region]);
  const sep = <span className="crumb-sep" aria-hidden="true">/</span>;
  return (
    <nav className="crumbs" aria-label="Fil d'Ariane">
      <a href={BASE} onClick={(e) => { if (plainClick(e)) { e.preventDefault(); onMap(); } }}><Icon name="map" size={14} /> Carte</a>
      {gp && <>{sep}
        <span className="crumb-terr" ref={exploreRef}>
          <button type="button" className="crumb-terr-btn" onClick={() => onMapRegion(gp)} aria-haspopup="true"><span className="crumb-flag"><TerritoryFlag region={gp} /></span>{gp.label}</button>
          <span className="crumb-pop" role="menu">
            <span className="crumb-pop-head"><b>{gp.label}</b><small>Les lieux les plus proches</small></span>
            <ul>{around.map(({ place: p, km }) => <Row key={p.id} p={p} km={km} visited={visited.includes(p.id)} onOpen={onOpen} />)}</ul>
            <button type="button" className="crumb-pop-cta" onClick={() => onExplore(region)}>Explorer tous les lieux <Icon name="chevron" size={12} stroke={2.6} /></button>
          </span>
        </span>
      </>}
      {region && <>{sep}
        <span className="crumb-terr">
          <button type="button" className="crumb-terr-btn" onClick={() => onMapRegion(region)} aria-haspopup="true"><span className="crumb-flag"><TerritoryFlag region={region} /></span>{region.label}</button>
          <span className="crumb-pop" role="menu">
            <span className="crumb-pop-head"><b>{region.label}</b><small>{spots.length} spots · {spots.filter((p) => visited.includes(p.id)).length} visité{spots.filter((p) => visited.includes(p.id)).length > 1 ? 's' : ''}</small></span>
            <ul>{spots.map((p) => <Row key={p.id} p={p} current={p.id === place.id} visited={visited.includes(p.id)} onOpen={onOpen} />)}</ul>
            <button type="button" className="crumb-pop-cta crumb-pop-cta--ghost" onClick={() => onMapRegion(region)}><Icon name="map" size={14} /> Voir sur la carte</button>
          </span>
        </span>
      </>}
      {sep}<span aria-current="page">{place.shortTitle}</span>
    </nav>
  );
}
