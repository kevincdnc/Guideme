// Fiche : légendes et contes.
import { useEffect, useState } from 'react';
import Icon from '../Icon.jsx';
import { withAi } from '../../lib/mediaInfo.js';

// Légendes & contes : récits transmis (tradition orale, chansons, croyances), séparés des faits historiques.
// Chaque récit : kind, title, paragraphs[], quote? { text, lang, translation }, teller, truth? (le fin mot), source { label, url }
// premium: true = prévu pour une future offre payante (aucun verrou pour l'instant)
function LegendCard({ legend, li, linkify, currentId, onListen, hidden }) {
  const [open, setOpen] = useState(false);
  // récit en cours de lecture : la légende s'ouvre, le paragraphe lu est surligné
  const reading = currentId?.startsWith(`lg-${li}-`);
  useEffect(() => { if (reading) setOpen(true); }, [reading]);
  const rd = (k) => ({ 'data-block': `lg-${li}-${k}`, className: currentId === `lg-${li}-${k}` ? 'is-reading' : undefined });
  const [first, ...rest] = legend.paragraphs;
  // Illustration (fichiers dans public/photos/legendes/, avec une version 720 px « -720 » pour le mobile)
  const base = import.meta.env.BASE_URL || '/';
  const img = legend.image && (() => {
    const src = /^https?:/.test(legend.image.src) ? legend.image.src : base + legend.image.src;
    const small = legend.image.small && (base + legend.image.small);
    return { src, srcSet: small ? `${small} 720w, ${src} 1536w` : undefined };
  })();
  return (
    <article hidden={hidden} className={`lg-card ${open ? 'is-open' : ''} ${img ? 'has-img' : ''}`} data-premium={legend.premium ? '1' : undefined}>
      {img && (
        <figure className="lg-fig">
          <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 640px) 100vw, 320px" alt={legend.image.alt || ''} loading="lazy" decoding="async" style={legend.image.position ? { objectPosition: legend.image.position } : undefined} />
          {(legend.image.credit || legend.image.ai) && <figcaption>{withAi(legend.image.credit, legend.image)}</figcaption>}
        </figure>
      )}
      <div className="lg-body">
      <span className="lg-kind"><Icon name="tLegende" size={13} />{legend.kind || 'Légende'}</span>
      <h3 className="lg-title">{legend.title}</h3>
      <p {...rd(0)} className={`lg-para lg-para--first ${rd(0).className || ''}`}>{linkify(first)}</p>
      {open && rest.map((p, i) => <p key={i} {...rd(i + 1)} className={`lg-para ${rd(i + 1).className || ''}`}>{linkify(p)}</p>)}
      {open && legend.quote && (
        <blockquote {...rd('q')} className={`lg-quote ${rd('q').className || ''}`}>
          <p lang={legend.quote.lang || undefined}>« {legend.quote.text} »</p>
          {legend.quote.translation && <footer>{legend.quote.translation}</footer>}
        </blockquote>
      )}
      {open && legend.truth && (
        <aside {...rd('truth')} className={`lg-truth ${rd('truth').className || ''}`}><span className="lg-truth-ico"><Icon name="bulb" size={16} /></span><div><strong>Le fin mot</strong><p>{linkify(legend.truth)}</p></div></aside>
      )}
      {open && (
        <p className="lg-teller">
          {legend.teller}
          {legend.source && <>{legend.teller ? ' · ' : ''}<a href={legend.source.url} target="_blank" rel="noopener noreferrer">{legend.source.label}<Icon name="external" size={12} /></a></>}
        </p>
      )}
      <div className="lg-actions">
        {(rest.length > 0 || legend.quote || legend.truth || legend.teller) && (
          <button className="lg-more" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            {open ? 'Refermer le récit' : 'Lire la légende'}
            <Icon name="chevron" size={14} dir={open ? 'up' : 'down'} />
          </button>
        )}
        {onListen && <button className="lg-listen" onClick={onListen}><Icon name="headphones" size={14} /> Écouter le conteur</button>}
      </div>
      </div>
    </article>
  );
}

// Comme les anecdotes : les 3 premières légendes, puis un bouton qui déroule les autres
// (déjà dans la page pour le prérendu et le SEO, simplement masquées)
const LG_TOP = 3;

export function Legends({ items, linkify, currentId, onListen }) {
  const [all, setAll] = useState(false);
  const hiddenCount = (items?.length || 0) - LG_TOP;
  const fold = hiddenCount > 1; // une seule de plus : on l'affiche directement
  // lecture à voix haute arrivée sur une légende masquée : on déroule
  const reading = currentId?.startsWith('lg-') ? Number(currentId.split('-')[1]) : -1;
  useEffect(() => { if (reading >= LG_TOP) setAll(true); }, [reading]);
  if (!items?.length) return null;
  return (
    <section id="sec-legendes" data-nav="legendes" className="section legends" data-chap="Les Légendes">
      <div className="section-head"><h2>Les Légendes</h2>{onListen && <div className="anec-ctrls"><button className="listen-btn" onClick={() => onListen(0)}><Icon name="headphones" size={15} /> Écouter</button></div>}</div>
      <p className="lg-intro">Ce que l'on raconte ici depuis des générations : des récits transmis de bouche à oreille,<br className="lg-intro-br" /> recueillis par les conteurs et les érudits bretons.</p>
      <div className="lg-list">{items.map((l, li) => <LegendCard key={l.title} legend={l} li={li} linkify={linkify} currentId={currentId} onListen={onListen ? () => onListen(li) : null} hidden={fold && !all && li >= LG_TOP} />)}</div>
      {fold && (
        <button className="more-btn anec-more" onClick={() => setAll((v) => !v)} aria-expanded={all}>
          {all ? 'Voir moins' : `Voir les ${hiddenCount} autres légendes`} <Icon name="chevron" size={14} dir={all ? 'up' : 'down'} />
        </button>
      )}
    </section>
  );
}
