// Fiche : petits blocs communs (sections repliables, lieux proches, pied de fiche).
import { useMemo } from 'react';
import { PLACES, regionOf } from '../../data/placesLight.js';
import { ZONE_SUBJECT } from '../../lib/listLabels.js';
import { useTodo, useVisited } from '../../state/index.js';
import PlaceCard from '../PlaceCard.jsx';
import logoGrisRaw from '../../assets/logo-guideme-gris.svg?raw';
import ENRICH from '../../data/enrichScores.json';
import { nearbyPlaces } from '../../data/links.js';
import { sized } from '../../lib/img.js';
import Icon from '../Icon.jsx';
import GoIcon from './GoIcon.jsx';
import { go } from '../links.jsx';
import SafeImg from '../SafeImg.jsx';

export const BASE = import.meta.env.BASE_URL;

// Pied de fiche : logo GuideMe discret et part des informations absentes de Wikipédia
// (calculée au build par scripts/build-places-index.mjs, même méthode que le Studio)
// Logo gris du pied de fiche (fourni par l'équipe, déjà en gris)
const LOGO_GRIS = logoGrisRaw.replace('width="861" height="162"', 'width="110" height="21" aria-hidden="true" focusable="false"');

export function GuideCredit({ id }) {
  const e = ENRICH[id];
  return (
    <footer className="guide-credit">
      <span className="guide-credit-logo" dangerouslySetInnerHTML={{ __html: LOGO_GRIS }} />
      {e && <p>{e.part} % des informations de cette page ne figurent pas sur Wikipédia</p>}
    </footer>
  );
}

// À voir autour : les fiches les plus proches (maillage interne)
export function Nearby({ place }) {
  const list = useMemo(() => nearbyPlaces(place, 4), [place]);
  if (!list.length) return null;
  return (
    <section id="sec-autour" className="section nearby">
      <div className="section-head"><h2>À voir autour</h2></div>
      <ul className="nearby-list">
        {list.map(({ place: p, km }) => (
          <li key={p.id}>
            <a href={`${BASE}lieu/${p.id}/`} onClick={(e) => go(e, p.id)}>
              <span className="nearby-img">{p.hero?.src && <SafeImg src={sized(p.hero.src, 500)} alt="" loading="lazy" decoding="async" />}</span>
              <span className="nearby-txt"><b>{p.shortTitle}</b><small>{km < 1 ? 'à moins d\'1 km' : `à ${Math.round(km)} km`} · {p.commune.split(' · ')[0]}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// « du Cap Sizun », « de la Cornouaille », « de l'Aven », « d'Ouessant »
const ofZone = (r) => {
  const s = ZONE_SUBJECT[r.id] || r.label;
  if (/^Le /.test(s)) return `du ${s.slice(3)}`;
  if (/^La /.test(s)) return `de la ${s.slice(3)}`;
  if (/^L'/.test(s)) return `de l'${s.slice(2)}`;
  return /^[AEIOUÉÈYH]/i.test(s) ? `d'${s}` : `de ${s}`;
};
const openPlace = (id) => { history.pushState(null, '', `${BASE}lieu/${id}/`); window.dispatchEvent(new PopStateEvent('popstate')); };

// Fin de fiche (mobile) : les pépites voisines (photo, distance, ★ ✓), puis un grand bouton vers la carte de la région
export function NearbyEnd({ place, onMapRegion }) {
  const list = useMemo(() => nearbyPlaces(place, 4), [place]);
  const [visited, toggleVisited] = useVisited();
  const [wanted, toggleWanted] = useTodo();
  const region = regionOf(place.id);
  const n = region ? PLACES.filter((p) => p.available && region.ids.includes(p.id)).length : 0;
  if (!list.length) return null;
  return (
    <section className="section nearby-end">
      <div className="section-head"><h2>Les pépites autour</h2></div>
      <div className="nearby-end-list">
        {list.map(({ place: p, km }) => (
          <PlaceCard key={p.id} place={p} km={km} onOpen={openPlace} onSelect={openPlace} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />
        ))}
      </div>
      {region && onMapRegion && (
        <button className="nearby-end-cta" onClick={() => onMapRegion(region)}>
          <Icon name="map" size={18} /> Voir les {n} pépites {ofZone(region)} sur la carte
        </button>
      )}
    </section>
  );
}

// Bloc replié (« Pour aller plus loin », ressources, sources)
export function Fold({ id, title, count, icon, children, className = '', open }) {
  return (
    <details id={id ? `sec-${id}` : undefined} className={`fold ${className}`} open={open}>
      <summary>
        {icon && <GoIcon name={icon} size={18} className="fold-ico" />}
        <span className="fold-title">{title}</span>
        {count != null && <em className="fold-count">{count}</em>}
        <span className="fold-arrow" aria-hidden="true"><Icon name="chevron" size={16} /></span>
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
