// Fiche : anecdotes (le « Le saviez-vous ? » y est intégré).
import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon.jsx';
import { FEATURED } from '../../data/featured.js';

// Anecdote qui reprend le « Le saviez-vous ? » : on ne la répète pas
const words = (t) => new Set(String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{4,}/g) || []);

export function dupOfFun(place, a) {
  if (!place.funFact) return false;
  if (a.title === place.funFact.title) return true;
  const f = words(place.funFact.title + ' ' + place.funFact.text), w = words(a.title + ' ' + a.text);
  let n = 0; f.forEach((x) => { if (w.has(x)) n += 1; });
  return f.size && n / f.size > 0.45;
}

// Sections d'anecdotes à afficher : le « Le saviez-vous ? » devient une anecdote, en 2e position
// derrière l'anecdote vedette (en 1re s'il n'y en a pas) ; l'anecdote qui le répétait est retirée.
export function anecdoteSectionsOf(place) {
  const secs = (place.sections || []).filter((s) => s.anecdotes && !s.paragraphs);
  const fun = place.funFact;
  if (!fun?.title || !fun?.text) return secs;
  const item = { title: fun.title, text: fun.text };
  if (!secs.length) return [{ id: 'anecdotes', title: 'Anecdotes', anecdotes: [item] }];
  return secs.map((s, k) => {
    const list = s.anecdotes.filter((a) => !dupOfFun(place, a));
    if (k) return { ...s, anecdotes: list };
    const star = FEATURED[place.id]?.anecdote;
    const at = star && list[0]?.title === star ? 1 : 0;
    return { ...s, anecdotes: [...list.slice(0, at), item, ...list.slice(at)] };
  });
}

// Anecdotes en cartes qui défilent (mobile d'abord : balayage, flèches sur desktop)
export function AnecdoteSlider({ section, currentId, onListen, linkify = (t) => t }) {
  const track = useRef(null);
  const list = section.anecdotes;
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
        <h2>{/Anecdotes/i.test(section.title) ? 'Les anecdotes' : section.title}</h2>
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
