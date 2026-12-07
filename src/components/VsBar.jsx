// Barre « Léon vs Cornouaille » : pop-up de géolocalisation (match des joueurs) et Mon compte (ta conquête).
// l / r = valeur de chaque camp (nombre) ; sans valeur des deux côtés, barre à égalité (50 / 50).
// tag(id, pct, n) = petit texte affiché à côté du nom de chaque camp.
import { TerritoryFlag } from './Territory.jsx';
import { GRANDS_PAYS } from '../data/meta.js';

export default function VsBar({ l = 0, r = 0, tag = (id, p) => `${p} %`, caption, className = '' }) {
  const [leon, corn] = ['leon', 'cornouaille'].map((id) => GRANDS_PAYS.find((g) => g.id === id));
  const total = l + r;
  const pl = total ? Math.round((l / total) * 100) : 50;
  return (
    <div className={`geo-vs ${className}`} style={{ '--leon': leon.color, '--corn': corn.color }}>
      <div className="geo-vs-head">
        <span className="geo-vs-side"><span className="geo-vs-flag"><TerritoryFlag region={leon} /></span>{leon.label}<small>{tag('leon', pl, l)}</small></span>
        <span className="geo-vs-side geo-vs-side--r"><small>{tag('cornouaille', 100 - pl, r)}</small>{corn.label}<span className="geo-vs-flag"><TerritoryFlag region={corn} /></span></span>
      </div>
      <div className="geo-vs-bar" role="img" aria-label={total ? `Léon ${pl} %, Cornouaille ${100 - pl} %` : 'Léon et Cornouaille à égalité'}>
        <span className="geo-vs-l" style={{ width: `${pl}%` }} /><span className="geo-vs-r" />
        <i className="geo-vs-badge" style={{ left: `${pl}%` }}>VS</i>
      </div>
      {caption && <p className="geo-vs-cap">{caption}</p>}
    </div>
  );
}
