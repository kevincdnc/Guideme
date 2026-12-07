import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';
import useHoverOpen from '../hooks/useHoverOpen.js';
import TypeIcon from './TypeIcon.jsx';
import SafeImg from './SafeImg.jsx';
import { sized } from '../lib/img.js';
import { setApp, closeMapPops } from '../state/index.js';
import { PLACES, TAGS, REGIONS, GRANDS_PAYS } from '../data/placesLight.js';
import { TerritoryTile, TerritoryFlag } from './Territory.jsx';

// Jauge de conquête de la barre noire et sa pop-over (ordinateur) / son volet (mobile), et la fenêtre « Toutes les pépites ».
// Contour du bloc de progression : la jauge fait le tour du bloc (comme l'ancien anneau, en rectangle)
function ProgressOutline({ pct, radius = 8 }) {
  const ref = useRef(null);
  const [size, setSize] = useState(null);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // Même tracé pour les deux lignes (centrées l'une sur l'autre) : contour gris 1 px, progression verte 2 px
  const inset = 1, r = radius - 1;
  return (
    <svg ref={ref} className="progress-outline" width={size?.w || 0} height={size?.h || 0} aria-hidden="true">
      {size && (
        <>
          <rect className="progress-outline-track" x={inset} y={inset} width={size.w - inset * 2} height={size.h - inset * 2} rx={r} ry={r} strokeWidth={1} />
          <rect className="progress-outline-value" x={inset} y={inset} width={size.w - inset * 2} height={size.h - inset * 2} rx={r} ry={r} strokeWidth={2}
            pathLength="100" strokeDasharray={`${pct} 100`} style={{ opacity: pct ? 1 : 0 }} />
        </>
      )}
    </svg>
  );
}

// Progression : part des lieux du Finistère déjà visités. Apparaît au premier lieu coché.
// Anneau de progression (style « activité » iOS) : piste discrète, arc vert, contenu au centre
function Ring({ pct = 0, size = 64, stroke = 6, children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <span className="pm-ring" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#22c55e" strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={`${(Math.max(pct, pct > 0 ? 2 : 0) / 100) * c} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <span className="pm-ring-in">{children}</span>
    </span>
  );
}

