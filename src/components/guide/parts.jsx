// Fiche : petits blocs communs (sections repliables, lieux proches, pied de fiche).
import { useMemo } from 'react';
import logoGrisRaw from '../../assets/logo-guideme-gris.svg?raw';
import ENRICH from '../../data/enrichScores.json';
import { nearbyPlaces } from '../../data/links.js';
import { sized } from '../../lib/img.js';
import Icon from '../Icon.jsx';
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

// Bloc replié (« Pour aller plus loin », ressources, sources)
export function Fold({ id, title, count, icon, children, className = '', open }) {
  return (
    <details id={id ? `sec-${id}` : undefined} className={`fold ${className}`} open={open}>
      <summary>
        {icon && <span className="fold-ico"><Icon name={icon} size={16} /></span>}
        <span className="fold-title">{title}</span>
        {count != null && <em className="fold-count">{count}</em>}
        <span className="fold-arrow" aria-hidden="true"><Icon name="chevron" size={16} /></span>
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}
