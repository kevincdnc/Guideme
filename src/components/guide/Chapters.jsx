// Fiche : entrées de chapitre sous l'accroche (l'Histoire, puis les Légendes ou les anecdotes)
// et médailles (« Ce qui le rend unique »), version « livre » : sans fond, petite médaille et tag en en-tête.
import Icon from '../Icon.jsx';
import { dupOfFun } from './Stories.jsx';

// Livre ouvert (Histoire, jaune)
function BookArt() {
  return (
    <svg className="chap-art" width="32" height="32" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M8 12c6-2 11-1 16 3v24c-5-4-10-5-16-3z" fill="var(--y-500)" />
      <path d="M40 12c-6-2-11-1-16 3v24c5-4 10-5 16-3z" fill="var(--y-200)" />
      <path d="M24 15v24" stroke="var(--y-700)" strokeWidth="2" />
    </svg>
  );
}

// Feu de camp et étincelles (Légendes, violet)
const SPARKS = [[9, 9, 1.8], [38, 7, 2.4], [41, 17, 1.5], [14, 18, 1.3], [31, 3, 1.2]];
function FireArt() {
  return (
    <svg className="chap-art" width="32" height="32" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 41l28-7M10 34l28 7" stroke="var(--lg-accent)" strokeWidth="4" strokeLinecap="round" />
      <path d="M24 12c2 5 8 8 8 15a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1.5 5 3.5 5.5C22 21 22 16 24 12z" fill="var(--y-500)" />
      <path d="M24 24c1.4 2.4 3.5 3.6 3.5 6a3.5 3.5 0 0 1-7 0c0-1.8 1.2-3 2.2-4 .2 1.4.8 2 1.3 2.2-.4-1.4-.4-2.8 0-4.2z" fill="var(--medal-or-tint)" />
      {SPARKS.map(([x, y, r]) => (
        <path key={`${x}-${y}`} fill="var(--v-500)" opacity=".75" d={`M${x} ${y - r * 2}q${r * 0.3} ${r * 1.7} ${r * 2} ${r * 2}q-${r * 1.7} ${r * 0.3}-${r * 2} ${r * 2}q-${r * 0.3}-${r * 1.7}-${r * 2}-${r * 2}q${r * 1.7}-${r * 0.3} ${r * 2}-${r * 2}z`} />
      ))}
    </svg>
  );
}

function Entry({ kind, art, kicker, title, text, link, onGo }) {
  return (
    <div className={`chap-entry chap-entry--${kind}`}>
      <div className="chap-entry-top">{art}<span className="chap-chip">{kicker}</span></div>
      <h3>{title}</h3>
      <p>{text}</p>
      <button className="chap-link" onClick={onGo}>{link} <span aria-hidden="true">→</span></button>
    </div>
  );
}

export function ChapterEntries({ place, essentiel, anecdotes = [], onGo }) {
  const nLeg = place.legends?.length || 0;
  const nAnec = anecdotes.reduce((n, s) => n + s.anecdotes.filter((a) => !dupOfFun(place, a)).length, 0);
  const hist = essentiel && (
    <Entry kind="hist" art={<BookArt />} kicker="L'Histoire · 01" title="Ce qui s'est vraiment passé ici"
      text="Le récit vérifié du lieu, ses chiffres clés et ses grandes dates." link="Lire l'Histoire" onGo={() => onGo(essentiel.id)} />
  );
  const second = nLeg ? (
    <Entry kind="leg" art={<FireArt />} kicker={`Les Légendes · ${nLeg} récit${nLeg > 1 ? 's' : ''}`} title="Ce qu'on raconte au coin du feu"
      text="Chansons, légendes et croyances transmises de bouche à oreille." link="Lire les légendes" onGo={() => onGo('legendes')} />
  ) : nAnec ? (
    <Entry kind="anec" kicker={`Les anecdotes · ${nAnec}`} title="Les petites histoires du lieu"
      text="Des faits vrais et surprenants, à lire en deux minutes." link="Lire les anecdotes" onGo={() => onGo(anecdotes[0].id)} />
  ) : null;
  if (!hist || !second) return null;
  return (
    <nav className="chap-entries" aria-label="Chapitres">
      {hist}
      <i className="chap-sep" aria-hidden="true" />
      {second}
    </nav>
  );
}

// Médailles : petite médaille + niveau en en-tête, titre, puis « En savoir plus » (la description et le détail
// s'ouvrent dans l'histoire, « Ses médailles, en détail »)
export function Medals({ records, onOpen, className = '' }) {
  if (!records?.length) return null;
  return (
    <section className={`uniq ${className}`} aria-label="Ses médailles">
      <ul className="uniq-list">
        {records.map((r) => (
          <li key={r.title} className={`uniq-item uniq--${r.medal || 'or'}`} onClick={() => onOpen(r)}>
            <span className="uniq-head">
              <span className="uniq-medal" aria-hidden="true">
                <span className="uniq-medal-tile"><Icon name="medal" size={26} stroke={2.2} /></span>
              </span>
              <small className="uniq-tag">{r.medal === 'or' || !r.medal ? 'Or' : r.medal === 'argent' ? 'Argent' : 'Bronze'}</small>
            </span>
            <b className="uniq-title">{r.title}</b>
            <button className="uniq-link" onClick={(e) => { e.stopPropagation(); onOpen(r); }}>En savoir plus<Icon name="chevron" size={12} stroke={2.6} /></button>
          </li>
        ))}
      </ul>
    </section>
  );
}
