import { Fragment, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';
import Lightbox from './Lightbox.jsx';
import SafeImg from './SafeImg.jsx';
import { sized } from '../lib/img.js';
import logoGrisRaw from '../assets/logo-guideme-gris.svg?raw';
import logoRaw from '../assets/logo-guideme.svg?raw';
import ENRICH from '../data/enrichScores.json';
import Brand from './Brand.jsx';
import Hermine from './Hermine.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { sectionImages } from '../lib/sectionImages.js';
import { protectionsOf, PROT_TYPES, Logo as ProtLogo, ProtTip, tipOf } from './Protections.jsx';
import TypeIcon from './TypeIcon.jsx';
import { ADDRESSES } from '../data/addresses.js';

const BASE = import.meta.env.BASE_URL;
import { useSpeech } from '../hooks/useSpeech.js';
import { useVisited, useFavorites } from '../hooks/useVisited.js';
import MAP_STYLE from '../data/mapFonts.js';
import { FINISTERE_BOUNDS, TAGS, primaryTagOf, regionOf, grandPaysOf, getPlace as getFullPlace } from '../data/places.js';
import { useLinkify, go } from './links.jsx';
import { nearbyPlaces } from '../data/links.js';
import FINISTERE_MASK from '../data/finistere.json';
import { mediaInfo } from '../lib/mediaInfo.js';
import { hostOf } from '../lib/videoLink.js';

// Texte lu à voix haute : titre, puis chaque paragraphe et chaque anecdote.
function buildBlocks(place) {
  const blocks = [];
  place.sections.forEach((s) => {
    if (s.paragraphs) {
      s.paragraphs.forEach((p, i) => {
        const intro = i === 0 ? `${blocks.length === 0 ? place.title.replace('&', 'et') + '. ' : ''}${s.title}. ` : '';
        blocks.push({ id: `${s.id}-${i}`, section: s.id, label: s.title, text: intro + p });
      });
    }
    if (s.anecdotes) {
      s.anecdotes.filter((a) => !dupOfFun(place, a)).forEach((a, i) => {
        blocks.push({ id: `${s.id}-${i}`, section: s.id, label: a.title, text: `${i === 0 ? s.title + '. ' : ''}${a.title}. ${a.text}` });
      });
    }
  });
  return blocks;
}

const RATES = [1, 1.25, 1.5, 0.85];

// Icône de chaque compteur, devinée d'après la valeur et le libellé (ou f.icon si précisé)
// Une année (1000-2099, « v. 1450 ») ou un siècle (« XIe s. », « IIe-IVe s. ») ; un nombre à 3 chiffres n'est pas
// une date (« 300 tonneaux », « 397 marches »)
const isDate = (v) => /^((v\. ?)?(1\d{3}|20\d{2})|[IVX]+e(-[IVX]+e)? s\.)$/.test(v);
// Bulle d'info d'un compteur : f.info si précisé, sinon la ligne correspondante de la carte d'identité du phare
function factInfo(place, f) {
  if (f.info) return f.info;
  const lh = place.lighthouse;
  if (!lh) return null;
  const l = f.label.toLowerCase();
  if (/hauteur de tour|de hauteur/.test(l)) return `Hauteur de la tour : ${lh.height}. Feu à ${lh.elevation}.`;
  if (/portée/.test(l)) return `Feu : ${lh.light}.`;
  if (/mise en service|allumage|inauguration/.test(l)) return `Construction : ${lh.built}.`;
  if (/gardien/.test(l)) return lh.keepers;
  if (/visiteur/.test(l)) return lh.visit;
  return null;
}

// Libellé court, au-dessus du chiffre clé (« Allumage », « Hauteur », « Portée »…)
function factKicker(f, place) {
  const l = f.label.toLowerCase();
  const moyenAge = /moyen âge/.test(l);
  const rules = [[/en breton|le nom de/, 'Le nom'], [/allumage|mise en service/, 'Allumage'], [/inauguration/, place?.lighthouse ? 'Allumage' : 'Inauguration'], [/achèvement/, 'Achèvement'],
    [/construction/, 'Construction'], [/portée/, 'Portée'], [/longueur|de long\b/, 'Longueur'], [/de large\b/, 'Largeur'], [/hauteur/, 'Hauteur'], [/altitude/, 'Altitude'], [/courant/, 'Courant'],
    [/âge/, moyenAge ? null : 'Âge'], [/chantier/, 'Chantier'], [/tempête|submerge/, 'Tempête'], [/tonneaux/, 'Tonnage'], [/volées?\b/, 'Vol'], [/première mention/, 'Première mention'], [/premier récit/, 'Premier récit'], [/découverte/, 'Découverte'],
    [/classée?|classement/, 'Classement'], [/naufrage|coule/, 'Naufrage'], [/grève/, 'Grève'], [/remparts/, 'Remparts'], [/gardien/, 'Gardiens'],
    [/bateaux/, 'Flottille'], [/sardines/, 'Pêche'], [/objets/, 'Fouilles'], [/moulins/, 'Moulins'], [/troménie/, 'Troménie'], [/de terre/, 'Superficie'],
    [/gauguin/, 'Gauguin'], [/galette/, 'Galette'], [/conserverie/, 'Conserverie'], [/sauvetage/, 'Sauvetage'], [/ville/, 'Statut'], [/de gaulle|rallient/, 'Résistance'],
    [/du guesclin|anglais/, 'Reconquête'], [/label/, 'Label']];
  const hit = rules.find(([rx, k]) => k && rx.test(l));
  if (hit) return hit[1];
  return ({ calendar: 'Date', ruler: 'Hauteur', beam: 'Portée', users: 'Personnes', area: 'Superficie', hourglass: 'Âge', wave: 'Courant', route: 'Distance', stairs: 'Marches', film: 'Cinéma' })[f.icon || factIcon(f)] || 'Le chiffre';
}

function factIcon(f) {
  const v = String(f.value), l = f.label.toLowerCase();
  if (isDate(v)) return 'calendar';
  if (/visiteur|entrée/.test(l)) return 'users';
  if (/gardien|habitant|îlien/.test(l)) return 'users';
  if (/marche/.test(l)) return 'stairs';
  if (/portée/.test(l)) return 'beam';
  if (/nœud/.test(v)) return 'wave';
  if (/km²|m²|\d\s?ha$/.test(v)) return 'area';
  if (/\d\s?m$/.test(v) || /hauteur|altitude/.test(l)) return 'ruler';
  if (/\bans?\b/.test(l) || (/âge/.test(l) && !/moyen âge/.test(l)) || /ans$/.test(v)) return 'hourglass';
  if (/film|tournage/.test(l)) return 'film';
  if (/km/.test(v)) return 'route';
  return 'spark';
}

function AudioPlayer({ speech, blocks, title, minutes }) {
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

function Gallery({ items, onOpen, variant }) {
  return (
    <div className={`gallery gallery--${variant}`}>
      {items.map((it, i) => (
        <figure key={it.src} className="gallery-item">
          <button className="gallery-btn" onClick={() => onOpen(i)} aria-label={`Agrandir : ${it.caption}`}>
            <SafeImg src={sized(it.src, 500)} alt={it.caption} loading="lazy" decoding="async" />
            {it.year && <span className="year-badge year-badge--on-img">{it.year}</span>}
          </button>
          {(() => { const m = mediaInfo(it); return (
            <figcaption>
              <span>{m.caption}</span>
              {m.description && <span className="gallery-desc">{m.description}</span>}
              <small>{m.line}</small>
            </figcaption>
          ); })()}
        </figure>
      ))}
    </div>
  );
}

// Film d'archives : fiche technique et résumé au-dessus du lecteur intégré (lecteur officiel de l'hébergeur)
// Vidéo hébergée ailleurs (lecteur officiel Facebook…) : rien n'est chargé avant le clic (perfs, traceurs)
function EmbedVideo({ v }) {
  const [on, setOn] = useState(false);
  if (on) return <iframe className="video-embed" src={v.embed} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />;
  return (
    <button type="button" className="video-embed video-facade" style={v.poster ? { backgroundImage: `linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.35)), url(${v.poster})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined} onClick={() => setOn(true)} aria-label={`Lire la vidéo : ${v.title}`}>
      <span className="video-facade-play"><Icon name="play" size={22} /></span>
      <span className="video-facade-note">Lecteur {hostOf(v.embed)}, chargé au clic</span>
    </button>
  );
}

function FilmBlock({ film }) {
  return (
    <section id="sec-film" data-nav="film" className="section film">
      <div className="section-head"><h2>Film d'archives</h2></div>
      <div className="film-card">
        <div className="film-head">
          <span className="year-badge">{film.year}</span>
          <h3>« {film.title} »</h3>
        </div>
        <dl className="film-details">
          {film.details.map((d) => (
            <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>
          ))}
        </dl>
        {film.summary.map((t, i) => <p key={i} className="film-summary">{t}</p>)}
        <div className="film-player">
          <iframe
            src={film.embed}
            title={`${film.title} (${film.year})`}
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
        <a className="credit-link" href={film.page} target="_blank" rel="noreferrer">Voir le film sur Vimeo <Icon name="external" size={12} /></a>
      </div>
    </section>
  );
}

// Petite carte du lieu (non interactive) : un clic ouvre la grande carte
function MiniMap({ place, overview }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return undefined;
    let map, alive = true;
    // La carte (maplibre) n'est chargée et créée que lorsque l'encart approche de l'écran
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('maplibre-gl').then(({ default: maplibregl }) => {
        if (!alive || !ref.current) return;
        try {
          map = new maplibregl.Map({
            container: ref.current, style: MAP_STYLE,
            ...(overview ? { bounds: FINISTERE_BOUNDS, fitBoundsOptions: { padding: 14 } } : { center: place.coords, zoom: place.miniZoom || 10.4 }),
            interactive: true, dragRotate: false, pitchWithRotate: false, touchPitch: false, cooperativeGestures: false,
            minZoom: 6.5, maxZoom: 15, attributionControl: false, fadeDuration: 0,
          });
          map.touchZoomRotate.disableRotation();
          map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
          // Le reste de la Bretagne grisé, la limite du Finistère dessinée (comme sur la grande carte)
          map.on('load', () => {
            const first = map.getStyle().layers.find((l) => l.type === 'symbol')?.id;
            map.addSource('finistere', { type: 'geojson', data: FINISTERE_MASK, tolerance: 0.6 });
            map.addLayer({ id: 'hors-finistere', type: 'fill', source: 'finistere', filter: ['==', ['get', 'role'], 'voisins'], paint: { 'fill-color': '#111111', 'fill-opacity': 0.16 } }, first);
            map.addLayer({ id: 'finistere-limite', type: 'line', source: 'finistere', filter: ['==', ['get', 'role'], 'limite'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#7c3aed', 'line-width': 1.6, 'line-dasharray': [2, 2] } }, first);
          });
          const el = document.createElement('div');
          el.className = 'minimap-pin';
          new maplibregl.Marker({ element: el }).setLngLat(place.coords).addTo(map);
          el.removeAttribute('aria-label'); el.setAttribute('aria-hidden', 'true');
        } catch (err) { /* WebGL indisponible : la carte reste vide */ }
      });
    }, { rootMargin: '300px' });
    io.observe(ref.current);
    return () => { alive = false; io.disconnect(); map?.remove(); };
  }, [place, overview]);
  return (
    <div className={`minimap ${overview ? 'minimap--overview' : ''}`} aria-label={`Carte : ${place.shortTitle}`}>
      <div ref={ref} className="minimap-canvas" />
      <span className="minimap-label">{place.commune.split(' · ')[0]}</span>
    </div>
  );
}

// Logos des applis d'itinéraire (Google Maps et Plans : Wikimedia Commons ; Waze : Simple Icons),
// tous ramenés à un carré de 22 px
function RouteLogo({ id }) {
  const clip = `am-${useId().replace(/:/g, '')}`;
  if (id === 'google') return (
    <svg className="route-logo" viewBox="-20 0 132.3 132.3" aria-hidden="true">
      <path fill="#1a73e8" d="M60.2 2.2C55.8.8 51 0 46.1 0 32 0 19.3 6.4 10.8 16.5l21.8 18.3L60.2 2.2z" /><path fill="#ea4335" d="M10.8 16.5C4.1 24.5 0 34.9 0 46.1c0 8.7 1.7 15.7 4.6 22l28-33.3-21.8-18.3z" /><path fill="#4285f4" d="M46.2 28.5c9.8 0 17.7 7.9 17.7 17.7 0 4.3-1.6 8.3-4.2 11.4 0 0 13.9-16.6 27.5-32.7-5.6-10.8-15.3-19-27-22.7L32.6 34.8c3.3-3.8 8.1-6.3 13.6-6.3" /><path fill="#fbbc04" d="M46.2 63.8c-9.8 0-17.7-7.9-17.7-17.7 0-4.3 1.5-8.3 4.1-11.3l-28 33.3c4.8 10.6 12.8 19.2 21 29.9l34.1-40.5c-3.3 3.9-8.1 6.3-13.5 6.3" /><path fill="#34a853" d="M59.1 109.2c15.4-24.1 33.3-35 33.3-63 0-7.7-1.9-14.9-5.2-21.3L25.6 98c2.6 3.4 5.3 7.3 7.9 11.3 9.4 14.5 6.8 23.1 12.8 23.1s3.4-8.7 12.8-23.2" />
    </svg>
  );
  if (id === 'waze') return (
    <svg className="route-logo" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#33ccff" />
      <g transform="translate(2.2 2.4) scale(.82)">
        <circle cx="13.2" cy="10.9" r="9.2" fill="#fff" />
        <path fill="#0b1b2b" d="M13.218 0C9.915 0 6.835 1.49 4.723 4.148c-1.515 1.913-2.31 4.272-2.31 6.706v1.739c0 .894-.62 1.738-1.862 1.813c-.298.025-.547.224-.547.522c-.05.82.82 2.31 2.012 3.502c.82.844 1.788 1.515 2.832 2.036a3 3 0 0 0 2.955 3.528a2.966 2.966 0 0 0 2.931-2.385h2.509c.323 1.689 2.086 2.856 3.974 2.21c1.64-.546 2.36-2.409 1.763-3.924a13 13 0 0 0 1.838-1.465a10.73 10.73 0 0 0 3.18-7.65c0-2.882-1.118-5.589-3.155-7.625A10.9 10.9 0 0 0 13.218 0m0 1.217c2.558 0 4.967.994 6.78 2.807a9.53 9.53 0 0 1 2.807 6.78A9.53 9.53 0 0 1 20 17.585a9.650 9.650 0 0 1-6.78 2.807h-2.46a3.01 3.01 0 0 0-2.93-2.41a3.030 3.030 0 0 0-2.534 1.367v.024a9 9 0 0 1-2.41-1.788c-.844-.844-1.316-1.614-1.515-2.11a2.860 2.860 0 0 0 1.441-.846a2.960 2.960 0 0 0 .795-2.036v-1.789c0-2.11.696-4.197 2.012-5.861c1.863-2.385 4.62-3.726 7.6-3.726zm-2.41 5.986a1.19 1.19 0 0 0-1.191 1.192a1.19 1.19 0 0 0 1.192 1.193A1.19 1.19 0 0 0 12 8.395a1.19 1.19 0 0 0-1.192-1.192m7.204 0a1.19 1.19 0 0 0-1.192 1.192a1.19 1.19 0 0 0 1.192 1.193a1.19 1.19 0 0 0 1.192-1.193a1.19 1.19 0 0 0-1.192-1.192m-7.377 4.769a.596.596 0 0 0-.546.845a4.81 4.81 0 0 0 4.346 2.757a4.770 4.770 0 0 0 4.347-2.757a.596.596 0 0 0-.547-.845h-.025a.56.56 0 0 0-.521.348a3.59 3.59 0 0 1-3.254 2.061a3.590 3.590 0 0 1-3.254-2.061a.64.64 0 0 0-.546-.348" />
      </g>
    </svg>
  );
  return (
    <svg className="route-logo" viewBox="0 0 512 512" aria-hidden="true">
      <clipPath id={clip}><circle cx="256" cy="256" r="256" /></clipPath>
      <circle cx="256" cy="256" r="256" fill="#fff" />
      <g clipPath={`url(#${clip})`}>
        <rect fill="#E4DDC9" x="0" y="0" width="170" height="512" /><rect fill="#76C63B" x="340" y="0" width="172" height="170" /><rect fill="#FBC6D1" x="340" y="342" width="172" height="170" />
        <circle cx="256" cy="256" r="128" fill="#007AFF" /><polygon fill="#FFF" points="256 171.5 203.5 341 256 282 308.5 341" />
      </g>
      <circle cx="256" cy="256" r="250" fill="none" stroke="#d6d3cc" strokeWidth="12" />
    </svg>
  );
}

// Itinéraire : Google Maps, Waze ou Plans (Apple)
function routeLinks(place) {
  const [lon, lat] = place.coords;
  return [
    { id: 'google', label: 'Google Maps', url: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}` },
    { id: 'waze', label: 'Waze', url: `https://waze.com/ul?ll=${lat},${lon}&navigate=yes` },
    { id: 'apple', label: 'Plans', url: `https://maps.apple.com/?daddr=${lat},${lon}` },
  ];
}

// Épingle pleine (même jeu d'icônes que les types de spots) : commune et adresse de la carte d'identité
function MarkerPin({ size = 18 }) {
  return (
    <svg className="marker-pin" width={Math.round(size * 70 / 86)} height={size} viewBox="0 0 70 86" fill="none" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M0 35C0 15.67 15.67 0 35 0C54.33 0 70 15.67 70 35C70 47.1298 63.2183 55.8658 56.2775 63.095C54.6027 64.8393 52.8752 66.5382 51.2055 68.1803L50.9887 68.3935C49.2363 70.1171 47.5509 71.7794 45.9634 73.4524C42.7719 76.8158 40.166 80.0304 38.4783 83.4058C37.8196 84.7233 36.473 85.5556 35 85.5556C33.527 85.5556 32.1804 84.7233 31.5217 83.4058C29.834 80.0304 27.2281 76.8158 24.0366 73.4524C22.449 71.7794 20.7637 70.1171 19.0113 68.3935L18.7942 68.18C17.1244 66.5379 15.3973 64.8393 13.7225 63.095C6.7817 55.8658 0 47.1298 0 35ZM46.6667 33.0556C46.6667 39.4989 41.4433 44.7222 35 44.7222C28.5567 44.7222 23.3333 39.4989 23.3333 33.0556C23.3333 26.6122 28.5567 21.3889 35 21.3889C41.4433 21.3889 46.6667 26.6122 46.6667 33.0556Z" />
    </svg>
  );
}

// Accessibilité : discrète (une ligne avec un pictogramme), le détail se déplie au clic.
// level : 'oui' (adapté), 'partiel', 'non' (non adapté ou non visitable)
const ACCESS_LABEL = { oui: 'Adapté aux personnes à mobilité réduite', partiel: 'Partiellement adapté', non: 'Non adapté aux personnes à mobilité réduite' };
function AccessIcon({ level }) {
  return (
    <svg className={`access-ico access-ico--${level}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="4" r="1.8" fill="currentColor" stroke="none" />
      <path d="M11 7.5v6h5l2.5 5.5" />
      <path d="M11 10h4" />
      <path d="M8.2 10.6a5.6 5.6 0 1 0 7.6 6.9" />
      {level === 'non' && <path d="M3.5 3.5l17 17" strokeWidth="2.2" />}
    </svg>
  );
}
function AccessRow({ access }) {
  return (
    <details className={`idc-access idc-access--${access.level}`}>
      <summary title={ACCESS_LABEL[access.level]}>
        <span className="idc-access-dt">Accessibilité</span>
        <span className="idc-access-dd">{access.label}<Icon name="chevron" size={13} stroke={2.2} /><span className="idc-ico"><AccessIcon level={access.level} /></span></span>
      </summary>
      <p>{access.text}</p>
    </details>
  );
}

function Address({ place }) {
  const a = ADDRESSES[place.id];
  if (!a) return null;
  return (
    <address className="place-address">
      {a.sea ? <Icon name="wave" size={16} /> : <MarkerPin size={18} />}
      <span><b>{a.line}</b>{a.commune && <>{a.cp} {a.commune}, Finistère</>}{!a.commune && <>Finistère</>}</span>
    </address>
  );
}

// Légendes & contes : récits transmis (tradition orale, chansons, croyances), séparés des faits historiques.
// Chaque récit : kind, title, paragraphs[], quote? { text, lang, translation }, teller, truth? (le fin mot), source { label, url }
// premium: true = prévu pour une future offre payante (aucun verrou pour l'instant)
function LegendCard({ legend, linkify }) {
  const [open, setOpen] = useState(false);
  const [first, ...rest] = legend.paragraphs;
  // Illustration (fichiers dans public/photos/legendes/, avec une version 720 px « -720 » pour le mobile)
  const base = import.meta.env.BASE_URL || '/';
  const img = legend.image && (() => {
    const src = /^https?:/.test(legend.image.src) ? legend.image.src : base + legend.image.src;
    const small = legend.image.small && (base + legend.image.small);
    return { src, srcSet: small ? `${small} 720w, ${src} 1536w` : undefined };
  })();
  return (
    <article className={`lg-card ${open ? 'is-open' : ''} ${img ? 'has-img' : ''}`} data-premium={legend.premium ? '1' : undefined}>
      {img && (
        <figure className="lg-fig">
          <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 640px) 100vw, 320px" alt={legend.image.alt || ''} loading="lazy" decoding="async" style={legend.image.position ? { objectPosition: legend.image.position } : undefined} />
          {legend.image.credit && <figcaption>{legend.image.credit}</figcaption>}
        </figure>
      )}
      <div className="lg-body">
      <span className="lg-kind"><Icon name="tLegende" size={13} />{legend.kind || 'Légende'}</span>
      <h3 className="lg-title">{legend.title}</h3>
      <p className="lg-para lg-para--first">{linkify(first)}</p>
      {open && rest.map((p, i) => <p key={i} className="lg-para">{linkify(p)}</p>)}
      {open && legend.quote && (
        <blockquote className="lg-quote">
          <p lang={legend.quote.lang || undefined}>« {legend.quote.text} »</p>
          {legend.quote.translation && <footer>{legend.quote.translation}</footer>}
        </blockquote>
      )}
      {open && legend.truth && (
        <aside className="lg-truth"><span className="lg-truth-ico"><Icon name="bulb" size={16} /></span><div><strong>Le fin mot</strong><p>{linkify(legend.truth)}</p></div></aside>
      )}
      {open && (
        <p className="lg-teller">
          {legend.teller}
          {legend.source && <>{legend.teller ? ' · ' : ''}<a href={legend.source.url} target="_blank" rel="noopener noreferrer">{legend.source.label}<Icon name="external" size={12} /></a></>}
        </p>
      )}
      {(rest.length > 0 || legend.quote || legend.truth || legend.teller) && (
        <button className="lg-more" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? 'Refermer le récit' : 'Lire la légende'}
          <Icon name="chevron" size={14} style={{ transform: open ? 'rotate(-90deg)' : 'rotate(90deg)' }} />
        </button>
      )}
      </div>
    </article>
  );
}
function Legends({ items, linkify }) {
  if (!items?.length) return null;
  return (
    <section id="sec-legendes" data-nav="legendes" className="section legends" data-chap="Légendes & contes">
      <div className="section-head"><h2>Légendes & contes</h2></div>
      <p className="lg-intro">Ce que l'on raconte ici depuis des générations : des récits transmis de bouche à oreille, recueillis par les érudits du Cap Sizun. Pas de l'histoire prouvée, mais l'âme du lieu.</p>
      <div className="lg-list">{items.map((l) => <LegendCard key={l.title} legend={l} linkify={linkify} />)}</div>
    </section>
  );
}

function FunFact({ fact, className = '', linkify = (t) => t }) {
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

// Carte d'identité d'un phare : mêmes rubriques pour tous
const LH_ROWS = [
  ['built', 'Construction', 'hourglass'], ['lit', 'Mise en service', 'calendar'], ['height', 'Hauteur de la tour', 'ruler'], ['elevation', 'Hauteur du feu', 'wave'],
  ['range', 'Portée', 'beam'], ['light', 'Feu', 'lighthouse'], ['keepers', 'Gardiens', 'users'], ['visit', 'Visite', 'hike'], ['visitors', 'Fréquentation', 'users'], ['protection', 'Protection', 'medal'],
];
const LIGHT_COLORS = { blanc: '#ffffff', blancs: '#ffffff', rouge: '#ef4444', rouges: '#ef4444', vert: '#22c55e', verts: '#22c55e' };
function lightDots(t) {
  const seen = [];
  (String(t).toLowerCase().match(/blancs?|rouges?|verts?/g) || []).forEach((c) => { const v = LIGHT_COLORS[c]; if (!seen.includes(v)) seen.push(v); });
  return seen;
}
function LighthouseSheet({ place }) {
  const lh = place.lighthouse;
  const rows = LH_ROWS.filter(([k]) => lh[k] && lh[k] !== 'Non renseignée' && !['height', 'elevation', 'range'].includes(k));
  const num = (k, re) => String(lh[k] || '').match(re)?.[0];
  const big = [
    ['Hauteur de la tour', num('height', /^[\d,]+/), 'm'],
    ['Feu au-dessus de la mer', num('elevation', /^[\d,]+/), 'm'],
    ['Portée', num('range', /^[\d,]+/), 'milles'],
  ].filter(([, v]) => v);
  const dots = lightDots(lh.light);
  const art = lh.plan || (place.hero?.src ? { src: place.hero.src, credit: place.hero.credit, photo: true } : null);
  return (
    <section id="sec-identite" data-nav="identite" className="section">
      <div className="section-head"><h2>Carte d'identité</h2></div>
      <div className={`lh-id ${art?.photo ? 'lh-id--photo' : ''}`}>
        {art && (
          <figure className="lh-id-art" style={{ '--art': `url("${/^(https?:|\/)/.test(art.src) ? art.src : BASE + art.src}")` }}>
            <img src={/^(https?:|\/)/.test(art.src) ? art.src : BASE + art.src} alt={art.caption || `Phare ${place.shortTitle}`} loading="lazy" />
            <figcaption>{art.caption ? `${art.caption} · ` : ''}{art.credit}</figcaption>
          </figure>
        )}
        <div className="lh-id-body">
          <span className="lh-id-kicker">Phare · Finistère</span>
          <strong className="lh-id-name">{place.shortTitle}</strong>
          {dots.length > 0 && (
            <span className="lh-id-light">{dots.map((c) => <i key={c} style={{ background: c }} />)}{lh.light}</span>
          )}
          {big.length > 0 && (
            <dl className="lh-id-big">
              {big.map(([l, v, u]) => <div key={l}><dd>{v}<small>{u}</small></dd><dt>{l}</dt></div>)}
            </dl>
          )}
          <dl className="lh-id-rows">
            {rows.filter(([k]) => k !== 'light').map(([k, label]) => (
              <div key={k}><dt>{label}</dt><dd>{lh[k]}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function SectionFigure({ img, onOpen }) {
  return (
    <figure className="sec-figure">
      <button onClick={onOpen} aria-label={`Agrandir : ${img.caption}`}><img src={sized(img.src, 960)} alt={img.caption} loading="lazy" decoding="async" /></button>
      <figcaption>{img.caption} <small>{img.credit}</small></figcaption>
    </figure>
  );
}

// Anecdote qui reprend le « Le saviez-vous ? » : on ne la répète pas
const words = (t) => new Set(String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]{4,}/g) || []);
function dupOfFun(place, a) {
  if (!place.funFact) return false;
  if (a.title === place.funFact.title) return true;
  const f = words(place.funFact.title + ' ' + place.funFact.text), w = words(a.title + ' ' + a.text);
  let n = 0; f.forEach((x) => { if (w.has(x)) n += 1; });
  return f.size && n / f.size > 0.45;
}

// Année numérique d'un repère (« 1907 », « v. 1680 », « −465 000 »…), null pour « Néolithique », « XVe s. »
const yearNum = (y) => { const m = String(y).replace(/\s/g, '').match(/^(?:v\.)?([−-]?\d+)/); return m ? Number(m[1].replace('−', '-')) : null; };
const fmtInt = (n) => n.toLocaleString('fr-FR').replace(/ /g, ' ');
// « il y a 118 ans », « il y a 465 000 ans » ; pour les siècles et périodes : null
function agoLabel(y) {
  const n = yearNum(y);
  if (n == null) return null;
  const d = new Date().getFullYear() - n;
  if (d <= 0) return 'cette année';
  // très ancien ou daté « vers » : ordre de grandeur seulement
  if (d >= 10000) return `il y a environ ${fmtInt(Math.round(d / 1000) * 1000)} ans`;
  if (/^v\./.test(String(y).trim())) return `il y a environ ${fmtInt(Math.round(d / 10) * 10)} ans`;
  return d === 1 ? 'il y a 1 an' : `il y a ${fmtInt(d)} ans`;
}

// Type d'événement d'un repère (icône sur l'axe + libellé coloré dans la carte), d'après son texte
const EVENT_KINDS = [
  [/naufrage|coule|sombr|morts\b|victimes/, 'Naufrage', { icon: 'warnSolid' }],
  [/allemand|guerre|de gaulle|résistance|libération|anglais|siège|pris[e]? par|pillé|ligue|reprend/, 'Guerre', { icon: 'flagSolid' }],
  [/tempête|vague|foudre|incendie|submerge|arrache|abat/, 'Tempête', { type: 'nature' }],
  [/gardien|relève|automatis|exorcis|séjour/, 'Gardiens', { icon: 'usersSolid' }],
  [/allumage|allumé|feu\b|lanterne|optique|brûleur|radiophare|électrifi|lampe/, 'Le feu', { type: 'phare' }],
  [/chantier|construction|travaux|maçonnerie|pierres|bâti|achèvement|décret|décide|retenu|môle|remparts|moulin/, 'Chantier', { icon: 'bricksSolid' }],
  [/classé|classement|monument|label|grand site|inscri|préféré/, 'Patrimoine', { icon: 'medalSolid' }],
  [/film|tournage|photo|roman|peintre|gauguin|artiste|musée|festival|écrivain|décrit|évoque|publie|timbre|série/, 'Culture', { icon: 'filmSolid' }],
  [/sardine|conserverie|pêche|port\b|viviers|bateaux|sauvetage|canot/, 'La mer', { type: 'port' }],
  [/chapelle|église|saint|abbaye|moines|prieuré|croix|ermite|oracle/, 'Sacré', { type: 'histoire' }],
  [/feu maîtrisé|combustion|foyer|dolmen|néolithique|fossé|tectonique|murs de granit/, 'Préhistoire', { type: 'prehistoire' }],
];
function eventKind(t) {
  const l = t.toLowerCase();
  const k = EVENT_KINDS.find(([rx]) => rx.test(l));
  return k ? { label: k[1], ...k[2] } : { label: 'Histoire', type: 'hermine' };
}
const KindIcon = ({ kind, size = 12 }) => (kind.type ? <TypeIcon name={kind.type} size={size} /> : <Icon name={kind.icon} size={size} stroke={2} />);
// Phrases de la fiche qui parlent d'un repère (même année), pour le bouton « En savoir plus »
function yearContext(item, texts) {
  const y = String(item.year).replace(/^v\.\s*/, '').trim();
  if (!/^\d{3,4}$/.test(y)) return [];
  const rx = new RegExp(`(^|[^\\d])${y}([^\\d]|$)`);
  const out = [];
  texts.forEach((t) => (t.match(/[^.!?]+[.!?»]*/g) || []).forEach((sen) => {
    const x = sen.trim();
    if (x.length > 30 && rx.test(x) && !out.includes(x) && x !== item.text) out.push(x);
  }));
  return out.slice(0, 2);
}

// Repères : frise interactive. Un axe avec toutes les dates ; sous l'axe, une carte qui glisse jusqu'au
// repère choisi (survol sur ordinateur, toucher ou flèches partout), avec une flèche qui pointe le point.
function Timeline({ items, linkify = (t) => t, texts = [], onMore }) {
  const [info, setInfo] = useState(false);
  const [cur, setCur] = useState(0);
  const [pos, setPos] = useState({ left: 0, notch: 0 });
  const box = useRef(null);
  const card = useRef(null);
  const n = items.length;
  const t = items[cur];
  const x = (i) => (n > 1 ? (i / (n - 1)) * 100 : 50);
  // place la carte sous le point actif, sans sortir du cadre
  useLayoutEffect(() => {
    const place = () => {
      // repères calculés dans la zone des cartes (intérieur du bloc) ; l'axe a sa propre marge de chaque côté
      const rail = card.current?.parentElement, axis = box.current?.querySelector('.tlx-axis');
      const W = rail?.clientWidth || 0, w = card.current?.offsetWidth || 0;
      const axisPad = axis ? parseFloat(getComputedStyle(axis).marginLeft) || 0 : 14;
      const dot = axisPad + (x(cur) / 100) * (W - axisPad * 2);
      const left = Math.max(0, Math.min(W - w, dot - w / 2));
      setPos({ left, notch: Math.max(18, Math.min(w - 18, dot - left)) });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [cur, n]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (d) => { setInfo(false); setCur((c) => Math.max(0, Math.min(n - 1, c + d))); };
  const ctx = useMemo(() => items.map((it) => yearContext(it, texts)), [items, texts]);
  return (
    <section id="sec-reperes" data-nav="reperes" className="section tlx" data-chap="Dates clés">
      <div className="section-head"><h2>Dates clés</h2></div>
      <div className="tlx-box" ref={box} onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
        <div className={`tlx-axis ${n > 8 ? 'is-dense' : ''}`}>
          <span className="tlx-line" aria-hidden="true"><span className="tlx-fill" style={{ width: `${x(cur)}%` }} /></span>
          <ol className="tlx-stops">
            {items.map((it, i) => (
              <li key={it.year + it.text} style={{ left: `${x(i)}%` }} className={`${i === cur ? 'is-on' : ''} ${i < cur ? 'is-past' : ''} ${i === 0 ? 'is-first' : ''} ${i === n - 1 ? 'is-last' : ''}`}>
                <button onMouseEnter={() => { if (i !== cur) { setInfo(false); setCur(i); } }} onFocus={() => setCur(i)} onClick={() => setCur(i)} aria-label={`${it.year} : ${it.text}`} aria-current={i === cur}>
                  <span className="tlx-year">{it.year}</span>
                  <span className="tlx-dot" aria-hidden="true"><KindIcon kind={eventKind(it.text)} size={13} /></span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="tlx-rail">
          {items.map((it, i) => {
            const on = i === cur;
            const kind = eventKind(it.text);
            const agoI = agoLabel(it.year);
            return (
              <div key={it.year + it.text} className={`tlx-card ${on ? 'is-on' : ''}`} ref={on ? card : undefined} aria-hidden={!on}
                style={{ transform: `translateX(${pos.left}px)`, '--notch': `${pos.notch}px` }} aria-live={on ? 'polite' : undefined}>
                <div className="tlx-top">
                  <span className="tlx-kind"><KindIcon kind={kind} size={13} /> {kind.label}</span>
                  {agoI && <span className="tlx-ago">{agoI}</span>}
                </div>
                <span className="tlx-card-year">{it.year}</span>
                <p>{linkify(it.text)}</p>
                {ctx[i].length > 0 && (
                  <div className={`tlx-more ${on && info ? 'is-open' : ''}`}>
                    <button className="tlx-info" onClick={() => setInfo((v) => !v)} aria-expanded={on && info} tabIndex={on ? 0 : -1}>
                      <Icon name="info" size={14} stroke={2} /> {on && info ? 'Masquer' : 'En savoir plus'}
                    </button>
                    {on && info && (
                      <div className="tlx-pop" role="note">
                        <span className="tlx-pop-k">Dans la fiche</span>
                        {ctx[i].map((x) => <p key={x}>{linkify(x)}</p>)}
                        {onMore && <button className="uniq-link" onClick={() => onMore(it)}>Lire le passage<Icon name="chevron" size={12} stroke={2.6} /></button>}
                      </div>
                    )}
                  </div>
                )}
                <div className="tlx-foot">
                  <span className="tlx-nav">
                    <button onClick={() => go(-1)} disabled={cur === 0} tabIndex={on ? 0 : -1} aria-label="Repère précédent"><Icon name="chevron" size={14} stroke={2.6} style={{ transform: 'rotate(180deg)' }} /></button>
                    <button onClick={() => go(1)} disabled={cur === n - 1} tabIndex={on ? 0 : -1} aria-label="Repère suivant"><Icon name="chevron" size={14} stroke={2.6} /></button>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Anecdotes en cartes qui défilent (mobile d'abord : balayage, flèches sur desktop)
function AnecdoteSlider({ section, place, currentId, onListen, linkify = (t) => t }) {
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

// Records : médailles compactes (colonne de droite sur desktop)
function Records({ place, goTo, compact }) {
  return (
    <ul className={`records ${compact ? 'records--compact' : ''} ${place.records.length === 1 ? 'records--one' : ''}`} aria-label="Médailles">
      {place.records.map((r) => (
        <li key={r.title} className={`record record--${r.medal}`}>
          <span className="record-medal"><Icon name="medal" size={compact ? 16 : 20} stroke={1.8} /></span>
          <div className="record-body">
            {r.scope && r.scope !== 'France' && <span className="record-scope">{r.scope}</span>}
            <strong>{r.title}</strong>
            <span className="record-text">{r.text}</span>
          </div>
          {r.more && <button className="record-more" onClick={() => goTo('records')}>En savoir plus <Icon name="chevron" size={13} /></button>}
        </li>
      ))}
    </ul>
  );
}


// ======================================================================
// Gabarit commun à toutes les fiches (ordre éditorial) :
// boutons · titre · accroche · « Hors norme » (records) · L'essentiel + chiffres clés ·
// repères + anecdotes · récit · pour aller plus loin (replié) · le saviez-vous ·
// ressources (repliées) · infos pratiques · sources.
// Types de contenu d'une fiche (src/data/places/*.js) :
//   teaser, records[], facts[], sections[] (paragraphs | anecdotes ; fold: true = replié),
//   timeline[], funFact, archives[], photos[], videos[], film, practical[], sources[].
// ======================================================================

// Pied de fiche : logo GuideMe discret et part des informations absentes de Wikipédia
// (calculée au build par scripts/build-places-index.mjs, même méthode que le Studio)
// Logo gris du pied de fiche (fourni par l'équipe, déjà en gris)
const LOGO_GRIS = logoGrisRaw.replace('width="861" height="162"', 'width="110" height="21" aria-hidden="true" focusable="false"');
const LOGO_MONO = logoRaw.replace(/<svg[^>]*>/, (t) => t.replace(/width="\d+" height="\d+"/, 'width="120" height="23"').replace('<svg', '<svg aria-hidden="true" focusable="false"')).replace(/fill="(?!none)[^"]*"/g, 'fill="currentColor"').replace(/stroke="(?!none)[^"]*"/g, 'stroke="currentColor"').replace(/opacity="[^"]*"/g, '');
function GuideCredit({ id }) {
  const e = ENRICH[id];
  return (
    <footer className="guide-credit">
      <span className="guide-credit-logo" dangerouslySetInnerHTML={{ __html: LOGO_GRIS }} />
      {e && <p>{e.part} % des informations de cette page ne figurent pas sur Wikipédia</p>}
    </footer>
  );
}

// Mobile : l'essentiel de la carte d'identité en haut de fiche (pays, commune, type, distinctions en clair,
// sans info-bulle) ; la carte d'identité complète reste plus bas
function IdStrip({ place }) {
  const region = regionOf(place.id);
  const type = TAGS.find((t) => t.id === primaryTagOf(place));
  const prots = protectionsOf(place).filter((x) => PROT_TYPES[x.type]);
  return (
    <ul className="idstrip" aria-label="En bref">
      {region && <li><span className="idstrip-flag"><TerritoryFlag region={region} /></span>{region.label}</li>}
      <li><MarkerPin size={14} />{place.commune.split(' · ')[0]}</li>
      {type && <li><TypeIcon name={type.type} size={15} />{type.label}</li>}
      {prots.map((x) => <li key={x.type + (x.detail || '')} className="idstrip-prot"><ProtLogo type={x.type} />{PROT_TYPES[x.type].label}</li>)}
    </ul>
  );
}

// Carte d'identité : une ligne par info (libellé à gauche, valeur à droite), labels, puis carte carrée,
// adresse et itinéraire dans le même bloc
function IdentityCard({ place, onRoute }) {
  const region = regionOf(place.id);
  const gp = grandPaysOf(region);
  const type = TAGS.find((t) => t.id === primaryTagOf(place));
  const prots = protectionsOf(place).filter((x) => PROT_TYPES[x.type]);
  const commune = place.commune.split(' · ')[0];
  const addr = ADDRESSES[place.id];
  return (
    <div className="aside-card idc">
      <dl className="idc-rows">
        {/* en-tête : nom du site à gauche, drapeau du pays (plus grand) à droite */}
        <div className="idc-head">
          <dt className="idc-name">{place.shortTitle}</dt>
          {region && (
            <dd className="idc-head-flag"><span className="idc-hover idc-bigflag" tabIndex={0} role="img" aria-label={`${region.label}${gp ? `, famille ${gp.label}` : ''}`}>
              <TerritoryFlag region={region} />
              <span className="pop" role="tooltip">
                <span className="pop-row">
                  <span className="pop-flag"><TerritoryFlag region={region} /></span>
                  <span><b>{region.label}</b>{gp && <small>Famille {gp.label}</small>}</span>
                </span>
              </span>
            </span></dd>
          )}
        </div>
        <div><dt>Commune</dt><dd>{commune}{addr?.cp ? <span className="idc-cp"> </span> : null}</dd></div>
        {type && <div><dt>Type</dt><dd>{type.label}<span className="idc-ico"><TypeIcon name={type.type} size={18} /></span></dd></div>}
        {prots.length > 0 && (
          <div><dt>{prots.length > 1 ? 'Distinctions' : 'Distinction'}</dt><dd className="idc-labels">
            {/* une seule distinction : son nom (sans « classé / inscrit ») sur une ligne à côté du logo */}
            {prots.length === 1 && <span className={`idc-prot-name ${PROT_TYPES[prots[0].type].label.length > 22 ? 'is-long' : ''}`}>{PROT_TYPES[prots[0].type].label}</span>}
            {prots.map((x) => (
              <span key={x.type + (x.detail || '')} className="idc-label idc-hover" tabIndex={0} role="img" aria-label={tipOf(x)}>
                <ProtLogo type={x.type} />
                <ProtTip x={x} />
              </span>
            ))}
          </dd></div>
        )}
      </dl>
      <div className="idc-map"><MiniMap place={place} overview /></div>
      {place.access && <AccessRow access={place.access} />}
      <Address place={place} />
      <RouteMenu place={place} />
    </div>
  );
}

// Fenêtre « Itinéraire » : applis + infos pratiques
// Itinéraire : le choix de l'application s'ouvre juste sous le bouton (Escape ou clic ailleurs pour fermer)
function RouteMenu({ place }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const out = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } };
    document.addEventListener('pointerdown', out);
    window.addEventListener('keydown', esc, true);
    return () => { document.removeEventListener('pointerdown', out); window.removeEventListener('keydown', esc, true); };
  }, [open]);
  return (
    <div className="go-wrap" ref={box}>
      <button className={`go-btn ${open ? 'is-open' : ''}`} onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu"><Icon name="route" size={18} /> Itinéraire</button>
      {open && (
        <div className="go-pop" role="menu" aria-label="Choisir une application">
          {routeLinks(place).map((r) => (
            <a key={r.id} role="menuitem" className="go-app" href={r.url} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
              <RouteLogo id={r.id} /><span>{r.label}</span><Icon name="external" size={13} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function RouteModal({ place, onClose }) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, [onClose]);
  return createPortal(
    <div className="go-modal" role="dialog" aria-modal="true" aria-label="Itinéraire">
      <div className="go-modal-bg" onClick={onClose} />
      <div className="go-modal-box">
        <button className="go-modal-x" onClick={onClose} aria-label="Fermer"><Icon name="close" size={18} /></button>
        <h3>Aller à {place.shortTitle}</h3>
        <p className="go-modal-sub">Avec quelle application ?</p>
        <div className="go-apps">
          {routeLinks(place).map((r) => (
            <a key={r.id} className="go-app" href={r.url} target="_blank" rel="noreferrer" onClick={onClose}>
              <RouteLogo id={r.id} /><span>{r.label}</span><Icon name="external" size={13} />
            </a>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}

// Paragraphes d'une partie du récit : les deux premiers visibles, la suite derrière « Lire la suite »
function Paras({ s, currentId, linkify }) {
  const [open, setOpen] = useState(false);
  const N = 2;
  const hidden = s.paragraphs.length - N;
  const reading = s.paragraphs.findIndex((_, i) => currentId === `${s.id}-${i}`);
  const show = open || hidden <= 1 || reading >= N;
  const list = show ? s.paragraphs : s.paragraphs.slice(0, N);
  return (
    <>
      {list.map((p, i) => (
        <p key={i} data-block={`${s.id}-${i}`} className={`para ${currentId === `${s.id}-${i}` ? 'is-reading' : ''}`}>{linkify(p)}</p>
      ))}
      {!show && <button className="more-btn" onClick={() => setOpen(true)}>Lire la suite <Icon name="chevron" size={14} style={{ transform: 'rotate(90deg)' }} /></button>}
    </>
  );
}

// En images : onglets Archives / Photos / Vidéos, ouverts dès le départ, galerie en 2 colonnes
function MediaTabs({ place, onOpen }) {
  // Tout ce que montre la fiche se retrouve ici : couverture, photos des parties du récit, archives,
  // plan du phare, film et vidéos (sans doublon)
  const uniq = (l) => l.filter((x, i) => x && x.src && l.findIndex((y) => y && y.src === x.src) === i);
  const plan = place.lighthouse?.plan;
  const archives = uniq([...(place.archives || []), ...(plan ? [{ ...plan, src: /^(https?:|\/)/.test(plan.src) ? plan.src : `${import.meta.env.BASE_URL}${plan.src}` }] : [])]);
  const photos = uniq([...(place.hero ? [{ src: place.hero.src, caption: place.hero.alt, credit: place.hero.credit, page: place.hero.page }] : []), ...(place.photos || [])])
    .filter((x) => !archives.some((a) => a.src === x.src));
  const videos = [...(place.film ? [{ title: `« ${place.film.title} » (${place.film.year})`, caption: place.film.details?.map((d) => `${d.label} : ${d.value}`).join(' · ') || '', embed: place.film.embed, page: place.film.page, credit: 'Voir le film sur Vimeo' }] : []), ...(place.videos || [])];
  const tabs = [
    ...(archives.length ? [{ id: 'archives', label: 'Archives', items: archives }] : []),
    ...(photos.length ? [{ id: 'photos', label: 'Photos', items: photos }] : []),
  ];
  const [tab, setTab] = useState(tabs[0]?.id);
  const [all, setAll] = useState(false);
  const cur = tabs.find((t) => t.id === tab) || tabs[0];
  if (!cur && !videos.length) return null;
  const N = 4;
  const list = cur ? (all ? cur.items : cur.items.slice(0, N)) : [];
  return (
    <section id="sec-images" data-nav="images" className="section media" data-chap="En images">
      <div className="section-head"><h2>En images</h2></div>
      {/* vidéos : toujours visibles, jamais rangées derrière un onglet */}
      {videos.length > 0 && (
        <div className="videos media-grid media-videos">
          {videos.map((v) => (
            <figure key={v.title} className={`video${v.vertical ? ' video--vertical' : ''}`}>
              {v.embed ? <EmbedVideo v={v} /> : <video controls preload="none" poster={v.poster} playsInline>{v.sources.map((x) => <source key={x.src} src={x.src} type={x.type} />)}</video>}
              <figcaption><strong>{v.title}</strong>{v.caption && <span>{v.caption}</span>}
                {v.embed && v.credit && !/^Voir /.test(v.credit) && <small className="video-credit">{v.credit}</small>}
                {v.page && <a href={v.page} target="_blank" rel="noreferrer" className="credit-link">{v.embed ? (/^Voir /.test(v.credit || '') ? v.credit : `Voir sur ${hostOf(v.embed)}`) : v.credit} <Icon name="external" size={12} /></a>}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {cur && tabs.length > 1 && (
        <div className="media-tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={t.id === cur.id} className={t.id === cur.id ? 'is-on' : ''} onClick={() => { setTab(t.id); setAll(false); }}>
              {t.label} <em>{t.items.length}</em>
            </button>
          ))}
        </div>
      )}
      {cur?.id === 'archives' && <p className="section-sub">{place.archivesIntro || 'Peintures, gravures et cartes postales anciennes, du domaine public.'}</p>}
      {cur && <div className="media-grid"><Gallery items={list} variant={cur.id === 'archives' ? 'archive' : 'photo'} onOpen={(i) => onOpen(cur.items, i)} /></div>}
      {cur && cur.items.length > N && <button className="more-btn" onClick={() => setAll((v) => !v)}>{all ? 'Voir moins' : `Voir les ${cur.items.length} ${cur.label.toLowerCase()}`} <Icon name="chevron" size={14} style={{ transform: all ? 'rotate(-90deg)' : 'rotate(90deg)' }} /></button>}
    </section>
  );
}

// À voir autour : les fiches les plus proches (maillage interne)
function Nearby({ place }) {
  const list = useMemo(() => nearbyPlaces(place, 4), [place]);
  if (!list.length) return null;
  return (
    <section id="sec-autour" className="section nearby">
      <div className="section-head"><h2>À voir autour</h2></div>
      <ul className="nearby-list">
        {list.map(({ place: p, km }) => (
          <li key={p.id}>
            <a href={`${BASE}lieu/${p.id}/`} onClick={(e) => go(e, p.id)}>
              <span className="nearby-img">{p.hero?.src && <SafeImg src={sized(p.hero.src, 500)} alt="" loading="lazy" decoding="async" />}</span>
              <span className="nearby-txt"><b>{p.shortTitle}</b><small>{km < 1 ? 'à moins d\'1 km' : `à ${Math.round(km)} km`} · {p.commune.split(' · ')[0]}</small></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Bloc replié (« Pour aller plus loin », ressources, sources)
function Fold({ id, title, count, icon, children, className = '', open }) {
  return (
    <details id={id ? `sec-${id}` : undefined} className={`fold ${className}`} open={open}>
      <summary>
        {icon && <span className="fold-ico"><Icon name={icon} size={16} /></span>}
        <span className="fold-title">{title}</span>
        {count != null && <em className="fold-count">{count}</em>}
        <span className="fold-arrow" aria-hidden="true"><Icon name="chevron" size={16} /></span>
      </summary>
      <div className="fold-body">{children}</div>
    </details>
  );
}

const isWide = () => typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches;

export default function Guide({ place: lite, onClose, variant = 'panel' }) {
  // L'accueil ne connaît qu'un résumé du lieu : la fiche prend le contenu complet (places.js)
  const place = getFullPlace(lite.id) || lite;
  const anecdoteSections = place.sections.filter((s) => s.anecdotes && !s.paragraphs);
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
  const [routeOpen, setRouteOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const storyBlocks = useMemo(() => new Set([...(essentiel?.paragraphs.slice(leadCount).map((_, i) => `${essentiel.id}-${i + leadCount}`) || []), ...[...bodyParts, ...foldParts].flatMap((x) => x.paragraphs.map((_, i) => `${x.id}-${i}`))]), [place]); // eslint-disable-line react-hooks/exhaustive-deps
  const storyHasMore = storyBlocks.size > 0 || place.records?.some((r) => r.more) || !!place.film;
  const isPage = variant === 'page';
  const [visitedIds, toggleVisited] = useVisited();
  const isVisited = visitedIds.includes(place.id);
  const [favIds, toggleFav] = useFavorites();
  const isFav = favIds.includes(place.id);
  // En-tête : photo principale + autres photos (actuelles, puis archives)
  const pool = useMemo(() => [
    ...(place.hero ? [{ src: place.hero.src, caption: place.hero.alt, credit: place.hero.credit }] : []),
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
  const ratioOf = (m, i) => {
    const r = ratios ? ratios[m.src] : null;
    if (i === 0 || !r) return mainRatio;
    return r < 1 ? r : Math.min(r, Math.max(mainRatio, 1));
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
  useEffect(() => { stripRef.current?.scrollTo({ left: 0 }); requestAnimationFrame(updateStrip); }, [place.id]); // eslint-disable-line react-hooks/exhaustive-deps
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
    ...(essentiel ? [{ id: essentiel.id, label: 'Le récit' }] : []),
    ...(place.timeline?.length ? [{ id: 'reperes', label: 'Dates clés' }] : []),
    ...anecdoteSections.map((x) => ({ id: x.id, label: 'Le savais-tu ?' })),
    ...(place.legends?.length ? [{ id: 'legendes', label: 'Légendes' }] : []),
    ...(hasMedia ? [{ id: 'images', label: 'En images' }] : []),
    { id: 'pratique', label: 'Y aller' },
    ...(place.lighthouse ? [{ id: 'identite', label: "Carte d'identité" }] : []),
  ];

  // Échap ferme la fiche (desktop)
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !lightbox && onClose) onClose(); };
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
      let target = r.more ? [...root.querySelectorAll('[data-record]')].find((x) => x.dataset.record === r.title) : null;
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
    <article className={`guide guide--${variant}`} aria-label={place.title}>
      <div className={`guide-bar ${compact ? 'is-compact' : ''}`}>
        {isPage ? (
          <span className="guide-brand"><Brand /></span>
        ) : (
          <button className="icon-btn guide-back" onClick={onClose} aria-label="Retour à la carte"><Icon name="back" /></button>
        )}
        <span className="guide-bar-title">{place.shortTitle}</span>
        <nav className="guide-nav" aria-label="Sections">
          {nav.map((n) => (
            <button key={n.id} className={`nav-chip ${activeNav === n.id ? 'is-active' : ''} ${n.mobileOnly ? 'mobile-only' : ''}`} onClick={() => goTo(n.id)}>{n.label}</button>
          ))}
        </nav>
        <div className="bar-actions" aria-label="Mes drapeaux">
          <button role="checkbox" aria-checked={isVisited} className={`action-btn visit-btn ${isVisited ? 'is-checked' : ''}`} onClick={() => toggleVisited(place.id)}>
            <span className="visit-box">{isVisited && <svg className="draw-check" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" /></svg>}</span>
            {isVisited ? 'Visitée' : 'Déjà visité'}
          </button>
          {!isVisited && <button className={`action-btn fav-btn has-pop ${isFav ? 'is-on' : ''}`} onClick={() => toggleFav(place.id)} aria-pressed={isFav} aria-label={isFav ? 'Retirer de ma to-do list' : 'Ajouter à ma to-do list'}>
            <Icon name="star" size={20} stroke={2} />
            <span className="pop pop--btn" role="tooltip" aria-hidden="true"><b>{isFav ? 'Dans ma to-do list' : 'Ajouter à ma to-do list'}</b>{isFav && <small>Cliquer pour retirer</small>}</span>
          </button>}
        </div>
        <button className="icon-btn icon-btn--share" onClick={share} aria-label="Partager"><Icon name="share" size={20} stroke={2} /></button>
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
        <header className="hero-strip" ref={heroRef}>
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
              <button className={stripEnds.start ? 'is-off' : ''} onClick={() => slide(-1)} disabled={stripEnds.start} aria-label="Photo précédente"><Icon name="chevron" size={14} stroke={2.6} style={{ transform: 'rotate(180deg)' }} /></button>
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
                {isVisited ? 'Visitée' : 'Déjà visité'}
              </button>
              {!isVisited && <button className={`action-btn fav-btn has-pop ${isFav ? 'is-on' : ''}`} onClick={() => toggleFav(place.id)} aria-pressed={isFav} aria-label={isFav ? 'Retirer de ma to-do list' : 'Ajouter à ma to-do list'}>
                <Icon name="star" size={18} stroke={2} />
                <span className="pop pop--btn" role="tooltip" aria-hidden="true"><b>{isFav ? 'Dans ma to-do list' : 'Ajouter à ma to-do list'}</b>{isFav && <small>Cliquer pour retirer</small>}</span>
              </button>}
              <button className="action-btn share-btn has-pop" onClick={share} aria-label="Partager">
                <Icon name="share" size={20} stroke={2} />
                <span className="pop pop--btn" role="tooltip" aria-hidden="true"><b>Partager</b></span>
              </button>
            </div>
          </div>
          <IdStrip place={place} />
          <h1>{place.title}</h1>
          <p className="guide-teaser">{place.teaser}</p>
          {/* 2. Hors norme : les records du lieu */}
          {place.records?.length > 0 && (
            <section className="uniq" aria-label="Ses médailles">
              <ul className={`uniq-list ${place.records.length >= 2 ? 'is-stack' : ''} ${place.records.length >= 3 ? 'is-compact' : ''}`}>
                {place.records.map((r) => (
                  <li key={r.title} className={`uniq-item uniq--${r.medal || 'or'}`} onClick={(e) => { if (!e.target.closest('a')) showRecordText(r); }}>
                    <span className="uniq-body">
                      <small className="uniq-tag">{r.medal === 'or' || !r.medal ? 'Or' : r.medal === 'argent' ? 'Argent' : 'Bronze'}</small>
                      <b>{r.title}</b>
                      <em>
                        {r.text}
                        {/* « En savoir plus » : le détail du record s'il existe, sinon l'histoire complète */}
                        <button className="uniq-link" onClick={(e) => { e.stopPropagation(); showRecordText(r); }}>En savoir plus<Icon name="chevron" size={12} stroke={2.6} /></button>
                      </em>
                    </span>
                    <span className="uniq-medal" aria-hidden="true">
                      <span className="uniq-medal-tile"><Icon name="medal" size={26} stroke={2.2} /></span>
                      <i className="uniq-spark uniq-spark--a" /><i className="uniq-spark uniq-spark--b" />
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* 3. L'histoire : chiffres clés, début du récit, puis « Lire toute l'histoire » (le récit continu) */}
        {essentiel && (
          <section id={`sec-${essentiel.id}`} data-nav={essentiel.id} className="section story" data-chap="Le récit">
            <div className="section-head">
              <h2>Le récit</h2>
              {speech.supported && (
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
                      <span className="keyfig-info" tabIndex={0} aria-label={factInfo(place, f)}>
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
                {place.records?.some((r) => r.more) && (
                  <div id="sec-records" className="story-part">
                    <h3>Ses médailles, en détail</h3>
                    {place.records.filter((r) => r.more).map((r) => <p key={r.title} className="para" data-record={r.title}><b>{r.title}.</b> {linkify(r.more)}</p>)}
                  </div>
                )}
              </div>
            )}
            {storyHasMore && (
              <div className={`story-cta ${storyFull ? 'is-open' : ''}`}>
              <button className="story-toggle" onClick={() => { if (storyFull) goTo(essentiel.id); setStoryOpen((v) => !v); }} aria-expanded={storyFull}>
                {storyFull ? 'Réduire' : 'Lire la suite'}
                <Icon name="chevron" size={15} style={{ transform: storyFull ? 'rotate(-90deg)' : 'rotate(90deg)' }} />
              </button>
              </div>
            )}
          </section>
        )}

        {/* 4. Repères (frise) puis anecdotes */}
        {place.timeline?.length > 0 && <Timeline items={place.timeline} linkify={linkify} texts={timelineTexts} onMore={showYearText} />}

        {anecdoteSections.map((s) => (
          <AnecdoteSlider key={s.id} section={s} place={place} currentId={currentId} linkify={linkify} onListen={speech.supported ? () => readFrom(`${s.id}-0`) : null} />
        ))}

        {/* 6 bis. Légendes & contes (récits transmis, à part des faits) */}
        <Legends items={place.legends} linkify={linkify} />

        {/* 7. Le saviez-vous ? */}
        <FunFact fact={place.funFact} className="funfact--flow" linkify={linkify} />

        {/* 8. En images : onglets ouverts dès le départ (archives d'abord) */}
        {hasMedia ? <MediaTabs place={place} onOpen={(items, i) => setLightbox({ items, start: i })} /> : null}

        {/* 9. Infos pratiques (la carte et l'itinéraire sont dans la carte d'identité) */}
        <section id="sec-pratique" data-nav="pratique" className="section folds" data-chap="Y aller">
          <div className="section-head"><h2>Y aller</h2></div>
          <div className="pratique-mobile"><IdentityCard place={place} onRoute={() => setRouteOpen(true)} /></div>
          {place.practical?.length > 0 && (
            <Fold title="Infos pratiques" count={place.practical.length} icon="pin">
              <ul className="practical practical--compact">
                {place.practical.map((x) => (
                  <li key={x.title} className={x.icon === 'warn' ? 'is-warn' : ''}><Icon name={x.icon} size={15} /><span><b>{x.title}.</b> {x.text}</span></li>
                ))}
              </ul>
            </Fold>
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
            <p className="sources-contact">Une information inexacte ou incomplète ? Écris-nous à <a href="mailto:support@guideme.bzh">support@guideme.bzh</a>.</p>
          </Fold>
        </section>

        {/* Phares : la carte d'identité est tout en bas, sous « Y aller » */}
        {place.lighthouse && <LighthouseSheet place={place} />}

        </div>

        <aside className="guide-aside">
          <div className="aside-stack">
            <IdentityCard place={place} onRoute={() => setRouteOpen(true)} />
          </div>
        </aside>
        </div>
        {/* Tout en bas, hors de l'article : les lieux voisins */}
        <div className="guide-after"><Nearby place={place} /></div>
        <GuideCredit id={place.id} />
        {routeOpen && <RouteModal place={place} onClose={() => setRouteOpen(false)} />}
        <div className="guide-end" />
      </div>

      <AudioPlayer speech={speech} blocks={blocks} title={place.shortTitle} minutes={place.readingMinutes} />

      {lightbox && <Lightbox items={lightbox.items} start={lightbox.start} onClose={() => setLightbox(null)} />}
    </article>
  );
}
