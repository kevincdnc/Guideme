// Fiche : lecture à voix haute (texte à lire, lecteur avec vitesse).
import Icon from '../Icon.jsx';
import { anecdoteSectionsOf } from './Stories.jsx';

// Texte lu à voix haute : titre, puis chaque paragraphe et chaque anecdote.
export function buildBlocks(place) {
  const blocks = [];
  // anecdotes telles qu'affichées (avec le « Le saviez-vous ? » intégré)
  const anec = anecdoteSectionsOf(place);
  const byId = new Map(anec.map((s) => [s.id, s]));
  const sections = [...place.sections.map((s) => byId.get(s.id) || s), ...anec.filter((s) => !place.sections.some((x) => x.id === s.id))];
  sections.forEach((s) => {
    if (s.paragraphs) {
      s.paragraphs.forEach((p, i) => {
        const intro = i === 0 ? `${blocks.length === 0 ? place.title.replace('&', 'et') + '. ' : ''}${s.title}. ` : '';
        blocks.push({ id: `${s.id}-${i}`, section: s.id, label: s.title, text: intro + p });
      });
    }
    if (s.anecdotes) {
      s.anecdotes.forEach((a, i) => {
        blocks.push({ id: `${s.id}-${i}`, section: s.id, label: a.title, text: `${i === 0 ? s.title + '. ' : ''}${a.title}. ${a.text}` });
      });
    }
  });
  // Légendes & contes : lus par la voix du conteur ; « Le fin mot » revient à la voix du guide
  (place.legends || []).forEach((l, li) => {
    l.paragraphs.forEach((p, j) => {
      const intro = j === 0 ? `${li === 0 ? 'Légendes et contes. ' : ''}${l.kind || 'Légende'}. ${l.title}${/[?!.…]$/.test(l.title) ? '' : '.'} ` : '';
      blocks.push({ id: `lg-${li}-${j}`, section: 'legendes', label: l.title, text: intro + p, voice: 'conteur' });
    });
    if (l.quote?.translation) blocks.push({ id: `lg-${li}-q`, section: 'legendes', label: l.title, text: l.quote.translation, voice: 'conteur' });
    if (l.truth) blocks.push({ id: `lg-${li}-truth`, section: 'legendes', label: l.title, text: `Le fin mot. ${l.truth}` });
  });
  return blocks;
}

const RATES = [1, 1.25, 1.5, 0.85];

export function AudioPlayer({ speech, blocks, title, minutes }) {
  const { supported, error, state, index, rate, play, pause, next, prev, changeRate, stop } = speech;
  // Le lecteur n'apparaît qu'une fois la lecture lancée (bouton « Écouter » de l'en-tête)
  if (!supported || (state === 'idle' && !error)) return null;
  const active = state !== 'idle';
  const cur = blocks[index];
  const progress = active ? (index + (state === 'playing' ? 0.5 : 0)) / blocks.length : 0;
  return (
    <div className={`player ${active ? 'is-active' : ''}`} role="region" aria-label="Lecture audio">
      {error && <p className="player-error" role="alert">{error}</p>}
      {active && <div className="player-progress" style={{ transform: `scaleX(${Math.max(progress, 0.02)})` }} />}
      <button
        className="player-main"
        onClick={() => (state === 'playing' ? pause() : play())}
        aria-label={state === 'playing' ? 'Mettre en pause' : 'Écouter le guide'}
      >
        <Icon name={state === 'playing' ? 'pause' : 'play'} size={22} />
      </button>
      <div className="player-text">
        {active ? (
          <>
            <span className="player-kicker">{state === 'playing' ? 'En lecture' : 'En pause'} · {index + 1}/{blocks.length}</span>
            <span className="player-title">{cur?.label}</span>
          </>
        ) : (
          <>
            <span className="player-kicker"><Icon name="headphones" size={13} /> Guide audio</span>
            <span className="player-title">Écouter « {title} »</span>
          </>
        )}
      </div>
      {active ? (
        <div className="player-ctrls">
          <button className="player-btn" onClick={prev} aria-label="Paragraphe précédent"><Icon name="prev" size={18} /></button>
          <button className="player-btn" onClick={next} aria-label="Paragraphe suivant"><Icon name="next" size={18} /></button>
          <button className="player-rate" onClick={() => changeRate(RATES[(RATES.indexOf(rate) + 1) % RATES.length])} aria-label="Vitesse de lecture">
            {String(rate).replace('.', ',')}×
          </button>
          <button className="player-btn" onClick={stop} aria-label="Arrêter la lecture"><Icon name="close" size={18} /></button>
        </div>
      ) : (
        <span className="player-duration"><Icon name="clock" size={14} /> {minutes} min</span>
      )}
    </div>
  );
}
