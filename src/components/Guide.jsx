import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { loadPlace } from '../data/placeLoader.js';
import UPDATED from '../data/updatedDates.json';
import { useSpeech } from '../hooks/useSpeech.js';
import { sized } from '../lib/img.js';
import { sectionImages } from '../lib/sectionImages.js';
import { useTodo, useVisited } from '../state/index.js';
import Brand from './Brand.jsx';
import { AudioPlayer, buildBlocks } from './guide/audio.jsx';
import { factIcon, factInfo, factKicker, isDate } from './guide/facts.js';
import { AccessIcon, GoBlock, IdStrip, IdentityCard, LighthouseSheet } from './guide/Identity.jsx';
import { ChapterEntries, Medals } from './guide/Chapters.jsx';
import { Legends } from './guide/Legends.jsx';
import { FilmBlock, MediaTabs, SectionFigure } from './guide/Media.jsx';
import { BASE, Fold, GuideCredit, Nearby, NearbyEnd } from './guide/parts.jsx';
import { AnecdoteList, anecdoteSectionsOf } from './guide/Stories.jsx';
import { Timeline } from './guide/Timeline.jsx';
import Icon from './Icon.jsx';
import Lightbox from './Lightbox.jsx';
import { useLinkify } from './links.jsx';
import SafeImg from './SafeImg.jsx';

const LISTEN_ON = false; // boutons « Écouter » masqués en attendant une vraie voix

// ======================================================================
// Gabarit commun à toutes les fiches (ordre éditorial) :
// boutons · titre · accroche · « Hors norme » (records) · L'essentiel + chiffres clés ·
// repères + anecdotes · récit · pour aller plus loin (replié) · le saviez-vous ·
// ressources (repliées) · infos pratiques · sources.
// Types de contenu d'une fiche (src/data/places/*.js) :
//   teaser, records[], facts[], sections[] (paragraphs | anecdotes ; fold: true = replié),
//   timeline[], funFact, archives[], photos[], videos[], film, practical[] (option link : { label, url, track }), sources[].
// ======================================================================

