// Fiche : anecdotes et « Le saviez-vous ? ».
import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon.jsx';

export function FunFact({ fact, className = '', linkify = (t) => t }) {
  if (!fact) return null;
  return (
    <aside className={`funfact ${className}`}>
      <span className="funfact-icon"><Icon name="spark" size={20} /></span>
      <div>
        <span className="funfact-kicker">Anecdote</span>
        <strong>{fact.title}</strong>
        <p>{linkify(fact.text)}</p>
      </div>
    </aside>
  );
}

// Anecdote qui reprend le « Le saviez-vous ? » : on ne la répète pas
const words = (t) => new Set(String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{4,}/g) || []);

export function dupOfFun(place, a) {
  if (!place.funFact) return false;
  if (a.title === place.funFact.title) return true;
  const f = words(place.funFact.title + ' ' + place.funFact.text), w = words(a.title + ' ' + a.text);
  let n = 0; f.forEach((x) => { if (w.has(x)) n += 1; });
  return f.size && n / f.size > 0.45;
}

// Anecdotes en cartes qui défilent (mobile d'abord : balayage, flèches sur desktop)
export function AnecdoteSlider({ section, place, currentId, onListen, linkify = (t) => t }) {
  const track = useRef(null);
  const list = section.anecdotes.filter((a) => !dupOfFun(place, a));
  const [overflow, setOverflow] = useState(true);
  useEffect(() => {
    const t = track.current;
    if (!t) return undefined;
    const check = () => setOverflow(t.scrollWidth > t.clientWidth + 2);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(t);
    return () => ro.disconnect();
  }, [list.length]);
  const go = (d) => {
    const t = track.current;
    const card = t?.querySelector('.anec-card');
    if (!t || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || 12);
    t.scrollBy({ left: d * step, behavior: 'smooth' });
  };
  return (
    <section id={`sec-${section.id}`} data-nav={section.id} className="section anec-slider" data-chap="Les anecdotes">
      <div className="section-head">
        <h2>{/Anecdotes/i.test(section.title) ? 'Le savais-tu ?' : section.title}</h2>
        <div className="anec-ctrls">
          {onListen && <button className="listen-btn" onClick={onListen}><Icon name="headphones" size={15} /> Écouter</button>}
          {overflow && <button className="anec-nav" onClick={() => go(-1)} aria-label="Anecdote précédente"><Icon name="back" size={18} /></button>}
          {overflow && <button className="anec-nav" onClick={() => go(1)} aria-label="Anecdote suivante"><Icon name="chevron" size={18} /></button>}
        </div>
      </div>
      <ol className={`anec-track ${overflow ? '' : 'is-static'}`} ref={track}>
        {list.map((a, i) => (
          <li key={a.title} data-block={`${section.id}-${i}`} className={`anec-card ${currentId === `${section.id}-${i}` ? 'is-reading' : ''}`}>
            <span className="anec-num">{String(i + 1).padStart(2, '0')}<small> / {String(list.length).padStart(2, '0')}</small></span>
            <h3>{a.title}</h3>
            <p>{linkify(a.text)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
