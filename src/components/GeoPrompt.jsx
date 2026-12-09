// Pophover « Activer ma position », ouverte par le bouton de géolocalisation de la carte, accrochée à ce bouton
// (sous le bouton s'il est à droite de l'écran, à sa droite sinon). Pas de voile : la carte reste visible.
// Haut : pin animé, titre, bouton, mention de confidentialité. Pied : le match Léon vs Cornouaille.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import VsBar from './VsBar.jsx';

// Pin GPS simplifié, dans le style des illustrations de la popup d'accueil (aplat jaune, trait noir) :
// il flotte, et des ondes s'élargissent au sol
function GeoPin() {
  return (
    <svg className="geo-pin" viewBox="0 0 160 110" width="96" aria-hidden="true">
      {[0, 1, 2].map((i) => <ellipse key={i} className="geo-pin-ring" cx="80" cy="92" rx="58" ry="12" style={{ animationDelay: `${i * 1.4}s` }} />)}
      <ellipse className="geo-pin-shadow" cx="80" cy="92" rx="13" ry="3.5" />
      <g className="geo-pin-float">
        <path className="geo-pin-body" d="M80 8c-17.7 0-32 13.9-32 31.1C48 61.4 80 86 80 86s32-24.6 32-46.9C112 21.9 97.7 8 80 8Z" />
        <path className="geo-pin-shine" d="M62 22c4-5 10-7.5 16-7.5" />
        <circle className="geo-pin-eye" cx="80" cy="39" r="10" />
        <circle className="geo-pin-dot" cx="80" cy="39" r="6" />
      </g>
    </svg>
  );
}

// Position de la pophover d'après le bouton de géoloc de la carte
const GAP = 12;
function place(el) {
  const btn = document.querySelector('.tool-btn--locate');
  if (!btn || !el) return null;
  const b = btn.getBoundingClientRect();
  const vw = window.innerWidth, vh = window.innerHeight;
  if (b.left > vw / 2) return { top: b.bottom + GAP, right: Math.max(GAP, vw - b.right) };
  const h = el.offsetHeight;
  const top = Math.max(GAP, Math.min(b.top + b.height / 2 - h / 2, vh - h - GAP));
  return { top, left: b.right + GAP, maxWidth: vw - b.right - GAP * 2 };
}

export default function GeoPrompt({ score = null, denied = false, onAccept, onClose }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);
  useLayoutEffect(() => {
    const up = () => setPos(place(ref.current));
    up();
    window.addEventListener('resize', up);
    return () => window.removeEventListener('resize', up);
  }, [denied]);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <>
      <div className="geo-pop-catch" onClick={onClose} />
      <div ref={ref} className="geo-pop" role="dialog" aria-modal="false" aria-labelledby="geo-title" style={pos || { visibility: 'hidden' }}>
        <button className="geo-pop-x" onClick={onClose} aria-label="Fermer"><Icon name="close" size={14} /></button>
        <div className="geo-pop-main">
          <GeoPin />
          <h2 id="geo-title">Et toi, tu joues d'où&nbsp;?</h2>
          <p>Repère les pépites autour de toi.</p>
          <button className="geo-btn geo-btn--go" data-track="geoloc-accepter" onClick={onAccept}><Icon name="navigate" size={16} />Me localiser</button>
          <small className="geo-pop-priv"><Icon name="lock" size={12} />Ta position reste sur ton appareil</small>
          {denied && <p className="geo-denied">La localisation est bloquée pour ce site. Autorise-la dans les réglages de ton navigateur, puis réessaie.</p>}
        </div>
        <div className="geo-pop-foot">
          <VsBar flags l={score?.leon || 0} r={score?.cornouaille || 0} />
          <p><b>Léon ou Cornouaille&nbsp;?</b><br />Marque un point pour ta team.</p>
        </div>
      </div>
    </>
  );
}
