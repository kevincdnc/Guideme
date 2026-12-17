// Fiche : entrées de chapitre sous l'accroche (les anecdotes d'abord, à gauche, puis les Légendes, côte à côte ; l'Histoire suit juste en dessous)
// et médailles (« Ce qui le rend unique »), version « livre » : sans fond, petite médaille et tag en en-tête.
import { useId } from 'react';
import Icon from '../Icon.jsx';

// Icônes des chapitres (fichiers SVG éditables dans public/icones/) : livre à l'hermine (anecdotes), feu de camp (Légendes)
const BASE = import.meta.env.BASE_URL;
const BookArt = () => <img className="chap-art" src={`${BASE}icones/livre-anecdotes.svg`} width="28" height="28" alt="" />;
const FireArt = () => <img className="chap-art" src={`${BASE}icones/feu-legendes.svg`} width="30" height="30" alt="" />;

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

export function ChapterEntries({ place, anecdotes = [], onGo }) {
  const nLeg = place.legends?.length || 0;
  const nAnec = anecdotes.reduce((n, s) => n + s.anecdotes.length, 0);
  // la première anecdote (la meilleure, placée en tête) et la première légende : titre et début du récit
  const lg = place.legends?.[0];
  const an = anecdotes.flatMap((s) => s.anecdotes)[0];
  const leg = nLeg > 0 && (
    <Entry kind="leg" art={<FireArt />} kicker={`Les Légendes · ${nLeg} récit${nLeg > 1 ? 's' : ''}`} title={lg.title}
      text={lg.paragraphs?.[0]} link="Lire les légendes" onGo={() => onGo('legendes')} />
  );
  const anec = nAnec > 0 && (
    <Entry kind="anec" art={<BookArt />} kicker={`Les anecdotes · ${nAnec}`} title={an.title}
      text={an.text} link="Lire les anecdotes" onGo={() => onGo(anecdotes[0].id)} />
  );
  if (!leg && !anec) return null;
  return (
    <nav className={`chap-entries ${leg && anec ? 'chap-entries--duo' : ''}`} aria-label="Chapitres">
      {anec}
      {leg && anec && <i className="chap-sep" aria-hidden="true" />}
      {leg}
    </nav>
  );
}

// Médaille en volume (pastille dégradée et reflet, comme le livre et le feu), médaille noire au centre.
// Couleurs du métal via les variables --mtile / --mglow / --medge / --mtint posées par .uniq--or|argent|bronze.
function MedalArt() {
  const id = useId().replace(/:/g, '');
  const stop = (o, c) => <stop offset={o} style={{ stopColor: `var(${c})` }} />;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">{stop(0, '--mtile')}{stop(1, '--medge')}</linearGradient>
        <radialGradient id={`${id}f`} cx=".35" cy=".28" r=".85">{stop(0, '--mglow')}{stop(.6, '--mtile')}{stop(1, '--medge')}</radialGradient>
        <radialGradient id={`${id}d`} cx=".38" cy=".3" r=".9">{stop(0, '--g-0')}{stop(1, '--mtint')}</radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10.8" fill={`url(#${id}r)`} />
      <circle cx="12" cy="12" r="9.8" fill={`url(#${id}f)`} />
      <path className="uniq-medal-gloss" d="M5.2 8.4A7.6 7.6 0 0 1 11 4.6" />
      <g className="uniq-medal-ink" transform="translate(4.8 4.8) scale(.6)">
        <path d="M8 2l3 6M16 2l-3 6" />
        <circle cx="12" cy="15" r="6" fill={`url(#${id}d)`} />
        <path className="uniq-medal-star" d="M12 12l.9 1.9 2 .2-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.2z" />
      </g>
    </svg>
  );
}

// Médailles : petite médaille + niveau en en-tête, titre, puis une ligne de description terminée par « En savoir plus » (la description et le détail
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
                <span className="uniq-medal-tile"><MedalArt /></span>
              </span>
              <small className="uniq-tag">{r.medal === 'or' || !r.medal ? 'Or' : r.medal === 'argent' ? 'Argent' : 'Bronze'}</small>
            </span>
            <b className="uniq-title">{r.title}</b>
            <p className="uniq-desc">
              {r.text && <>{r.text} </>}
              <button className="uniq-link" onClick={(e) => { e.stopPropagation(); onOpen(r); }}>En savoir plus<Icon name="chevron" size={12} stroke={2.6} /></button>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
