// Liens internes dans les textes d'une fiche (voir src/data/links.js)
import { useMemo } from 'react';
import { planLinks, splitLinks } from '../data/links.js';
import { getPlace } from '../data/placesLight.js';

const BASE = import.meta.env.BASE_URL;

// Ouvre la fiche liée sans recharger la page (l'app écoute popstate)
export function go(e, id) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
  e.preventDefault();
  history.pushState(null, '', `${BASE}lieu/${id}/`);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function useLinkify(place) {
  const { plan } = useMemo(() => planLinks(place), [place]);
  return (text) => {
    const only = plan.get(text);
    if (!only) return text;
    return splitLinks(text, place.id, new Set(), only).map((x, i) => (x.id
      ? <a key={i} className="place-link" href={`${BASE}lieu/${x.id}/`} onClick={(e) => go(e, x.id)} title={getPlace(x.id)?.title}>{x.text}</a>
      : x.text));
  };
}
