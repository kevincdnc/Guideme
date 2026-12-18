// Fiche : entrées de chapitre sous l'accroche (les anecdotes d'abord, à gauche, puis les Légendes, côte à côte ; l'Histoire suit juste en dessous)
// et médailles (« Ce qui le rend unique »), version « livre » : sans fond, petite médaille et tag en en-tête.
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

// Médaille « pièce douce » (fichiers SVG éditables dans public/icones/, dessinés comme le livre et le feu) :
// une par niveau, or, argent ou bronze.
const MedalArt = ({ level }) => <img src={`${BASE}icones/medaille-${level}.svg`} width="26" height="26" alt="" />;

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
                <span className="uniq-medal-tile"><MedalArt level={r.medal || 'or'} /></span>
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