export default function ProgressFlag({ visited, onPick, onAccount, onTerritory, onOpenChange, onFocusType, onHoverPays, onTodo }) {
  const [open, setOpen] = useState(false);
  // Au clic, la popup reste ouverte (épinglée) ; au survol, elle se ferme en sortant
  const pinned = useRef(false);
  const hoverProgress = useHoverOpen((v) => { if (!v && pinned.current) return; setOpen(v); });
  useEffect(() => { if (!open) pinned.current = false; }, [open]);
  const [terr, setTerr] = useState(null);
  const menuRef = useRef(null);
  // Mobile : volets glissables (conquête, territoires, types) ; type touché = mis en avant sur la carte
  const mobile = typeof window !== 'undefined' && !window.matchMedia('(min-width: 900px)').matches;
  const [slide, setSlide] = useState(0);
  const [focus, setFocus] = useState(null);
  const slidesRef = useRef(null);
  const goSlide = (i) => { const el = slidesRef.current; if (el) el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' }); setSlide(i); };
  const onSlidesScroll = () => { const el = slidesRef.current; if (el && mobile) setSlide(Math.round(el.scrollLeft / el.clientWidth)); };
  // Mobile : la popup épouse la hauteur du volet affiché
  useLayoutEffect(() => {
    const el = slidesRef.current;
    if (!el || !mobile || !open) return;
    const fit = () => { const sl = el.children[slide]; if (sl) el.style.height = `${sl.scrollHeight}px`; };
    fit();
    const ro = new ResizeObserver(fit); [...el.children].forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [slide, open, mobile]);
  useEffect(() => { if (!open) { setSlide(0); setFocus(null); } }, [open]);
  // Fermeture de la popup : la zone du territoire disparaît de la carte
  useEffect(() => { if (!open) { onOpenChange?.(false); onFocusType?.(null); setApp({ terrHover: false }); } if (!open && terr) { setTerr(null); onTerritory?.(null); } }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  // Ouverture : la popup se place sous la barre GuideMe (même largeur) et la carte revient à 100 %
  const [pos, setPos] = useState(null);
  useEffect(() => {
    if (!open) return;
    onOpenChange?.(true);
    const bar = menuRef.current?.closest('.brand-bar');
    if (bar && window.innerWidth >= 900) { const r = bar.getBoundingClientRect(); setPos({ '--pm-top': `${r.bottom + 4}px`, '--pm-left': `${r.left}px`, '--pm-w': `${r.width}px`, '--pm-h': `${window.innerHeight - r.bottom - 20}px` }); }
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  // Clic sur un grand pays : sa zone et ses pays s'affichent ; clic sur un pays : sa zone.
  // Re-cliquer sur un pays revient à son grand pays ; re-cliquer sur un grand pays referme tout.
  const pickTerritory = (r) => {
    if (focus) { setFocus(null); onFocusType?.(null); } // mobile : un seul aperçu à la fois sur la carte
    const back = terr === r.id && r.parent ? GRANDS_PAYS.find((g) => g.id === r.parent) : null;
    const next = back || (terr === r.id ? null : r);
    setTerr(next?.id || null);
    // la popup s'agrandit quand les pays apparaissent : on mesure après le rendu
    requestAnimationFrame(() => onTerritory?.(next, menuRef.current?.getBoundingClientRect()));
  };
  // Survol d'un grand pays : même aperçu qu'au clic (zone, emblème, cadrage) ; en sortant, retour à la sélection
  const hoverT = useRef(null);
  const previewTerritory = (g) => {
    clearTimeout(hoverT.current);
    hoverT.current = setTimeout(() => {
      const target = g || [...GRANDS_PAYS, ...REGIONS].find((r) => r.id === terr) || null;
      onTerritory?.(target, menuRef.current?.getBoundingClientRect());
    }, g ? 120 : 200);
  };
  useEffect(() => () => clearTimeout(hoverT.current), []);
  const [showAll, setShowAll] = useState(false);
  const boxRef = useRef(null);
  const places = PLACES.filter((p) => p.available);
  const done = places.filter((p) => visited.includes(p.id));
  const pct = places.length ? Math.round((done.length / places.length) * 100) : 0;
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (boxRef.current?.contains(e.target)) return; if (window.innerWidth < 900 && e.target.closest?.('.map, .map-tools, .zoom-chip')) return; /* mobile : la carte reste jouable */ setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  return (
    <div className="progress" ref={boxRef} {...hoverProgress}>
      <button className={`progress-btn ${open ? 'is-open' : ''}`} onClick={() => { if (pinned.current) { pinned.current = false; setOpen(false); } else { pinned.current = true; setOpen(true); } }} aria-expanded={open} aria-label={`Ta conquête : ${done.length} pépite${done.length > 1 ? 's' : ''} visitée${done.length > 1 ? 's' : ''} sur ${places.length}`}>
        <img className="progress-flag" src={`${import.meta.env.BASE_URL}territoires/finistere.svg`} alt="" />
        <ProgressOutline pct={pct} />
        <span className="progress-pct">{pct}<small>%</small></span>
      </button>
      {open && (
        <div ref={menuRef} className={`progress-menu ${pos ? 'is-docked' : ''} ${mobile ? 'progress-menu--sheet' : ''}`} style={pos || undefined}>
          {/* Mobile : panneau bas (1/3 de l'écran) en 3 volets glissables, avec bouton fermer */}
          {mobile && (
            <div className="pm-top">
              <span className="pm-title">{['Ma conquête', 'Mes territoires'][slide]}</span>
              <div className="pm-pager" role="tablist" aria-label="Volets de la progression (glisse pour changer)">
                {['Ma conquête', 'Mes territoires'].map((l, i) => (
                  <button key={l} role="tab" aria-selected={slide === i} aria-label={l} className={slide === i ? 'is-on' : ''} onClick={() => goSlide(i)}><i /></button>
                ))}
              </div>
              <button className="pm-close" onClick={() => setOpen(false)} aria-label="Fermer"><Icon name="close" size={20} stroke={2.4} /></button>
            </div>
          )}
          <div className="pm-slides" ref={slidesRef} onScroll={onSlidesScroll}>
          <section className="pm-slide">
          {mobile ? (() => {
            const typesRow = TAGS.map((t) => {
              const all = places.filter((p) => p.tags?.includes(t.id));
              if (!all.length) return null;
              const c = Math.round((all.filter((p) => visited.includes(p.id)).length / all.length) * 100);
              return (
                <li key={t.id} className={focus === t.id ? 'is-on' : ''}>
                  <button onClick={() => { const v = focus === t.id ? null : t.id; if (terr) { setTerr(null); onTerritory?.(null); } setFocus(v); onFocusType?.(v); }} aria-pressed={focus === t.id}>
                    <Ring pct={c} size={54} stroke={5}><TypeIcon name={t.type} size={20} /></Ring>
                    <span className="pm-ring-label">{t.label}</span>
                    <b>{c} %</b>
                  </button>
                </li>
              );
            });
            return (
              <div className="pm-game">
                <div className="pm-hero">
                  <Ring pct={pct} size={58} stroke={6}><b>{pct}<small>%</small></b></Ring>
                  <div className="pm-hero-txt">
                    <strong>Ma conquête<br />du bout du monde</strong>
                    <span><b>{done.length}</b> pépite{done.length > 1 ? 's' : ''} visitée{done.length > 1 ? 's' : ''} sur {places.length}</span>
                  </div>
                  <img className="pm-hero-flag" src={`${import.meta.env.BASE_URL}territoires/finistere.svg`} alt="Drapeau du Finistère" />
                </div>
                <ul className="pm-types" aria-label="Ta conquête par type de pépite">{typesRow}</ul>
                <div className="pm-links">
                  <button className="progress-account pm-link-want" onClick={() => { setOpen(false); onTodo ? onTodo() : onAccount?.(); }}><Icon name="star" size={15} stroke={2.2} />Ma to-do list</button>
                  <button className="progress-account pm-link-done" onClick={() => { setOpen(false); onAccount?.(1); }}><Icon name="check" size={15} stroke={2.8} />Pépites visitées</button>
                </div>
              </div>
            );
          })() : <>
          <div className="progress-head">
            <img className="progress-head-flag" src={`${import.meta.env.BASE_URL}territoires/finistere.svg`} alt="Drapeau du Finistère" />
            <strong>Ma conquête du bout du monde</strong>
          </div>
          <div className="progress-bar-row">
            <div className="progress-bar"><span style={{ width: `${pct}%` }} /></div>
            <b className="progress-bar-pct">{pct} %</b>
          </div>
          <p className="progress-count"><b>{done.length}</b> pépite{done.length > 1 ? 's' : ''} visitée{done.length > 1 ? 's' : ''} sur {places.length}</p>
          </>}
          </section>
          <section className="pm-slide">
          {!mobile && <h5 className="progress-sub">Les territoires</h5>}
          {(() => {
            const stat = (r) => ({ total: r.ids.filter((id) => places.some((p) => p.id === id)).length, n: r.ids.filter((id) => visited.includes(id)).length });
            const tile = (r, w, extra = {}) => {
              const { n, total } = stat(r);
              return (
                <button className={`${terr === r.id ? 'is-on' : ''} ${extra.cls || ''}`} onClick={() => pickTerritory(r)} aria-pressed={terr === r.id}
                  title={`${r.label} : ${n} pépite${n > 1 ? 's' : ''} visitée${n > 1 ? 's' : ''} sur ${total}. Voir sur la carte`}>
                  <TerritoryTile region={r} n={n} total={total} w={w} />
                  <strong>{r.label}</strong>
                  <span className="terr-count"><b>{total ? Math.round((n / total) * 100) : 0} %</b> · {n}/{total}</span>
                  {/* même jauge verte autour du rectangle que le bouton Finistère de la barre */}
                  {extra.outline && <ProgressOutline pct={total ? Math.round((n / total) * 100) : 0} radius={12} />}
                </button>
              );
            };
            const big = GRANDS_PAYS.find((g) => g.id === terr || g.pays.some((p) => p.id === terr));
            if (mobile) return (
              <div className="terr-cols">
                {GRANDS_PAYS.map((g) => (
                  <div className="terr-col" key={g.id}>
                    <div className="terr-col-big">{tile(g, 64, { cls: big?.id === g.id ? 'is-parent' : '', outline: true })}</div>
                    <ul className="terr-col-list" aria-label={`Pays traditionnels : ${g.label}`}>
                      {g.pays.filter((p) => stat(p).total > 0 || p.showEmpty).map((p) => {
                        const { n, total } = stat(p);
                        return (
                          <li key={p.id}>
                            <button className={terr === p.id ? 'is-on' : ''} onClick={() => pickTerritory(p)} aria-pressed={terr === p.id}>
                              <span className="terr-col-flag"><TerritoryFlag region={p} /></span>
                              <span className="terr-col-name">{p.label}</span>
                              <span className="terr-col-pct">{total ? Math.round((n / total) * 100) : 0} %</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            );
            return (
              <>
                <ul className="terr-grid terr-grid--big" aria-label="Progression par grand pays" onMouseEnter={() => { closeMapPops(); setApp({ terrHover: true }); }} onMouseLeave={() => setApp({ terrHover: false })}>
                  {GRANDS_PAYS.map((g) => <li key={g.id} onMouseEnter={() => previewTerritory(g)} onMouseLeave={() => previewTerritory(null)}>{tile(g, 64, { cls: big?.id === g.id ? 'is-parent' : '' })}</li>)}
                </ul>
                {(big ? [big] : mobile ? GRANDS_PAYS : []).map((big) => (
                  <div className="terr-sub" key={big.id}>
                    <p className="terr-sub-title">Les pays {big.id === 'leon' ? 'du' : 'de'} {big.label}</p>
                    <ul className="terr-grid" aria-label={`Pays traditionnels : ${big.label}`} onMouseEnter={() => { closeMapPops(); setApp({ terrHover: true }); }} onMouseLeave={() => setApp({ terrHover: false })}>
                      {big.pays.filter((p) => stat(p).total > 0 || p.showEmpty).map((p, _, list) => <li key={p.id} onMouseEnter={() => onHoverPays?.(p, list.map((x) => x.id))} onMouseLeave={() => onHoverPays?.(null)}>{tile(p, 44)}</li>)}
                    </ul>
                  </div>
                ))}
              </>
            );
          })()}
          </section>
          {!mobile && <section className="pm-slide">
          {!mobile && <h5 className="progress-sub progress-sub--types">Les types de pépites</h5>}
          <ul className="progress-cats progress-cats--rings" aria-label="Progression par catégorie">
            {/* anneaux de progression (comme sur mobile) ; « Légendaire » retiré de l'ordinateur pour le moment */}
            {TAGS.filter((t) => mobile || t.id !== 'legende').map((t) => {
              const all = places.filter((p) => p.tags?.includes(t.id));
              if (!all.length) return null;
              const n = all.filter((p) => visited.includes(p.id)).length;
              const c = Math.round((n / all.length) * 100);
              return (
                <li key={t.id} className={focus === t.id ? 'is-on' : ''} onMouseEnter={() => onFocusType?.(t.id)} onMouseLeave={() => onFocusType?.(null)}
                  onClick={mobile ? () => { const v = focus === t.id ? null : t.id; if (terr) { setTerr(null); onTerritory?.(null); } setFocus(v); onFocusType?.(v); } : undefined}>
                  <Ring pct={c} size={58} stroke={6}><TypeIcon name={t.type} size={20} /></Ring>
                  <span className="pm-ring-label">{t.label}</span>
                  <b>{c} %</b>
                </li>
              );
            })}
          </ul>
          </section>}
          </div>
          {!mobile && <button className="progress-account progress-stats" onClick={() => { setOpen(false); onAccount?.(0); }}>Voir toutes mes stats <Icon name="chevron" size={14} /></button>}
          {!mobile && <button className="progress-toggle" onClick={() => { setShowAll(true); setOpen(false); }} aria-haspopup="dialog">
            Afficher toutes les pépites
            <Icon name="chevron" size={15} />
          </button>}
        </div>
      )}
      {showAll && createPortal(<AllSpots places={places} visited={visited} onClose={() => setShowAll(false)} onPick={(id) => { setShowAll(false); onPick(id); }} />, document.body)}
    </div>
  );
}

// Grande fenêtre noire par-dessus la carte : tous les spots, rangés par pays (Cap Sizun, Pays Bigouden…)
function AllSpots({ places, visited, onClose, onPick }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  const regions = REGIONS.map((r) => ({ r, list: r.ids.map((id) => places.find((p) => p.id === id)).filter(Boolean) })).filter((x) => x.list.length);
  const done = places.filter((p) => visited.includes(p.id)).length;
  return (
    <div className="allspots-backdrop" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="allspots" role="dialog" aria-modal="true" aria-label="Toutes les pépites, par territoire">
        <header className="allspots-head">
          <div><strong>Toutes les pépites</strong><span><b>{done}</b> visitée{done > 1 ? 's' : ''} sur {places.length}</span></div>
          <button className="allspots-close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={18} stroke={2.4} /></button>
        </header>
        <div className="allspots-grid">
          {regions.map(({ r, list }) => {
            const n = list.filter((p) => visited.includes(p.id)).length;
            return (
              <section key={r.id} className="allspots-region">
                <h4><span className="allspots-flag"><TerritoryFlag region={r} /></span><span className="allspots-title"><small>{GRANDS_PAYS.find((g) => g.id === r.parent)?.label}</small>{r.label}</span><em>{n}/{list.length}</em></h4>
                <span className="progress-bar progress-bar--sm"><span style={{ width: `${Math.round((n / list.length) * 100)}%` }} /></span>
                <ul>
                  {list.map((p) => {
                    const v = visited.includes(p.id);
                    return (
                      <li key={p.id}>
                        <button className={v ? 'is-done' : ''} onClick={() => onPick(p.id)}>
                          <span className="allspots-thumb">{(p.thumb || p.hero) && <SafeImg src={sized(p.thumb || p.hero.src, 240)} alt="" />}</span>
                          <span className="allspots-name">{p.shortTitle}<small>{p.commune.split(' · ')[0]}</small></span>
                          {v && <span className="allspots-check"><Icon name="check" size={12} stroke={3.4} /></span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
