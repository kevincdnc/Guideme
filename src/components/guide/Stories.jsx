// Fiche : anecdotes (le « Le saviez-vous ? » y est intégré).
import { useEffect, useState } from 'react';
import Icon from '../Icon.jsx';
import { FEATURED } from '../../data/featured.js';
import RANK from '../../data/anecdoteRank.json';

// Nombre d'anecdotes « à la une », visibles avant le bouton
export const ANEC_TOP = 3;

// Anecdote qui reprend le « Le saviez-vous ? » : on ne la répète pas
const words = (t) => new Set(String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{4,}/g) || []);

export function dupOfFun(place, a) {
  if (!place.funFact) return false;
  if (a.title === place.funFact.title) return true;
  const f = words(place.funFact.title + ' ' + place.funFact.text), w = words(a.title + ' ' + a.text);
  let n = 0; f.forEach((x) => { if (w.has(x)) n += 1; });
  return f.size && n / f.size > 0.45;
}

// Ordre des anecdotes d'après le tri (src/data/anecdoteRank.json) : les « à la une » d'abord, puis
// les autres de la meilleure note à la moins bonne. Une anecdote pas encore notée compte pour 6 (note
// médiane). Le « Le saviez-vous ? » (sans note) se place juste après les « à la une ».
// Fiche sans tri : ordre d'origine.
function ranked(place, list, fun) {
  const r = RANK[place.id];
  if (!r) return fun ? [list[0], fun, ...list.slice(1)].filter(Boolean) : list;
  const score = (a) => r.s[a.title] ?? 6;
  const une = r.u.map((t) => list.find((a) => a.title === t)).filter(Boolean);
  const rest = list.filter((a) => !une.includes(a)).sort((a, b) => score(b) - score(a));
  while (une.length < ANEC_TOP && rest.length) une.push(rest.shift());
  return [...une, ...(fun ? [fun] : []), ...rest];
}

// Sections d'anecdotes à afficher : le « Le saviez-vous ? » devient une anecdote ; l'anecdote qui le
// répétait est retirée. Sans tri, il se place en 2e position derrière l'anecdote vedette.
export function anecdoteSectionsOf(place) {
  const secs = (place.sections || []).filter((s) => s.anecdotes && !s.paragraphs);
  const fun = place.funFact;
  const item = fun?.title && fun?.text ? { title: fun.title, text: fun.text } : null;
  if (!secs.length) return item ? [{ id: 'anecdotes', title: 'Anecdotes', anecdotes: [item] }] : [];
  return secs.map((s, k) => {
    const list = item ? s.anecdotes.filter((a) => !dupOfFun(place, a)) : s.anecdotes;
    if (k) return { ...s, anecdotes: list };
    if (!RANK[place.id] && item) {
      const star = FEATURED[place.id]?.anecdote;
      const at = star && list[0]?.title === star ? 1 : 0;
      return { ...s, anecdotes: [...list.slice(0, at), item, ...list.slice(at)] };
    }
    return { ...s, anecdotes: ranked(place, list, item) };
  });
}

// Anecdotes : les « à la une » empilées, puis un bouton qui déroule les autres (de la meilleure à la
// moins bonne). Les suivantes sont déjà dans la page (prérendu, SEO), simplement masquées.
export function AnecdoteList({ section, currentId, onListen, linkify = (t) => t }) {
  const list = section.anecdotes;
  const [open, setOpen] = useState(false);
  const hidden = list.length - ANEC_TOP;
  const fold = hidden > 1; // une seule de plus : on l'affiche directement
  // lecture à voix haute arrivée sur une anecdote masquée : on déroule
  const reading = currentId?.startsWith(`${section.id}-`) ? Number(currentId.slice(section.id.length + 1)) : -1;
  useEffect(() => { if (reading >= ANEC_TOP) setOpen(true); }, [reading]);
  return (
    <section id={`sec-${section.id}`} data-nav={section.id} className="section anec-list" data-chap="Les anecdotes">
      <div className="section-head">
        <h2>{/Anecdotes/i.test(section.title) ? 'Les anecdotes' : section.title}</h2>
        {onListen && <button className="listen-btn" onClick={onListen}><Icon name="headphones" size={15} /> Écouter</button>}
      </div>
      <ol className="anec-stack">
        {list.map((a, i) => (
          <li key={a.title} hidden={fold && !open && i >= ANEC_TOP} data-block={`${section.id}-${i}`} className={`anec-card ${currentId === `${section.id}-${i}` ? 'is-reading' : ''}`}>
            {i < ANEC_TOP && list.length > 1 && <span className="anec-num">{String(i + 1).padStart(2, '0')}</span>}
            <h3>{a.title}</h3>
            <p>{linkify(a.text)}</p>
          </li>
        ))}
      </ol>
      {fold && (
        <button className="more-btn anec-more" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? 'Voir moins' : `Voir les ${hidden} autres anecdotes`} <Icon name="chevron" size={14} dir={open ? 'up' : 'down'} />
        </button>
      )}
    </section>
  );
}
