import { seoTitle, seoDescription } from './data/seo.js';
import { movedTo } from './data/moved.js';
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import useSheetDrag from './hooks/useSheetDrag.js';
import { loadPlace } from './data/placeLoader.js';
// Carte chargée à part (maplibre pèse ~800 Ko) : elle ne bloque pas l'affichage des fiches
const MapView = lazy(() => import('./components/MapView.jsx'));
// Fiche : chargée à part (avec le contenu complet des lieux), seulement quand on en ouvre une
const Guide = lazy(() => import('./components/Guide.jsx'));
// préchargement : un échec (page quittée pendant le téléchargement, réseau coupé) n'est pas une erreur,
// la fiche sera de nouveau demandée à son ouverture
const preloadGuide = () => import('./components/Guide.jsx').catch(() => {});
const AccountPage = lazy(() => import('./components/Account.jsx'));
const ExplorePage = lazy(() => import('./components/ExplorePage.jsx'));
const GeoPrompt = lazy(() => import('./components/GeoPrompt.jsx'));
const Auth = lazy(() => import('./components/Auth.jsx'));
import Icon from './components/Icon.jsx';
import TypeIcon from './components/TypeIcon.jsx';
import { TYPE_ICONS } from './data/typeIcons.js';
import { TAGS, REGION_ALIASES } from './data/meta.js';
// tag d'un lieu (« ville ») → nom de son icône de type (« villes »)
const typeOfTag = (id) => TAGS.find((t) => t.id === id)?.type || id;
import Brand, { BrandLoader } from './components/Brand.jsx';
import PlaceCard from './components/PlaceCard.jsx';
import ProgressFlag from './components/ProgressFlag.jsx';
import ProfileMenu from './components/ProfileMenu.jsx';
import FicheCrumbs, { MobileCrumbs } from './components/FicheCrumbs.jsx';
import MapPreview from './components/MapPreview.jsx';
import ZoomChip, { ZoomBadge, createZoomStore } from './components/ZoomControls.jsx';
import { Welcome, useWelcome, activeFilters, MapFilters, SheetRow, FiltersPage } from './components/MobileUX.jsx';
import { protKeysOf } from './components/Protections.jsx';
import { TerritoryFlag } from './components/Territory.jsx';
import HostHeader, { HostReco } from './components/HostHeader.jsx';
import { HOTES } from './data/hotes/index.js';
import { km as kmBetween } from './data/links.js';
import useIsDesktop from './hooks/useIsDesktop.js';
import { useVisited, useTodo, isDev, prefs, setApp, useApp, when, initAuth, auth, progress, setVisitGate, FREE_VISITS, AUTH_CONFIGURED } from './state/index.js';
import { PLACES, REGIONS, GRANDS_PAYS, getPlace, RANK, primaryTagOf } from './data/placesLight.js';
import { TAG_BY_ID, listLabel, emptyText, ZONE_SUBJECT, norm, searchText, conquestTitle } from './lib/listLabels.js';

// Sommaire de la liste (sans filtre) : Cornouaille d'abord, puis Léon ; dans chaque pays, du plus exceptionnel au moins exceptionnel
const SOMMAIRE = [...GRANDS_PAYS].sort((a, b) => (b.id === 'cornouaille') - (a.id === 'cornouaille'));
const rankOf = (id) => { const i = RANK.indexOf(id); return i < 0 ? 999 : i; };
const SOMMAIRE_IDS = SOMMAIRE.flatMap((g) => g.pays.flatMap((r) => [...r.ids].sort((a, b) => rankOf(a) - rankOf(b))));
// Liste rangée par pays, chaque pays précédé d'une ligne discrète : grand pays à gauche, pays et drapeau à droite
function sommaireList(list, card) {
  const out = [];
  let k = 0;
  for (const g of SOMMAIRE) for (const r of g.pays) {
    const items = list.filter((p) => r.ids.includes(p.id));
    if (!items.length) continue;
    out.push(
      <div className="som-h" key={`h-${r.id}`}>
        <TerritoryFlag region={r} className="som-flag" /><span>{r.label}</span><small>{items.length}</small><span className="som-sp" /><b>{g.label}</b>
      </div>,
      ...items.map((p) => card(p, k++)),
    );
  }
  const seen = new Set(SOMMAIRE.flatMap((g) => g.ids));
  const rest = list.filter((p) => !seen.has(p.id));
  if (rest.length) out.push(<div className="som-h" key="h-autres"><span>Autres pépites</span><small>{rest.length}</small><span className="som-sp" /></div>, ...rest.map((p) => card(p, k++)));
  return out;
}

