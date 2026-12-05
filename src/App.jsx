import { seoTitle, seoDescription } from './data/seo.js';
import { lazy, memo, startTransition, Suspense, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
// Carte chargée à part (maplibre pèse ~800 Ko) : elle ne bloque pas l'affichage des fiches
const MapView = lazy(() => import('./components/MapView.jsx'));
// Fiche : chargée à part (avec le contenu complet des lieux), seulement quand on en ouvre une
const Guide = lazy(() => import('./components/Guide.jsx'));
const preloadGuide = () => import('./components/Guide.jsx');
import Icon from './components/Icon.jsx';
import TypeIcon from './components/TypeIcon.jsx';
import { sized } from './lib/img.js';
import { previewRect } from './lib/mapPreview.js';
import SafeImg from './components/SafeImg.jsx';
import Brand, { BrandLoader } from './components/Brand.jsx';
import ColorTuner from './components/ColorTuner.jsx'; // TEMPORAIRE
import { useVisited, useFavorites } from './hooks/useVisited.js';
import { PLACES, TAGS, REGIONS, GRANDS_PAYS, getPlace, RANK } from './data/placesLight.js';
import { TerritoryTile, TerritoryFlag } from './components/Territory.jsx';
import { Logo, PROT_GROUPS, protKeysOf } from './components/Protections.jsx';
import { Welcome, useWelcome, activeFilters, MapFilters, SheetRow, FiltersPage } from './components/MobileUX.jsx';
import { createPortal, flushSync } from 'react-dom';

// Navigation par hash : #/ (carte) ou #/lieu/<id> (fiche)
const BASE = import.meta.env.BASE_URL;
function readRoute() {
  const m = location.pathname.slice(BASE.length - 1).match(/^\/lieu\/([\w-]+)\/?$/) || location.hash.match(/^#\/lieu\/([\w-]+)/);
  return m && getPlace(m[1])?.available ? m[1] : null;
}
// Arrivée directe sur une fiche (lien partagé, moteur de recherche) : pas d'écran de chargement,
// la fiche s'affiche tout de suite et la carte se prépare derrière.
const LANDED_ON_PLACE = typeof window !== 'undefined' && !!readRoute();
// Loader : une seule fois par session. Un rechargement (mise à jour, onglet libéré par le téléphone)
// rouvre directement la carte, sans rejouer l'animation.
const LOADER_SEEN = (() => { try { return sessionStorage.getItem('gm-loader-seen') === '1'; } catch { return false; } })();
try { sessionStorage.setItem('gm-loader-seen', '1'); } catch { /* navigation privée */ }
// Téléphone : pas de loader, l'aperçu image de la carte s'affiche tout de suite (meilleur premier affichage)
const MOBILE_START = typeof window !== 'undefined' && window.innerWidth < 900;
if (LANDED_ON_PLACE || LOADER_SEEN || MOBILE_START) window.__gmLoaderDone = true;

function useIsDesktop() {
  const q = '(min-width: 900px)';
  const [v, setV] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setV(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return v;
}

const TAG_BY_ID = Object.fromEntries(TAGS.map((t) => [t.id, t]));
const SIDEBAR_W = 480;
// Maquettes du mode liste (ordinateur), à choisir : ?liste=a (sommaire), b (pleine largeur), c (panneau de filtres)
const LIST_UX = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('liste') : null;
const goAnchor = (id) => document.getElementById(`gl-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
async function sharePlace(place) {
  const url = `${location.origin}${import.meta.env.BASE_URL}lieu/${place.id}/`;
  try {
    if (navigator.share) await navigator.share({ title: `${place.title} · guideme.bzh`, text: place.teaser, url });
    else { await navigator.clipboard.writeText(url); alert('Lien copié'); }
  } catch (e) { /* partage annulé */ }
}
// « 30 spots à découvrir », « 18 phares à découvrir »… selon le filtre choisi
const COUNT_WORDS = {
  nature: ['site naturel', 'sites naturels'], phare: ['phare', 'phares'], histoire: ['lieu de patrimoine', 'lieux de patrimoine'],
  legende: ['pépite légendaire', 'pépites légendaires'], plage: ['plage', 'plages'], port: ['port', 'ports'],
  prehistoire: ['site préhistorique', 'sites préhistoriques'], ville: ['ville ou village', 'villes et villages'],
};
// Territoire : « dans le Léon », « en Cornouaille » (on dit « en Cornouaille »)…
const ZONE_IN = {
  leon: 'dans le Léon', cornouaille: 'en Cornouaille', 'bas-leon': 'dans le Bas Léon', ouessant: 'à Ouessant', 'pays-pagan': 'en Pays Pagan',
  'haut-leon': 'dans le Haut Léon', 'cap-sizun': 'dans le Cap Sizun', 'pays-bigouden': 'en Pays Bigouden', 'penn-sardin': 'en Penn Sardin',
  aven: "dans l'Aven", glazik: 'dans le Glazik', crozon: "dans la presqu'île de Crozon",
};
// Distinction : « 3 Grands Sites de France »
const PROT_WORDS = {
  mh: ['monument historique', 'monuments historiques'], 'grand-site': ['Grand Site de France', 'Grands Sites de France'], 'site-classe': ['site classé', 'sites classés'],
  conservatoire: ['site du Conservatoire du littoral', 'sites du Conservatoire du littoral'], natura2000: ['site Natura 2000', 'sites Natura 2000'],
  pcc: ['Petite Cité de Caractère', 'Petites Cités de Caractère'], pci: ['lieu du patrimoine immatériel', 'lieux du patrimoine immatériel'],
  liberation: ['Compagnon de la Libération', 'Compagnons de la Libération'],
};
// Sous-titre de la liste selon les filtres : « 3 Grands Sites de France », « 12 pépites dans le Léon »…
function listLabel({ tag, types, prots, zone, n, query }) {
  const many = n > 1;
  const where = zone && ZONE_IN[zone] ? ` ${ZONE_IN[zone]}` : '';
  if (query?.trim() || tag === 'visited' || tag === 'wanted') return countLabel(tag, n, query);
  if (prots.length === 1 && !types.length) { const w = PROT_WORDS[prots[0]] || ['pépite distinguée', 'pépites distinguées']; return `${many ? w[1] : w[0]}${where}`; }
  if (prots.length > 1 && !types.length) return `${many ? 'pépites distinguées' : 'pépite distinguée'}${where}`;
  if (types.length === 1) return `${countLabel(types[0], n)}${where}`;
  if (types.length > 1 || prots.length) return `${many ? 'pépites' : 'pépite'} à découvrir${where}`;
  return `${many ? 'pépites' : 'pépite'}${where}`;
}
// États vides : mêmes phrases partout (recherche, filtres, to-do, visites)
function emptyText({ tag, query }) {
  if (query?.trim()) return "Rien à l'horizon ! Essaie une autre recherche.";
  if (tag === 'wanted') return "Le bout du monde t'attend ! Ajoute les pépites que tu aimerais découvrir.";
  if (tag === 'visited') return 'Et si on commençait ? Retrouve ici les pépites que tu as déjà visitées.';
  return 'Aucune pépite par ici. Modifie tes filtres pour poursuivre l\'exploration.';
}
// Sujet de phrase pour chaque territoire (« Le Cap Sizun », « La Cornouaille », « Ouessant »…)
const ZONE_SUBJECT = { leon: 'Le Léon', cornouaille: 'La Cornouaille', 'bas-leon': 'Le Bas Léon', ouessant: 'Ouessant', 'pays-pagan': 'Le Pays Pagan',
  'haut-leon': 'Le Haut Léon', 'cap-sizun': 'Le Cap Sizun', 'pays-bigouden': 'Le Pays Bigouden', 'penn-sardin': 'Le Penn Sardin', aven: "L'Aven", glazik: 'Le Glazik' };
function countLabel(tag, n, query) {
  const many = n > 1;
  if (query?.trim()) return many ? 'pépites trouvées' : 'pépite trouvée';
  if (tag === 'visited') return many ? 'pépites visitées' : 'pépite visitée';
  if (tag === 'wanted') return many ? 'pépites dans ta to-do list' : 'pépite dans ta to-do list';
  const w = COUNT_WORDS[tag] || ['pépite', 'pépites'];
  return tag ? `${many ? w[1] : w[0]} à découvrir` : (many ? 'pépites' : 'pépite');
}

// Petit tampon « Breizh validé » posé à côté de la coche des lieux visités
function BreizhStamp({ animate }) {
  // Tampon passeport « VISITÉ · PENN-AR-BED » (typo du logo), encre irrégulière (dégradé) pour un rendu réel
  const gid = useId().replace(/:/g, '');
  const ink = `url(#ink${gid})`;
  return (
    <span className={`pc-stamp ${animate ? 'is-new' : ''}`} aria-label="Déjà visité" role="img">
      <svg viewBox="0 0 104 56" aria-hidden="true">
        <defs>
          <linearGradient id={`ink${gid}`} x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0" stopColor="currentColor" stopOpacity="1" />
            <stop offset="0.45" stopColor="currentColor" stopOpacity="0.62" />
            <stop offset="0.7" stopColor="currentColor" stopOpacity="0.95" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="100" height="52" rx="9" fill="none" stroke={ink} strokeWidth="3" />
        <rect x="8" y="8" width="88" height="40" rx="5" fill="none" stroke={ink} strokeWidth="1.2" strokeDasharray="3 2.5" />
        <text x="52" y="29.5" textAnchor="middle" fontFamily="'Mochiy Pop One', sans-serif" fontSize="16" fill={ink} textLength="74" lengthAdjust="spacingAndGlyphs">VISITÉ</text>
        <text x="52" y="40.5" textAnchor="middle" fontFamily="'Mochiy Pop One', sans-serif" fontSize="7.6" fill={ink} textLength="74" lengthAdjust="spacing">PENN-AR-BED</text>
      </svg>
    </span>
  );
}

// Carte de lieu : vignette, nom, commune et durée ; case « déjà visité » en haut à droite
const PlaceCard = memo(function PlaceCard({ place, selected, onOpen, onSelect, visited, onToggleVisited, wanted, onToggleWanted, eager = false, big = false }) {
  const soon = !place.available;
  // Animation du tampon seulement au moment où l'on coche (pas au chargement)
  // La coche s'affiche tout de suite (état local), la mise à jour du reste de l'appli (carte, compteurs) suit
  // en arrière-plan ; l'animation s'arrête à sa vraie fin (animationend), avec un filet de sécurité
  const [justDone, setJustDone] = useState(false);
  const cardRef = useRef(null);
  useEffect(() => {
    if (!justDone) return undefined;
    const el = cardRef.current;
    const end = (e) => { if (e.target === el && e.animationName === 'cardV3') setJustDone(false); };
    el?.addEventListener('animationend', end);
    const t = setTimeout(() => setJustDone(false), 2200);
    return () => { el?.removeEventListener('animationend', end); clearTimeout(t); };
  }, [justDone]);
  const done = visited || justDone;
  const toggleDone = (e) => {
    e.stopPropagation();
    if (done) { setJustDone(false); onToggleVisited(place.id); return; }
    setJustDone(true);
    startTransition(() => onToggleVisited(place.id));
  };
  // 1er clic : met le lieu en avant sur la carte ; 2e clic (ou clic sur le titre) : ouvre la fiche
  const activate = () => (soon || !selected ? onSelect(place.id) : onOpen(place.id));
  return (
    <div
      role="button"
      tabIndex={0}
      className={`place-card ${soon ? 'is-soon' : ''} ${selected ? 'is-selected' : ''} ${done ? 'is-visited' : ''} ${justDone ? 'is-stamping' : ''}`}
      data-id={place.id}
      ref={cardRef}
      onClick={activate}
      onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), activate())}
      aria-label={soon ? `${place.shortTitle}, bientôt disponible` : selected ? `Ouvrir le guide : ${place.shortTitle}` : `Voir ${place.shortTitle} sur la carte`}
    >
      <div className="pc-thumb">
        {place.thumb || place.hero ? <SafeImg src={sized(place.thumb || place.hero.src, big ? 640 : 240)} alt="" width="240" height="240" loading={eager ? 'eager' : 'lazy'} fetchpriority={eager ? 'high' : undefined} decoding="async" /> : <span className="pc-thumb-empty"><Icon name={place.icon || 'pin'} size={22} /></span>}
      </div>
      <div className="pc-body">
        <h3>{soon ? place.shortTitle : <button className="pc-title" onClick={(e) => { e.stopPropagation(); onOpen(place.id); }}>{place.shortTitle}</button>}</h3>
        <span className="pc-meta">
          <span>{place.commune.split(' · ')[0].split(' & ')[0]}</span>
          {place.records?.length > 0 && <span className="pc-records" title={`${place.records.length} médaille${place.records.length > 1 ? 's' : ''}`}><Icon name="medalSolid" size={14} stroke={2.2} /> {place.records.length}</span>}
        </span>
      </div>
      {soon ? <span className="pc-soon">Bientôt</span> : onToggleVisited && (
        <span className="pc-flags">
          <button
            className={`pc-flag pc-flag--want ${wanted ? 'is-on' : ''}`}
            onClick={(e) => { e.stopPropagation(); onToggleWanted(place.id); }}
            aria-pressed={!!wanted}
            aria-label={wanted ? `${place.shortTitle} : retirer de ma to-do list` : `${place.shortTitle} : ajouter à ma to-do list`}
          >
            <Icon name="star" size={15} stroke={2} />
            <span className="pc-tip" aria-hidden="true">{wanted ? 'Dans ma to-do list · retirer' : 'Ajouter à ma to-do list'}</span>
          </button>
          {done && <BreizhStamp animate={justDone} />}
          <button
            className={`pc-flag pc-flag--done ${done ? 'is-on' : ''}`}
            onClick={toggleDone}
            aria-pressed={done}
            aria-label={done ? `${place.shortTitle} : déjà visité (retirer)` : `Marquer ${place.shortTitle} comme déjà visité`}
          >
            <svg className="pc-check-draw" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" /></svg>
            <span className="pc-tip" aria-hidden="true">{done ? 'Déjà visité · retirer' : 'Déjà visité'}</span>
          </button>
        </span>
      )}
    </div>
  );
});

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

function ProgressFlag({ visited, onPick, onAccount, onTerritory, onOpenChange, onFocusType, onHoverPays, onTodo }) {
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
  useEffect(() => { if (!open) { onOpenChange?.(false); onFocusType?.(null); window.dispatchEvent(new CustomEvent('gm:terrhover', { detail: false })); } if (!open && terr) { setTerr(null); onTerritory?.(null); } }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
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
  const left = places.length - done.length;
  const encouragement = done.length === 0 ? 'Coche ta première pépite pour commencer !'
    : left === 0 ? 'Bravo, tu as tout exploré !'
    : `Plus que ${left} pépite${left > 1 ? 's' : ''} à découvrir.`;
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
                  <button className="progress-account pm-link-done" onClick={() => { setOpen(false); onAccount?.(); }}><Icon name="check" size={15} stroke={2.8} />Pépites visitées</button>
                </div>
              </div>
            );
          })() : <>
          <div className="progress-head">
            <img className="progress-head-flag" src={`${import.meta.env.BASE_URL}territoires/finistere.svg`} alt="Drapeau du Finistère" />
            <strong>Ma conquête du bout du monde</strong>
            <span><b>{done.length}</b> pépite{done.length > 1 ? 's' : ''} visitée{done.length > 1 ? 's' : ''} sur {places.length}</span>
          </div>
          <div className="progress-bar-row">
            <div className="progress-bar"><span style={{ width: `${pct}%` }} /></div>
            <b className="progress-bar-pct">{pct} %</b>
          </div>
          <p className="progress-hint">{encouragement}</p>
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
                <ul className="terr-grid terr-grid--big" aria-label="Progression par grand pays" onMouseEnter={() => { window.dispatchEvent(new Event('gm:closepops')); window.dispatchEvent(new CustomEvent('gm:terrhover', { detail: true })); }} onMouseLeave={() => window.dispatchEvent(new CustomEvent('gm:terrhover', { detail: false }))}>
                  {GRANDS_PAYS.map((g) => <li key={g.id} onMouseEnter={() => previewTerritory(g)} onMouseLeave={() => previewTerritory(null)}>{tile(g, 64, { cls: big?.id === g.id ? 'is-parent' : '' })}</li>)}
                </ul>
                {(big ? [big] : mobile ? GRANDS_PAYS : []).map((big) => (
                  <div className="terr-sub" key={big.id}>
                    <p className="terr-sub-title">Les pays {big.id === 'leon' ? 'du' : 'de'} {big.label}</p>
                    <ul className="terr-grid" aria-label={`Pays traditionnels : ${big.label}`} onMouseEnter={() => { window.dispatchEvent(new Event('gm:closepops')); window.dispatchEvent(new CustomEvent('gm:terrhover', { detail: true })); }} onMouseLeave={() => window.dispatchEvent(new CustomEvent('gm:terrhover', { detail: false }))}>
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
          <ul className={`progress-cats ${mobile ? 'progress-cats--rings' : ''}`} aria-label="Progression par catégorie">
            {TAGS.map((t) => {
              const all = places.filter((p) => p.tags?.includes(t.id));
              if (!all.length) return null;
              const n = all.filter((p) => visited.includes(p.id)).length;
              const c = Math.round((n / all.length) * 100);
              return (
                <li key={t.id} className={focus === t.id ? 'is-on' : ''} onMouseEnter={() => onFocusType?.(t.id)} onMouseLeave={() => onFocusType?.(null)}
                  onClick={mobile ? () => { const v = focus === t.id ? null : t.id; if (terr) { setTerr(null); onTerritory?.(null); } setFocus(v); onFocusType?.(v); } : undefined}>
                  {mobile ? <>
                    <Ring pct={c} size={58} stroke={6}><TypeIcon name={t.type} size={20} /></Ring>
                    <span className="pm-ring-label">{t.label}</span>
                    <b>{c} %</b>
                  </> : <>
                  <span className="progress-cat-label"><TypeIcon name={t.type} size={18} /> {t.label}</span>
                  <span className="progress-bar progress-bar--sm"><span style={{ width: `${c}%` }} /></span>
                  <b>{c} %</b>
                  </>}
                </li>
              );
            })}
          </ul>
          </section>}
          </div>
          {!mobile && <button className="progress-account" onClick={() => { setOpen(false); onAccount?.(); }}>Voir toutes mes pépites visitées <Icon name="chevron" size={14} /></button>}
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

// Ouverture au survol (ordinateur, souris) avec un petit délai de fermeture pour passer du bouton au menu
function useHoverOpen(setOpen) {
  const t = useRef(0);
  const can = typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
  useEffect(() => () => clearTimeout(t.current), []);
  if (!can) return {};
  return {
    onMouseEnter: () => { clearTimeout(t.current); t.current = setTimeout(() => setOpen(true), 80); },
    onMouseLeave: () => { clearTimeout(t.current); t.current = setTimeout(() => setOpen(false), 260); },
  };
}

// Recherche sans accents ni majuscules : nom, commune, catégorie et tags
const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const searchText = (p) => norm([p.title, p.shortTitle, p.commune, p.category, ...(p.tags || []).map((id) => TAG_BY_ID[id]?.label)].join(' '));

// Réglages de la carte (TEMPORAIRE) : couleurs de la mer et de la terre
function MapSettings({ mode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="map-settings">
      <button className={`tool-btn ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Réglages de la carte" aria-expanded={open}><Icon name="gear" size={21} /></button>
      <ColorTuner open={open} mode={mode} />
    </div>
  );
}

// Profil : avatar dans la barre noire ; ouvre la liste des favoris (étoile des fiches)
const INITIALS_KEY = 'guideme:initials';
// Avatar par défaut : silhouette blanche sur fond gris
function AvatarPlaceholder() {
  return (
    <svg className="avatar-ph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="7.6" r="3.4" />
      <path d="M5.5 19.5c1.2-3.3 3.6-5 6.5-5s5.3 1.7 6.5 5" />
    </svg>
  );
}
function ProfileMenu({ onOpen, onAccount }) {
  const [fav, toggleFav] = useFavorites();
  const [visitedIds, toggleVisitedId] = useVisited();
  const initials = (() => { try { return localStorage.getItem(INITIALS_KEY) || ''; } catch (e) { return ''; } })();
  const [open, setOpen] = useState(false);
  const hoverProfile = useHoverOpen(setOpen);
  const boxRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (boxRef.current?.contains(e.target)) return; if (window.innerWidth < 900 && e.target.closest?.('.map, .map-tools, .zoom-chip')) return; /* mobile : la carte reste jouable */ setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  const list = fav.map((id) => getPlace(id)).filter(Boolean);
  const visitedList = visitedIds.map((id) => getPlace(id)).filter(Boolean);
  return (
    <div className="profile" ref={boxRef} {...hoverProfile}>
      <button className={`profile-btn ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Ma conquête et ma to-do list" aria-expanded={open}>
        {initials ? <span className="profile-initials">{initials}</span> : <AvatarPlaceholder />}
      </button>
      {open && (
        <div className="profile-menu">
          <button className="profile-id" onClick={() => { setOpen(false); onAccount(); }}>
            <span className="profile-avatar">{initials || <AvatarPlaceholder />}</span>
            <span><strong>Ma conquête</strong><small>Enregistrée sur cet appareil</small></span>
            <Icon name="chevron" size={16} />
          </button>
          <strong className="profile-title profile-title--done"><Icon name="check" size={16} stroke={2.6} /> Mes pépites visitées <em>{visitedList.length}</em></strong>
          {visitedList.length === 0 && <p className="profile-empty">Et si on commençait ? Retrouve ici les pépites que tu as déjà visitées.</p>}
          <ul className="profile-list--done">
            {visitedList.slice(0, 4).map((p) => (
              <li key={p.id}>
                <button className="profile-item" onClick={() => { setOpen(false); onOpen(p.id); }}>
                  <span className="profile-thumb">{(p.thumb || p.hero) && <SafeImg src={sized(p.thumb || p.hero.src, 120)} alt="" />}</span>
                  <span>{p.shortTitle}<small>{p.commune.split(' · ')[0]}</small></span>
                </button>
              </li>
            ))}
          </ul>
          {visitedList.length > 4 && <button className="profile-more" onClick={() => { setOpen(false); onAccount(); }}>Voir les {visitedList.length} pépites visitées</button>}
          <strong className="profile-title"><Icon name="star" size={16} /> Ma to-do list <em>{list.length}</em></strong>
          {list.length === 0 && <p className="profile-empty">Le bout du monde t'attend ! Ajoute les pépites que tu aimerais découvrir.</p>}
          <ul>
            {list.map((p) => (
              <li key={p.id}>
                <button className="profile-item" onClick={() => { setOpen(false); onOpen(p.id); }}>
                  <span className="profile-thumb">{(p.thumb || p.hero) && <SafeImg src={sized(p.thumb || p.hero.src, 120)} alt="" />}</span>
                  <span>{p.shortTitle}<small>{p.commune.split(' · ')[0]}</small></span>
                </button>
                <button className="profile-remove" onClick={() => toggleFav(p.id)} aria-label={`Retirer ${p.shortTitle} de ma to-do list`}><Icon name="close" size={14} stroke={2.4} /></button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// Page « Mon compte » : statistiques de conquête et liste des spots visités
function AccountPage({ visited, wanted, onClose, onOpen }) {
  const places = PLACES.filter((p) => p.available);
  const done = places.filter((p) => visited.includes(p.id));
  const pct = places.length ? Math.round((done.length / places.length) * 100) : 0;
  const todo = wanted.map((id) => getPlace(id)).filter(Boolean);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  const bar = (n, total) => {
    const c = total ? Math.round((n / total) * 100) : 0;
    return <><span className="acc-bar"><span style={{ width: `${c}%` }} /></span><b>{c} %</b></>;
  };
  const thumb = (p) => (p.thumb || p.hero) && <SafeImg src={sized(p.thumb || p.hero.src, 250)} alt="" />;
  return (
    <div className="account" role="dialog" aria-modal="true" aria-label="Ma conquête">
      <div className="account-backdrop" onClick={onClose} />
      <div className="account-page">
        <button className="account-close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={20} /></button>
        <header className="account-head">
          <span className="profile-avatar account-avatar"><AvatarPlaceholder /></span>
          <div><h1>Ma conquête</h1><p>Ta conquête du bout du monde, pépite après pépite. Ta progression est enregistrée sur cet appareil uniquement.</p></div>
        </header>
        <section className="acc-stats">
          <div className="acc-stat acc-stat--main"><b>{pct} %</b><span>du Finistère conquis</span><span className="acc-bar acc-bar--lg"><span style={{ width: `${pct}%` }} /></span></div>
          <div className="acc-stat"><b>{done.length}</b><span>pépites visitées sur {places.length}</span></div>
          <div className="acc-stat"><b>{todo.length}</b><span>dans ta to-do list</span></div>
          <div className="acc-stat"><b>{places.length - done.length}</b><span>encore à découvrir</span></div>
        </section>
        <div className="acc-grid">
          <section className="acc-card">
            <h2>Par catégorie</h2>
            <ul className="acc-rows">
              {TAGS.map((t) => {
                const all = places.filter((p) => p.tags?.includes(t.id));
                if (!all.length) return null;
                const n = all.filter((p) => visited.includes(p.id)).length;
                return <li key={t.id}><span><Icon name={t.icon} size={15} /> {t.label} <small>{n}/{all.length}</small></span>{bar(n, all.length)}</li>;
              })}
            </ul>
          </section>
          <section className="acc-card">
            <h2>Par territoire</h2>
            <ul className="acc-rows">
              {REGIONS.filter((r) => r.ids.length).map((r) => {
                const n = r.ids.filter((id) => visited.includes(id)).length;
                return <li key={r.id}><span>{r.label} <small>{n}/{r.ids.length}</small></span>{bar(n, r.ids.length)}</li>;
              })}
            </ul>
          </section>
        </div>
        <section className="acc-section">
          <h2><Icon name="check" size={18} stroke={2.6} /> Mes pépites visitées <em>{done.length}</em></h2>
          {done.length === 0 ? <p className="acc-empty">Et si on commençait ? Retrouve ici les pépites que tu as déjà visitées.</p> : (
            <ul className="acc-tiles">
              {done.map((p) => <li key={p.id}><button onClick={() => onOpen(p.id)}><span className="acc-tile-img">{thumb(p)}</span><strong>{p.shortTitle}</strong><small>{p.commune.split(' · ')[0]}</small></button></li>)}
            </ul>
          )}
        </section>
        <section className="acc-section">
          <h2><Icon name="star" size={18} /> Ma to-do list <em>{todo.length}</em></h2>
          {todo.length === 0 ? <p className="acc-empty">Le bout du monde t'attend ! Ajoute les pépites que tu aimerais découvrir.</p> : (
            <ul className="acc-tiles">
              {todo.map((p) => <li key={p.id}><button onClick={() => onOpen(p.id)}><span className="acc-tile-img">{thumb(p)}</span><strong>{p.shortTitle}</strong><small>{p.commune.split(' · ')[0]}</small></button></li>)}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

// Puces de catégories. Barre latérale : sur deux lignes, loupe en bout de ligne.
// Mobile : une seule ligne, la loupe ouvre la recherche et la liste complète des tags.
// Compteur d'une ligne du menu « + » : coche à sa gauche quand la ligne est active
function MenuCount({ n, on }) {
  return <span className="tag-menu-count">{on && <Icon name="check" size={13} stroke={3} />}<b>{n}</b></span>;
}
const BAR_HIDDEN = ['plage'];
// Raccourci temporaire (phase de test sur le Cap Sizun) : puce du territoire juste après « Tous ». À retirer ensuite.
const FOCUS_ZONE = null; // tag temporaire d'un territoire (ex. 'cap-sizun') juste après « Tous » ; null = aucun
// Maquette C2 : vignette photo (photo en haut, titre, commune, médailles), boutons to-do / visité sur la photo
function PlaceTile({ place, onOpen, visited, onToggleVisited, wanted, onToggleWanted, eager }) {
  return (
    <div role="button" tabIndex={0} className={`ptile ${visited ? 'is-visited' : ''}`} onClick={() => onOpen(place.id)} onKeyDown={(e) => e.key === 'Enter' && onOpen(place.id)}>
      <div className="ptile-img">{place.hero && <SafeImg src={sized(place.thumb || place.hero.src, 640)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />}
        <span className="ptile-btns">
          <button className={`ptile-btn ${wanted ? 'is-on' : ''}`} onClick={(e) => { e.stopPropagation(); onToggleWanted?.(place.id); }} aria-label="To-do"><Icon name="star" size={15} stroke={2.2} /></button>
          <button className={`ptile-btn ptile-btn--ok ${visited ? 'is-on' : ''}`} onClick={(e) => { e.stopPropagation(); onToggleVisited?.(place.id); }} aria-label="Déjà visité"><Icon name="check" size={15} stroke={2.6} /></button>
        </span>
      </div>
      <div className="ptile-body"><h3>{place.shortTitle}</h3><span className="pc-meta"><span>{place.commune.split(' · ')[0].split(' & ')[0]}</span>{place.records?.length > 0 && <span className="pc-records"><Icon name="medalSolid" size={14} stroke={2.2} /> {place.records.length}</span>}</span></div>
    </div>
  );
}

// Mode liste : tous les spots en lignes, rangés par grand pays (Léon, Cornouaille) puis par pays, chacun avec son drapeau
function GroupedList({ places, render }) {
  const groups = GRANDS_PAYS.map((g) => ({ g, pays: g.pays.map((r) => ({ r, list: r.ids.map((id) => places.find((p) => p.id === id)).filter(Boolean) })).filter((x) => x.list.length) })).filter((x) => x.pays.length);
  const placed = new Set(groups.flatMap((x) => x.pays.flatMap((y) => y.list.map((p) => p.id))));
  const rest = places.filter((p) => !placed.has(p.id));
  let i = 0;
  return (
    <div className="glist">
      {groups.map(({ g, pays }) => (
        <section key={g.id} id={`gl-${g.id}`} className="glist-g">
          <h2 className="glist-gh"><span className="glist-flag"><TerritoryFlag region={g} /></span>{g.label}<em>{pays.reduce((n, x) => n + x.list.length, 0)}</em></h2>
          {pays.map(({ r, list }) => (
            <div key={r.id} id={`gl-${r.id}`} className="glist-r">
              <h3 className="glist-rh">{r.flag && <span className="glist-flag glist-flag--s"><TerritoryFlag region={r} /></span>}{r.label}<em>{list.length}</em></h3>
              <div className="glist-items">{list.map((p) => render(p, i++))}</div>
            </div>
          ))}
        </section>
      ))}
      {rest.length > 0 && <div className="glist-r"><div className="glist-items">{rest.map((p) => render(p, i++))}</div></div>}
    </div>
  );
}

function TagBar({ value, onChange, places, wrap, activeOnly = false, twoRows = false, resultCount = null, statusOutside = false, query, onQuery, visitedCount = 0, wantedCount = 0, statusInMenu = false, zone = null, onZone, legend = false, onLegend, prots = [], onProts, types = [], onTypes }) {
  const [open, setOpen] = useState(false);
  const moreRef = useRef(null);
  const menuRef = useRef(null);
  // Sur ordinateur, le menu s'ouvre sur la carte, juste à droite du bouton « + » (aligné sur son haut)
  const [menuPos, setMenuPos] = useState(null);
  useEffect(() => {
    if (!open || !moreRef.current || window.innerWidth < 900) { setMenuPos(null); return; }
    const side = moreRef.current.closest('.sidebar');
    // à droite de la barre latérale (sur la carte), aligné sur le haut du bouton « + »
    const place = () => { const r = moreRef.current.getBoundingClientRect(); const right = side ? side.getBoundingClientRect().right : r.right; setMenuPos({ top: `${r.top}px`, left: `${right + 24}px`, maxHeight: `${Math.max(240, window.innerHeight - r.top - 16)}px` }); };
    place();
    side?.addEventListener('scroll', place, { passive: true });
    return () => side?.removeEventListener('scroll', place);
  }, [open]);
  const boxRef = useRef(null);
  const barRef = useRef(null);
  // « Légendaire » n'est pas un type de spot : c'est un filtre à part (interrupteur dans le menu « + »)
  const used = TAGS.filter((t) => t.id !== 'legende' && places.some((p) => p.tags?.includes(t.id)));
  const zoneObj = zone ? [...GRANDS_PAYS, ...REGIONS].find((r) => r.id === zone) : null;
  const zoneBig = zoneObj ? (zoneObj.pays ? zoneObj : GRANDS_PAYS.find((g) => g.id === zoneObj.parent)) : null;
  const zoneCount = (r) => places.filter((p) => r.ids.includes(p.id)).length;
  const protCount = (k) => places.filter((p) => protKeysOf(p).includes(k)).length;
  const toggle = (arr, id) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);
  // Onglets du menu : ancres dans la liste (clic = défilement ; l'onglet suit le défilement)
  const [sec, setSec] = useState('type');
  const tabsRef = useRef(null);
  const secOffset = () => (tabsRef.current?.offsetHeight || 0) + 6;
  const goSec = (id) => {
    const m = menuRef.current; const el = m?.querySelector(`[data-sec="${id}"]`);
    if (!m || !el) return;
    setSec(id);
    m.scrollTo({ top: id === 'type' ? 0 : el.offsetTop - secOffset(), behavior: 'smooth' });
  };
  // Hauteur du menu : il s'arrête sous « Cornouaille » (le reste défile), sans dépasser l'écran
  const [menuH, setMenuH] = useState(null);
  useEffect(() => {
    if (!open) { setMenuH(null); return; }
    requestAnimationFrame(() => {
      // hauteur : jusqu'au début des distinctions (titre + une ligne et demie), pour montrer qu'on peut faire défiler
      const m = menuRef.current; const prot = m?.querySelector('[data-sec="prot"]');
      const last = m?.querySelector('[data-sec="zone"] .tag-menu-zone:last-child > .tag-menu-item');
      if (!m || (!prot && !last)) return;
      if (prot) { setMenuH(prot.offsetTop + 96); return; }
      const pad = parseFloat(getComputedStyle(m).paddingBottom) || 0;
      setMenuH(last.offsetTop + last.offsetHeight + pad + 4);
    });
  }, [open]);
  const onMenuScroll = () => {
    const m = menuRef.current; if (!m) return;
    m.classList.toggle('is-scrolled', m.scrollTop > 2);
    let cur = 'type';
    m.querySelectorAll('[data-sec]').forEach((el) => { if (el.offsetTop - secOffset() - 24 <= m.scrollTop) cur = el.dataset.sec; });
    if (m.scrollTop > 0 && m.scrollTop + m.clientHeight >= m.scrollHeight - 2) cur = 'prot';
    setSec(cur);
  };
  // Toutes les puces, dans l'ordre fixe ; la puce choisie passe en tête (en noir, alignée à gauche)
  const all = [
    { id: null, el: <button key="all" className={`tag ${!value && !types.length ? 'is-active' : ''}`} onClick={() => pick(null)} aria-pressed={!value && !types.length}>Tous</button> },
    ...(() => { const f = REGIONS.find((r) => r.id === FOCUS_ZONE); if (!f) return []; const on = zone === FOCUS_ZONE; return [{ id: `focus-${f.id}`, el: (
      <button key={`focus-${f.id}`} className={`tag tag--zone ${on ? 'is-active' : ''}`} onClick={() => onZone?.(on ? null : f)} aria-pressed={on} aria-label={on ? `Retirer le filtre ${f.label}` : undefined}>
        <span className="tag-zone-flag"><TerritoryFlag region={f} /></span> {f.label}{on && <> <Icon name="close" size={13} stroke={2.6} /></>}
      </button>) }]; })(),
    // Mobile : mes visités et ma to-do, juste après « Tous », en version compacte (icône + nombre)
    ...(!statusOutside && ((!statusInMenu && visitedCount > 0) || value === 'visited') ? [{ id: 'visited', el: (
      <button key="visited" className={`tag tag--visited tag--count ${value === 'visited' ? 'is-active' : ''}`} onClick={() => pick(value === 'visited' ? null : 'visited')} aria-pressed={value === 'visited'} aria-label={`${visitedCount} pépite${visitedCount > 1 ? 's' : ''} visitée${visitedCount > 1 ? 's' : ''}`}>
        <Icon name="check" size={14} stroke={2.8} /> {visitedCount}
      </button>) }] : []),
    ...(!statusOutside && ((!statusInMenu && wantedCount > 0) || value === 'wanted') ? [{ id: 'wanted', el: (
      <button key="wanted" className={`tag tag--wanted tag--count ${value === 'wanted' ? 'is-active' : ''}`} onClick={() => pick(value === 'wanted' ? null : 'wanted')} aria-pressed={value === 'wanted'} aria-label={`${wantedCount} dans ta to-do list`}>
        <Icon name="star" size={14} stroke={2.2} /> {wantedCount}
      </button>) }] : []),
    ...(legend ? [{ id: 'legend', el: (
      <button key="legend" className="tag tag--legend is-active" onClick={() => onLegend?.(false)} aria-label="Retirer le filtre Légendaires">
        <TypeIcon name="legende" size={15} /> Légendaires <Icon name="close" size={13} stroke={2.6} />
      </button>) }] : []),
    // Distinctions choisies (plusieurs possibles) : logo en version fond noir
    ...PROT_GROUPS.filter((g) => prots.includes(g.key)).map((g) => ({ id: `prot-${g.key}`, el: (
      <button key={`prot-${g.key}`} className="tag tag--prot is-active" onClick={() => onProts?.(prots.filter((k) => k !== g.key))} aria-label={`Retirer le filtre ${g.label}`}>
        <span className="tag-prot-logo"><Logo type={g.key} dark /></span> {g.label} <Icon name="close" size={13} stroke={2.6} />
      </button>) })),
    // Grands pays (Léon, Cornouaille) toujours proposés ; le territoire choisi (grand pays ou pays) prend leur place, avec ×
    ...GRANDS_PAYS.map((g) => {
      const on = zoneObj && zoneObj.id !== FOCUS_ZONE && (zoneObj.id === g.id || zoneObj.parent === g.id) ? zoneObj : null;
      return { id: `zone-${g.id}`, el: on ? (
        <button key={`zone-${g.id}`} className="tag tag--zone is-active" onClick={() => onZone?.(null)} aria-label={`Retirer le filtre ${on.label}`}>
          <span className="tag-zone-flag"><TerritoryFlag region={on} /></span> {on.label} <Icon name="close" size={13} stroke={2.6} />
        </button>
      ) : (
        <button key={`zone-${g.id}`} className="tag tag--zone" onClick={() => onZone?.(g)}>
          <span className="tag-zone-flag"><TerritoryFlag region={g} /></span> {g.label}
        </button>
      ) };
    }),
    // Barre : « Plage » (1 seul spot) n'y figure que s'il est choisi, pour tenir sur 2 lignes avec Léon et Cornouaille ;
    // il reste dans le menu « + »
    ...used.filter((t) => !BAR_HIDDEN.includes(t.id) || types.includes(t.id)).map((t) => ({ id: t.id, el: (
      <button key={t.id} className={`tag ${types.includes(t.id) ? 'is-active' : ''}`} onClick={() => onTypes?.(toggle(types, t.id))} aria-pressed={types.includes(t.id)}>
        <TypeIcon name={t.type} size={15} /> {t.label}
      </button>) })),
  ];
  // Ordre fixe (« Tous » toujours en premier) ; la barre défile pour amener la puce choisie à gauche
  const items = all;
  useEffect(() => {
    const bar = barRef.current; if (!bar || wrap) return; // tous les tags affichés : rien à faire défiler
    const btn = value || types.length ? bar.querySelector('.tag.is-active') : null;
    bar.style.paddingRight = '';
    const left = btn ? btn.getBoundingClientRect().left - bar.getBoundingClientRect().left + bar.scrollLeft : 0;
    // en fin de liste, un espace est ajouté à droite pour que la puce puisse quand même venir à gauche
    const missing = left + bar.clientWidth - bar.scrollWidth;
    if (missing > 0) bar.style.paddingRight = `${missing}px`;
    bar.scrollTo({ left, behavior: 'smooth' });
  }, [value, types.length]);
  const count = (id) => places.filter((p) => p.tags?.includes(id)).length;
  const q = norm(query.trim());
  const menuTags = q ? used.filter((t) => norm(t.label).includes(q)) : used;
  const pick = (id) => { onChange(id); setOpen(false); onQuery(''); };
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (boxRef.current?.contains(e.target)) return; if (window.innerWidth < 900 && e.target.closest?.('.map, .map-tools, .zoom-chip')) return; /* mobile : la carte reste jouable */ setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  // Liste (ordinateur) : seulement les filtres actifs, au-dessus des résultats ; rien si aucun filtre
  if (activeOnly) {
    const on = items.filter((it) => it.id !== null && String(it.el.props.className || '').includes('is-active'));
    if (!on.length) return null;
    return <div className="tagbar-wrap is-wrap is-active-only"><div className="tagbar" role="toolbar" aria-label="Filtres actifs">{on.map((it) => it.el)}</div></div>;
  }
  // Accueil (ordinateur) : 1re ligne « Tous » + territoires, 2e ligne les types (qui défilent) puis « + » en bout de ligne
  const typeIds = new Set(used.map((t) => t.id));
  const rows = twoRows && wrap;
  return (
    <div className={`tagbar-wrap ${wrap ? 'is-wrap' : ''} ${rows ? 'is-rows' : ''}`} ref={boxRef}>
      <div className="tagbar" role="toolbar" aria-label="Filtrer par catégorie" ref={barRef}>
        {rows ? <>
          {items.filter((it) => !typeIds.has(it.id)).map((it) => it.el)}
          <div className="tag-row2"><div className="tag-row2-scroll">{items.filter((it) => typeIds.has(it.id)).map((it) => it.el)}</div>
            <button ref={moreRef} className={`tag tag-plus ${open || query ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Toutes les catégories" aria-expanded={open}><Icon name="plus" size={15} stroke={2.4} /></button></div>
        </> : items.map((it) => it.el)}
        {wrap && !rows && (
          <button ref={moreRef} className={`tag tag-plus ${open || query ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Toutes les catégories" aria-expanded={open}>
            <Icon name="plus" size={15} stroke={2.4} />
          </button>
        )}
      </div>
      {!wrap && <button ref={moreRef} className={`tag-more ${open || query ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-label="Toutes les catégories" aria-expanded={open}>
        <Icon name="plus" size={16} stroke={2.4} />
      </button>}
      {open && <div className="tag-menu-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      {open && (
        <div className="tag-menu" role="menu" style={menuPos ? { ...menuPos, ...(menuH ? { maxHeight: `min(${menuPos.maxHeight}, ${menuH}px)` } : {}) } : menuH ? { '--menu-h': `${menuH}px` } : undefined} ref={menuRef} onScroll={onMenuScroll}>
          {/* Mobile : en-tête collant avec les filtres choisis (toucher un filtre le retire) */}
          {(() => { const on = items.filter((it) => it.id !== null && String(it.el.props.className || '').includes('is-active')); return on.length ? <div className="tag-menu-active">{on.map((it) => it.el)}</div> : null; })()}
          <button role="menuitemcheckbox" aria-checked={legend} className={`tag-menu-legend ${legend ? 'is-on' : ''}`} onClick={() => onLegend?.(!legend)}>
            <span className="tag-menu-legend-ico"><TypeIcon name="legende" size={18} /></span>
            <span className="tag-menu-legend-txt"><strong>Légendaires uniquement</strong></span>
            <span className="tag-menu-legend-n">{places.filter((p) => p.tags?.includes('legende')).length}</span>
            <i className="tag-switch" aria-hidden="true" />
          </button>
          {/* Une seule liste (types, puis territoires, puis distinctions) ; les onglets y font défiler */}
          {!q && (
            <div className="tag-menu-tabs" role="tablist" aria-label="Aller à" ref={tabsRef}>
              {[['type', 'Type'], ['zone', 'Territoire'], ['prot', 'Distinction']].map(([id, label]) => (
                <button key={id} role="tab" aria-selected={sec === id} className={sec === id ? 'is-on' : ''} onClick={() => goSec(id)}>
                  {label}{(id === 'type' && types.length > 0) || (id === 'zone' && !!zone) || (id === 'prot' && prots.length > 0) ? <i className="tag-menu-dot" aria-hidden="true" /> : null}
                </button>
              ))}
            </div>
          )}
          <div className="tag-menu-sec" data-sec="type">
            {!q && <p className="tag-menu-title">Types de pépites</p>}
            {menuTags.map((t) => (
              <button key={t.id} role="menuitemcheckbox" aria-checked={types.includes(t.id)} className={`tag-menu-item ${types.includes(t.id) ? 'is-active' : ''}`} onClick={() => onTypes?.(toggle(types, t.id))}>
                <TypeIcon name={t.type} size={17} /> <span>{t.label}</span> <MenuCount n={count(t.id)} on={types.includes(t.id)} />
              </button>
            ))}
          </div>
          {!q && (
            <div className="tag-menu-sec" data-sec="zone">
              <p className="tag-menu-title">Territoires</p>
              {GRANDS_PAYS.map((g) => (
                <div key={g.id} className="tag-menu-zone">
                  <button role="menuitemradio" aria-checked={zone === g.id} aria-expanded={zoneBig?.id === g.id} className={`tag-menu-item tag-menu-item--zone ${zone === g.id ? 'is-active' : ''} ${zoneBig?.id === g.id ? 'is-open' : ''}`}
                    onClick={(e) => {
                      const btn = e.currentTarget;
                      onZone?.(zone === g.id ? null : g);
                      // le grand pays remonte en haut du menu : ses pays sont visibles juste en dessous
                      requestAnimationFrame(() => menuRef.current?.scrollTo({ top: btn.offsetTop - 8, behavior: 'smooth' }));
                    }}>
                    <span className="tag-menu-flag"><TerritoryFlag region={g} /></span> <span>{g.label}</span> <MenuCount n={zoneCount(g)} on={zone === g.id} />
                  </button>
                  {zoneBig?.id === g.id && (
                    <div className="tag-menu-pays">
                      {g.pays.filter((r) => zoneCount(r) > 0 || r.showEmpty).map((r) => (
                        <button key={r.id} role="menuitemradio" aria-checked={zone === r.id} className={`tag-menu-item tag-menu-item--pays ${zone === r.id ? 'is-active' : ''}`}
                          onClick={() => onZone?.(zone === r.id ? g : r)}>
                          <span className="tag-menu-flag tag-menu-flag--sm"><TerritoryFlag region={r} /></span> <span>{r.label}</span> <MenuCount n={zoneCount(r)} on={zone === r.id} />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          {!q && (
            <div className="tag-menu-sec" data-sec="prot">
              <p className="tag-menu-title">Distinctions</p>
              {PROT_GROUPS.filter((g) => protCount(g.key) > 0).map((g) => (
                <button key={g.key} role="menuitemcheckbox" aria-checked={prots.includes(g.key)} className={`tag-menu-item tag-menu-item--prot ${prots.includes(g.key) ? 'is-active' : ''}`} onClick={() => onProts?.(toggle(prots, g.key))}>
                  <span className="tag-menu-prot"><Logo type={g.key} /></span> <span>{g.label}</span> <MenuCount n={protCount(g.key)} on={prots.includes(g.key)} />
                </button>
              ))}
            </div>
          )}
          {q && (() => { const n = places.filter((p) => searchText(p).includes(q)).length; return <p className="tag-menu-note">{n ? `${n} pépite${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''}, affichée${n > 1 ? 's' : ''} dans la liste.` : "Rien à l'horizon ! Essaie une autre recherche."}</p>; })()}
          <button className="tag-menu-done" onClick={() => setOpen(false)}>{resultCount == null ? 'Voir la carte' : resultCount === 0 ? 'Aucune pépite par ici' : `Voir ${resultCount === 1 ? 'la pépite' : `les ${resultCount} pépites`}`}</button>
        </div>
      )}
    </div>
  );
}

// Indicateur de zoom (en haut à gauche de la carte) : apparaît en fondu pendant le zoom,
// s'efface ~2,5 s après. 100 % = vue par défaut du Finistère. En dessous : taille des lieux.
// Mobile : aperçu image de la carte (public/map-preview.webp, scripts/build-map-preview.cjs), calé au pixel près
// sur la vue d'ouverture. Affiché tout de suite ; la vraie carte, lourde, n'est chargée qu'au premier geste.
// À la toute première visite, les nuages s'écartent sur l'aperçu (comme l'ouverture de la carte BD).
function MapPreview({ gone }) {
  const [r] = useState(() => previewRect(document.documentElement.clientWidth, window.innerHeight));
  const [clouds] = useState(() => { try { const seen = localStorage.getItem('guideme:intro-seen') === '1'; localStorage.setItem('guideme:intro-seen', '1'); return !seen; } catch { return false; } });
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (!clouds) return undefined;
    const go = () => setTimeout(() => setOut(true), 250);
    if (window.__gmLoaderDone) { const t = go(); return () => clearTimeout(t); }
    window.addEventListener('gm-loader-done', go, { once: true });
    return () => window.removeEventListener('gm-loader-done', go);
  }, [clouds]);
  const ready = () => { window.__gmPreviewReady = true; window.dispatchEvent(new Event('gm-preview-ready')); };
  return (
    <div className={`map-preview ${gone ? 'is-gone' : ''}`} aria-hidden="true">
      <img src={`${BASE}map-preview.webp`} alt="" fetchpriority="high" decoding="async" onLoad={ready} onError={ready}
        style={{ left: r.left, top: r.top, width: r.width, height: r.height }} />
      {clouds && <div className={`map-preview-sky ${out ? 'is-out' : ''}`}>{[0, 1, 2, 3].map((i) => <img key={i} className={`pv-cloud pv-cloud--${i}`} src={`${BASE}cloud.svg`} alt="" />)}</div>}
      <span className="map-preview-attrib">© OpenStreetMap</span>
    </div>
  );
}

const MARKER_MODES = [['app', 'Icônes'], ['bd', 'BD']]; // styles des lieux sur la carte
// Niveau de zoom partagé sans faire re-rendre toute l'application à chaque image du zoom
function createZoomStore() {
  let v = null; const subs = new Set();
  return { set: (x) => { v = x; subs.forEach((f) => f(x)); }, get: () => v, sub: (f) => { subs.add(f); return () => subs.delete(f); } };
}
function ZoomChip({ store, left, markerSize, onMarkerSize }) {
  // seul ce petit composant se met à jour pendant le zoom (et seulement quand le pourcentage change)
  const [zoom, setZoom] = useState(() => store.get());
  useEffect(() => store.sub((z) => setZoom((prev) => (prev && z && Math.round(2 ** (prev.z - prev.z0) * 100) === Math.round(2 ** (z.z - z.z0) * 100) ? prev : z))), [store]);
  const [shown, setShown] = useState(false);
  const hover = useRef(false);
  const timer = useRef(0);
  const mountedAt = useRef(Date.now());
  const hideLater = () => { clearTimeout(timer.current); timer.current = setTimeout(() => { if (!hover.current) setShown(false); }, 2500); };
  useEffect(() => {
    if (!zoom) return;
    if (Date.now() - mountedAt.current < 1500) return; // pas d'affichage pendant le cadrage initial
    setShown(true); hideLater();
  }, [zoom?.z]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimeout(timer.current), []);
  // Visible tant que la souris survole la carte ; s'efface quand on passe sur la colonne de navigation
  useEffect(() => {
    let inside = false;
    const move = (e) => {
      const map = document.querySelector('.map');
      const r = map?.getBoundingClientRect();
      const now = !!r && e.clientX > Math.max(r.left, left - 12) && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      if (now === inside) return;
      inside = now; hover.current = now;
      if (now) { clearTimeout(timer.current); setShown(true); } else { clearTimeout(timer.current); timer.current = setTimeout(() => setShown(false), 400); }
    };
    const out = (e) => { if (!e.relatedTarget) move({ clientX: -1, clientY: -1 }); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('mouseout', out);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('mouseout', out); };
  }, [left]);
  const pct = zoom ? Math.round(2 ** (zoom.z - zoom.z0) * 100) : 100;
  return (
    <div className={`zoom-hud ${shown ? 'is-shown' : ''}`} style={{ left }}
      onMouseEnter={() => { hover.current = true; clearTimeout(timer.current); setShown(true); }}
      onMouseLeave={() => { hover.current = false; hideLater(); }}>
      <div className="zoom-chip" aria-label={`Zoom ${pct} %`}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="7.2" /><path d="M15.4 15.4L20.5 20.5" />
        </svg>
        <span>{pct} %</span>
      </div>
      <div className="zoom-sizes" role="group" aria-label="Affichage des pépites sur la carte">
        {MARKER_MODES.map(([id, label]) => (
          <button key={id} className={markerSize === id ? 'is-on' : ''} onClick={() => onMarkerSize(id)} aria-pressed={markerSize === id}>
            <i className={`zs-${id}`} aria-hidden="true" />{label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Mobile : niveau de zoom toujours affiché en haut à gauche de la carte, sous la barre
function ZoomBadge({ store }) {
  const [pct, setPct] = useState(() => { const z = store.get(); return z ? Math.round(2 ** (z.z - z.z0) * 100) : 100; });
  useEffect(() => store.sub((z) => { if (z) setPct(Math.round(2 ** (z.z - z.z0) * 100)); }), [store]);
  // Comme sur ordinateur : n'apparaît que pendant le zoom (fondu), puis s'efface ; rien pendant le cadrage initial
  const [shown, setShown] = useState(false);
  const mountedAt = useRef(Date.now());
  const timer = useRef(0);
  useEffect(() => {
    if (Date.now() - mountedAt.current < 1500) return undefined;
    setShown(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShown(false), 2500);
    return undefined;
  }, [pct]);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className={`zoom-chip zoom-chip--mobile ${shown ? 'is-shown' : ''}`} aria-label={`Zoom ${pct} %`}>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <circle cx="10" cy="10" r="7.2" /><path d="M15.4 15.4L20.5 20.5" />
      </svg>
      <span>{pct} %</span>
    </div>
  );
}

const RAIL_PAD = 16; // marge gauche du carrousel mobile = début de la ligne de tags

export default function App() {
  const zoomStore = useMemo(createZoomStore, []);
  // Lieux sur la carte : « medium » = points (par défaut), « large » = repères
  const [markerSize, setMarkerSizeState] = useState(() => { try { const v = localStorage.getItem('guideme:markers-mode'); return v === 'bd' ? 'bd' : 'app'; } catch { return 'app'; } });
  const setMarkerSize = (v) => {
    // passage à la carte BD : on rejoue l'animation d'ouverture (nuages puis zoom)
    if (v === 'bd' && markerSize !== 'bd') setTimeout(() => mapRef.current?.replayIntro(), 120);
    setMarkerSizeState(v); try { localStorage.setItem('guideme:markers-mode', v); } catch { /* ignore */ }
  };
  const desktop = useIsDesktop();
  // Arrivée sur une fiche depuis un mobile : la carte, cachée derrière la fiche, n'est créée
  // qu'au retour vers la carte (affichage de la fiche plus rapide, moins de calcul au chargement)
  // Perfs : la carte (lourde) n'est jamais créée avant le premier affichage de la page.
  //  - accueil : juste après le premier rendu (la liste s'affiche d'abord) ;
  //  - arrivée sur une fiche, sur ordinateur : quand le navigateur est au repos (la fiche d'abord).
  const [mapOn, setMapOn] = useState(false);
  // la vraie carte prête : l'aperçu s'efface en fondu puis disparaît
  const [mapReady, setMapReady] = useState(false);
  const [previewGone, setPreviewGone] = useState(false);
  useEffect(() => {
    const on = () => { setMapReady(true); setTimeout(() => setPreviewGone(true), 700); };
    if (window.__gmMapReady) on(); else window.addEventListener('gm-map-ready', on, { once: true });
    return () => window.removeEventListener('gm-map-ready', on);
  }, []);
  useEffect(() => {
    if (!LANDED_ON_PLACE && window.matchMedia('(min-width: 900px)').matches) { const r = requestAnimationFrame(() => requestAnimationFrame(() => setMapOn(true))); return () => cancelAnimationFrame(r); }
    if (!LANDED_ON_PLACE) {
      // téléphone : l'aperçu image suffit au premier affichage ; la vraie carte se prépare en arrière-plan
      // 2,5 s après l'ouverture (navigateur au repos), ou tout de suite au premier geste
      const on = () => setMapOn(true);
      const evs = ['pointerdown', 'touchstart', 'wheel', 'keydown'];
      evs.forEach((e) => window.addEventListener(e, on, { once: true, passive: true }));
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1));
      const t = setTimeout(() => idle(on, { timeout: 1500 }), 2500);
      return () => { clearTimeout(t); evs.forEach((e) => window.removeEventListener(e, on)); };
    }
    if (!window.matchMedia('(min-width: 900px)').matches) return undefined;
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
    const t = setTimeout(() => idle(() => setMapOn(true), { timeout: 4000 }), 2500);
    return () => clearTimeout(t);
  }, []);
  const mapRef = useRef(null);
  const railRef = useRef(null);
  const railWrapRef = useRef(null);
  const appRef = useRef(null);
  // Hauteur réelle du bandeau du bas (mobile) : les contrôles de carte se posent juste au-dessus
  useEffect(() => {
    const el = railWrapRef.current;
    if (!el || !window.ResizeObserver) return;
    // cran réduit : seule la partie visible du panneau compte
    const ro = new ResizeObserver(() => appRef.current?.style.setProperty('--rail-measured', `${el.offsetHeight - (el.classList.contains('is-mini') ? (railRef.current?.offsetHeight || 0) + 12 + (el.querySelector('.sheet-row')?.offsetHeight || 0) : 0)}px`));
    ro.observe(el);
    return () => ro.disconnect();
  });
  const [route, setRoute] = useState(readRoute);
  const [selected, setSelected] = useState(() => readRoute());
  const fromRail = useRef(false);
  const railJump = useRef(0); // défilement du carrousel fait par le code (et non au doigt)
  const place = route ? getPlace(route) : null;
  // retour à la carte après une fiche ouverte au chargement (mobile) : on crée la carte à ce moment-là
  const hadPlace = useRef(!!place);
  useEffect(() => { if (!place && hadPlace.current) setMapOn(true); hadPlace.current = !!place; }, [place]);
  // La fiche (et le contenu complet des lieux) se télécharge en arrière-plan, une fois l'accueil affiché :
  // l'ouverture d'une fiche reste instantanée sans alourdir le premier chargement
  useEffect(() => { const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1)); const t = setTimeout(() => idle(() => preloadGuide()), 3500); return () => clearTimeout(t); }, []);
  const [visited, toggleVisited] = useVisited();
  const [wanted, toggleWanted] = useFavorites();
  const visitedRef = useRef(visited);
  visitedRef.current = visited;
  const wantedRef = useRef(wanted);
  wantedRef.current = wanted;
  const [tag, setTag] = useState(null);
  // Filtre par territoire (grand pays ou pays), choisi dans le menu « + » ; sa zone est tracée sur la carte
  const [zone, setZone] = useState(null);
  const [legend, setLegend] = useState(false);
  const [prots, setProts] = useState([]); // filtre par distinctions (clés de logo : mh, grand-site…), plusieurs possibles
  const [types, setTypes] = useState([]); // types de spots choisis (plusieurs possibles)
  const zoneRef = useRef(null);
  const [account, setAccount] = useState(false);
  const [query, setQuery] = useState('');
  const visible = useMemo(() => {
    const q = norm(query.trim());
    const zr = zone ? [...GRANDS_PAYS, ...REGIONS].find((r) => r.id === zone) : null;
    const list = PLACES.filter((p) => (!zr || zr.ids.includes(p.id)) && (!legend || p.tags?.includes('legende')) && (!prots.length || protKeysOf(p).some((k) => prots.includes(k))) && (!types.length || types.some((t) => p.tags?.includes(t))) && (!tag || (tag === 'visited' ? visited.includes(p.id) : tag === 'wanted' ? wanted.includes(p.id) : p.tags?.includes(tag))) && (!q || searchText(p).includes(q)));
    // « Tous » : du plus exceptionnel au moins exceptionnel
    if (!tag && !types.length && !q) { const r = (id) => { const i = RANK.indexOf(id); return i < 0 ? 999 : i; }; list.sort((a, b) => r(a.id) - r(b.id)); }
    return list;
  }, [tag, query, visited, wanted, zone, legend, prots, types]);
  // La recherche recadre la carte sur les lieux trouvés
  useEffect(() => {
    if (!query.trim() || !visible.length) return;
    const t = setTimeout(() => mapRef.current?.fitPoints(visible.map((p) => p.coords)), 350);
    return () => clearTimeout(t);
  }, [query, visible]);
  const available = visible.filter((p) => p.available).length;
  const allVisited = PLACES.filter((p) => visited.includes(p.id));
  // Mobile : page de filtres plein écran, filtres actifs (carte, panneau, page), popup d'accueil
  const [filtersOpen, setFiltersOpen] = useState(false);
  // Touche bretonne au moment d'émotion : une pépite cochée, ou un territoire complété à 100 %
  const [cheer, setCheer] = useState(null);
  const prevVisited = useRef(visited);
  useEffect(() => {
    const before = prevVisited.current; prevVisited.current = visited;
    const added = visited.find((id) => !before.includes(id));
    if (!added || visited.length <= before.length) return undefined;
    const avail = (r) => r.ids.filter((id) => PLACES.some((p) => p.id === id && p.available));
    const done = [...REGIONS, ...GRANDS_PAYS].find((r) => r.ids?.includes(added) && avail(r).length > 1 && avail(r).every((id) => visited.includes(id)));
    setCheer(done ? { title: `${ZONE_SUBJECT[done.id] || `Le ${done.label}`} n'a plus de secrets pour toi !`, text: 'Territoire complété à 100 %.', big: true }
      : { title: 'Une pépite de plus !', text: 'Tu connais un peu mieux tes terres.' });
    const t = setTimeout(() => setCheer(null), done ? 3600 : 2400);
    return () => clearTimeout(t);
  }, [visited]);
  const [welcomeOpen, closeWelcome] = useWelcome(!LANDED_ON_PLACE);
  // Compteurs to-do / visités : suivent la catégorie choisie, mais pas les filtres « visités » ou « to-do » eux-mêmes
  // (sinon ils changeraient de forme au clic)
  const statusBase = tag === 'visited' || tag === 'wanted' ? PLACES : visible;
  const visibleVisited = statusBase.filter((p) => visited.includes(p.id)).length;
  const visibleWanted = statusBase.filter((p) => wanted.includes(p.id)).length;
  const totalSpots = PLACES.filter((p) => p.available).length;
  // Choix d'une distinction : filtre la liste et recadre la carte sur les lieux concernés
  const changeProts = (ks) => {
    setProts(ks);
    const list = ks.length ? PLACES.filter((p) => protKeysOf(p).some((k) => ks.includes(k))) : [];
    if (list.length) setTimeout(() => mapRef.current?.fitPoints(list.map((p) => p.coords)), 30);
  };
  // Types de spots (plusieurs possibles) : la carte se recadre sur les lieux concernés
  const changeTypes = (ts) => {
    setTypes(ts);
    if (tag && tag !== 'visited' && tag !== 'wanted') setTag(null);
    const list = PLACES.filter((p) => !ts.length || ts.some((t) => p.tags?.includes(t)));
    if (list.length) setTimeout(() => mapRef.current?.fitPoints(list.map((p) => p.coords)), 30);
    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };
  // Choix d'un territoire : filtre la liste et la carte, trace sa zone et cadre la carte dessus
  const changeZone = (r) => {
    zoneRef.current = r || null;
    setZone(r?.id || null);
    if (!r) { mapRef.current?.clearTerritory(); return; }
    const pad = desktop ? { top: 80, bottom: 80, left: SIDEBAR_W + 60, right: 80 } : { top: 120, bottom: 220, left: 30, right: 30 };
    mapRef.current?.showTerritory(r.id, r.color, pad);
    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };
  const changeTag = useCallback((t) => {
    setTag(t);
    if (!t) setTypes([]); // « Tous » : aucun type
    const list = PLACES.filter((p) => !t || (t === 'visited' ? visitedRef.current.includes(p.id) : t === 'wanted' ? wantedRef.current.includes(p.id) : p.tags?.includes(t)));
    if (list.length) setTimeout(() => mapRef.current?.fitPoints(list.map((p) => p.coords)), 30);
    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  }, []);

  // Types filtrés (tag, types multiples, légendaires) : la carte affiche l'icône du filtre
  const typeFilter = useMemo(() => [...types, ...(tag && TAG_BY_ID[tag] ? [tag] : []), ...(legend ? ['legende'] : [])], [types, tag, legend]);
  const actives = activeFilters({ tag, zone, types, prots, onTag: changeTag, onZone: changeZone, onTypes: changeTypes, onProts: changeProts });
  // Ordinateur : filtres actifs (Légendaires et recherche compris) et titre de la colonne
  const deskActives = [
    ...(legend ? [{ key: 'legend', label: 'Légendaires', icon: <TypeIcon name="legende" size={15} />, remove: () => setLegend(false) }] : []),
    ...actives,
    ...(query.trim() ? [{ key: 'q', label: `« ${query.trim()} »`, icon: <Icon name="search" size={14} stroke={2.4} />, remove: () => setQuery('') }] : []),
  ];
  const deskTitle = deskActives.length ? listLabel({ tag, types, prots, zone, n: visible.length, query }) : `${visible.length > 1 ? 'pépites' : 'pépite'} made in Penn\u2011ar\u2011Bed`;
  const clearFilters = () => { setTag(null); setTypes([]); setProts([]); setLegend(false); setQuery(''); changeZone(null); };
  // une ligne : la phrase suit les filtres ; au-delà de 3 filtres, une mention générique
  const sheetLabel = actives.length > 3 ? `pépite${visible.length > 1 ? 's' : ''} pour tes ${actives.length} filtres`
    : `${listLabel({ tag, types, prots, zone, n: visible.length, query })}${actives.length || query?.trim() ? '' : ' made in Penn-ar-Bed'}`.replace(/^pépite/, 'Pépite');
  useEffect(() => {
    const on = () => { const r = readRoute(); setRoute(r); if (r) setSelected(r); };
    window.addEventListener('popstate', on);
    window.addEventListener('hashchange', on);
    return () => { window.removeEventListener('popstate', on); window.removeEventListener('hashchange', on); };
  }, []);
  // Ancienne adresse #/lieu/<id> : on passe à la vraie page /lieu/<id>/
  useEffect(() => { if (route && location.hash) history.replaceState(null, '', `${BASE}lieu/${route}/`); }, []);
  // Titre de l'onglet
  // Titre de l'onglet, description et adresse canonique : les mêmes que les pages statiques (src/data/seo.js)
  useEffect(() => {
    const homeTitle = 'Que voir dans le Finistère ? Les pépites à découvrir | GuideMe.bzh';
    document.title = place ? seoTitle(place) : homeTitle;
    const set = (sel, make, attr, val) => { let el = document.head.querySelector(sel); if (!el) { el = make(); document.head.appendChild(el); } el.setAttribute(attr, val); };
    const site = `${location.origin}${BASE}`;
    set('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', place ? `${site}lieu/${place.id}/` : site);
    if (place) set('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }), 'content', seoDescription(place));
  }, [place]);

  // Desktop : la fiche se pose par-dessus la navigation, la carte reste visible à droite
  const panelW = desktop ? Math.round(Math.max(560, Math.min(window.innerWidth * 0.44, 680))) : 0;
  // Espace laissé à la carte : carrousel en bas (mobile), liste et fiche à gauche (desktop)
  const [deskView, setDeskView] = useState(LIST_UX ? 'list' : 'map'); // ordinateur : carte ou liste
  const [tagsFloat, setTagsFloat] = useState(false);
  // Tags collés en haut pendant le défilement de la colonne : classe .is-stuck (marge sous les tags)
  useEffect(() => {
    if (!desktop) return undefined;
    const side = document.querySelector('.sidebar');
    if (!side) return undefined;
    const onScroll = () => {
      // les tags de la colonne sont recherchés à chaque fois (la colonne change en mode liste : l'ancien élément
      // détaché faisait croire que les tags étaient sortis de l'écran, d'où deux barres en haut de colonne)
      const wrap = [...side.querySelectorAll('.tagbar-wrap')].find((w) => !w.closest('.tagbar-float'));
      if (!wrap || side.scrollTop <= 0) { wrap?.classList.remove('is-stuck'); setTagsFloat(false); return; }
      const stuck = wrap.getBoundingClientRect().top <= side.getBoundingClientRect().top + parseFloat(getComputedStyle(wrap).top || 0) + 0.5 && side.scrollTop > 0;
      wrap.classList.toggle('is-stuck', stuck);
      // tous les tags (sur plusieurs lignes) sortis de l'écran sous la barre du haut : la barre sur une ligne prend le relais
      const bar = side.querySelector('.brand-bar');
      const limit = (bar ? bar.getBoundingClientRect().bottom : side.getBoundingClientRect().top) + 4;
      setTagsFloat(wrap.getBoundingClientRect().bottom < limit + 8);
    };
    side.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => side.removeEventListener('scroll', onScroll);
  }, [desktop, deskView]);
  // Territoire choisi dans la popup de progression : zone colorée sur la carte, cadrée dans la partie
  // de l'écran que la popup ne cache pas (à sa droite sur ordinateur, en dessous sinon)
  // Mobile : espace libre de la carte entre la popup de progression (en haut) et le panneau du bas
  const mobileGap = (m = 16) => {
    // tailles « au repos » (hors animations d'ouverture) : bas de la popup et hauteur visible du panneau
    const menu = document.querySelector('.topbar .progress-menu');
    const menuBottom = menu ? menu.offsetTop + menu.offsetHeight : 70;
    const panelH = parseFloat(getComputedStyle(appRef.current || document.body).getPropertyValue('--rail-measured')) || 120;
    return { top: menuBottom + m, bottom: panelH + m, left: m, right: m };
  };
  const showTerritory = (r) => {
    // fermeture de la popup de progression : la zone du filtre territoire (s'il y en a un) revient
    if (!r && zoneRef.current) r = zoneRef.current;
    if (!r) { mapRef.current?.clearTerritory(); return; }
    // sur ordinateur la carte ne bouge pas (vue 100 %) ; sur mobile on cadre le territoire
    // mobile : la zone est cadrée sous la popup de progression (ouverte en haut), au-dessus du panneau du bas
    // mobile : Léon / Cornouaille → la carte ne bouge pas (vue du Finistère) ; un pays → cadrage sur son grand pays,
    // pour que la carte bouge peu d'un pays à l'autre
    mapRef.current?.showTerritory(r.id, r.color, desktop || !r.parent ? null : mobileGap(24), r.parent || null);
  };
  const [sheet, setSheet] = useState('map');
  const padding = useMemo(
    () => (desktop ? { top: 60, bottom: 60, left: SIDEBAR_W + 40, right: 60 } : { top: 90, bottom: place ? 40 : sheet === 'mini' ? 90 : 200, left: 28, right: 28 }),
    [desktop, place, sheet],
  );

  // Retour arrière seulement si la fiche a été ouverte depuis l'app ;
  // arrivé par un lien direct, « Fermer » mène à la carte sans quitter le site.
  const openedInApp = useRef(false);
  const open = useCallback((id) => {
    if (readRoute() === id) return;
    if (readRoute()) history.replaceState(null, '', `${BASE}lieu/${id}/`);
    else { openedInApp.current = true; history.pushState(null, '', `${BASE}lieu/${id}/`); }
    setRoute(id); setSelected(id);
  }, []);
  const close = useCallback(() => {
    if (openedInApp.current) { openedInApp.current = false; history.back(); }
    else { history.pushState(null, '', BASE); setRoute(null); }
  }, []);

  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const select = useCallback((id, fromMarker) => {
    // Deuxième clic sur le repère d'un lieu disponible : ouvre la fiche
    if (fromMarker && id && id === selectedRef.current && getPlace(id).available) { open(id); return; }
    setSelected(id);
    if (!id) return;
    const p = getPlace(id);
    // Focus : on recentre sur le lieu avec un léger zoom (+20 %) depuis la vue actuelle
    mapRef.current?.focusOn(p.coords, 1.2);
    // Desktop : clic sur un repère → la carte correspondante défile dans la liste de gauche
    if (fromMarker) {
      const side = document.querySelector(`.sidebar .place-card[data-id="${id}"]`);
      side?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    // Sur mobile, amène la carte correspondante au centre du carrousel
    if (!fromRail.current && railRef.current) {
      // la bonne carte s'affiche directement (sans faire défiler les autres, qui seraient sélectionnées au passage)
      const rail = railRef.current;
      const card = rail.querySelector(`[data-id="${id}"]`);
      if (card) { railJump.current = Date.now(); rail.scrollTo({ left: card.offsetLeft - RAIL_PAD, behavior: 'instant' }); }
    }
    fromRail.current = false;
  }, [open]);

  // Quand on ouvre une fiche, la carte montre tout le Finistère, le lieu mis en avant
  useEffect(() => {
    if (!place) return;
    setTimeout(() => mapRef.current?.fitFinistere(), 60);
  }, [place]);

  // Carrousel mobile : la carte centrée devient la sélection
  const onRailScroll = useRef(null);
  // Feuille mobile, trois crans comme sur iOS : 'mini' (poignée + début des tags, la carte prend la place),
  // 'map' (cran intermédiaire : carrousel + tags) et 'list' (liste plein écran).
  const listUx = deskView === 'list' ? (LIST_UX || 'c1') : null; // mode liste retenu : C1 (filtres à gauche)
  // Feuille façon iOS : elle suit le doigt, puis se cale sur un cran avec une courbe « ressort » ;
  // ouverture et fermeture animées. Les animations sont coupées si l'appareil demande moins de mouvement.
  const SPRING = 'cubic-bezier(.32,.72,0,1)';
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const setT = (y, ms = 0) => { const el = railWrapRef.current; if (!el) return; el.style.transition = ms && !reduced ? `transform ${ms}ms ${SPRING}` : 'none'; el.style.transform = y ? `translateY(${y}px)` : ''; };
  // Cran réduit : on descend le panneau de la hauteur du carrousel (il reste la poignée et la ligne de tags)
  const miniY = () => { const r = railRef.current; const tb = railWrapRef.current?.querySelector('.sheet-row'); return r ? r.offsetHeight + 12 + (tb ? tb.offsetHeight : 0) : 0; };
  const measure = (y) => { const el = railWrapRef.current; if (el) appRef.current?.style.setProperty('--rail-measured', `${el.offsetHeight - y}px`); };
  const toMini = (ms = 340) => { const y = miniY(); setT(y, ms); measure(y); setSheet('mini'); };
  const toMid = (ms = 340) => { setT(0, ms); measure(0); setSheet('map'); };
  // hauteur du panneau au cran intermédiaire, notée avant d'ouvrir la liste
  const midH = useRef(190);
  const [fromList, setFromList] = useState(false);
  // Ouverture de la liste façon iOS : la feuille part exactement de sa position actuelle et monte d'un seul bloc
  const openFrom = useRef(null);
  const openSheet = () => {
    const el = railWrapRef.current;
    if (el && sheet !== 'list') { midH.current = el.offsetHeight; openFrom.current = el.getBoundingClientRect().top; }
    setT(0); setSheet('list');
  };
  useLayoutEffect(() => {
    const el = railWrapRef.current;
    if (sheet !== 'list' || !el) return;
    // filtres actifs : ils restent visibles au-dessus de la liste, sur le fond de la carte
    const mf = document.querySelector('.map-filters');
    el.classList.toggle('has-filters', !!mf);
    if (mf) el.style.setProperty('--list-top', `calc(var(--safe-top, 0px) + ${12 + mf.offsetHeight + 8}px)`); // la barre GuideMe s'efface : les tags montent en haut else el.style.removeProperty('--list-top');
    const from = openFrom.current; openFrom.current = null;
    if (from == null || reduced) return;
    el.style.animation = 'none';
    const dy = from - el.getBoundingClientRect().top;
    if (dy <= 0) { el.style.animation = ''; return; }
    setT(dy); void el.offsetHeight; // part de l'ancienne position…
    setT(0, 460); // …et monte avec la courbe ressort
  }, [sheet, actives.length]); // eslint-disable-line react-hooks/exhaustive-deps
  // Fermeture : la liste descend jusqu'au cran intermédiaire (et pas tout en bas), puis le panneau prend le relais sans saut
  const closeSheet = () => {
    const el = railWrapRef.current;
    if (el) { el.style.animation = ''; el.dataset.closing = '1'; } // la barre et les tags redescendent dès le début de la fermeture
    setFromList(true);
    if (!el || reduced) { if (el) delete el.dataset.closing; setT(0); measure(0); setSheet('map'); return; }
    setT(Math.max(0, el.offsetHeight - midH.current), 360);
    // les cartes photo sont rendues AVANT de retirer le décalage : sinon la liste pleine hauteur réapparaît une image (glitch)
    setTimeout(() => { flushSync(() => setSheet('map')); delete el.dataset.closing; setT(0); measure(0); }, 360);
  };
  // Progression ouverte : le panneau du bas se réduit au minimum, puis revient comme avant à la fermeture
  const autoMini = useRef(false);
  const progressOpen = (o) => {
    if (o) {
      setSelected(null); // pas de lieu mis en avant (ni pop-over) : on revient à la carte par défaut
      if (sheet === 'map') { autoMini.current = true; toMini(); }
      // la carte se recentre sur le Finistère à 95 %, bien visible sous la popup (une fois le panneau réduit)
      setTimeout(() => mapRef.current?.homeAt(0.95, mobileGap(8)), 60);
    }
    else if (autoMini.current) { autoMini.current = false; if (sheet === 'mini') toMid(); }
  };
  // Liste ouverte alors qu'un lieu est sélectionné (pop-over ouverte) : sa carte est mise en avant et amenée à l'écran
  useEffect(() => {
    if (sheet !== 'list' || !selected) return;
    requestAnimationFrame(() => { const el = document.querySelector(`.sheet-list .place-card[data-id="${selected}"]`); el?.scrollIntoView({ block: 'center' }); });
  }, [sheet]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggleSheet = () => (sheet === 'list' ? closeSheet() : sheet === 'mini' ? toMid() : openSheet());
  const drag = useRef(null);
  const startDrag = (y, x, mode) => { drag.current = { y0: y, x0: x, t0: Date.now(), dy: 0, mode, base: mode === 'mini' ? miniY() : 0, active: false }; };
  const rubber = (v) => -Math.min(90, -v * 0.45); // au-delà d'un cran : résistance élastique
  const moveDrag = (y, x, e) => {
    const d = drag.current; if (!d) return;
    const dy = y - d.y0, dx = x - d.x0;
    if (!d.active) {
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) { drag.current = null; return; } // glissé horizontal : carrousel
      if (Math.abs(dy) < 8) return;
      if (d.mode === 'list' && dy < 0) { drag.current = null; return; } // dans la liste, on ne tire que vers le bas
      d.active = true;
    }
    d.dy = dy;
    if (e?.cancelable) e.preventDefault();
    if (d.mode === 'list') { setT(Math.max(0, dy)); return; } // la liste suit le doigt vers le bas
    // carte : le panneau suit le doigt entre le cran réduit et le cran intermédiaire, élastique au-delà
    const t = d.base + dy;
    const max = miniY();
    setT(t < 0 ? rubber(t) : t > max ? max + Math.min(24, (t - max) * 0.3) : t);
  };
  const endDrag = () => {
    const d = drag.current; drag.current = null;
    if (!d || !d.active) return false;
    const v = d.dy / Math.max(1, Date.now() - d.t0); // px / ms
    if (d.mode === 'list') { if (d.dy > 110 || v > 0.55) closeSheet(); else setT(0, 380); return true; }
    const max = miniY();
    const t = d.base + d.dy;
    if (d.mode === 'map') {
      if (d.dy < -36 || v < -0.4) openSheet(); // vers le haut : liste plein écran
      else if (d.dy > max / 2 || v > 0.4) toMini(); // vers le bas : panneau réduit
      else toMid(320);
    } else if (t < -36 || v < -1.2) openSheet(); // depuis le cran réduit, un grand geste vers le haut : liste
    else if (d.dy < -max / 3 || v < -0.3) toMid();
    else toMini(320);
    return true;
  };
  const dragged = useRef(false);
  const sheetDrag = {
    onTouchStart: (e) => { e.stopPropagation(); dragged.current = false; startDrag(e.touches[0].clientY, e.touches[0].clientX, sheet); },
    onTouchMove: (e) => { e.stopPropagation(); moveDrag(e.touches[0].clientY, e.touches[0].clientX, e); },
    onTouchEnd: (e) => { e.stopPropagation(); dragged.current = endDrag(); },
    onClick: () => { if (!dragged.current) toggleSheet(); dragged.current = false; },
  };
  // Panneau du bas : on peut le tirer vers le haut ou le bas depuis n'importe où (le glissé horizontal reste au carrousel)
  const panelSwipe = {
    onTouchStart: (e) => { if (e.target.closest('.tag-menu')) return; startDrag(e.touches[0].clientY, e.touches[0].clientX, sheet); },
    onTouchMove: (e) => moveDrag(e.touches[0].clientY, e.touches[0].clientX, e),
    onTouchEnd: () => { endDrag(); },
  };
  // Liste : en haut de liste, tirer vers le bas fait descendre la feuille sous le doigt
  const sheetListDrag = {
    onTouchStart: (e) => { const list = e.currentTarget.querySelector('.sheet-list'); const inList = list?.contains(e.target); if ((!inList || list.scrollTop <= 0) && !e.target.closest('.tag-menu')) startDrag(e.touches[0].clientY, e.touches[0].clientX, 'list'); },
    onTouchMove: (e) => moveDrag(e.touches[0].clientY, e.touches[0].clientX, e),
    onTouchEnd: () => { endDrag(); },
  };
  // Carrousel : la carte qui arrive au centre est sélectionnée pendant le glissé, sans attendre la fin
  // du défilement (la carte et la pop-over suivent tout de suite) ; filet de sécurité une fois arrêté.
  const railFrame = useRef(0);
  const pickCentered = (strict) => {
    const rail = railRef.current;
    if (!rail) return;
    // la carte sélectionnée est calée à gauche, alignée sur le premier tag
    const left = rail.scrollLeft + RAIL_PAD;
    let best = null; let dist = Infinity; let w = 1;
    for (const el of rail.children) {
      const d = Math.abs(el.offsetLeft - left);
      if (d < dist) { dist = d; best = el.dataset.id; w = el.clientWidth; }
    }
    if (strict && dist > w * 0.28) return; // pendant le glissé : seulement une fois la carte presque centrée
    if (best && best !== selectedRef.current) { fromRail.current = true; select(best); }
  };
  const handleRailScroll = () => {
    if (Date.now() - railJump.current < 500) return; // carrousel recalé par le code : rien à sélectionner
    if (!railFrame.current) railFrame.current = requestAnimationFrame(() => { railFrame.current = 0; pickCentered(true); });
    clearTimeout(onRailScroll.current);
    onRailScroll.current = setTimeout(() => pickCentered(false), 120);
  };

  return (
    <div ref={appRef} className={`app ${place ? 'has-guide' : ''} ${tag === 'visited' ? 'is-visited-filter' : ''}`} style={{ '--panel-w': `${panelW}px` }}>
      {!LANDED_ON_PLACE && !LOADER_SEEN && !MOBILE_START && <BrandLoader />}
      {!desktop && !LANDED_ON_PLACE && !previewGone && <MapPreview gone={mapReady} />}
      {mapOn ? <Suspense fallback={<div className="map map--loading" aria-hidden="true" />}><MapView markerSize={desktop ? markerSize : 'bd'} onZoomChange={zoomStore.set} ref={mapRef} places={PLACES} selectedId={selected} onSelect={select} padding={padding} pois={selected ? getPlace(selected)?.pois : null} visibleIds={visible.map((p) => p.id)} visitedIds={visited} onToggleVisited={toggleVisited} wantedIds={wanted} onToggleWanted={toggleWanted} onOpenPlace={open} typeFilter={typeFilter} /></Suspense> : <div className="map map--loading" aria-hidden="true" />}

      {!desktop && !place && (
        <header className="topbar">
          <Brand />
          <ProgressFlag visited={visited} onPick={select} onAccount={() => setAccount(true)} onTerritory={showTerritory} onOpenChange={progressOpen} onTodo={() => changeTag('wanted')} onFocusType={(id) => mapRef.current?.focusType(id)} />
          <ProfileMenu onOpen={open} onAccount={() => setAccount(true)} />
        </header>
      )}

      {!desktop && !place && <ZoomBadge store={zoomStore} />}
      {!desktop && !place && <MapFilters actives={actives} onMore={() => setFiltersOpen(true)} />}
      {desktop && !place && deskView === 'map' && deskActives.length > 0 && (
        // Ordinateur : filtres actifs posés sur la carte (un clic retire le filtre), comme sur mobile
        <div className="map-filters map-filters--desk" role="toolbar" aria-label="Filtres actifs" style={{ left: SIDEBAR_W + 12 }}>
          {deskActives.map((f) => <button key={f.key} className="tag is-active mf-chip" onClick={f.remove} aria-label={`Retirer le filtre ${f.label}`}>{f.icon}<span>{f.label}</span><Icon name="close" size={13} stroke={2.6} /></button>)}
        </div>
      )}
      {desktop && <ZoomChip store={zoomStore} left={SIDEBAR_W + 12} markerSize={markerSize} onMarkerSize={setMarkerSize} />}
      <div className="map-tools">
        <div className="tool-group">
          {desktop && <MapSettings mode={markerSize} />}
          <button className="tool-btn tool-btn--locate" onClick={() => mapRef.current?.locate()} aria-label="Me localiser"><Icon name="navigate" size={16} /><i className="tool-dot" aria-hidden="true" /></button>
        </div>
        <button className="compass" onClick={(e) => {
          const el = e.currentTarget;
          el.classList.remove('is-spinning'); void el.offsetWidth; el.classList.add('is-spinning'); // relance l'animation à chaque clic
          setTimeout(() => el.classList.remove('is-spinning'), 1900);
          // mobile : retour direct à la vue par défaut (zoom d'ouverture, Finistère centré) ; ordinateur : intro rejouée
          if (desktop) mapRef.current?.replayIntro(); else mapRef.current?.goHome();
        }} aria-label="Boussole : revenir à la vue d'ouverture" title="Vue d'ouverture">
          <svg viewBox="0 0 32 32" width="38" height="38" aria-hidden="true">
            <rect width="32" height="32" rx="16" fill="#ffffff" />
            <g className="compass-needle">
              <path d="M16.1841 6.86658C16.0683 6.8223 15.9322 6.8223 15.8165 6.86658C15.714 6.90577 15.6611 6.97478 15.6359 7.00994C15.6084 7.04824 15.5803 7.09744 15.552 7.1468L13.5461 10.6524C13.5145 10.7075 13.484 10.7609 13.4644 10.8053C13.4475 10.8436 13.4132 10.9263 13.4499 11.0152C13.4904 11.1133 13.5907 11.1901 13.7187 11.221C13.8348 11.249 13.9426 11.2226 13.9925 11.2096C14.0504 11.1946 14.12 11.1711 14.1919 11.1468L16.0003 10.5369L17.8086 11.1468C17.8805 11.1711 17.9502 11.1946 18.008 11.2096C18.0579 11.2226 18.1658 11.249 18.2818 11.221C18.4098 11.1901 18.5101 11.1133 18.5506 11.0152C18.5873 10.9263 18.553 10.8436 18.5361 10.8053C18.5166 10.7609 18.486 10.7075 18.4544 10.6524L16.4485 7.1468C16.4203 7.09745 16.3921 7.04825 16.3646 7.00994C16.3394 6.97478 16.2865 6.90577 16.1841 6.86658Z" fill="#E9501E" />
              <path d="M16.1841 25.1334C16.0683 25.1777 15.9322 25.1777 15.8165 25.1334C15.714 25.0942 15.6611 25.0252 15.6359 24.9901C15.6084 24.9518 15.5803 24.9026 15.552 24.8532L13.5461 21.3476C13.5145 21.2925 13.484 21.2391 13.4644 21.1947C13.4475 21.1564 13.4132 21.0737 13.4499 20.9848C13.4904 20.8867 13.5907 20.8099 13.7187 20.779C13.8348 20.751 13.9426 20.7774 13.9925 20.7904C14.0504 20.8054 14.12 20.8289 14.1919 20.8532L16.0003 21.4631L17.8086 20.8532C17.8805 20.8289 17.9502 20.8054 18.008 20.7904C18.0579 20.7774 18.1658 20.751 18.2818 20.779C18.4098 20.8099 18.5101 20.8867 18.5506 20.9848C18.5873 21.0737 18.553 21.1564 18.5361 21.1947C18.5166 21.2391 18.486 21.2925 18.4544 21.3476L16.4485 24.8532C16.4203 24.9026 16.3921 24.9518 16.3646 24.9901C16.3394 25.0252 16.2865 25.0942 16.1841 25.1334Z" fill="#A1A1A1" />
            </g>
            <path d="M13.6055 13.4333H14.845L17.2127 16.8771H17.2286V13.4333H18.3966V18.5667H17.1491L14.7893 15.1301H14.7735V18.5667H13.6055V13.4333Z" fill="#525252" />
          </svg>
        </button>
      </div>

      {desktop && listUx !== 'b' && (
        <aside className="sidebar">
          <header className="brand-bar"><Brand /><ProgressFlag visited={visited} onPick={select} onAccount={() => setAccount(true)} onTerritory={showTerritory} onOpenChange={(o) => o && mapRef.current?.goHome()} onFocusType={(id) => mapRef.current?.focusType(id)} onHoverPays={(r, ids) => mapRef.current?.hoverPays(r?.id, r?.color, ids)} /><ProfileMenu onOpen={open} onAccount={() => setAccount(true)} /></header>
          {filtersOpen ? (
            // Panneau de filtres (même interface que la vue liste) : la navigation reste en haut ;
            // en dessous, « Effacer les filtres » et la croix pour revenir à la vue normale
            <div className="lux-filters side-filters">
              <div className="lux-fhead side-fhead">
                <p className="lux-kicker">Filtrer</p>
                <span className="side-fhead-act">
                  {deskActives.length > 0 && <button className="lux-clear" onClick={clearFilters}>Effacer les filtres</button>}
                  <button className="side-fclose" onClick={() => setFiltersOpen(false)} aria-label="Fermer les filtres"><Icon name="close" size={18} stroke={2.4} /></button>
                </span>
              </div>
              <label className="side-search"><Icon name="search" size={16} stroke={2.2} />
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher une pépite, une commune…" aria-label="Rechercher" />
              </label>
              <h3>Mes listes</h3>
              <div className="lux-chips">
                <button className={`tag tag--sm side-want ${tag === 'wanted' ? 'is-active' : ''}`} aria-pressed={tag === 'wanted'} onClick={() => changeTag(tag === 'wanted' ? null : 'wanted')}><Icon name="star" size={14} stroke={2.2} />To-do<em>{wanted.length}</em></button>
                <button className={`tag tag--sm side-done ${tag === 'visited' ? 'is-active' : ''}`} aria-pressed={tag === 'visited'} onClick={() => changeTag(tag === 'visited' ? null : 'visited')}><Icon name="check" size={14} stroke={2.8} />Déjà visitées<em>{allVisited.length}</em></button>
              </div>
              <h3>Territoires</h3>
              {GRANDS_PAYS.map((g) => (
                <div key={g.id} className="lux-chips">
                  <button className={`tag tag--sm tag--zone ${zone === g.id ? 'is-active' : ''}`} onClick={() => changeZone(zone === g.id ? null : g)}><span className="tag-zone-flag"><TerritoryFlag region={g} /></span>{g.label}</button>
                  {g.pays.filter((r) => r.ids.some((id) => PLACES.find((p) => p.id === id))).map((r) => (
                    <button key={r.id} className={`tag tag--sm ${r.flag ? 'tag--zone' : ''} ${zone === r.id ? 'is-active' : ''}`} onClick={() => changeZone(zone === r.id ? null : r)}>{r.flag && <span className="tag-zone-flag"><TerritoryFlag region={r} /></span>}{r.label}</button>
                  ))}
                </div>
              ))}
              <h3>Types de pépites</h3>
              <div className="lux-chips">
                <button className={`tag tag--sm ${legend ? 'is-active' : ''}`} onClick={() => setLegend(!legend)}><TypeIcon name="legende" size={14} />Légendaires</button>
                {TAGS.filter((t) => t.id !== 'legende' && PLACES.some((p) => p.tags?.includes(t.id))).map((t) => (
                  <button key={t.id} className={`tag tag--sm ${types.includes(t.id) ? 'is-active' : ''}`} onClick={() => changeTypes(types.includes(t.id) ? types.filter((x) => x !== t.id) : [...types, t.id])}><TypeIcon name={t.type} size={14} />{t.label}</button>
                ))}
              </div>
              <h3>Distinctions</h3>
              <div className="lux-chips">
                {PROT_GROUPS.filter((g) => PLACES.some((p) => protKeysOf(p).includes(g.key))).map((g) => (
                  <button key={g.key} className={`tag tag--sm ${prots.includes(g.key) ? 'is-active' : ''}`} onClick={() => changeProts(prots.includes(g.key) ? prots.filter((k) => k !== g.key) : [...prots, g.key])}><span className="lux-logo"><Logo type={g.key} dark={prots.includes(g.key)} /></span>{g.label}</button>
                ))}
              </div>
            </div>
          ) : (<>
          {listUx === 'a' ? (
            // Maquette A : la colonne devient le sommaire de la liste (territoires, drapeaux, compteurs)
            <nav className="lux-toc" aria-label="Sommaire">
              <p className="lux-kicker">Parcourir par territoire</p>
              {GRANDS_PAYS.map((g) => { const n = visible.filter((p) => g.pays.some((r) => r.ids.includes(p.id))).length; if (!n) return null; return (
                <div key={g.id} className="lux-toc-g">
                  <button className="lux-toc-gh" onClick={() => goAnchor(g.id)}><span className="glist-flag"><TerritoryFlag region={g} /></span>{g.label}<em>{n}</em></button>
                  {g.pays.map((r) => { const k = visible.filter((p) => r.ids.includes(p.id)).length; if (!k) return null; return (
                    <button key={r.id} className="lux-toc-r" onClick={() => goAnchor(r.id)}>{r.flag ? <span className="glist-flag glist-flag--s"><TerritoryFlag region={r} /></span> : <i className="lux-dot" />}{r.label}<em>{k}</em></button>
                  ); })}
                </div>
              ); })}
              <div className="lux-progress"><b>{visited.length}</b> / {totalSpots} pépites visitées · <b>{wanted.length}</b> en to-do</div>
            </nav>
          ) : listUx?.startsWith('c') ? (
            // Mode liste : la colonne devient un panneau de filtres tous dépliés, en tags (même style que la barre
            // de la carte, un peu plus petits) ; les filtres sont communs à la carte et à la liste
            <div className="lux-filters">
              <div className="lux-fhead"><p className="lux-kicker">Filtrer</p>{(zone || types.length || prots.length || legend) ? <button className="lux-clear" onClick={() => { changeZone(null); changeTypes([]); changeProts([]); setLegend(false); }}>Effacer les filtres</button> : null}</div>
              <h3>Territoires</h3>
              {GRANDS_PAYS.map((g) => (
                <div key={g.id} className="lux-chips">
                  <button className={`tag tag--sm tag--zone ${zone === g.id ? 'is-active' : ''}`} onClick={() => changeZone(zone === g.id ? null : g)}><span className="tag-zone-flag"><TerritoryFlag region={g} /></span>{g.label}</button>
                  {g.pays.filter((r) => r.ids.some((id) => PLACES.find((p) => p.id === id))).map((r) => (
                    <button key={r.id} className={`tag tag--sm ${r.flag ? 'tag--zone' : ''} ${zone === r.id ? 'is-active' : ''}`} onClick={() => changeZone(zone === r.id ? null : r)}>{r.flag && <span className="tag-zone-flag"><TerritoryFlag region={r} /></span>}{r.label}</button>
                    ))}
                </div>
              ))}
              <h3>Types de pépites</h3>
              <div className="lux-chips">
                <button className={`tag tag--sm ${legend ? 'is-active' : ''}`} onClick={() => setLegend(!legend)}><TypeIcon name="legende" size={14} />Légendaires</button>
                {TAGS.filter((t) => t.id !== 'legende' && PLACES.some((p) => p.tags?.includes(t.id))).map((t) => (
                  <button key={t.id} className={`tag tag--sm ${types.includes(t.id) ? 'is-active' : ''}`} onClick={() => changeTypes(types.includes(t.id) ? types.filter((x) => x !== t.id) : [...types, t.id])}><TypeIcon name={t.type} size={14} />{t.label}</button>
                ))}
              </div>
              <h3>Distinctions</h3>
              <div className="lux-chips">
                {PROT_GROUPS.filter((g) => PLACES.some((p) => protKeysOf(p).includes(g.key))).map((g) => (
                  <button key={g.key} className={`tag tag--sm ${prots.includes(g.key) ? 'is-active' : ''}`} onClick={() => changeProts(prots.includes(g.key) ? prots.filter((k) => k !== g.key) : [...prots, g.key])}><span className="lux-logo"><Logo type={g.key} dark={prots.includes(g.key)} /></span>{g.label}</button>
                ))}
              </div>
            </div>
          ) : (<>
          {/* Titre « X pépites made in Penn-ar-Bed » + bouton Filtrer ; filtres actifs au-dessus des résultats */}
          <div className="side-head">
            <h1 className="side-title"><b>{visible.length}</b> {deskTitle}</h1>
            <button className={`sheet-filter side-filter ${deskActives.length ? 'is-on' : ''}`} onClick={() => setFiltersOpen(true)} aria-label={deskActives.length ? `Filtrer (${deskActives.length} filtre${deskActives.length > 1 ? 's' : ''} actif${deskActives.length > 1 ? 's' : ''})` : 'Filtrer'}>
              <Icon name="sliders" size={16} stroke={2.2} />Filtrer{deskActives.length > 0 && <span className="sheet-filter-n">{deskActives.length}</span>}
            </button>
          </div>
          {(deskActives.length > 0 || visibleWanted > 0 || visibleVisited > 0) && (
            <div className="side-actives">
              <div className="side-chips">{deskActives.map((f) => (
                <button key={f.key} className="tag is-active mf-chip" onClick={f.remove} aria-label={`Retirer le filtre ${f.label}`}>{f.icon}<span>{f.label}</span><Icon name="close" size={13} stroke={2.6} /></button>
              ))}</div>
              <span className="sidebar-status">
                {visibleWanted > 0 && tag !== 'wanted' && (
                  <button className="sidebar-visited sidebar-wanted" onClick={() => changeTag('wanted')} title={`${visibleWanted} dans ta to-do list`} aria-label={`${visibleWanted} dans ta to-do list`}>
                    {visibleWanted} to-do <Icon name="star" size={13} stroke={2.2} />
                  </button>
                )}
                {visibleVisited > 0 && tag !== 'visited' && (
                  <button className="sidebar-visited" onClick={() => changeTag('visited')} title={`${visibleVisited} pépite${visibleVisited > 1 ? 's' : ''} visitée${visibleVisited > 1 ? 's' : ''}`} aria-label={`${visibleVisited} visitée${visibleVisited > 1 ? 's' : ''}`}>
                    {visibleVisited} visitée{visibleVisited > 1 ? 's' : ''} <Icon name="check" size={13} stroke={2.8} />
                  </button>
                )}
              </span>
            </div>
          )}
          <div className="sidebar-list">
            {visible.length === 0 && <p className="sidebar-empty">{emptyText({ tag, query })}</p>}
            {visible.map((p, i) => (
              <PlaceCard key={p.id} place={p} eager={i < 3} selected={selected === p.id} onOpen={open} onSelect={select} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />
            ))}
          </div>
          </>)}
          </>)}
        </aside>
      )}

      {desktop && !place && (
        // Ordinateur : bascule Carte / Liste sur la carte ; la liste remplace la carte (spots en lignes, par région)
        <>
          {/* Ordinateur : plus de bascule Carte / Liste, la carte reste l'affichage unique */}
          {deskView === 'list' && (
            <div className={`list-view ${listUx ? `lux-${listUx}` : ''}`} style={{ left: listUx === 'b' ? 0 : SIDEBAR_W }}>
              <div className="list-view-in">
                {listUx === 'b' && <header className="lux-b-top"><Brand /><ProgressFlag visited={visited} onPick={select} onAccount={() => setAccount(true)} onTerritory={showTerritory} onOpenChange={() => {}} onFocusType={() => {}} onHoverPays={() => {}} /><ProfileMenu onOpen={open} onAccount={() => setAccount(true)} /></header>}
                {(listUx === 'a' || listUx === 'b' || listUx === 'c1') && (
                  <div className="lux-bar">
                    {listUx === 'b' && <h1 className="lux-title">Connais-tu vraiment le Finistère ?</h1>}
                    <TagBar value={tag} onChange={changeTag} places={PLACES} visitedCount={allVisited.length} wantedCount={wanted.length} query={query} onQuery={setQuery} statusInMenu wrap activeOnly={listUx === 'c1'} zone={zone} onZone={changeZone} legend={legend} onLegend={setLegend} prots={prots} onProts={changeProts} types={types} onTypes={changeTypes} />
                  </div>
                )}
                {listUx === 'c1' ? (() => { const all = !tag && !types.length && !prots.length && !zone && !query?.trim() && !legend; return (
                  <p className="sidebar-sub lux-sub"><b>{visible.length}</b> {listLabel({ tag, types, prots, zone, n: visible.length, query })}{all && <> <span className="sidebar-made">made in Penn-ar-Bed</span></>}</p>
                ); })() : <p className="list-view-head"><b>{visible.length}</b> {listLabel({ tag, types, prots, zone, n: visible.length, query })}</p>}
                {visible.length === 0 && <p className="sidebar-empty">{emptyText({ tag, query })}</p>}
                {listUx === 'c3' && (zone || types.length || prots.length) ? (
                  <div className="lux-active">{zone && <span>{[...GRANDS_PAYS, ...REGIONS].find((r) => r.id === zone)?.label} <button onClick={() => changeZone(null)}>×</button></span>}
                    {types.map((t) => <span key={t}>{TAGS.find((x) => x.id === t)?.label} <button onClick={() => changeTypes(types.filter((x) => x !== t))}>×</button></span>)}
                    {prots.map((k) => <span key={k}>{PROT_GROUPS.find((g) => g.key === k)?.label} <button onClick={() => changeProts(prots.filter((x) => x !== k))}>×</button></span>)}</div>
                ) : null}
                {listUx === 'c1' ? (
                  // du plus légendaire au moins exceptionnel (même ordre que la colonne de la carte)
                  <div className="glist-items">{visible.map((p, i) => (
                    <PlaceCard key={p.id} place={p} eager={i < 6} selected={false} onOpen={open} onSelect={open} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />
                  ))}</div>
                ) : <GroupedList places={visible} render={(p, i) => listUx === 'c2' ? (
                  <PlaceTile key={p.id} place={p} eager={i < 6} onOpen={open} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />
                ) : (
                  <PlaceCard key={p.id} place={p} eager={i < 6} selected={false} onOpen={open} onSelect={open} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />
                )} />}
              </div>
            </div>
          )}
        </>
      )}

      {!desktop && !place && (
        // Mobile : cartes en carrousel sur la carte ; la poignée (ou un glissé vers le haut) ouvre la liste en feuille
        <div className={`rail-wrap ${sheet === 'list' ? 'is-list' : ''} ${sheet === 'mini' ? 'is-mini' : ''} ${fromList ? 'from-list' : ''}`} ref={railWrapRef} {...(sheet === 'list' ? sheetListDrag : panelSwipe)}>
          <button className="sheet-handle" aria-label={sheet === 'list' ? 'Revenir à la carte' : `Afficher la liste (${visible.length})`} aria-expanded={sheet === 'list'} {...sheetDrag}><i /></button>
          <SheetRow count={visible.length} label={sheetLabel} nActive={actives.length} onOpen={() => setFiltersOpen(true)} />
          {sheet !== 'list' ? (
            <div className="rail" ref={railRef} onScroll={handleRailScroll}>
              {visible.map((p, i) => (
                <PlaceCard key={p.id} place={p} eager={i < 3} big selected={selected === p.id} onOpen={open} onSelect={select} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />
              ))}
            </div>
          ) : (
            <div className="sheet-list">
              {visible.length === 0 && <p className="sidebar-empty">{emptyText({ tag, query })}</p>}
              {/* dans la liste, toucher un lieu ouvre directement sa fiche */}
              {/* du plus légendaire au moins exceptionnel, comme sur ordinateur */}
              {/* rangées par pays (Léon puis Cornouaille), chaque pays précédé d'un titre discret : drapeau, nom, nombre */}
              {(() => {
                const card = (p, i) => <PlaceCard key={p.id} place={p} eager={i < 4} selected={selected === p.id} onOpen={open} onSelect={open} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />;
                const seen = new Set();
                let k = 0;
                const out = [];
                for (const g of GRANDS_PAYS) for (const r of g.pays) {
                  const items = visible.filter((p) => r.ids.includes(p.id));
                  if (!items.length) continue;
                  items.forEach((p) => seen.add(p.id));
                  out.push(
                    <div className="som-h" key={`h-${r.id}`}>
                      <TerritoryFlag region={r} className="som-flag" /><span>{r.label}</span><small>{items.length}</small><span className="som-sp" /><b>{g.label}</b>
                    </div>,
                    ...items.map((p) => card(p, k++)),
                  );
                }
                const rest = visible.filter((p) => !seen.has(p.id));
                if (rest.length) out.push(<div className="som-h" key="h-autres"><span>Autres pépites</span><small>{rest.length}</small></div>, ...rest.map((p) => card(p, k++)));
                return out;
              })()}
            </div>
          )}
        </div>
      )}

      {!desktop && filtersOpen && (
        <FiltersPage tag={tag} zone={zone} types={types} prots={prots} actives={actives} count={visible.length}
          visitedCount={allVisited.length} wantedCount={wanted.length}
          onTag={changeTag} onZone={changeZone} onTypes={changeTypes} onProts={changeProts} onClear={clearFilters} onClose={() => setFiltersOpen(false)} />
      )}
      {welcomeOpen && !place && <Welcome onClose={closeWelcome} />}
      {cheer && <div className={`cheer ${cheer.big ? 'is-big' : ''}`} role="status" key={cheer.title + visited.length}><span className="cheer-ico">{cheer.big ? <Icon name="trophy" size={18} /> : <Icon name="check" size={16} stroke={3} />}</span><span><strong>{cheer.title}</strong><small>{cheer.text}</small></span></div>}
      {place && desktop && <div className="guide-backdrop" onClick={close} aria-hidden="true" />}
      {place && <Suspense fallback={<div className="guide-loading" aria-busy="true" />}><Guide key={place.id} place={place} onClose={close} variant="modal" /></Suspense>}
      {account && <AccountPage visited={visited} wanted={wanted} onClose={() => setAccount(false)} onOpen={(id) => { setAccount(false); open(id); }} />}
      {place && desktop && (
        <div className="modal-actions">
          <button className="modal-action" onClick={close} aria-label="Fermer la fiche"><Icon name="close" size={20} stroke={2.2} /></button>
          <button className="modal-action modal-action--share" onClick={() => sharePlace(place)} aria-label="Partager"><Icon name="share" size={20} stroke={2.2} /></button>
        </div>
      )}
    </div>
  );
}
