// Menu déroulant « brandé » de l'Explorer (territoire, labels) : chaque choix a son petit logo
// (drapeau du pays, logo du label) et son nombre de pépites. Carte sombre comme le menu du fil d'Ariane ;
// sur mobile, il s'ouvre en panneau depuis le bas de l'écran. Clavier : flèches, Entrée, Échap.
import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon.jsx';

// options : [{ value, text, icon, n, group }] ; group = titre de section affiché avant l'option
// trigger : contenu du bouton à la place de « logo, texte, chevron » (ex. le « + » des types) ; end : menu aligné à droite
export default function ExSelect({ value, options, onChange, label, track, icon, text, on, trigger, end, btnClass = '' }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const list = useRef(null);
  const id = useId();

  useEffect(() => {
    if (!open) return undefined;
    const out = (e) => { if (!wrap.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', out);
    // place le focus sur le choix en cours
    const cur = list.current?.querySelector('[aria-selected="true"]') || list.current?.querySelector('[role="option"]');
    cur?.focus({ preventScroll: true });
    cur?.scrollIntoView({ block: 'nearest' });
    return () => document.removeEventListener('pointerdown', out);
  }, [open]);

  const close = () => { setOpen(false); wrap.current?.querySelector('.ex-sel')?.focus(); };
  const pick = (v) => { onChange(v); close(); };
  const onKey = (e) => {
    const items = [...(list.current?.querySelectorAll('[role="option"]') || [])];
    const i = items.indexOf(document.activeElement);
    if (e.key === 'Escape' || e.key === 'Tab') { if (e.key === 'Escape') e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); items[Math.min(i + 1, items.length - 1)]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[Math.max(i - 1, 0)]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); items[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); items.at(-1)?.focus(); }
  };

  return (
    <div className={`ex-dd ${end ? 'ex-dd--end' : ''}`} ref={wrap}>
      <button type="button" className={`tag ex-sel ${btnClass} ${on ? 'is-on' : ''}`} aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-label={`${label} : ${text}`} data-track={track}
        onClick={() => setOpen(!open)} onKeyDown={(e) => { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); setOpen(true); } }}>
        {trigger || <>{icon}{text}<Icon name="chevron" size={13} stroke={2.4} dir={open ? 'up' : 'down'} /></>}
      </button>
      {open && <>
        <span className="ex-dd-veil" aria-hidden="true" onClick={close} />
        <div className="ex-dd-pop" onKeyDown={onKey}>
          <span className="ex-dd-head">{label}<button type="button" className="ex-dd-x" onClick={close} aria-label="Fermer"><Icon name="close" size={16} stroke={2.6} /></button></span>
          <ul id={id} ref={list} role="listbox" aria-label={label}>
            {options.map((o) => [
              o.group && <li key={`g-${o.value}`} className="ex-dd-group" role="presentation">{o.group}</li>,
              <li key={o.value || 'tout'} role="option" tabIndex={-1} aria-selected={o.value === value} className={`ex-dd-opt ${o.sub ? 'is-sub' : ''}`}
                onClick={() => pick(o.value)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(o.value); } }}>
                <span className="ex-dd-ico">{o.icon}</span>
                <span className="ex-dd-txt">{o.text}</span>
                {o.n != null && <small>{o.n}</small>}
                {o.value === value && <Icon name="check" size={16} stroke={2.6} />}
              </li>,
            ])}
          </ul>
        </div>
      </>}
    </div>
  );
}
