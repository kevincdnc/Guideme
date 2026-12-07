// Pop-up « Activer ma position », ouverte par le bouton de géolocalisation de la carte.
// Illustration : repère 3D qui pivote puis flotte, ondes au sol (repris de Routdoor), aux couleurs GuideMe.
import { useEffect } from 'react';
import Icon from './Icon.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { GRANDS_PAYS } from '../data/meta.js';

const PIN = 'M24 2C13.5 2 5 10.3 5 20.6 5 34 24 54 24 54s19-20 19-33.4C43 10.3 34.5 2 24 2Zm0 11.2a7.4 7.4 0 1 1 0 14.8 7.4 7.4 0 0 1 0-14.8Z';
const LAYERS = Array.from({ length: 11 }, (_, i) => i - 5);

function GeoIllustration() {
  return (
    <div className="geo-ill" aria-hidden="true">
      {/* semis d'hermines bretonnes derrière le repère */}
      <div className="geo-herm">{Array.from({ length: 40 }, (_, i) => <Icon key={i} name="hermine" size={18} />)}</div>
      {/* sol : ondes qui s'élargissent sous le repère */}
      <div className="geo-ground">
        <div className="geo-plane">
          {[0, 1, 2].map((i) => <span key={i} className="geo-ring" style={{ animationDelay: `${i * 1.4}s` }} />)}
          <span className="geo-shadow" />
        </div>
      </div>
      {/* repère 3D : 11 couches empilées en profondeur, faces avant et arrière en dégradé */}
      <div className="geo-float">
        <div className="geo-spin">
          {LAYERS.map((z) => {
            const face = Math.abs(z) === 5;
            return (
              <svg key={z} viewBox="0 0 48 56" width="52" height="60" className="geo-layer" style={{ transform: `translateZ(${z * 0.95}px)` }}>
                {face && (
                  <defs>
                    <linearGradient id={`geo-g${z}`} x1="0.2" y1="0" x2="0.8" y2="1">
                      <stop offset="0" className="geo-stop-1" />
                      <stop offset="0.45" className="geo-stop-2" />
                      <stop offset="1" className="geo-stop-3" />
                    </linearGradient>
                  </defs>
                )}
                <path d={PIN} fillRule="evenodd" className={face ? '' : 'geo-side'} fill={face ? `url(#geo-g${z})` : undefined} />
              </svg>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Le match Léon vs Cornouaille : part des joueurs de chaque camp.
// score = { leon, cornouaille } (nombre de joueurs) ; sans données (pas encore de comptage), barre à égalité (50 / 50).
function VsBar({ score }) {
  const [leon, corn] = ['leon', 'cornouaille'].map((id) => GRANDS_PAYS.find((g) => g.id === id));
  const total = score ? score.leon + score.cornouaille : 0;
  const pl = total ? Math.round((score.leon / total) * 100) : 50;
  return (
    <div className="geo-vs" style={{ '--leon': leon.color, '--corn': corn.color }}>
      <div className="geo-vs-head">
        <span className="geo-vs-side"><span className="geo-vs-flag"><TerritoryFlag region={leon} /></span>{leon.label}<small>{pl} %</small></span>
        <span className="geo-vs-side geo-vs-side--r"><small>{100 - pl} %</small>{corn.label}<span className="geo-vs-flag"><TerritoryFlag region={corn} /></span></span>
      </div>
      <div className="geo-vs-bar" role="img" aria-label={total ? `Léon ${pl} %, Cornouaille ${100 - pl} %` : 'Léon et Cornouaille à égalité'}>
        <span className="geo-vs-l" style={{ width: `${pl}%` }} /><span className="geo-vs-r" />
        <i className="geo-vs-badge" style={{ left: `${pl}%` }}>VS</i>
      </div>
      <p className="geo-vs-cap">{total ? 'Le match des joueurs : fais gagner ton camp !' : 'Le match ne fait que commencer : marque le premier point pour ton camp !'}</p>
    </div>
  );
}

export default function GeoPrompt({ score = null,  denied = false, onAccept, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="geo-prompt" role="dialog" aria-modal="true" aria-labelledby="geo-title">
      <div className="geo-scrim" onClick={onClose} />
      <div className="geo-box">
        <GeoIllustration />
        <div className="geo-body">
          <h2 id="geo-title">Et toi, tu es où dans le Penn&#8209;ar&#8209;Bed&nbsp;?</h2>
          <p>Active ta position et pars à la chasse aux pépites autour de toi&nbsp;:</p>
          <ul className="geo-reasons">
            <li><span><Icon name="navigate" size={16} /></span>Repérer d'un coup d'œil celles qui sont tout près</li>
            <li><span><Icon name="lock" size={16} /></span>Ta position reste sur ton appareil&nbsp;: elle n'est ni enregistrée ni partagée</li>
          </ul>
          <VsBar score={score} />
          {denied && <p className="geo-denied">La localisation est bloquée pour ce site. Autorise-la dans les réglages de ton navigateur, puis réessaie.</p>}
          <div className="geo-actions">
            <button className="geo-btn geo-btn--ghost" onClick={onClose}>Pas maintenant</button>
            <button className="geo-btn geo-btn--go" onClick={onAccept}><Icon name="navigate" size={16} />Me localiser</button>
          </div>
        </div>
      </div>
    </div>
  );
}