// Navigation par hash : #/ (carte) ou #/lieu/<id> (fiche)
const BASE = import.meta.env.BASE_URL;
function readRoute() {
  const m = location.pathname.slice(BASE.length - 1).match(/^\/lieu\/([\w-]+)\/?$/) || location.hash.match(/^#\/lieu\/([\w-]+)/);
  const id = m && movedTo(m[1]);
  return id && getPlace(id)?.available ? id : null;
}
// Fiche fusionnée dans une autre (/lieu/phare-penfret/) : l'adresse passe à la fiche qui la remplace
if (typeof window !== 'undefined') {
  const m = location.pathname.slice(BASE.length - 1).match(/^\/lieu\/([\w-]+)\/?$/);
  if (m && movedTo(m[1]) !== m[1]) history.replaceState(null, '', `${BASE}lieu/${movedTo(m[1])}/`);
}
// Lien de territoire (guideme.bzh/cap-sizun/, aussi /capsizun/) : l'accueil s'ouvre filtré sur ce territoire,
// avec son titre (« À la conquête du Cap Sizun ») et sa popup d'accueil. Retirer le filtre ramène à l'accueil.
function readLanding() {
  const m = location.pathname.slice(BASE.length - 1).match(/^\/([\w-]+)\/?$/);
  if (!m) return null;
  const k0 = m[1].toLowerCase();
  const k = (REGION_ALIASES[k0] || k0).replace(/-/g, '');
  return [...GRANDS_PAYS, ...REGIONS].find((r) => r.id.replace(/-/g, '') === k) || null;
}
const LANDING = typeof window !== 'undefined' ? readLanding() : null;
// adresse écrite autrement (/capsizun/, /Cap-Sizun) : remise sous sa forme officielle
if (LANDING && location.pathname !== `${BASE}${LANDING.id}/`) history.replaceState(null, '', `${BASE}${LANDING.id}/${location.search}`);
// Guide de séjour d'un hébergeur : guideme.bzh/sejour/<slug>/ ouvre GuideMe tel quel, centré sur l'établissement,
// avec ses bonnes adresses et les pépites triées par distance. Retenu 10 jours sur l'appareil (le temps du séjour) :
// revenir sur guideme.bzh ramène au guide de séjour.
const HOST_KEY = 'gm-sejour';
function readHost() {
  const m = location.pathname.slice(BASE.length - 1).match(/^\/sejour\/([\w-]+)\/?$/);
  if (m && HOTES[m[1]]) { try { localStorage.setItem(HOST_KEY, JSON.stringify({ slug: m[1], t: Date.now() })); } catch { /* stockage indisponible */ } return HOTES[m[1]]; }
  try {
    const s = JSON.parse(localStorage.getItem(HOST_KEY) || 'null');
    if (s && HOTES[s.slug] && Date.now() - s.t < 10 * 864e5) return HOTES[s.slug];
  } catch { /* stockage indisponible */ }
  return null;
}
const HOST = typeof window !== 'undefined' && !LANDING ? readHost() : null;
if (HOST && location.pathname === BASE) history.replaceState(null, '', `${BASE}sejour/${HOST.slug}/${location.search}`);
// distance (à vol d'oiseau) de chaque pépite à l'hébergement
const HOST_KM = HOST ? Object.fromEntries(PLACES.map((p) => [p.id, kmBetween(HOST.coords, p.coords)])) : null;
// Liste du guide de séjour : les bonnes adresses de l'hôte, puis les pépites par cercles de distance
const HOST_RINGS = [[10, 'À moins de 10 km'], [30, 'Pour une demi-journée'], [Infinity, 'Pour une journée']];
function hostList(list, card) {
  const out = [];
  if (HOST.recos?.length) {
    out.push(<div className="som-h" key="h-recos"><span>Les bonnes adresses du {HOST.name}</span><small>{HOST.recos.length}</small><span className="som-sp" /></div>,
      ...HOST.recos.map((r) => <HostReco key={r.name} reco={r} km={kmBetween(HOST.coords, r.coords)} />));
  }
  let k = 0, lo = 0;
  for (const [hi, label] of HOST_RINGS) {
    const ring = list.filter((p) => HOST_KM[p.id] >= lo && HOST_KM[p.id] < hi);
    lo = hi;
    if (ring.length) out.push(<div className="som-h" key={`h-${hi}`}><span>{label}</span><small>{ring.length}</small><span className="som-sp" /></div>, ...ring.map((p) => card(p, k++)));
  }
  return out;
}

// Page Explorer : guideme.bzh/explorer/ (catalogue de toutes les pépites, filtres dans l'adresse)
const readExplore = () => /^\/explorer\/?$/.test(location.pathname.slice(BASE.length - 1));
const homeUrl = (landing) => (landing ? `${BASE}${landing.id}/` : HOST ? `${BASE}sejour/${HOST.slug}/` : BASE);
// Arrivée directe sur une fiche (lien partagé, moteur de recherche) : pas d'écran de chargement,
// la fiche s'affiche tout de suite et la carte se prépare derrière.
const LANDED_ON_PLACE = typeof window !== 'undefined' && !!readRoute();
// arrivée par le QR code « Story » : pas de popup d'accueil, la story s'ouvre directement
const LANDED_SHARE = typeof window !== 'undefined' && /[?&]partage=story/.test(location.search);
// … et son code et son contenu se téléchargent tout de suite, en parallèle du reste (pas l'un après l'autre)
if (LANDED_ON_PLACE) { preloadGuide(); loadPlace(readRoute()).catch(() => {}); }
// Loader (ordinateur) : à chaque chargement de la page, comme la popup d'accueil (mode test) : le phare
// tourne pendant que la carte et la popup se préparent, puis loader → popup → interface.
// (Pour revenir à « une seule fois par session » : lire/écrire sessionStorage 'gm-loader-seen'.)
const LOADER_SEEN = false;
// Téléphone : pas de loader, l'aperçu image de la carte s'affiche tout de suite (meilleur premier affichage)
const MOBILE_START = typeof window !== 'undefined' && window.innerWidth < 900;
if (LANDED_ON_PLACE || LOADER_SEEN || MOBILE_START) setApp({ loaderDone: true });
// Compte : session déjà ouverte sur cet appareil, ou retour de Google
initAuth();


const SIDEBAR_W = 480;





// Vrai lien (suivi par les moteurs) qui garde le comportement de l'app au clic simple ; Cmd/Ctrl-clic : nouvel onglet

const RAIL_PAD = 16; // marge gauche du carrousel mobile = début de la ligne de tags

export default function App() {
  const zoomStore = useMemo(createZoomStore, []);
  const desktop = useIsDesktop();
  // Arrivée sur une fiche depuis un mobile : la carte, cachée derrière la fiche, n'est créée
  // qu'au retour vers la carte (affichage de la fiche plus rapide, moins de calcul au chargement)
  // Perfs : la carte (lourde) n'est jamais créée avant le premier affichage de la page.
  //  - accueil, ordinateur : au premier geste du visiteur (l'aperçu image de la carte est affiché en attendant) ;
  //  - accueil, téléphone : 1 s après l'ouverture ou au premier geste ;
  //  - arrivée sur une fiche, sur ordinateur : au premier geste du visiteur (la fiche d'abord, voir plus bas).
  const [mapOn, setMapOnState] = useState(false);
  // (mapWanted : l'écran de chargement n'attend la carte que si elle a été demandée)
  const setMapOn = useCallback((v) => { if (v) setApp({ mapWanted: true }); setMapOnState(v); }, []);
  // la vraie carte prête : l'aperçu s'efface en fondu puis disparaît
  const [mapReady, setMapReady] = useState(false);
  const [previewGone, setPreviewGone] = useState(false);
  useEffect(() => {
    let t;
    const off = when('mapReady', () => { setMapReady(true); t = setTimeout(() => setPreviewGone(true), 700); });
    return () => { off(); clearTimeout(t); };
  }, []);
  useEffect(() => {
    // Ordinateur, accueil : l'aperçu image de la carte s'affiche tout de suite ; la vraie carte (lourde à dessiner)
    // se crée au premier geste du visiteur (souris, molette, clavier…), qui arrive en pratique dès l'ouverture
    if (!LANDED_ON_PLACE && window.matchMedia('(min-width: 900px)').matches) {
      const evs = ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart'];
      const on = () => { evs.forEach((e) => window.removeEventListener(e, on, true)); setMapOn(true); };
      evs.forEach((e) => window.addEventListener(e, on, { capture: true, passive: true }));
      return () => evs.forEach((e) => window.removeEventListener(e, on, true));
    }
    if (!LANDED_ON_PLACE) {
      // téléphone : l'aperçu image suffit au premier affichage ; la vraie carte (lourde à dessiner) se crée au
      // premier geste, en pratique le bouton de la pop-up d'accueil (comme sur ordinateur)
      const evs = ['pointerdown', 'touchstart', 'wheel', 'keydown'];
      const on = () => { evs.forEach((e) => window.removeEventListener(e, on, true)); setMapOn(true); };
      evs.forEach((e) => window.addEventListener(e, on, { capture: true, passive: true }));
      return () => evs.forEach((e) => window.removeEventListener(e, on, true));
    }
    if (!window.matchMedia('(min-width: 900px)').matches) return undefined;
    // Ordinateur, arrivée sur une fiche (plein écran, la carte est cachée derrière) : la carte se prépare dès que
    // le visiteur est là (souris, défilement, clavier), pour être prête quand il y revient ; pas avant, pour
    // laisser toute la place à la fiche au chargement
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1));
    let t;
    const evs = ['pointermove', 'pointerdown', 'wheel', 'scroll', 'keydown', 'touchstart'];
    const on = () => { evs.forEach((e) => window.removeEventListener(e, on, true)); t = setTimeout(() => idle(() => setMapOn(true), { timeout: 2000 }), 300); };
    evs.forEach((e) => window.addEventListener(e, on, { capture: true, passive: true }));
    return () => { clearTimeout(t); evs.forEach((e) => window.removeEventListener(e, on, true)); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const mapRef = useRef(null);
  const railRef = useRef(null);
  const railWrapRef = useRef(null);
  const appRef = useRef(null);
  const sawMap = useRef(false);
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
  const [exploring, setExploring] = useState(readExplore);
  const [selected, setSelected] = useState(() => readRoute());
  const fromRail = useRef(false);
  const railJump = useRef(0); // défilement du carrousel fait par le code (et non au doigt)
  const place = route ? getPlace(route) : null;
  // retour à la carte après une fiche ouverte au chargement (mobile) : on crée la carte à ce moment-là
  const hadPlace = useRef(!!place);
  useEffect(() => { if (!place && hadPlace.current) setMapOn(true); hadPlace.current = !!place; }, [place, setMapOn]);
  // La fiche (et le contenu complet des lieux) se télécharge en arrière-plan, une fois l'accueil affiché :
  // l'ouverture d'une fiche reste instantanée sans alourdir le premier chargement
  useEffect(() => {
    // après la carte (en 4G, la minuterie fixe passait avant elle) : 1 s de marge, puis au premier moment libre
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1));
    let t;
    const off = when('mapReady', () => { t = setTimeout(() => idle(() => preloadGuide()), 1000); });
    return () => { clearTimeout(t); off(); };
  }, []);
  const [visited, toggleVisited] = useVisited();
  const [wanted, toggleWanted] = useTodo();
  const visitedRef = useRef(visited);
  visitedRef.current = visited;
  const wantedRef = useRef(wanted);
  wantedRef.current = wanted;
  const [tag, setTag] = useState(null);
  // Filtre par territoire (grand pays ou pays), choisi dans le menu « + » ; sa zone est tracée sur la carte
  const [zone, setZone] = useState(LANDING?.id || null);
  const [landing, setLanding] = useState(LANDING); // territoire du lien d'arrivée, tant que son filtre est actif
  const [legend, setLegend] = useState(false);
  const [prots, setProts] = useState([]); // filtre par distinctions (clés de logo : mh, grand-site…), plusieurs possibles
  const [types, setTypes] = useState([]); // types de spots choisis (plusieurs possibles)
  const zoneRef = useRef(LANDING);
  const [geoAsk, setGeoAsk] = useState(null); // pop-up « Activer ma position » : null | 'ask' | 'denied'
  const [signIn, setSignIn] = useState(false); // connexion ouverte depuis la pop-up géoloc (vote) ou « Voir toutes mes stats » ('stats' : stats ouvertes une fois connecté)
  // 11e « Déjà visité » sans compte : pop-up « Crée ton compte pour continuer ta conquête » avec la photo de la pépite ;
  // la coche est posée une fois connecté (« Plus tard » : rien n'est coché)
  const [gate, setGate] = useState(null);
  useEffect(() => {
    setVisitGate((id, n) => {
      if (n < FREE_VISITS || auth.get().status === 'signed' || !(AUTH_CONFIGURED || isDev())) return false;
      setGate(id); return true;
    });
    return () => setVisitGate(null);
  }, []);
  // Bouton de géolocalisation : position déjà autorisée → on localise ; sinon, la pop-up explique avant la demande du navigateur
  const geoOn = useApp('geo').on; // position suivie sur la carte
  const askLocate = () => {
    const m = mapRef.current;
    // déjà localisé : on recentre et la pophover se rouvre quand même (statut « Localisé » + match Léon vs Cornouaille)
    if (m?.isLocating()) { if (isDev()) m.stopLocate(); else { m.locate(); setGeoAsk('ask'); } return; } // mode test : recliquer coupe la géoloc
    if (prefs.get().geo === 'off') { setGeoAsk('ask'); return; }
    const go = (state) => { if (state === 'granted') m?.locate(); setGeoAsk(state === 'denied' ? 'denied' : 'ask'); };
    if (!navigator.permissions?.query) { setGeoAsk('ask'); return; }
    navigator.permissions.query({ name: 'geolocation' }).then((p) => go(p.state)).catch(() => setGeoAsk('ask'));
  };
  const [account, setAccount] = useState(null); // onglet ouvert de « Mon compte » (0 conquête, 1 visitées, 2 to-do)
  // Arrivée par le QR code « Story » (ordinateur → téléphone) : ?partage=story ouvre ma conquête et sa story,
  // après connexion si besoin
  const [shareStory, setShareStory] = useState(false);
  useEffect(() => {
    if (!LANDED_SHARE) return undefined;
    const q = new URLSearchParams(location.search);
    if (q.has('partage')) { q.delete('partage'); history.replaceState(history.state, '', location.pathname + (q.toString() ? `?${q}` : '') + location.hash); }
    const go = () => {
      if (auth.get().status === 'signed' || !(AUTH_CONFIGURED || isDev())) { setShareStory(true); setAccount(0); } else setSignIn('story');
    };
    if (auth.get().ready) { go(); return undefined; }
    let done = false;
    return auth.subscribe((st) => { if (st.ready && !done) { done = true; go(); } });
  }, []);
  const [query, setQuery] = useState('');
  const visible = useMemo(() => {
    const q = norm(query.trim());
    const zr = zone ? [...GRANDS_PAYS, ...REGIONS].find((r) => r.id === zone) : null;
    const list = PLACES.filter((p) => (!zr || zr.ids.includes(p.id)) && (!legend || p.tags?.includes('legende')) && (!prots.length || protKeysOf(p).some((k) => prots.includes(k))) && (!types.length || types.some((t) => p.tags?.includes(t))) && (!tag || (tag === 'visited' ? visited.includes(p.id) : tag === 'wanted' ? wanted.includes(p.id) : p.tags?.includes(tag))) && (!q || searchText(p).includes(q)));
    // « Tous » : du plus exceptionnel au moins exceptionnel
    if (!tag && !types.length && !q) { const r = (id) => { const i = RANK.indexOf(id); return i < 0 ? 999 : i; }; list.sort((a, b) => r(a.id) - r(b.id)); }
    // Sans aucun filtre : la liste suit le sommaire (Cornouaille puis Léon, pays par pays), carrousel mobile compris
    if (!zone && !legend && !prots.length && !types.length && !tag && !q) { const o = (id) => { const i = SOMMAIRE_IDS.indexOf(id); return i < 0 ? 9999 : i; }; list.sort((a, b) => o(a.id) - o(b.id)); }
    // Guide de séjour : du plus proche au plus loin de l'hébergement
    if (HOST) list.sort((a, b) => HOST_KM[a.id] - HOST_KM[b.id]);
    return list;
  }, [tag, query, visited, wanted, zone, legend, prots, types]);
  // La recherche recadre la carte sur les lieux trouvés
  useEffect(() => {
    if (!query.trim() || !visible.length) return;
    const t = setTimeout(() => mapRef.current?.fitPoints(visible.map((p) => p.coords)), 350);
    return () => clearTimeout(t);
  }, [query, visible]);
  const allVisited = PLACES.filter((p) => visited.includes(p.id));
  // Mobile : page de filtres plein écran, filtres actifs (carte, panneau, page), popup d'accueil
  const [filtersOpen, setFiltersOpen] = useState(false);
  // Zone du filtre territoire : affichage complet tant que les filtres sont ouverts, contour discret ensuite
  const filtersOpenRef = useRef(false);
  useEffect(() => { filtersOpenRef.current = filtersOpen; mapRef.current?.territoryDiscreet(!!zone && !filtersOpen); }, [filtersOpen, zone]);
  // Touche bretonne au moment d'émotion : une pépite cochée, ou un territoire complété à 100 %
  const [cheer, setCheer] = useState(null);
  const prevVisited = useRef(visited);
  useEffect(() => {
    const before = prevVisited.current; prevVisited.current = visited;
    const added = visited.find((id) => !before.includes(id));
    if (!added || visited.length <= before.length) return undefined;
    const avail = (r) => r.ids.filter((id) => PLACES.some((p) => p.id === id && p.available));
    const done = [...REGIONS, ...GRANDS_PAYS].find((r) => r.ids?.includes(added) && avail(r).length > 1 && avail(r).every((id) => visited.includes(id)));
    const place = PLACES.find((p) => p.id === added);
    const region = REGIONS.find((r) => r.ids.includes(added));
    const name = place?.shortTitle || place?.title || 'Cette pépite';
    // Titre : le nom du spot ; dessous, son pays et l'avancée (Cap Sizun 3/8)
    const nIn = region ? avail(region).filter((id) => visited.includes(id)).length : 0;
    const nTot = region ? avail(region).length : 0;
    const text = region ? `${region.label} ${nIn === nTot ? 'complet' : `${nIn}/${nTot}`}` : 'Un pas de plus dans ta conquête du Penn-ar-Bed';
    setCheer(done ? { title: `${ZONE_SUBJECT[done.id] || `Le ${done.label}`} n'a plus de secrets pour toi !`, text: 'Territoire complété à 100 %.', big: true, region: REGIONS.includes(done) ? done : null }
      : { title: name, text, type: place ? typeOfTag(primaryTagOf(place)) : null, region });
    const t = setTimeout(() => setCheer(null), done ? 4600 : 3800);
    return () => clearTimeout(t);
  }, [visited]);
  const [welcomeOpen, closeWelcome] = useWelcome(!LANDED_ON_PLACE && !LANDED_SHARE && !HOST);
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
    // filtre du lien de territoire retiré ou remplacé : retour à l'adresse et au titre de l'accueil
    if (landing && r?.id !== landing.id) { setLanding(null); if (!readRoute()) history.replaceState(null, '', BASE); }
    if (!r) { mapRef.current?.clearTerritory(); return; }
    const pad = desktop ? { top: 80, bottom: 80, left: SIDEBAR_W + 60, right: 80 } : { top: 120, bottom: 220, left: 30, right: 30 };
    mapRef.current?.showTerritory(r.id, r.color, pad);
    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };
  // Lien de territoire : sa zone est tracée et cadrée dès que la carte est prête
  useEffect(() => {
    if (!LANDING) return undefined;
    let t;
    const off = when('mapReady', () => { t = setTimeout(() => { if (zoneRef.current?.id === LANDING.id) changeZone(LANDING); }, 200); });
    return () => { off(); clearTimeout(t); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- une seule fois, à l'arrivée
  // Guide de séjour : l'hébergement et ses adresses sur la carte, qui se centre dessus
  useEffect(() => {
    if (!HOST) return undefined;
    let t;
    const off = when('mapReady', () => { t = setTimeout(() => mapRef.current?.showHost(HOST, desktop ? { top: 80, bottom: 80, left: SIDEBAR_W, right: 40 } : { top: 110, bottom: 230, left: 20, right: 20 }), 300); });
    return () => { off(); clearTimeout(t); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- une seule fois, à l'arrivée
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
  const conquest = landing && zone === landing.id ? conquestTitle(landing.id) : null;
  // Titre de la colonne (ordinateur) et du panneau (mobile) : suit la liste perso ouverte (visitées, to-do)
  const heroTitle = tag === 'visited' ? 'Mes pépites déjà visitées' : tag === 'wanted' ? 'Ma to-do list' : `${conquest || 'À la conquête du Finistère'}\u00a0!`;
  const deskTitle = deskActives.length ? listLabel({ tag, types, prots, zone, n: visible.length, query }) : `${visible.length > 1 ? 'Pépites' : 'Pépite'} made in Penn\u2011ar\u2011Bed`;
  const clearFilters = () => { setTag(null); setTypes([]); setProts([]); setLegend(false); setQuery(''); changeZone(null); };
  // une ligne : la phrase suit les filtres ; au-delà de 3 filtres, une mention générique
  const sheetLabel = conquest && actives.length === 1 && !query.trim() ? `${visible.length > 1 ? 'Pépites' : 'Pépite'} à conquérir` : actives.length > 3 ? `pépite${visible.length > 1 ? 's' : ''} pour tes ${actives.length} filtres`
    : `${listLabel({ tag, types, prots, zone, n: visible.length, query })}${actives.length || query?.trim() ? '' : ' made in Penn-ar-Bed'}`.replace(/^pépite/, 'Pépite');
  useEffect(() => {
    const on = () => { const r = readRoute(); setRoute(r); setExploring(readExplore()); if (r) setSelected(r); };
    window.addEventListener('popstate', on);
    window.addEventListener('hashchange', on);
    return () => { window.removeEventListener('popstate', on); window.removeEventListener('hashchange', on); };
  }, []);
  // Ancienne adresse #/lieu/<id> : on passe à la vraie page /lieu/<id>/
  useEffect(() => { if (route && location.hash) history.replaceState(null, '', `${BASE}lieu/${route}/`); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- une seule fois, à l'arrivée
  // Titre de l'onglet
  // Titre de l'onglet, description et adresse canonique : les mêmes que les pages statiques (src/data/seo.js)
  useEffect(() => {
    const homeTitle = 'Que voir dans le Finistère ? Les pépites à découvrir | GuideMe.bzh';
    document.title = place ? seoTitle(place) : exploring ? 'Explorer les pépites du Finistère | GuideMe.bzh' : homeTitle;
    const set = (sel, make, attr, val) => { let el = document.head.querySelector(sel); if (!el) { el = make(); document.head.appendChild(el); } el.setAttribute(attr, val); };
    const site = `${location.origin}${BASE}`;
    set('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', place ? `${site}lieu/${place.id}/` : exploring ? `${site}explorer/` : site);
    if (place) set('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' }), 'content', seoDescription(place));
  }, [place, exploring]);

  // Desktop : la fiche se pose par-dessus la navigation, la carte reste visible à droite
  const panelW = desktop ? Math.round(Math.max(560, Math.min(window.innerWidth * 0.44, 680))) : 0;
  // Espace laissé à la carte : carrousel en bas (mobile), liste et fiche à gauche (desktop)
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
  const showTerritory = (r, _rect, hover = false) => {
    // fermeture de la popup de progression : la zone du filtre territoire (s'il y en a un) revient
    const back = !r && !!zoneRef.current;
    if (back) r = zoneRef.current;
    if (!r) { mapRef.current?.clearTerritory(); return; }
    // popup ouverte : zone affichée en entier ; à sa fermeture, la zone du filtre reprend son contour discret
    mapRef.current?.territoryDiscreet(back && !filtersOpenRef.current);
    // sur ordinateur la carte ne bouge pas (vue 100 %) ; sur mobile on cadre le territoire
    // mobile : la zone est cadrée sous la popup de progression (ouverte en haut), au-dessus du panneau du bas
    // mobile : Léon / Cornouaille → la carte ne bouge pas (vue du Finistère) ; un pays → cadrage sur son grand pays,
    // pour que la carte bouge peu d'un pays à l'autre
    mapRef.current?.showTerritory(r.id, r.color, desktop || !r.parent ? null : mobileGap(24), r.parent || null, hover);
  };
  const [sheet, setSheet] = useState('map');
  const padding = useMemo(
    () => (desktop ? { top: 60, bottom: 60, left: SIDEBAR_W + 40, right: 60 } : { top: 90, bottom: place ? 40 : sheet === 'mini' ? 90 : 200, left: 28, right: 28 }),
    [desktop, place, sheet],
  );

  // Retour arrière seulement si la fiche a été ouverte depuis l'app ;
  // arrivé par un lien direct, « Fermer » mène à la carte sans quitter le site.
  const openedInApp = useRef(false);
  const landingRef = useRef(landing);
  landingRef.current = landing;
  const open = useCallback((id) => {
    if (readRoute() === id) return;
    if (readRoute()) history.replaceState(null, '', `${BASE}lieu/${id}/`);
    else { openedInApp.current = true; history.pushState(null, '', `${BASE}lieu/${id}/`); }
    setRoute(id); setSelected(id); setExploring(false);
  }, []);
  const close = useCallback(() => {
    if (openedInApp.current) { openedInApp.current = false; history.back(); }
    else { history.pushState(null, '', homeUrl(landingRef.current)); setRoute(null); }
  }, []);

  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const select = useCallback((id, fromMarker, resetZoom = false) => {
    // Deuxième clic sur le repère d'un lieu disponible : ouvre la fiche
    if (fromMarker && id && id === selectedRef.current && getPlace(id).available) { open(id); return; }
    setSelected(id);
    if (!id) return;
    const p = getPlace(id);
    // Focus : on recentre sur le lieu avec un léger zoom (+20 %) depuis la vue actuelle
    mapRef.current?.focusOn(p.coords, 1.2, resetZoom);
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

  // Retour à la carte depuis une fiche (bouton Carte, mini-carte, bouton de la photo, Explorer) : la fiche se ferme,
  // puis, la carte prête, elle se centre sur le lieu (pop-over ouverte) ou cadre les pépites d'une région
  const pendingMap = useRef(null);
  const goMap = useCallback((target) => { pendingMap.current = target; close(); }, [close]);
  const goMapPlace = useCallback((id) => goMap({ id }), [goMap]);
  const goMapRegion = useCallback((r) => goMap({ region: r }), [goMap]);
  const showRegion = (r) => {
    const pts = PLACES.filter((p) => r.ids.includes(p.id)).map((p) => p.coords);
    mapRef.current?.fitPoints(pts);
  };
  useEffect(() => {
    if (place || !pendingMap.current) return undefined;
    const t = pendingMap.current; pendingMap.current = null;
    setSelected(null); // lieu : re-sélection (la pop-over s'ouvre à nouveau) ; région : aucune pop-over
    let timer;
    const off = when('mapReady', () => { timer = setTimeout(() => (t.id ? select(t.id, false, true) : showRegion(t.region)), 160); });
    return () => { off(); clearTimeout(timer); };
  }, [place]); // eslint-disable-line react-hooks/exhaustive-deps
  // Explorer : page entière (guideme.bzh/explorer/), au-dessus de la carte. Ouverte depuis une fiche, la jauge
  // ou le menu d'un territoire du fil d'Ariane (filtré sur ce territoire). « Fermer » revient d'où l'on vient.
  const exploreInApp = useRef(false);
  const openExplorer = (region = null) => {
    if (readExplore()) return;
    exploreInApp.current = true;
    history.pushState(null, '', `${BASE}explorer/${region ? `?t=${region.id}` : ''}`);
    setExploring(true); setRoute(null);
  };
  // « Carte » du fil d'Ariane (fiche, Explorer) : toujours la carte, jamais un retour arrière vers la page précédente
  const toMap = () => {
    openedInApp.current = false; exploreInApp.current = false;
    history.pushState(null, '', homeUrl(landingRef.current)); setRoute(null); setExploring(false);
  };
  const closeExplorer = () => {
    if (exploreInApp.current) { exploreInApp.current = false; history.back(); return; }
    history.pushState(null, '', homeUrl(landingRef.current)); setExploring(false);
  };
  // Fiche (ordinateur) : la barre GuideMe n'est pas collée en haut, elle part avec la page au défilement
  // (confort de lecture) ; la fiche défile dans son propre conteneur, d'où le décalage suivi ici
  useEffect(() => {
    const el = appRef.current; if (!place || !desktop || !el) return undefined;
    const onScroll = (e) => {
      if (!e.target.classList?.contains('guide-scroll')) return;
      el.style.setProperty('--fiche-off', `${Math.min(e.target.scrollTop, 120)}px`);
    };
    document.addEventListener('scroll', onScroll, true);
    return () => { document.removeEventListener('scroll', onScroll, true); el.style.removeProperty('--fiche-off'); };
  }, [place, desktop]);
  // Ordinateur : la fiche reste en page complète, la barre GuideMe élargie au-dessus ; le logo ramène à la carte
  const logoToMap = (e) => {
    if (!e.target.closest('.brand') || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); close();
  };

  // Quand on ouvre une fiche, la carte montre tout le Finistère, le lieu mis en avant
  useEffect(() => {
    if (!place) return;
    setTimeout(() => mapRef.current?.fitFinistere(), 60);
  }, [place]);

  // Carrousel mobile : la carte centrée devient la sélection
  const onRailScroll = useRef(null);
  // Feuille mobile, trois crans comme sur iOS : 'mini' (poignée + début des tags, la carte prend la place),
  // 'map' (cran intermédiaire : carrousel + tags) et 'list' (liste plein écran).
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
  // Gestes du panneau du bas (mobile) : poignée, panneau, liste
  const { sheetDrag, panelSwipe, sheetListDrag } = useSheetDrag({ sheet, setT, miniY, openSheet, closeSheet, toMini, toMid, toggleSheet });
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

  // Ordinateur : la barre de la fiche ne s'anime (carte → fiche) que si l'on vient de la carte, pas à l'arrivée directe sur une fiche
  if (!place) sawMap.current = true;

  return (
    <div ref={appRef} className={`app ${place ? 'has-guide' : ''} ${tag === 'visited' ? 'is-visited-filter' : ''}`} style={{ '--panel-w': `${panelW}px` }}>
      {!LANDED_ON_PLACE && !LOADER_SEEN && !MOBILE_START && <BrandLoader />}
      {!desktop && !LANDED_ON_PLACE && !previewGone && <MapPreview gone={mapReady} />}
      {desktop && !LANDED_ON_PLACE && !previewGone && <MapPreview desk gone={mapReady} />}
      {mapOn ? <Suspense fallback={<div className="map map--loading" aria-hidden="true" />}><MapView onZoomChange={zoomStore.set} ref={mapRef} places={PLACES} selectedId={selected} onSelect={select} padding={padding} pois={selected ? getPlace(selected)?.pois : null} visibleIds={visible.map((p) => p.id)} visitedIds={visited} onToggleVisited={toggleVisited} wantedIds={wanted} onToggleWanted={toggleWanted} onOpenPlace={open} typeFilter={typeFilter} /></Suspense> : <div className="map map--loading" aria-hidden="true" />}

      {!desktop && !place && (
        <header className="topbar">
          <Brand />
          <ProgressFlag region={landing} visited={visited} onSignIn={() => setSignIn('stats')} onAccount={(t = 0) => setAccount(t)} onTerritory={showTerritory} onOpenChange={progressOpen} onTodo={() => changeTag('wanted')} onFocusType={(id) => mapRef.current?.focusType(id)} />
          <ProfileMenu onOpen={open} onAccount={(t = 0) => setAccount(t)} />
        </header>
      )}

      {!desktop && !place && <ZoomBadge store={zoomStore} />}
      {!desktop && !place && <MapFilters actives={actives} onMore={() => setFiltersOpen(true)} />}
      {desktop && !place && deskActives.length > 0 && (
        // Ordinateur : filtres actifs posés sur la carte (un clic retire le filtre), comme sur mobile
        <div className="map-filters map-filters--desk" role="toolbar" aria-label="Filtres actifs" style={{ left: SIDEBAR_W + 12 }}>
          {deskActives.map((f) => <button key={f.key} className="tag is-active mf-chip" onClick={f.remove} aria-label={`Retirer le filtre ${f.label}`}>{f.icon}<span>{f.label}</span><Icon name="close" size={13} stroke={2.6} /></button>)}
        </div>
      )}
      {desktop && <ZoomChip store={zoomStore} left={SIDEBAR_W + 12} />}
      <div className="map-tools">
        <div className="tool-group">
          <button className={`tool-btn tool-btn--locate ${geoOn ? 'is-on' : ''}`} data-track="localiser" onClick={askLocate} aria-label="Me localiser" aria-pressed={geoOn}><Icon name="navigate" size={16} />{geoOn && <i className="tool-dot" aria-hidden="true" />}</button>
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

      {desktop && (
        <aside className="sidebar">
          <header className="brand-bar"><Brand /><ProgressFlag region={landing} visited={visited} onSignIn={() => setSignIn('stats')} onExplore={() => openExplorer()} onAccount={(t = 0) => setAccount(t)} onTerritory={showTerritory} onOpenChange={(o) => o && mapRef.current?.goHome()} onFocusType={(id) => mapRef.current?.focusType(id)} onHoverPays={(r, ids) => mapRef.current?.hoverPays(r?.id, r?.color, ids)} /><ProfileMenu onOpen={open} onAccount={(t = 0) => setAccount(t)} /></header>
          {filtersOpen ? (
            // Panneau de filtres : même composant que la page de filtres mobile (une seule interface)
            <FiltersPage panel tag={tag} zone={zone} types={types} prots={prots} actives={deskActives} count={visible.length}
              visitedCount={allVisited.length} wantedCount={wanted.length} legend={legend} onLegend={setLegend}
              onTag={changeTag} onZone={changeZone} onTypes={changeTypes} onProts={changeProts} onClear={clearFilters} onClose={() => setFiltersOpen(false)} />
          ) : (<>
          {/* Titre « X pépites made in Penn-ar-Bed » + bouton Filtrer ; filtres actifs au-dessus des résultats */}
          {HOST ? <HostHeader host={HOST} /> : <h1 className="side-hero">{heroTitle}</h1>}
          {/* ordinateur : compteur et Filtrer restent collés sous la barre au défilement */}
          <div className="side-sticky">
          <div className="side-head">
            <p className="side-title"><b>{visible.length}</b> {deskTitle}</p>
            <button className={`sheet-filter side-filter ${deskActives.length ? 'is-on' : ''}`} data-track="filtres" onClick={() => setFiltersOpen(true)} aria-label={deskActives.length ? `Filtrer (${deskActives.length} filtre${deskActives.length > 1 ? 's' : ''} actif${deskActives.length > 1 ? 's' : ''})` : 'Filtrer'}>
              <Icon name="sliders" size={16} stroke={2.2} />Filtrer{deskActives.length > 0 && <span className="sheet-filter-n">{deskActives.length}</span>}
            </button>
          </div>
          </div>
          <div className="sidebar-list">
            <h2 className="sr-only">Les pépites</h2>
            {visible.length === 0 && <p className="sidebar-empty">{emptyText({ tag, query })}</p>}
            {(() => {
              const card = (p, i) => <PlaceCard key={p.id} place={p} km={HOST_KM?.[p.id] ?? null} eager={i < 3} selected={selected === p.id} onOpen={open} onSelect={select} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />;
              return HOST ? hostList(visible, card) : deskActives.length ? visible.map(card) : sommaireList(visible, card);
            })()}
          </div>
          </>)}
        </aside>
      )}

      {!desktop && !place && (
        // Mobile : cartes en carrousel sur la carte ; la poignée (ou un glissé vers le haut) ouvre la liste en feuille
        <div className={`rail-wrap ${sheet === 'list' ? 'is-list' : ''} ${sheet === 'mini' ? 'is-mini' : ''} ${fromList ? 'from-list' : ''}`} ref={railWrapRef} {...(sheet === 'list' ? sheetListDrag : panelSwipe)}>
          <button className="sheet-handle" aria-label={sheet === 'list' ? 'Revenir à la carte' : `Afficher la liste (${visible.length})`} aria-expanded={sheet === 'list'} {...sheetDrag}><i /></button>
          {/* titre d'accueil, comme sur ordinateur : visible tant que la liste n'est pas ouverte en plein écran */}
          {sheet !== 'list' && (HOST ? <HostHeader host={HOST} compact /> : <h1 className="sheet-hero">{heroTitle}</h1>)}
          <SheetRow count={visible.length} label={sheetLabel} nActive={actives.length} onOpen={() => setFiltersOpen(true)} />
          {sheet !== 'list' ? (
            <div className="rail" ref={railRef} onScroll={handleRailScroll}>
              {visible.map((p, i) => (
                <PlaceCard key={p.id} place={p} km={HOST_KM?.[p.id] ?? null} eager={i < 3} big selected={selected === p.id} onOpen={open} onSelect={select} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />
              ))}
            </div>
          ) : (
            <div className="sheet-list">
              {visible.length === 0 && <p className="sidebar-empty">{emptyText({ tag, query })}</p>}
              {/* dans la liste, toucher un lieu ouvre directement sa fiche : pas de sélection affichée (contour noir) */}
              {/* du plus légendaire au moins exceptionnel, comme sur ordinateur */}
              {/* sans filtre : sommaire par pays (Cornouaille puis Léon) ; avec un filtre : liste simple des résultats */}
              {(() => {
                const card = (p, i) => <PlaceCard key={p.id} place={p} km={HOST_KM?.[p.id] ?? null} eager={i < 4} selected={false} onOpen={open} onSelect={open} visited={visited.includes(p.id)} onToggleVisited={toggleVisited} wanted={wanted.includes(p.id)} onToggleWanted={toggleWanted} />;
                return HOST ? hostList(visible, card) : actives.length || legend || query.trim() ? visible.map(card) : sommaireList(visible, card);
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
      {welcomeOpen && !place && !exploring && <Welcome onClose={closeWelcome} region={landing} />}
      {cheer && <div className={`cheer ${cheer.big ? 'is-big' : ''}`} role="status" key={cheer.title + visited.length}><span className="cheer-ico">{cheer.big ? <Icon name="trophy" size={18} /> : cheer.type && TYPE_ICONS[cheer.type] ? <TypeIcon name={cheer.type} size={22} mono="var(--green-500)" /> : <Icon name="check" size={16} stroke={3} />}</span><span className="cheer-txt"><strong>{cheer.title}</strong><small>{cheer.text}</small></span>{cheer.region && <span className="cheer-flag"><TerritoryFlag region={cheer.region} /></span>}</div>}
      {place && desktop && (
        // Ordinateur : la barre GuideMe reste à sa place et s'élargit sur toute la largeur au-dessus de la fiche
        <header className={`brand-bar fiche-bar ${sawMap.current ? 'is-from-map' : ''}`} onClickCapture={logoToMap}>
          <Brand />
          {/* le fil d'Ariane est descendu dans la fiche, au-dessus du titre : l'espace pousse les boutons à droite */}
          <div className="crumbs-slot" />
          <button className="bar-btn" data-track="fiche-carte" onClick={() => goMapPlace(place.id)}><Icon name="map" size={17} /> Carte</button>
          {/* comme sur mobile : la jauge n'apparaît qu'après une première pépite cochée « Déjà visité » (jamais à 0 %) */}
          {visited.length > 0 && <ProgressFlag region={landing} visited={visited} onSignIn={() => setSignIn('stats')} onAccount={(t = 0) => setAccount(t)} onExplore={() => openExplorer()} />}
          <ProfileMenu onOpen={open} onAccount={(t = 0) => setAccount(t)} />
        </header>
      )}
      {place && <Suspense fallback={<div className="guide-loading" aria-busy="true" />}><Guide key={place.id} place={place} onClose={close} variant="modal" full={desktop} onMap={goMapPlace} onMapRegion={goMapRegion}
        crumbs={desktop
          // ordinateur : Carte › grand pays › pays › lieu (listes au survol des territoires), au-dessus du titre
          ? <div className="guide-crumbs"><FicheCrumbs place={place} visited={visited} onMap={toMap} onMapRegion={goMapRegion} onOpen={open} onExplore={openExplorer} /></div>
          : <MobileCrumbs place={place} visited={visited} onMap={toMap} onMapRegion={goMapRegion} onOpen={open} onExplore={openExplorer} />}
        top={desktop ? null : (
          // Mobile : barre GuideMe en haut de la fiche (logo, carte, jauge, compte), qui défile avec la page
          <header className="topbar topbar--fiche" onClickCapture={logoToMap}>
            <Brand />
            <button className="bar-btn bar-btn--icon" data-track="fiche-carte" onClick={() => goMapPlace(place.id)} aria-label="Voir sur la carte"><Icon name="map" size={18} /></button>
            {/* la jauge du Finistère n'apparaît qu'après une première pépite cochée « Déjà visité » */}
            {visited.length > 0 && <ProgressFlag region={landing} visited={visited} onSignIn={() => setSignIn('stats')} onAccount={(t = 0) => setAccount(t)} onExplore={() => openExplorer()} />}
            <ProfileMenu onOpen={open} onAccount={(t = 0) => setAccount(t)} />
          </header>
        )} /></Suspense>}
      {exploring && !place && (
        <div className="explore">
          {desktop ? (
            <header className="brand-bar fiche-bar explore-bar" onClickCapture={(e) => { if (e.target.closest('.brand') && !(e.metaKey || e.ctrlKey || e.shiftKey)) { e.preventDefault(); closeExplorer(); } }}>
              <Brand />
              <div className="crumbs-slot">
                <nav className="crumbs" aria-label="Fil d'Ariane">
                  <a href={BASE} onClick={(e) => { if (!(e.metaKey || e.ctrlKey || e.shiftKey)) { e.preventDefault(); toMap(); } }}><Icon name="map" size={14} /> Carte</a>
                  <span className="crumb-sep" aria-hidden="true">/</span><span aria-current="page">Explorer</span>
                </nav>
              </div>
              <button className="bar-btn" data-track="explorer-carte" onClick={toMap}><Icon name="map" size={17} /> Carte</button>
              {visited.length > 0 && <ProgressFlag region={landing} visited={visited} onSignIn={() => setSignIn('stats')} onAccount={(t = 0) => setAccount(t)} />}
              <ProfileMenu onOpen={open} onAccount={(t = 0) => setAccount(t)} />
            </header>
          ) : (
            <header className="topbar topbar--fiche" onClickCapture={(e) => { if (e.target.closest('.brand') && !(e.metaKey || e.ctrlKey || e.shiftKey)) { e.preventDefault(); closeExplorer(); } }}>
              <Brand />
              <button className="bar-btn" data-track="explorer-carte" onClick={toMap}><Icon name="map" size={14} /> Carte</button>
              <ProfileMenu onOpen={open} onAccount={(t = 0) => setAccount(t)} />
            </header>
          )}
          <Suspense fallback={null}><ExplorePage visited={visited} wanted={wanted} onToggleVisited={toggleVisited} onToggleWanted={toggleWanted} desktop={desktop} onOpen={open} /></Suspense>
        </div>
      )}
      {geoAsk && <Suspense fallback={null}><GeoPrompt denied={geoAsk === 'denied'} onClose={() => setGeoAsk(null)} onAccept={() => mapRef.current?.locate()} onSignIn={() => { setGeoAsk(null); setSignIn(true); }} /></Suspense>}
      {gate && <Suspense fallback={null}><Auth place={getPlace(gate)} onClose={() => { if (auth.get().status === 'signed' && !progress.get().visited[gate]?.on) toggleVisited(gate); setGate(null); }} onGuest={() => setGate(null)} /></Suspense>}
      {signIn && <Suspense fallback={null}><Auth onClose={() => { if ((signIn === 'stats' || signIn === 'story') && auth.get().status === 'signed') { if (signIn === 'story') setShareStory(true); setAccount(0); } setSignIn(false); }} onGuest={() => setSignIn(false)} /></Suspense>}
      {account != null && <Suspense fallback={null}><AccountPage tab={account} shareStory={shareStory} geoOn={geoOn} onGeo={(on) => (on ? mapRef.current?.locate() : mapRef.current?.stopLocate())} visited={visited} wanted={wanted} onClose={() => { setAccount(null); setShareStory(false); }} onOpen={(id) => { setAccount(null); setShareStory(false); open(id); }} /></Suspense>}
    </div>
  );
}
