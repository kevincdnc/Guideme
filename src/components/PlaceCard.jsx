import { memo, startTransition, useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import SafeImg from './SafeImg.jsx';
import { sized } from '../lib/img.js';
import { VisitStamp } from './VisitStamp.jsx';

// Petit tampon « Breizh validé » posé à côté de la coche des lieux visités
function BreizhStamp({ animate }) {
  return (
    <span className={`pc-stamp ${animate ? 'is-new' : ''}`} aria-label="Déjà visité" role="img"><VisitStamp /></span>
  );
}

// Carte de lieu : vignette, nom, commune et durée ; case « déjà visité » en haut à droite
// km (optionnel) : distance affichée devant la commune (pépites voisines en fin de fiche)
const PlaceCard = memo(function PlaceCard({ place, selected, onOpen, onSelect, visited, onToggleVisited, wanted, onToggleWanted, eager = false, big = false, km = null }) {
  const soon = !place.available;
  // Animation du tampon seulement au moment où l'on coche (pas au chargement)
  // La coche s'affiche tout de suite (état local), la mise à jour du reste de l'appli (carte, compteurs) suit
  // en arrière-plan ; l'animation s'arrête à sa vraie fin (animationend), avec un filet de sécurité
  const [justDone, setJustDone] = useState(false);
  const cardRef = useRef(null);
  useEffect(() => {
    if (!justDone) return undefined;
    const el = cardRef.current;
    const end = (e) => { if (e.target === el && e.animationName === 'cardV3') setJustDone(false); };
    el?.addEventListener('animationend', end);
    const t = setTimeout(() => setJustDone(false), 2200);
    return () => { el?.removeEventListener('animationend', end); clearTimeout(t); };
  }, [justDone]);
  const done = visited || justDone;
  const toggleDone = (e) => {
    e.stopPropagation();
    if (done) { setJustDone(false); onToggleVisited(place.id); return; }
    setJustDone(true);
    startTransition(() => onToggleVisited(place.id));
  };
  // 1er clic : met le lieu en avant sur la carte ; 2e clic (ou clic sur le titre) : ouvre la fiche
  const activate = () => (soon || !selected ? onSelect(place.id) : onOpen(place.id));
  return (
    <div
      role="button"
      tabIndex={0}
      className={`place-card ${soon ? 'is-soon' : ''} ${selected ? 'is-selected' : ''} ${done ? 'is-visited' : ''} ${justDone ? 'is-stamping' : ''}`}
      data-id={place.id}
      ref={cardRef}
      onClick={activate}
      onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), activate())}
      aria-label={soon ? `${place.shortTitle}, bientôt disponible` : selected ? `Ouvrir le guide : ${place.shortTitle}` : `Voir ${place.shortTitle} sur la carte`}
    >
      <div className="pc-thumb skel">
        {place.thumb || place.hero ? <SafeImg src={sized(place.thumb || place.hero.src, big ? 640 : 240)} alt="" width="240" height="240" loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} decoding="async" /> : <span className="pc-thumb-empty"><Icon name={place.icon || 'pin'} size={22} /></span>}
      </div>
      <div className="pc-body">
        <h3>{soon ? place.shortTitle : <a className="pc-title" href={`${import.meta.env.BASE_URL}lieu/${place.id}/`} onClick={(e) => { e.stopPropagation(); if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); onOpen(place.id); }}>{place.shortTitle}</a>}</h3>
        <span className="pc-meta">
          <span>{km != null && `${km < 1 ? 'à moins d\'1 km' : `à ${Math.round(km)} km`} · `}{place.commune.split(' · ')[0].split(' & ')[0]}</span>
          {place.records?.length > 0 && <span className="pc-records" title={`${place.records.length} médaille${place.records.length > 1 ? 's' : ''}`}><Icon name="medalSolid" size={14} stroke={2.2} /> {place.records.length}</span>}
        </span>
      </div>
      {soon ? <span className="pc-soon">Bientôt</span> : onToggleVisited && (
        <span className="pc-flags">
          <button
            className={`pc-flag pc-flag--want ${wanted ? 'is-on' : ''}`}
            onClick={(e) => { e.stopPropagation(); onToggleWanted(place.id); }}
            aria-pressed={!!wanted}
            aria-label={wanted ? `${place.shortTitle} : retirer de ma to-do list` : `${place.shortTitle} : ajouter à ma to-do list`}
          >
            <Icon name="star" size={15} stroke={2} />
            <span className="pc-tip" aria-hidden="true">{wanted ? 'Dans ma to-do list · retirer' : 'Ajouter à ma to-do list'}</span>
          </button>
          {done && <BreizhStamp animate={justDone} />}
          <button
            className={`pc-flag pc-flag--done ${done ? 'is-on' : ''}`}
            onClick={toggleDone}
            aria-pressed={done}
            aria-label={done ? `${place.shortTitle} : déjà visité (retirer)` : `Marquer ${place.shortTitle} comme déjà visité`}
          >
            <svg className="pc-check-draw" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" /></svg>
            <span className="pc-tip" aria-hidden="true">{done ? 'Déjà visité · retirer' : 'Déjà visité'}</span>
          </button>
        </span>
      )}
    </div>
  );
});

export default PlaceCard;
