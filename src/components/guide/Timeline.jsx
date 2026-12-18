// Fiche : dates clés, en liste verticale. L'année à gauche, un point sur un trait, puis la phrase.
// Au-delà de 6 dates, les 5 premières seulement, puis « Voir les N dates » (comme les anecdotes).
import { useState } from 'react';
import Icon from '../Icon.jsx';

const SHOWN = 5;

export function Timeline({ items, linkify = (t) => t }) {
  const [all, setAll] = useState(false);
  const many = items.length > SHOWN + 1;
  const list = many && !all ? items.slice(0, SHOWN) : items;
  return (
    <section id="sec-reperes" data-nav="reperes" className="section dates" data-chap="Dates clés">
      <div className="section-head"><h2>Dates clés</h2></div>
      <ol className="dates-list">
        {list.map((it, i) => (
          <li key={it.year + it.text} className={`date-row ${i === 0 ? 'is-first' : ''}`}>
            <span className="date-year">{it.year}</span>
            <span className="date-dot" aria-hidden="true" />
            <p className="date-text">{linkify(it.text)}</p>
          </li>
        ))}
      </ol>
      {many && (
        <button className="more-btn anec-more" onClick={() => setAll((v) => !v)} aria-expanded={all}>
          {all ? 'Voir moins' : `Voir les ${items.length} dates`} <Icon name="chevron" size={14} dir={all ? 'up' : 'down'} />
        </button>
      )}
    </section>
  );
}