// full : fiche en page complète sous la barre GuideMe (ordinateur) ; top : bloc posé en haut de la page
// (barre GuideMe sur mobile, fil d'Ariane sur ordinateur) ; onMap / onMapRegion : retour à la carte, centrée
// sur le lieu ou sur sa région
// L'accueil ne connaît qu'un résumé du lieu : la fiche charge son contenu complet (un fichier par lieu)
export default function Guide(props) {
  const id = props.place.id;
  const [loaded, setLoaded] = useState(null);
  useEffect(() => {
    let alive = true;
    loadPlace(id).then((p) => { if (alive) setLoaded(p || props.place); }, () => { if (alive) setLoaded(props.place); });
    return () => { alive = false; };
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!loaded || loaded.id !== id) return <div className="guide-loading" aria-busy="true" />;
  return <GuideBody {...props} place={loaded} />;
}

function GuideBody({ place, onClose, variant = 'panel', full = false, top = null, heroTop = null, onMap, onMapRegion }) {
  const anecdoteSections = anecdoteSectionsOf(place);
  // Récit : 1re partie = L'essentiel ; parties « fold » = Pour aller plus loin (repliées)
  const storyParts = place.sections.filter((s) => s.paragraphs?.length);
  const essentiel = storyParts[0];
  // Avant « Lire la suite » : les paragraphes du récit jusqu'à ~1 200 caractères (au moins 2, jamais coupés)
  const leadCount = useMemo(() => {
    if (!essentiel) return 0;
    let sum = 0, n = 0;
    for (const t of essentiel.paragraphs) { if (n >= 2 && sum + t.length > 1200) break; sum += t.length; n += 1; }
    return n;
  }, [essentiel]);
  const bodyParts = storyParts.slice(1).filter((s) => !s.fold);
  const foldParts = storyParts.slice(1).filter((s) => s.fold);
  const linkify = useLinkify(place);
  const [storyOpen, setStoryOpen] = useState(false);
  const storyBlocks = useMemo(() => new Set([...(essentiel?.paragraphs.slice(leadCount).map((_, i) => `${essentiel.id}-${i + leadCount}`) || []), ...[...bodyParts, ...foldParts].flatMap((x) => x.paragraphs.map((_, i) => `${x.id}-${i}`))]), [place]); // eslint-disable-line react-hooks/exhaustive-deps
  const storyHasMore = storyBlocks.size > 0 || place.records?.length > 0 || !!place.film;
  const isPage = variant === 'page';
  const [visitedIds, toggleVisited] = useVisited();
  const isVisited = visitedIds.includes(place.id);
  const [favIds, toggleFav] = useTodo();
  const isFav = favIds.includes(place.id);
  // En-tête : photo principale + autres photos (actuelles, puis archives)
  const pool = useMemo(() => [
    ...(place.hero ? [{ src: place.hero.src, caption: place.hero.alt, credit: place.hero.credit, ai: place.hero.ai }] : []),
    ...(place.photos || []),
    ...(place.archives || []),
  ], [place]);
  // Couverture uniforme : paysage · portrait (au centre) · paysage. On mesure les premières images
  // pour trouver une photo en hauteur ; sinon la 2e photo est recadrée en portrait.
  const [ratios, setRatios] = useState(null);
  useEffect(() => {
    let alive = true;
    const cand = pool.slice(0, 40);
    const r = {};
    let left = cand.length;
    const done = () => { if (alive) setRatios({ ...r }); };
    const t = setTimeout(done, 1800);
    cand.forEach((m) => {
      const im = new Image();
      im.onload = () => { r[m.src] = im.naturalWidth / im.naturalHeight; if (--left === 0) { clearTimeout(t); done(); } };
      im.onerror = () => { if (--left === 0) { clearTimeout(t); done(); } };
      im.src = m.src;
    });
    return () => { alive = false; clearTimeout(t); };
  }, [pool]);
  // Ordre des photos tel que choisi. Format de chaque photo : une photo en hauteur garde son format
  // portrait ; une photo en largeur garde le sien, sans dépasser la largeur de la photo principale
  // (au-delà, recadrée au centre au format de la photo principale)
  const allImages = pool;
  const mainRatio = useMemo(() => {
    const r = ratios && pool[0] ? ratios[pool[0].src] : null;
    return r || 1.5;
  }, [ratios, pool]);
  // Fiche en page complète (ordinateur) : les photos en largeur sont un peu plus larges (au moins 16:10,
  // recadrées au centre en hauteur) ; les photos en hauteur gardent leur format
  const WIDE = 1.6;
  const widen = (r) => (full && r >= 1 ? Math.max(r, WIDE) : r);
  const ratioOf = (m, i) => {
    const r = ratios ? ratios[m.src] : null;
    if (i === 0 || !r) return widen(mainRatio);
    return widen(r < 1 ? r : Math.min(r, Math.max(mainRatio, 1)));
  };
  // Défilement des photos de l'en-tête sans ouvrir la visionneuse (flèches discrètes au survol)
  const stripRef = useRef(null);
  const [stripEnds, setStripEnds] = useState({ start: true, end: false, idx: 0 });
  const updateStrip = () => {
    const el = stripRef.current; if (!el) return;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    // compteur : première photo visible (la dernière une fois au bout de la bande)
    const items = [...el.children];
    let idx = items.findIndex((c) => c.offsetLeft + c.offsetWidth / 2 > el.scrollLeft);
    if (end) idx = items.length - 1;
    setStripEnds({ start: el.scrollLeft < 4, end, idx: Math.max(0, idx) });
  };
  useEffect(() => { stripRef.current?.scrollTo({ left: 0 }); requestAnimationFrame(updateStrip); }, [place.id]);
  const slide = (dir) => {
    const el = stripRef.current; if (!el) return;
    const items = [...el.children], x = el.scrollLeft;
    // photo suivante / précédente, alignée sur le bord gauche
    const target = dir > 0 ? items.find((c) => c.offsetLeft > x + 8) : [...items].reverse().find((c) => c.offsetLeft < x - 8);
    el.scrollTo({ left: target ? target.offsetLeft : dir > 0 ? el.scrollWidth : 0, behavior: 'smooth' });
  };
  const secImages = useMemo(() => sectionImages(place), [place]);
  // Photos des chiffres clés : de préférence en paysage (ratio mesuré), une photo différente par chiffre,
  // archives pour les dates
  const factImages = useMemo(() => {
    const land = (src) => !ratios || ratios[src] == null || ratios[src] >= 1.2;
    const old = (place.archives || []).map((x) => x.src).filter(land);
    const now = [place.hero?.src, ...(place.photos || []).map((x) => x.src)].filter(Boolean).filter(land);
    const used = new Set();
    const pick = (list) => { const x = list.find((v) => !used.has(v)); if (x) used.add(x); return x || null; };
    return place.facts.map((f) => (isDate(f.value) ? pick(old) || pick(now) : pick(now) || pick(old)));
  }, [place, ratios]);
  const blocks = useMemo(() => buildBlocks(place), [place]);
  const speech = useSpeech(blocks);
  // Lecture à voix haute masquée : la voix de synthèse fait trop « IA ». À rallumer avec une vraie voix (ElevenLabs…).
  const listenOn = LISTEN_ON && speech.supported;
  const scroller = useRef(null);
  const heroRef = useRef(null);
  const [compact, setCompact] = useState(false);
  const [lightbox, setLightbox] = useState(null); // { items, start }
  const [activeNav, setActiveNav] = useState(null);
  const currentId = speech.state !== 'idle' ? blocks[speech.index]?.id : null;
  const storyFull = storyOpen || (currentId && storyBlocks.has(currentId));

  // En-tête compact quand l'image d'en-tête sort de l'écran
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setCompact(!e.isIntersecting), { root: scroller.current, threshold: 0, rootMargin: '-64px 0px 0px 0px' });
    if (heroRef.current) io.observe(heroRef.current);
    return () => io.disconnect();
  }, []);

  // Section active dans la barre de navigation
  useEffect(() => {
    const els = scroller.current.querySelectorAll('[data-nav]');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActiveNav(e.target.dataset.nav); });
    }, { root: scroller.current, rootMargin: '-30% 0px -60% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Le paragraphe lu reste visible
  useEffect(() => {
    if (!currentId) return;
    const el = scroller.current.querySelector(`[data-block="${currentId}"]`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [currentId]);

  const hasMedia = place.archives?.length || place.photos?.length || place.videos?.length || place.film || place.hero || place.lighthouse?.plan;
  const nav = [
    ...(essentiel ? [{ id: essentiel.id, label: "L'Histoire" }] : []),
    ...(place.timeline?.length ? [{ id: 'reperes', label: 'Dates clés' }] : []),
    ...anecdoteSections.map((x) => ({ id: x.id, label: 'Anecdotes' })),
    ...(place.legends?.length ? [{ id: 'legendes', label: 'Légendes' }] : []),
    ...(hasMedia ? [{ id: 'images', label: 'En images' }] : []),
    { id: 'pratique', label: 'Y aller' },
    ...(place.lighthouse ? [{ id: 'identite', label: "Carte d'identité" }] : []),
  ];

  // Échap ferme la fiche (desktop)
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !lightbox && onClose && !document.querySelector('.xp-backdrop, .progress-menu')) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, onClose]);

  const goTo = (id) => {
    const el = scroller.current.querySelector(`#sec-${id}`);
    if (el) scroller.current.scrollTo({ top: el.offsetTop - 120, behavior: 'smooth' });
  };

  // « En savoir plus » d'un record : ouvre l'histoire, va au passage qui en parle et le surligne.
  // Détail du record s'il existe ; sinon le paragraphe de la fiche qui partage le plus de mots-clés avec lui.
  const showRecordText = (r) => {
    setStoryOpen(true);
    setTimeout(() => {
      const root = document.querySelector('.guide');
      if (!root) return;
      let target = [...root.querySelectorAll('[data-record]')].find((x) => x.dataset.record === r.title) || null;
      if (!target) {
        const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        const keys = [...new Set(norm(`${r.title} ${r.text || ''}`).match(/[a-z0-9]{4,}/g) || [])]
          .filter((w) => !/^(dans|avec|pour|plus|leur|cette|entre|aussi|depuis|premier|premiere|parmi|seul|seule)$/.test(w));
        let best = 0;
        root.querySelectorAll('.story .para, .tl-track li p, .anec-card p, .funfact p').forEach((el) => {
          const t = norm(el.textContent);
          const score = keys.reduce((n, w) => n + (t.includes(w) ? (/\d/.test(w) ? 2 : 1) : 0), 0);
          if (score > best) { best = score; target = el; }
        });
        if (best < 2) target = null;
      }
      if (!target) { goTo(essentiel?.id); return; }
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      root.querySelectorAll('.is-flash').forEach((x) => x.classList.remove('is-flash'));
      void target.offsetWidth; target.classList.add('is-flash');
      setTimeout(() => target.classList.remove('is-flash'), 3200);
    }, 120);
  };

  // Textes de la fiche (histoire, anecdotes, « Le saviez-vous »), pour « En savoir plus » des repères
  const timelineTexts = useMemo(() => [
    ...(place.sections || []).flatMap((x) => [...(x.paragraphs || []), ...(x.anecdotes || []).map((a) => a.text)]),
    place.funFact?.text,
  ].filter(Boolean), [place]);
  // « Lire le passage » d'un repère : ouvre l'histoire, va au paragraphe qui cite l'année et le surligne
  const showYearText = (item) => {
    setStoryOpen(true);
    setTimeout(() => {
      const root = document.querySelector('.guide');
      const y = String(item.year).replace(/^v\.\s*/, '').trim();
      const target = root && [...root.querySelectorAll('.story .para, .anec-card p, .funfact p')].find((el) => el.textContent.includes(y));
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      root.querySelectorAll('.is-flash').forEach((x) => x.classList.remove('is-flash'));
      void target.offsetWidth; target.classList.add('is-flash');
      setTimeout(() => target.classList.remove('is-flash'), 3200);
    }, 120);
  };

  const share = async () => {
    const url = `${location.origin}${BASE}lieu/${place.id}/`;
    const data = { title: `${place.title} · guideme.bzh`, text: place.teaser, url };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(url); alert('Lien copié'); }
    } catch (e) { /* partage annulé */ }
  };


  const readFrom = (blockId) => {
    const i = blocks.findIndex((b) => b.id === blockId);
    if (i >= 0) speech.play(i);
  };

  return (
    <article className={`guide guide--${variant} ${full ? 'guide--full' : ''}`} aria-label={place.title}>
      <div className={`guide-bar ${compact ? 'is-compact' : ''}`}>
        {isPage ? (
          <span className="guide-brand"><Brand /></span>
        ) : (
          <button className="icon-btn guide-back" onClick={() => (onMap ? onMap(place.id) : onClose())} aria-label="Retour à la carte"><Icon name="back" /></button>
        )}
        <span className="guide-bar-title">{place.shortTitle}</span>
        <nav className="guide-nav" aria-label="Sections">
          {nav.map((n) => (
            <button key={n.id} className={`nav-chip ${activeNav === n.id ? 'is-active' : ''} ${n.mobileOnly ? 'mobile-only' : ''}`} onClick={() => goTo(n.id)}>{n.label}</button>
          ))}
        </nav>
        <div className="bar-actions" role="group" aria-label="Mes drapeaux">
          <button className="action-btn bar-share has-pop" data-track="partager-fiche" onClick={share} aria-label="Partager">
            <Icon name="share" size={18} stroke={2} />
            <span className="pop pop--btn" role="tooltip" aria-hidden="true"><b>Partager</b></span>
          </button>
          <button role="checkbox" aria-checked={isVisited} className={`action-btn visit-btn ${isVisited ? 'is-checked' : ''}`} onClick={() => toggleVisited(place.id)}>
            <span className="visit-box">{isVisited && <svg className="draw-check" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" /></svg>}</span>
            {isVisited ? 'Visité' : 'Déjà visité'}
          </button>
          {!isVisited && <button className={`action-btn fav-btn has-pop ${isFav ? 'is-on' : ''}`} onClick={() => toggleFav(place.id)} aria-pressed={isFav} aria-label={isFav ? 'Retirer de ma to-do list' : 'Ajouter à ma to-do list'}>
            <Icon name="star" size={20} stroke={2} />
            <span className="pop pop--btn" role="tooltip" aria-hidden="true"><b>{isFav ? 'Dans ma to-do list' : 'Ajouter à ma to-do list'}</b>{isFav && <small>Cliquer pour retirer</small>}</span>
          </button>}
        </div>
        <button className="icon-btn icon-btn--share" data-track="partager-fiche" onClick={share} aria-label="Partager"><Icon name="share" size={20} stroke={2} /></button>
        {isPage ? (
          <a className="pill-btn" href={`${BASE}#/lieu/${place.id}`}><Icon name="map" size={17} /> <span>Voir sur la carte</span></a>
        ) : (
          <>
            <button className="close-btn" onClick={onClose} aria-label="Fermer la fiche">
              <Icon name="close" size={18} /> <span>Fermer</span>
            </button>
          </>
        )}
      </div>

      <div className="guide-scroll" ref={scroller}>
        {top}
        <header className="hero-strip" ref={heroRef}>
          {heroTop}
          {allImages.length ? (
            <div className="hero-strip-track" ref={stripRef} onScroll={updateStrip}>
              {allImages.map((m, i) => (
                <button key={m.src} className="hero-strip-item hero-uni" style={{ aspectRatio: ratioOf(m, i) }} onClick={() => setLightbox({ items: allImages, start: i })} aria-label={`Agrandir : ${m.caption}`}>
                  <SafeImg src={sized(m.src, i < 3 ? 960 : 500)} alt={m.caption} fetchpriority={i === 0 ? 'high' : undefined} loading={i > 2 ? 'lazy' : undefined} decoding={i ? 'async' : undefined} />
                </button>
              ))}
            </div>
          ) : (
            <div className="hero-empty"><Icon name={place.icon || 'pin'} size={56} stroke={1.6} /></div>
          )}
          {allImages.length > 1 && <>
            {/* navigation discrète en bas à droite (visible au survol) : précédent, compteur, suivant */}
            <div className="hero-pager">
              <button className={stripEnds.start ? 'is-off' : ''} onClick={() => slide(-1)} disabled={stripEnds.start} aria-label="Photo précédente"><Icon name="chevron" size={14} stroke={2.6} dir="left" /></button>
              <span className="hero-pager-count">{stripEnds.idx + 1}<small> / {allImages.length}</small></span>
              <button className={stripEnds.end ? 'is-off' : ''} onClick={() => slide(1)} disabled={stripEnds.end} aria-label="Photo suivante"><Icon name="chevron" size={14} stroke={2.6} /></button>
            </div>
          </>}
        </header>

        <div className="guide-layout">
        <div className="guide-main">
        {/* 1. Boutons, titre, accroche */}
        <div className="guide-head">
          <div className="guide-actions guide-actions--split">
            <div className="guide-actions-left">
              <button role="checkbox" aria-checked={isVisited} className={`action-btn visit-btn ${isVisited ? 'is-checked' : ''}`} onClick={() => toggleVisited(place.id)}>
                <span className="visit-box">{isVisited && <svg className="draw-check" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" /></svg>}</span>
                {isVisited ? 'Visité' : 'Déjà visité'}
              </button>
              {!isVisited && <button className={`action-btn fav-btn has-pop ${isFav ? 'is-on' : ''}`} onClick={() => toggleFav(place.id)} aria-pressed={isFav} aria-label={isFav ? 'Retirer de ma to-do list' : 'Ajouter à ma to-do list'}>
                <Icon name="star" size={18} stroke={2} />
                <span className="pop pop--btn" role="tooltip" aria-hidden="true"><b>{isFav ? 'Dans ma to-do list' : 'Ajouter à ma to-do list'}</b>{isFav && <small>Cliquer pour retirer</small>}</span>
              </button>}
              <button className="action-btn share-btn has-pop" data-track="partager-fiche" onClick={share} aria-label="Partager">
                <Icon name="share" size={20} stroke={2} />
                <span className="pop pop--btn" role="tooltip" aria-hidden="true"><b>Partager</b></span>
              </button>
            </div>
            {/* Mobile : retour à la carte, centrée sur le lieu (lien discret, aligné à droite des boutons) */}
            {onMap && <button className="map-link mobile-only" data-track="fiche-carte" onClick={() => onMap(place.id)} aria-label="Voir sur la carte"><Icon name="map" size={18} /><span className="map-link-txt">Carte</span></button>}
          </div>
          <IdStrip place={place} />
          <h1>{place.title}</h1>
          <p className="guide-teaser">{place.teaser}</p>
          {/* Entrée de chapitre : les Légendes (ou les anecdotes) ; l'Histoire commence juste en dessous */}
          <ChapterEntries place={place} anecdotes={anecdoteSections} onGo={goTo} />
          {/* 2. Hors norme : les records du lieu (mobile ; sur ordinateur, dans la colonne de droite) */}
          <Medals records={place.records} onOpen={showRecordText} className="mobile-only" />
        </div>

        {/* 3. L'histoire : chiffres clés, début du récit, puis « Lire toute l'histoire » (le récit continu) */}
        {essentiel && (
          <section id={`sec-${essentiel.id}`} data-nav={essentiel.id} className="section story" data-chap="L'Histoire">
            <div className="section-head">
              <h2>L'Histoire</h2>
              {listenOn && (
                <button className="listen-btn" onClick={() => (speech.state === 'playing' ? speech.pause() : readFrom(`${essentiel.id}-0`))}>
                  <Icon name={speech.state === 'playing' ? 'pause' : 'headphones'} size={15} /> {speech.state === 'playing' ? 'Pause' : 'Écouter'}
                </button>
              )}
            </div>
            {essentiel.paragraphs.slice(0, 1).map((p, i) => (
              <p key={i} data-block={`${essentiel.id}-${i}`} className={`para para--lead ${currentId === `${essentiel.id}-${i}` ? 'is-reading' : ''}`}>{linkify(p)}</p>
            ))}
            <dl className={`keyfigs keyfigs--n${Math.min(place.facts.length, 3)}`} aria-label="Chiffres clés">
              {place.facts.slice(0, 3).map((f, i) => (
                <div key={f.label} className={`keyfig keyfig--${f.icon || factIcon(f)} ${isDate(f.value) ? 'is-date' : ''} ${String(f.value).length > 5 ? 'is-long' : ''}`}>
                  <dt><small className="keyfig-kicker">{f.kicker || factKicker(f, place)}</small>{f.value}</dt>
                  {/* dans un <dl>, seuls <dt> et <dd> sont permis : décor et bulle d'info vont dans le <dd> (positionnés sur la carte) */}
                  <dd>
                    {f.label}
                    {factImages[i] && <span className="keyfig-bg" style={{ backgroundImage: `url("${factImages[i]}")` }} aria-hidden="true" />}
                    <span className="keyfig-ico" aria-hidden="true"><Icon name={f.icon || factIcon(f)} size={15} /></span>
                    {factInfo(place, f) && (
                      <span className="keyfig-info" role="img" tabIndex={0} aria-label={factInfo(place, f)}>
                        <span aria-hidden="true">i</span>
                        <span className="keyfig-tip" role="tooltip">{factInfo(place, f)}</span>
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {(storyFull ? essentiel.paragraphs : essentiel.paragraphs.slice(0, leadCount)).slice(1).map((p, j) => { const i = j + 1; return (
              <p key={i} data-block={`${essentiel.id}-${i}`} className={`para ${currentId === `${essentiel.id}-${i}` ? 'is-reading' : ''}`}>{linkify(p)}</p>
            ); })}
            {/* Film du lieu : toujours visible, jamais caché derrière « Lire la suite » */}
            {place.film && <FilmBlock film={place.film} />}
            {/* Histoire repliée : un aperçu de la suite avec une photo, avant « Lire la suite » */}
            {!storyFull && (() => {
              const part = bodyParts[0];
              const img = (part && secImages[part.id]) || bodyParts.map((x) => secImages[x.id]).find(Boolean);
              if (!part && !img) return null;
              return (
                <div className="story-part story-preview">
                  {part && <h3>{part.title}</h3>}
                  {img && <SectionFigure img={img} onOpen={() => setLightbox({ items: [img], start: 0 })} />}
                  {part?.paragraphs?.[0] && <p className="para">{linkify(part.paragraphs[0])}</p>}
                </div>
              );
            })()}
            {storyFull && (
              <div className="story-more">
                {bodyParts.map((x, si) => (
                  <Fragment key={x.id}>
                    <div id={`sec-${x.id}`} className="story-part">
                      <h3>{x.title}</h3>
                      {secImages[x.id] && <SectionFigure img={secImages[x.id]} onOpen={() => setLightbox({ items: [secImages[x.id]], start: 0 })} />}
                      {x.paragraphs.map((p, i) => (
                        <p key={i} data-block={`${x.id}-${i}`} className={`para ${currentId === `${x.id}-${i}` ? 'is-reading' : ''}`}>{linkify(p)}</p>
                      ))}
                    </div>
                  </Fragment>
                ))}
                {foldParts.map((x) => (
                  <div key={x.id} id={`sec-${x.id}`} className="story-part">
                    <h3>{x.title}</h3>
                    {secImages[x.id] && <SectionFigure img={secImages[x.id]} onOpen={() => setLightbox({ items: [secImages[x.id]], start: 0 })} />}
                    {x.paragraphs.map((p, i) => (
                      <p key={i} data-block={`${x.id}-${i}`} className={`para ${currentId === `${x.id}-${i}` ? 'is-reading' : ''}`}>{linkify(p)}</p>
                    ))}
                  </div>
                ))}
                {place.records?.length > 0 && (
                  <div id="sec-records" className="story-part">
                    <h3>Ses médailles, en détail</h3>
                    {place.records.map((r) => <p key={r.title} className="para" data-record={r.title}><b>{r.title}.</b> {r.text}{r.more && <> {linkify(r.more)}</>}</p>)}
                  </div>
                )}
              </div>
            )}
            {storyHasMore && (
              <div className={`story-cta ${storyFull ? 'is-open' : ''}`}>
              <button className="story-toggle" onClick={() => { if (storyFull) goTo(essentiel.id); setStoryOpen((v) => !v); }} aria-expanded={storyFull}>
                {storyFull ? 'Réduire' : 'Lire la suite'}
                <Icon name="chevron" size={15} dir={storyFull ? 'up' : 'down'} />
              </button>
              </div>
            )}
          </section>
        )}

        {/* 4. Repères (frise) puis anecdotes */}
        {place.timeline?.length > 0 && <Timeline items={place.timeline} linkify={linkify} texts={timelineTexts} onMore={showYearText} />}

        {anecdoteSections.map((s) => (
          <AnecdoteList key={s.id} section={s} currentId={currentId} linkify={linkify} onListen={listenOn ? () => readFrom(`${s.id}-0`) : null} />
        ))}

        {/* 6 bis. Légendes & contes (récits transmis, à part des faits) */}
        <Legends items={place.legends} placeId={place.id} linkify={linkify} currentId={currentId} onListen={listenOn ? (li) => readFrom(`lg-${li}-0`) : null} />

        {/* 8. En images : onglets ouverts dès le départ (archives d'abord) */}
        {hasMedia ? <MediaTabs place={place} onOpen={(items, i) => setLightbox({ items, start: i })} /> : null}

        {/* 9. Infos pratiques (la carte et l'itinéraire sont dans la carte d'identité) */}
        <section id="sec-pratique" data-nav="pratique" className="section folds" data-chap="Y aller">
          <div className="section-head"><h2>Y aller</h2></div>
          <GoBlock place={place} onMap={onMap} />
          {(place.practical?.length > 0 || place.access) && (
            <>
              <h3 className="practical-title">Infos pratiques</h3>
              <ul className="practical practical--rows">
                {place.access && (
                  <li className={`practical-access practical-access--${place.access.level}`}><AccessIcon level={place.access.level} /><span><b>Accessibilité · {place.access.label}</b> {place.access.text}</span></li>
                )}
                {(place.practical || []).map((x) => (
                  <li key={x.title} className={x.icon === 'warn' ? 'is-warn' : ''}><Icon name={x.icon} size={18} /><span><b>{x.title}
                    {/* ligne de car (line : { net, num, color, url }) : pastille à la couleur de la ligne, vers les horaires du réseau */}
                    {x.line && <a className="info-tag info-tag--line" style={{ '--line-c': x.line.color }} href={x.line.url} target="_blank" rel="noopener" data-track="ligne-car" title={`${x.line.net} ligne ${x.line.num} : horaires`}><Icon name="bus" size={14} />{x.line.num}</a>}
                  </b> {x.text}
                    {/* lien de réservation (option link : { label, url, track }) : clic compté dans nos stats (data-track) */}
                    {x.link && <a className="action-btn practical-link" href={x.link.url} target="_blank" rel="noopener" data-track={x.link.track}>{x.link.label} <Icon name="chevron" size={14} stroke={2.6} /></a>}
                  </span></li>
                ))}
              </ul>
            </>
          )}
          {/* 10. Sources */}
          <Fold title="Sources & crédits" count={place.sources.length + 1} icon="book" className="sources">
            <p>Textes rédigés pour guideme.bzh d'après :</p>
            <ul>
              <li>Recherche personnelle, l'équipe GuideMe.bzh</li>
              {place.sources.map((x) => (
                <li key={x.url}><a href={x.url} target="_blank" rel="noreferrer">{x.label}</a></li>
              ))}
            </ul>
            <p>Images et vidéos : Wikimedia Commons, auteurs et licences indiqués sous chaque média (touchez une image pour voir le lien).</p>
            {UPDATED[place.id] && <p className="sources-updated">Fiche mise à jour le {new Date(UPDATED[place.id]).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}.</p>}
            <p className="sources-contact">Une information inexacte ou incomplète ? Écris-nous à <a href="mailto:contact@guideme.bzh">contact@guideme.bzh</a>.</p>
          </Fold>
        </section>

        {/* Phares : la carte d'identité est tout en bas, sous « Y aller » */}
        {place.lighthouse && <LighthouseSheet place={place} />}

        </div>

        <aside className="guide-aside">
          <div className="aside-stack">
            <IdentityCard place={place} onMap={onMap} onGo={() => goTo('pratique')} />
            <Medals records={place.records} onOpen={showRecordText} />
          </div>
        </aside>
        </div>
        {/* Tout en bas, hors de l'article : les lieux voisins */}
        {/* ordinateur : « À voir autour » ; mobile : pépites voisines puis bouton vers la carte de la région */}
        <div className="guide-after desk-only"><Nearby place={place} /></div>
        <div className="guide-after mobile-only"><NearbyEnd place={place} onMapRegion={onMapRegion} /></div>
        <GuideCredit id={place.id} />
        <div className="guide-end" />
      </div>

      <AudioPlayer speech={speech} blocks={blocks} title={place.shortTitle} minutes={place.readingMinutes} />

      {lightbox && <Lightbox items={lightbox.items} start={lightbox.start} onClose={() => setLightbox(null)} />}
    </article>
  );
}
