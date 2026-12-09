import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { prefs, setPref, consumeIntro, app, setApp, when, onChange } from '../state/index.js';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { FINISTERE_BOUNDS } from '../data/meta.js';
import FINISTERE_MASK from '../data/finistere.json';
import FINISTERE_ZONE from '../data/finistere-zone.json';
import { EMBLEMES, ZONE_FILL_MOBILE, EMBLEME_OPACITY, EMBLEME_SCALE, GRAND_FILL, TERRITOIRES, zonesPromise, loadZones, labelPoint, FILTER_TYPE, pinType, patternImage, drawWaves, drawWavesBD, homeZoom, homePadding, BD_PAINT, BD_FONT, BD_CLEAN, bdWaterFilter, appLayer, drawTrees, NO_HOVER, MAX_BOUNDS, mapStyle, prefetchTiles } from './map/theme.js';
import { PIN_STATES, drawPin, VOILE_PROGRESS, XS_PX, drawDot, pinOffsets } from './map/pins.js';
import { markerEl, clonePopCss } from './map/popover.js';

// Mobile : repères S (avec pictogramme) à partir de 280 % de la vue par défaut, noms des lieux à partir de 600 %
// (ordinateur : 400 %)
const PIN_S_FROM = 2.8;
const LABELS_MOBILE = Math.log2(6);
const LABEL_GAP_KEEP = 0.4; // écart repère / étiquette gardé (−60 %)

// ── Thème BD : sources, calques et couleur de mer, posés dans le style de départ (mapStyle) ──
const BD_SEA = '#b8e0ff';
// sources et calques propres au thème BD (le fond est la mer, la terre IGN passe au-dessus du dégradé côtier)
const BD_SOURCES = {
  'terre-bd': { type: 'geojson', data: `${import.meta.env.BASE_URL}territoires/terre.json`, tolerance: 0.25 },
  // Dégradé côtier : image pré-calculée (halo bleu autour des terres), posée sur la carte : aucun calcul au zoom
  'cote-bd': { type: 'image', url: `${import.meta.env.BASE_URL}territoires/cote-glow.webp?v=6`, coordinates: [[-6.3, 49.5], [-0.9, 49.5], [-0.9, 46.7], [-6.3, 46.7]] },
  'rive-29': { type: 'geojson', data: `${import.meta.env.BASE_URL}territoires/rive-29.json`, tolerance: 0.25 },
  'finistere-zone': { type: 'geojson', data: FINISTERE_ZONE },
};
// juste au-dessus du fond, dans cet ordre ; puis le voile vert du Finistère sous natural_earth
const BD_UNDER = [
  { id: 'cote-bd', type: 'raster', source: 'cote-bd', paint: { 'raster-opacity': 1, 'raster-resampling': 'linear', 'raster-fade-duration': 0 } },
  // opacité < 1 : la terre est dessinée dans le même passage que la carte de chaleur, donc bien par-dessus
  { id: 'terre-bd', type: 'fill', source: 'terre-bd', paint: { 'fill-color': '#e2f2c4', 'fill-opacity': 0.999, 'fill-antialias': true } },
  { id: 'terre-bd-rive', type: 'line', source: 'terre-bd', layout: { 'line-join': 'round' },
    paint: { 'line-color': '#ffffff', 'line-opacity': 0.35, 'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.6, 10, 1, 14, 1.6] } },
  { id: 'rive-29', type: 'line', source: 'rive-29', layout: { 'line-join': 'round' },
    paint: { 'line-color': '#ffffff', 'line-opacity': 1, 'line-width': ['interpolate', ['linear'], ['zoom'], 6, 1.6, 10, 3, 14, 5] } },
];
// Finistère un peu plus vert (léger voile vert limité au département)
const BD_VERT = { id: 'finistere-vert', type: 'fill', source: 'finistere-zone', paint: { 'fill-color': '#a9dc7e', 'fill-opacity': 0.28 } };
const BD = { sea: BD_SEA, sources: BD_SOURCES, under: BD_UNDER, vert: BD_VERT };

const MapView = forwardRef(function MapView({ markerSize = 'large', onZoomChange, places, selectedId, onSelect, padding, pois, visibleIds, visitedIds, onToggleVisited, wantedIds, onToggleWanted, onOpenPlace, typeFilter = null }, ref) {
  const box = useRef(null);
  const onZoomRef = useRef(onZoomChange);
  onZoomRef.current = onZoomChange;
  const map = useRef(null);
  // État interne de la carte (vue par défaut, repères, nuages, réglages d'origine du style…) : gardé ici plutôt
  // que posé sur l'objet MapLibre, pour ne jamais entrer en collision avec ses propriétés.
  const view = useRef({});
  const markers = useRef({});
  // état courant, lu par les pins de la carte et par les repères « page » créés à la demande
  const stateRef = useRef({});
  stateRef.current = { visited: visitedIds, wanted: wantedIds, visible: visibleIds, selected: selectedId, theme: markerSize, focus: stateRef.current.focus, typeFilter };
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const onToggleRef = useRef(onToggleVisited);
  onToggleRef.current = onToggleVisited;
  const onWantRef = useRef(onToggleWanted);
  onWantRef.current = onToggleWanted;
  const onOpenRef = useRef(onOpenPlace);
  onOpenRef.current = onOpenPlace;

  useImperativeHandle(ref, () => ({
    focusOn(coords, factor = 1.2) {
      const m = map.current;
      if (!m) return;
      const zoom = Math.min(m.getMaxZoom(), m.getZoom() + Math.log2(factor));
      if (window.innerWidth < 900) {
        // Mobile : zoom 130 % (ou le zoom en cours s'il est déjà plus fort), lieu + pop-over centrés
        // entre la barre GuideMe et le panneau blanc du bas ; glissement court (pas de « vol » en arc)
        const z0 = view.current.z0 ?? view.current.home?.zoom ?? m.getZoom();
        const target = Math.min(m.getMaxZoom(), Math.max(m.getZoom(), z0 + Math.log2(1.3)));
        const bar = document.querySelector('.topbar')?.getBoundingClientRect();
        const panel = document.querySelector('.rail-wrap')?.getBoundingClientRect();
        const h = m.getContainer().clientHeight;
        // sous la barre GuideMe, et sous les filtres actifs posés sur la carte s'il y en a
        const chips = document.querySelector('.map-filters')?.getBoundingClientRect();
        const top = Math.max(bar ? bar.bottom : 70, chips ? chips.bottom + 4 : 0);
        const bottom = panel ? Math.max(0, h - panel.top) : 200;
        // la pop-over s'ouvre au-dessus du pin : on centre l'ensemble pin + pop-over
        m.easeTo({ center: coords, zoom: target, padding: { top, bottom, left: 0, right: 0 }, offset: [0, 62], duration: 420, easing: (t) => 1 - (1 - t) ** 3, essential: true });
      } else {
        // Ordinateur : pin à 30 % du haut de la carte, la pop-over s'ouvre toujours dessous, centrée sous le pin
        const h = m.getContainer().clientHeight;
        // glissement court et régulier (pas de « vol » en arc : moins de tuiles à recharger, pas d'à-coups)
        m.easeTo({ center: coords, zoom, padding: { left: 0, right: 0, ...(padding || {}), top: 0, bottom: Math.round(h * 0.4) }, duration: 550, easing: (t) => 1 - (1 - t) ** 3, essential: true });
      }
    },
    flyTo(coords, zoom = 11.5) {
      map.current?.flyTo({ center: coords, zoom, padding: padding || undefined, speed: 1.4, essential: true });
    },
    fitPoints(points) {
      if (!map.current || !points.length) return;
      const b = new maplibregl.LngLatBounds(points[0], points[0]);
      points.forEach((c) => b.extend(c));
      const pad = padding ? { ...padding, left: (padding.left || 0) + 60, right: (padding.right || 0) + 150, top: (padding.top || 0) + 40 } : 60; // place pour les étiquettes à droite des points
      map.current.fitBounds(b, { padding: pad, maxZoom: 13, duration: 1000 });
    },
    zoomOutMax() {
      const m = map.current;
      if (!m) return;
      // Finistère au centre de la partie visible de la carte (à droite de la colonne sur ordinateur)
      const [[w, s], [e, n]] = FINISTERE_BOUNDS;
      const pad = window.innerWidth >= 900 ? { top: 0, bottom: 0, left: 480, right: 0 } : { top: 70, bottom: 160, left: 0, right: 0 };
      m.flyTo({ center: [(w + e) / 2, (s + n) / 2], zoom: m.getMinZoom(), padding: pad, duration: 900 });
    },
    // Met un territoire en avant (calque couleur) et le cadre dans la partie visible de la carte
    showTerritory(id, color, pad, fitId = null) {
      // Aperçu d'un territoire : aucune info-bulle de lieu ne reste ouverte sur la carte
      box.current?.querySelectorAll('.gm-marker.is-pop').forEach((x) => x.classList.remove('is-pop'));
      if (document.activeElement?.closest?.('.gm-marker')) document.activeElement.blur();
      const m = map.current;
      if (!m || !m.getLayer('territoire-fill')) return;
      if (!TERRITOIRES) { loadZones().then(() => this.showTerritory(id, color, pad, fitId)).catch(() => {}); return; }
      const f = TERRITOIRES.features.find((x) => x.properties.id === id);
      if (!f) return;
      const filter = ['==', ['get', 'id'], id];
      m.setFilter('territoire-fill', filter); m.setFilter('territoire-line', filter);
      const g = GRAND_FILL[id];
      m.setPaintProperty('territoire-fill', 'fill-color', g?.color || color);
      m.setPaintProperty('territoire-line', 'line-color', g?.color || color);
      const fillOp = window.innerWidth < 900 ? ZONE_FILL_MOBILE : (g?.opacity || 0.16);
      m.setPaintProperty('territoire-fill', 'fill-opacity', fillOp);
      m.setPaintProperty('territoire-line', 'line-opacity', 0.9);
      // Liseré blanc du trait de côte masqué : le contour coloré encadre seul la côte
      if (m.getLayer('water_outline')) m.setPaintProperty('water_outline', 'line-opacity', 0);
      const hasEmb = EMBLEMES.includes(id);
      if (hasEmb) m.setFilter('territoire-embleme', filter);
      m.setPaintProperty('territoire-embleme', 'icon-opacity', hasEmb ? EMBLEME_OPACITY[id] : 0);
      // même territoire (retour après un survol de la popup) : on ne coupe pas le survol d'un pays en cours
      const same = view.current.terrSel?.id === id;
      view.current.terrSel = { id, fill: fillOp, emb: hasEmb ? EMBLEME_OPACITY[id] : 0 };
      if (!same) this.hoverPays(null);
      else if (view.current.paysHover) this.hoverPays(...view.current.paysHover);
      const ff = (fitId && TERRITOIRES.features.find((x) => x.properties.id === fitId)) || f; // zone à cadrer
      const polys = ff.geometry.type === 'MultiPolygon' ? ff.geometry.coordinates : [ff.geometry.coordinates];
      const b = new maplibregl.LngLatBounds();
      polys.forEach((poly) => poly[0].forEach((c) => b.extend(c)));
      // MapLibre additionne le décalage déjà mémorisé par la carte (colonne de gauche, recadrage précédent)
      // à celui qu'on passe ici : on le remet à zéro sans bouger la vue, sinon la carte part dans la mer.
      const cur = m.getPadding();
      if (cur.left || cur.right || cur.top || cur.bottom) {
        m.stop();
        const c = m.getCanvas();
        const center = m.unproject([c.clientWidth / 2, c.clientHeight / 2]);
        m.jumpTo({ center, padding: { top: 0, right: 0, bottom: 0, left: 0 } });
      }
      // mobile : la carte reste à 100 % (pas de voile sombre autour du territoire)
      // popup de progression (pas de cadrage, pad nul) : voile allégé ; filtre territoire : voile plein
      const voile = window.innerWidth < 900 ? 0 : pad ? 0.5 : VOILE_PROGRESS;
      if (m.getLayer('territoire-voile')) m.setPaintProperty('territoire-voile', 'fill-opacity', voile);
      // les plages (sable) débordent du trait de côte des zones : masquées tant qu'un territoire est affiché
      if (m.getLayer('landcover_sand')) m.setLayoutProperty('landcover_sand', 'visibility', 'none');
      view.current.terrSel.voile = voile;
      if (pad) m.fitBounds(b, { padding: pad, maxZoom: 11, duration: 900, essential: true });
      if (view.current.terrDiscreet) this.territoryDiscreet(true);
    },
    // Zone du filtre territoire, filtres fermés : mer et carte reviennent à la normale (pas de voile,
    // pas de teinte ni d'emblème), seul reste le contour de la zone, plus fin et plus léger.
    // Filtres ouverts (on = false) : affichage complet de showTerritory.
    territoryDiscreet(on) {
      const m = map.current;
      if (!m || !m.getLayer('territoire-fill')) return;
      view.current.terrDiscreet = on;
      const sel = view.current.terrSel;
      if (!sel) return;
      m.setPaintProperty('territoire-fill', 'fill-opacity', on ? 0 : sel.fill);
      m.setPaintProperty('territoire-embleme', 'icon-opacity', on ? 0 : sel.emb);
      m.setPaintProperty('territoire-line', 'line-opacity', on ? 0.6 : 0.9);
      m.setPaintProperty('territoire-line', 'line-width', ['interpolate', ['linear'], ['zoom'], 7, on ? 1.2 : 2, 11, on ? 2 : 3]);
      if (m.getLayer('territoire-voile')) m.setPaintProperty('territoire-voile', 'fill-opacity', on ? 0 : sel.voile);
      if (m.getLayer('water_outline')) m.setPaintProperty('water_outline', 'line-opacity', on && !m.getContainer().classList.contains('m-bd') ? 1 : 0);
      if (m.getLayer('landcover_sand')) m.setLayoutProperty('landcover_sand', 'visibility', on ? 'visible' : 'none');
    },
    // Survol d'un pays dans la popup de progression : le grand pays reste sélectionné, le pays survolé
    // ressort (sa couleur, liseré blanc), les autres pays du grand pays sont tracés en pointillés, sans emblème.
    // id null : retour à l'affichage du territoire sélectionné.
    hoverPays(id, color, siblings = []) {
      const m = map.current;
      if (!m || !m.getLayer('pays-survol-fill')) return;
      if (id && !TERRITOIRES) { loadZones().then(() => this.hoverPays(id, color, siblings)).catch(() => {}); return; }
      const on = !!id && TERRITOIRES.features.some((x) => x.properties.id === id);
      view.current.paysHover = on ? [id, color, siblings] : null;
      if (on) {
        const f = ['==', ['get', 'id'], id];
        ['pays-survol-fill', 'pays-survol-halo', 'pays-survol-line'].forEach((l) => m.setFilter(l, f));
        m.setFilter('pays-limites', ['in', ['get', 'id'], ['literal', siblings]]);
        m.setPaintProperty('pays-survol-fill', 'fill-color', color || '#fff');
      }
      m.setPaintProperty('pays-survol-fill', 'fill-opacity', on ? 0.62 : 0);
      m.setPaintProperty('pays-survol-halo', 'line-opacity', on ? 0.55 : 0);
      m.setPaintProperty('pays-survol-line', 'line-opacity', on ? 1 : 0);
      m.setPaintProperty('pays-limites', 'line-opacity', on ? 0.6 : 0);
      // le territoire sélectionné s'efface un peu, l'emblème disparaît pendant le survol
      const sel = view.current.terrSel;
      if (sel) {
        m.setPaintProperty('territoire-fill', 'fill-opacity', on ? Math.min(sel.fill, 0.18) : sel.fill);
        m.setPaintProperty('territoire-embleme', 'icon-opacity', on ? 0 : sel.emb);
      }
    },
    // Survol d'un type de spot (popup de progression) : voile sombre, seuls les repères de ce type restent visibles
    focusType(tagId) {
      const m = map.current;
      if (!m) return;
      const box = m.getContainer();
      box.classList.toggle('is-focus', !!tagId);
      Object.entries(markers.current).forEach(([id, mk]) => {
        const p = places.find((x) => x.id === id);
        mk.getElement().classList.toggle('is-focus-hit', !!tagId && !!p?.tags?.includes(tagId));
      });
      stateRef.current.focus = tagId || null;
      view.current.syncPins?.();
      if (m.getLayer('territoire-voile')) m.setPaintProperty('territoire-voile', 'fill-opacity', tagId ? (window.innerWidth < 900 ? 0.17 : VOILE_PROGRESS) : 0);
    },
    replayIntro() { view.current.intro?.(); },
    // Vue par défaut (100 %) : utilisée quand la popup de progression s'ouvre
    // Vue d'ensemble du Finistère à un zoom donné (1 = 100 %), centrée dans l'espace libre (padding)
    homeAt(f = 1, pad) {
      const m = map.current;
      const h = view.current.start || view.current.home;
      if (!h) return;
      view.current.heldAt = Date.now(); // ce cadrage prime sur le recadrage automatique qui suit (panneau qui se réduit)
      m.stop();
      m.easeTo({ center: [-4.29, 48.23] /* milieu du Finistère (de Penmarc'h au nord du Léon) */, zoom: (view.current.z0 ?? view.current.home.zoom) + Math.log2(f), padding: pad || { top: 0, right: 0, bottom: 0, left: 0 }, duration: 600, easing: (t) => 1 - (1 - t) ** 3 });
    },
    goHome() {
      const m = map.current;
      if (!view.current.home) return;
      m.stop();
      m.easeTo({ center: (view.current.start || view.current.home).center, zoom: (view.current.start || view.current.home).zoom, padding: { top: 0, right: 0, bottom: 0, left: 0 }, duration: 700 });
    },
    clearTerritory() {
      const m = map.current;
      if (!m || !m.getLayer('territoire-fill')) return;
      m.setPaintProperty('territoire-fill', 'fill-opacity', 0);
      m.setPaintProperty('territoire-line', 'line-opacity', 0);
      m.setPaintProperty('territoire-embleme', 'icon-opacity', 0);
      view.current.terrSel = null;
      m.setPaintProperty('territoire-line', 'line-width', ['interpolate', ['linear'], ['zoom'], 7, 2, 11, 3]);
      this.hoverPays(null);
      if (m.getLayer('landcover_sand')) m.setLayoutProperty('landcover_sand', 'visibility', 'visible');
      if (m.getLayer('territoire-voile')) m.setPaintProperty('territoire-voile', 'fill-opacity', 0);
      if (m.getLayer('water_outline')) m.setPaintProperty('water_outline', 'line-opacity', m.getContainer().classList.contains('m-bd') ? 0 : 1); // thème BD : pas de liseré d'eau
    },
    zoomBy(d) {
      map.current?.easeTo({ zoom: map.current.getZoom() + d, duration: 300 });
    },
    fitFinistere() {
      map.current?.fitBounds(FINISTERE_BOUNDS, { padding: padding || 24, duration: 900 });
    },
    locate() {
      if (!navigator.geolocation) return;
      setPref({ geo: 'on' });
      watchMe(true);
    },
    // coupe la géoloc dans l'app (réglage « Ma position » ou mode test) : plus de suivi, plus de point bleu
    stopLocate() {
      setPref({ geo: 'off' });
      if (watchRef.current != null) { navigator.geolocation.clearWatch(watchRef.current); watchRef.current = null; }
      view.current.me?.remove(); view.current.me = null;
      setApp({ geo: { on: false, denied: false } });
    },
    isLocating() { return watchRef.current != null; },
  }));

  // Position de l'utilisateur : suivie en continu dès qu'il a autorisé la géolocalisation,
  // et le point reste affiché en permanence sur la carte.
  const watchRef = useRef(null);
  const flyNext = useRef(false);
  function placeMe(c) {
    const m = map.current;
    if (!m) return;
    if (!view.current.me) {
      const el = document.createElement('div');
      el.className = 'gm-me';
      view.current.me = new maplibregl.Marker({ element: el }).setLngLat(c).addTo(m);
      el.setAttribute('aria-label', 'Ma position');
    } else view.current.me.setLngLat(c);
  }
  function watchMe(fly) {
    if (!navigator.geolocation) return;
    if (fly) flyNext.current = true;
    if (watchRef.current != null) {
      if (fly && view.current.me) { map.current.flyTo({ center: view.current.me.getLngLat(), zoom: 12, padding: padding || undefined }); flyNext.current = false; }
      return;
    }
    watchRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const c = [pos.coords.longitude, pos.coords.latitude];
        placeMe(c); if (!app.get().geo.on) setApp({ geo: { on: true, denied: false } });
        if (flyNext.current && map.current) { map.current.flyTo({ center: c, zoom: 12, padding: padding || undefined }); flyNext.current = false; }
      },
      (err) => {
        if (err.code !== 1) return; // 1 = refusée par l'utilisateur ou le navigateur
        if (watchRef.current != null) navigator.geolocation.clearWatch(watchRef.current);
        watchRef.current = null; setPref({ geo: 'off' }); setApp({ geo: { on: false, denied: true } });
      },
      { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 },
    );
  }
  useEffect(() => {
    if (prefs.get().geo !== 'off') navigator.permissions?.query({ name: 'geolocation' }).then((p) => { if (p.state === 'granted') watchMe(false); }).catch(() => {});
    return () => { if (watchRef.current != null) navigator.geolocation.clearWatch(watchRef.current); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { clonePopCss(); }, []);
  // Survol d'une carte de lieu dans la colonne : le nom du lieu s'affiche sur son repère
  useEffect(() => {
    let cur = null;
    const set = (id) => {
      if (id === cur) return;
      if (cur) { const el = markers.current[cur]?.getElement(); el?.classList.remove('is-hinted'); if (el && !el.matches(':hover') && !el.classList.contains('is-selected') && !el.classList.contains('is-pop')) view.current.release?.(cur); }
      cur = id;
      if (id) view.current.ensure?.(id)?.getElement().classList.add('is-hinted');
    };
    const over = (e) => set(e.target.closest?.('.place-card[data-id]')?.dataset.id || null);
    document.addEventListener('pointerover', over);
    return () => document.removeEventListener('pointerover', over);
  }, []);

  useEffect(() => {
    view.current = {}; // nouvelle carte (liste des lieux changée) : état repart de zéro, comme l'ancien objet carte
    // Style complet dès la création (thème, réglages de l'écran) : la carte ne met ses tuiles en page qu'une fois
    const W = box.current.clientWidth || window.innerWidth, H = box.current.clientHeight || window.innerHeight;
    const m = new maplibregl.Map({
      container: box.current,
      style: mapStyle(stateRef.current.theme, { home: homeZoom(W, H, padding), mobile: window.innerWidth < 900 }, BD),
      bounds: FINISTERE_BOUNDS,
      // Vue par défaut : tout le Finistère, centré dans la partie visible (à droite de la colonne sur ordinateur), cadré serré
      fitBoundsOptions: { padding: homePadding(window.innerWidth) },
      maxBounds: MAX_BOUNDS,
      minZoom: 6,
      maxZoom: 17,
      maxPitch: 0, // carte 2D
      fadeDuration: 0, // pas de fondu des tuiles : moins de travail pendant le zoom
      refreshExpiredTiles: false,
      // Rendu net sur écrans haute densité, transitions de zoom douces
      // Téléphones : densité limitée à 1,5 (moitié moins de pixels à dessiner qu'en 2, et moins de mémoire,
      // donc moins de risque que le navigateur décharge l'onglet) ; ordinateur : jusqu'à 2
      pixelRatio: Math.min(window.devicePixelRatio || 1, 3), // résolution native de l'écran : textes des villes nets sur mobile
      cooperativeGestures: false,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
    });
    m.touchZoomRotate.disableRotation();
    // motifs du style (vagues, arbres) : dessinés à la demande
    const PATTERNS = { 'gm-waves': () => patternImage(drawWaves, 88), 'gm-trees': () => patternImage(drawTrees, 40) };
    m.on('styleimagemissing', (e) => { if (PATTERNS[e.id] && !m.hasImage(e.id)) m.addImage(e.id, PATTERNS[e.id](), { pixelRatio: 2 }); });
    // Fondu blanc le long de la colonne de navigation (sous les repères : inséré juste après le canevas)
    {
      const g = document.createElement('div'); g.className = 'map-side-fade'; m.getCanvasContainer().insertBefore(g, m.getCanvas().nextSibling);
      // Visible seulement tant que la mer occupe le bord gauche : s'efface dès qu'Ouessant touche la colonne
      const side = () => { const q = m.project([-5.14, 48.46]); g.classList.toggle('is-off', q.x < 480 + 12); };
      m.on('move', side); m.once('load', side);
    }
    if (box.current && !box.current.querySelector('.map-veil')) { const v = document.createElement('div'); v.className = 'map-veil'; v.innerHTML = '<span></span>'; box.current.appendChild(v); }
    m.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');
    // Crédits de la carte : toujours repliés au départ (bouton « i » discret)
    const foldAttrib = () => {
      const a = box.current?.querySelector('.maplibregl-ctrl-attrib');
      if (a) { a.classList.remove('maplibregl-compact-show'); a.removeAttribute('open'); }
    };
    m.once('load', foldAttrib);
    m.once('idle', foldAttrib);
    m.addControl(new maplibregl.ScaleControl({ unit: 'metric', maxWidth: 90 }), 'bottom-left');
    m.on('click', () => onSelectRef.current(null));
    // Trois paliers, comme les cartes de randonnée ou de voyage :
    //  · vue d'ensemble : un point par lieu, tous de la même taille (vert si visité) ;
    //  · zoom local : repères avec pictogramme (coche si visité), sans nom ;
    //  · zoom rapproché : repères + nom. Le survol ou la sélection montrent toujours le nom.
    // Sur petit écran, les repères arrivent un demi-niveau plus tard (moins de place).
    const onZoom = () => {
      const z = m.getZoom();
      const off = window.innerWidth < 900 ? 0.5 : 0;
      // noms des lieux affichés dès 400 % de la vue par défaut (ordinateur), dès 600 % sur mobile
      const zl = view.current.home ? view.current.home.zoom + (window.innerWidth < 900 ? LABELS_MOBILE : 2) : 11.4;
      const c = box.current?.classList;
      if (!c) return;
      c.toggle('z-dots', z < 9.6 + off);
      const zlo = window.innerWidth < 900 ? 0 : off;
      c.toggle('z-pins', z >= 9.6 + off && z < zl + zlo);
      c.toggle('z-labels', z >= zl + zlo);
      // Niveau de zoom pour l'indicateur (une mise à jour par image au plus)
      if (view.current.home) view.current.z0 = view.current.home.zoom; // 100 % = vue par défaut
      // Au-delà de 120 % de la vue par défaut, les points (et petits repères) grossissent progressivement (jusqu'à ×1,6 vers 300 %)
      if (view.current.home) {
        const pct = 2 ** (z - view.current.home.zoom);
        const k = Math.max(0, Math.min(1, (pct - 1.2) / (3 - 1.2)));
        box.current.style.setProperty('--mk', (1 + 0.6 * k * k * (3 - 2 * k)).toFixed(3));
        box.current.style.setProperty('--zp', pct.toFixed(3)); // niveau de zoom relatif (1 = vue par défaut)
        // Mobile : repères plus petits, de 30 % jusqu'à 200 % de zoom (tailles XS et S), de 15 % au-delà (comme la couche des pins)
        box.current.style.setProperty('--pin-k', window.innerWidth < 900 ? (pct < PIN_S_FROM ? '0.7' : '0.85') : '1');
      }
      if (!view.current.raf) view.current.raf = requestAnimationFrame(() => { view.current.raf = 0; const zz = m.getZoom(); onZoomRef.current?.({ z: zz, z0: view.current.z0 ?? zz }); });
      // Anciennes classes (styles existants)
      c.toggle('z-far', z < 9.6 + off);
      c.toggle('z-mid', z >= 9.6 + off && z < zl + off);
    };
    m.on('zoom', onZoom);
    m.once('load', () => {
      // Vue par défaut = 100 % ; on ne peut pas dézoomer en dessous de 70 %
      view.current.home = { center: m.getCenter(), zoom: m.getZoom() }; view.current.pinTheme?.(stateRef.current.theme); // tailles et décalages calés sur la vraie vue 100 %
      // Vue de départ : 110 % sur ordinateur (100 % reste la référence de l'indicateur de zoom).
      // On entre « dans les nuages » à 100 % puis une courte animation amène à 110 % (view.current.intro).
      const desk = window.innerWidth >= 900;
      view.current.start = { center: view.current.home.center, zoom: view.current.home.zoom + (desk ? Math.log2(1.1) : 0) };
      m.setMinZoom(view.current.home.zoom + Math.log2(0.7));
      view.current.intro = () => {
        // Téléphone : la vue ne bouge pas, les nuages s'écartent (une seule fois : à la toute première visite)
        if (!desk) {
          const seen = consumeIntro();
          if (seen) { view.current.cloudOut = 1; view.current.placeClouds?.(); return; }
          const t0 = performance.now();
          const step = (t) => { const k = Math.min(1, (t - t0) / 1400); view.current.cloudOut = 1 - (1 - k) ** 3; view.current.placeClouds?.(); if (k < 1) requestAnimationFrame(step); };
          setTimeout(() => requestAnimationFrame(step), 250);
          return;
        }
        m.stop();
        m.jumpTo({ center: view.current.home.center, zoom: view.current.home.zoom, padding: { top: 0, right: 0, bottom: 0, left: 0 } });
        m.easeTo({ zoom: view.current.start.zoom, duration: 1100, easing: (t) => 1 - (1 - t) ** 3, essential: true });
      };
      // Tout apparaît d'un coup : un voile couvre la carte jusqu'à ce que le thème et les tuiles soient prêts
      const reveal = () => {
        if (view.current.revealed) return; view.current.revealed = true;
        setApp({ mapReady: true });
        // relief (ordinateur) : chargé après l'ouverture, sauf en thème BD où il reste masqué
        if (m.getLayer('hillshade')) setTimeout(() => {
          view.current.vis = view.current.vis || {}; view.current.vis.hillshade = 'visible';
          if (!m.getContainer().classList.contains('m-bd')) m.setLayoutProperty('hillshade', 'visibility', 'visible');
        }, 1500);
        // l'ouverture dans les nuages démarre quand l'écran de chargement s'efface
        // popup d'accueil ouverte (ordinateur) : l'ouverture se joue quand on la ferme, pas cachée derrière
        if (app.get().welcomeOpen && window.innerWidth >= 900) { m.jumpTo({ center: view.current.home.center, zoom: view.current.home.zoom }); const off = onChange('welcomeOpen', (open) => { if (!open) { off(); view.current.intro(); } }); }
        else if (app.get().loaderDone) view.current.intro(); else { when('loaderDone', () => view.current.intro()); m.jumpTo({ center: view.current.home.center, zoom: view.current.home.zoom }); }
        const v = box.current?.querySelector('.map-veil');
        if (v) { v.classList.add('is-gone'); setTimeout(() => v.remove(), 600); }
      };
      const waitTheme = () => { if (view.current.themed) m.once('idle', reveal); else setTimeout(waitTheme, 60); };
      waitTheme();
      setTimeout(reveal, 5000); // filet de sécurité
      onZoom();
      // (vagues, arbres, noms de villes : réglés dans le style de départ, voir mapStyle)
      // Le Finistère en avant : le reste est grisé, la limite du département est dessinée
      m.addSource('finistere', { type: 'geojson', data: FINISTERE_MASK, tolerance: 0.6 });
      // Tous ces calques passent SOUS les noms de lieux : les textes restent nets et entiers
      const firstLabel = m.getStyle().layers.find((l) => l.type === 'symbol')?.id;
      // Voile blanc léger sur le fond de carte : les repères ressortent mieux
      m.addSource('voile', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[[-12, 44], [4, 44], [4, 52], [-12, 52], [-12, 44]]] } } });
      m.addLayer({ id: 'voile', type: 'fill', source: 'voile', paint: { 'fill-color': '#ffffff', 'fill-opacity': 0.22 } }, firstLabel);
      m.addLayer({ id: 'hors-finistere', type: 'fill', source: 'finistere', filter: ['==', ['get', 'role'], 'voisins'],
        paint: { 'fill-color': '#111111', 'fill-opacity': 0.14 } }); // au-dessus des noms : les villes hors Finistère passent sous le voile // hors Finistère : léger voile sombre
      m.addLayer({ id: 'finistere-halo', type: 'line', source: 'finistere', filter: ['==', ['get', 'role'], 'limite'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#ffffff', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 4, 12, 8] } }, firstLabel);
      m.addLayer({ id: 'finistere-limite', type: 'line', source: 'finistere', filter: ['==', ['get', 'role'], 'limite'],
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#7b6cf6', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 2, 12, 3.5], 'line-dasharray': [1.5, 1.6] } }, firstLabel);
      // Territoire mis en avant depuis la popup de progression (caché par défaut)
      const EMPTY = { type: 'FeatureCollection', features: [] };
      m.addSource('territoires', { type: 'geojson', data: EMPTY, tolerance: 0.2 });
      // Voile sombre sur toute la carte quand un territoire est mis en avant (il ressort mieux)
      m.addLayer({ id: 'territoire-voile', type: 'fill', source: 'voile', paint: { 'fill-color': '#0b0d12', 'fill-opacity': 0, 'fill-opacity-transition': { duration: 700, delay: 0 } } });
      m.addLayer({ id: 'territoire-fill', type: 'fill', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        paint: { 'fill-color': '#0173BC', 'fill-opacity': 0, 'fill-opacity-transition': { duration: 450 } } });
      m.addLayer({ id: 'territoire-line', type: 'line', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#0173BC', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 2, 11, 3], 'line-opacity': 0, 'line-opacity-transition': { duration: 450 } } });
      // Survol d'un pays dans la popup (grand pays toujours sélectionné) : limites des pays voisins en filigrane,
      // pays survolé teinté de sa couleur avec un liseré blanc lumineux
      m.addLayer({ id: 'pays-limites', type: 'line', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#fff', 'line-width': 1.2, 'line-dasharray': [2, 2], 'line-opacity': 0, 'line-opacity-transition': { duration: 300 } } });
      m.addLayer({ id: 'pays-survol-fill', type: 'fill', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        paint: { 'fill-color': '#fff', 'fill-opacity': 0, 'fill-opacity-transition': { duration: 250 } } });
      m.addLayer({ id: 'pays-survol-halo', type: 'line', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#fff', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 7, 11, 10], 'line-blur': 6, 'line-opacity': 0, 'line-opacity-transition': { duration: 250 } } });
      m.addLayer({ id: 'pays-survol-line', type: 'line', source: 'territoires', filter: ['==', ['get', 'id'], ''],
        layout: { 'line-join': 'round' },
        paint: { 'line-color': '#fff', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, 2.2, 11, 3.2], 'line-opacity': 0, 'line-opacity-transition': { duration: 250 } } });
      // Emblème du grand pays (lion du Léon, bélier de Cornouaille) en filigrane au milieu de sa zone
      m.addSource('territoire-emblemes', { type: 'geojson', data: EMPTY });
      if (m.getLayer('water_outline')) m.setPaintProperty('water_outline', 'line-opacity-transition', { duration: 450 });
      // contours des zones : chargés une fois la carte au repos (ou plus tôt si un filtre de zone les demande)
      const fillZones = () => { loadEmblemes(); return loadZones().then((d) => {
        m.getSource('territoires')?.setData(d);
        m.getSource('territoire-emblemes')?.setData({ type: 'FeatureCollection', features: EMBLEMES.map((id) => ({ type: 'Feature', properties: { id }, geometry: { type: 'Point', coordinates: labelPoint(id) } })) });
      }).catch(() => {}); };
      m.once('idle', () => (window.requestIdleCallback || setTimeout)(fillZones, { timeout: 3000 }));
      m.addLayer({ id: 'territoire-embleme', type: 'symbol', source: 'territoire-emblemes', filter: ['==', ['get', 'id'], ''],
        layout: { 'icon-image': ['concat', 'emb-', ['get', 'id']], 'icon-allow-overlap': true, 'icon-ignore-placement': true,
          'icon-size': ['interpolate', ['exponential', 2], ['zoom'], 7, ['*', EMBLEME_SCALE, 0.25], 9, ['*', EMBLEME_SCALE, 1]] },
        paint: { 'icon-opacity': 0, 'icon-opacity-transition': { duration: 450 } } });
      // emblèmes (~150 Ko) : chargés avec les contours, ils ne servent qu'au filtre de zone
      const loadEmblemes = () => EMBLEMES.forEach((id) => {
        if (m.hasImage(`emb-${id}`)) return;
        const img = new Image();
        img.onload = () => { if (!m.hasImage(`emb-${id}`)) m.addImage(`emb-${id}`, img, { pixelRatio: 2 }); };
        img.src = `${import.meta.env.BASE_URL}territoires/emblemes/${id}.svg`;
      });
      if (zonesPromise) fillZones(); // zones déjà demandées (filtre de zone ouvert très tôt)
      // Préchargement après l'affichage initial
      m.once('idle', () => setTimeout(() => (window.requestIdleCallback || setTimeout)(prefetchTiles), 20000));
      // Attribution repliée par défaut (toujours accessible par le bouton « i »)
      box.current?.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');
    });
    map.current = m;
    // outils de capture de l'aperçu (scripts/build-map-preview*.cjs, build-account-map.cjs) : seulement avec ?snapshot=1
    if (/[?&]snapshot=1/.test(location.search)) { window.__gmMap = m; window.__gmState = view.current; when('mapReady', () => { window.__gmMapReady = true; }); }

    // Repère « élément de page » créé à la demande (survol, sélection, mise en avant depuis la liste)
    const byId = Object.fromEntries(places.map((p) => [p.id, p]));
    const keep = (el) => el.matches(':hover') || ['is-pop', 'is-selected', 'is-hinted'].some((c) => el.classList.contains(c));
    view.current.ensure = (id) => {
      if (markers.current[id] || !byId[id]) return markers.current[id];
      const p = byId[id];
      const mk = new maplibregl.Marker({ element: markerEl(p, (x) => onSelectRef.current(x, true), (x) => onToggleRef.current?.(x), (x) => onWantRef.current?.(x), (x) => onOpenRef.current?.(x), stateRef.current.typeFilter), anchor: 'bottom' })
        .setLngLat(p.coords).addTo(m);
      const el = mk.getElement();
      if (p.tags?.includes('ville')) mk.setOffset(view.current.offsetAt(id));
      el.setAttribute('aria-label', `${p.shortTitle}${p.available ? '' : ' (bientôt disponible)'}`);
      const st = stateRef.current;
      const v = !!st.visited?.includes(id);
      el.classList.toggle('is-visited', v); el.style.setProperty('--c', v ? '#16a34a' : el.dataset.color);
      el.classList.toggle('is-wanted', !!st.wanted?.includes(id));
      el.classList.toggle('is-hidden', !!st.visible && !st.visible.includes(id));
      el.classList.toggle('is-selected', id === st.selected);
      el.classList.toggle('is-focus-hit', !!st.focus && !!p.tags?.includes(st.focus));
      el.addEventListener('mouseleave', () => setTimeout(() => { if (markers.current[id] && !keep(el)) view.current.release(id); }, 260));
      // Pop-over ouverte au survol : les autres repères se figent (plus de survol, plus de mouvement) et pâlissent
      if (p.available && !NO_HOVER) {
        // vrai survol seulement (la sélection simule un mouseenter pour précharger la photo : elle ne doit rien figer)
        el.addEventListener('mouseenter', (e) => { if (!e.isTrusted) return; box.current?.classList.add('is-popping'); view.current.syncPins?.(); });
        el.addEventListener('mouseleave', () => { box.current?.classList.remove('is-popping'); view.current.syncPins?.(); });
      }
      markers.current[id] = mk;
      view.current.syncPins?.();
      return mk;
    };
    // décalage courant d'un lieu (interpolé entre les niveaux calculés), appliqué aux repères « page »
    view.current.offsetAt = (id) => {
      const t = view.current.pinOff; if (!t) return [0, 0];
      const z = m.getZoom(); const { zs, offs } = t;
      let i = zs.findIndex((x) => x >= z); if (i < 0) return offs[offs.length - 1][id] || [0, 0]; if (i === 0) return offs[0][id] || [0, 0];
      const a = offs[i - 1][id] || [0, 0]; const b = offs[i][id] || [0, 0]; const k = (z - zs[i - 1]) / (zs[i] - zs[i - 1]);
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    };
    view.current.offsetMarkers = () => Object.entries(markers.current).forEach(([id, mk]) => { if (byId[id]?.tags?.includes('ville')) { const [x, y] = view.current.offsetAt(id); mk.setOffset([x, y]); } });
    m.on('zoom', () => view.current.offsetMarkers());
    // Filet de sécurité : le navigateur n'envoie pas toujours « mouseleave » quand la souris quitte vite une grande
    // pop-over (la carte restait figée, pins estompés et non survolables). On vérifie l'état réel au mouvement suivant.
    box.current.addEventListener('mousemove', () => {
      const b0 = box.current;
      if (!b0?.classList.contains('is-popping') || b0.querySelector('.gm-marker:hover')) return;
      b0.classList.remove('is-popping');
      Object.entries(markers.current).forEach(([id, mk]) => { if (!keep(mk.getElement())) view.current.release(id); });
      view.current.syncPins?.();
    }, { passive: true });
    view.current.release = (id) => { const mk = markers.current[id]; if (!mk) return; mk.remove(); delete markers.current[id]; view.current.syncPins?.(); };
    // Couche des pins : thème (BD ou icônes), état (visité, to-do), filtre (catégories), opacité (aperçus)
    const pinData = () => ({ type: 'FeatureCollection', features: places.filter((p) => p.available).map((p) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: p.coords },
      properties: { id: p.id, name: p.shortTitle, type: pinType(p, stateRef.current.typeFilter), tags: p.tags || [], st: stateRef.current.visited?.includes(p.id) ? 'v' : stateRef.current.wanted?.includes(p.id) ? 'w' : 'n' } })) });
    view.current.pinData = () => m.getSource('gm-places')?.setData(pinData());
    view.current.syncPins = () => {
      if (!m.getLayer('gm-pins')) return;
      const st = stateRef.current;
      const vis = st.visible ? ['in', ['get', 'id'], ['literal', st.visible]] : true;
      const flt = ['all', vis, ['!', ['in', ['get', 'id'], ['literal', Object.keys(markers.current)]]]];
      m.setFilter('gm-pins', flt);
      if (m.getLayer('gm-dots')) m.setFilter('gm-dots', flt);
      if (m.getLayer('gm-pin-labels')) m.setFilter('gm-pin-labels', flt);
      // estompés : survol des territoires, aperçu d'un type, lieu sélectionné (mobile)
      // d'après l'état réel (un repère retiré pendant le survol laissait la classe is-popping et estompait tout)
      // (pop-over survolée seulement : une pop-over ouverte au clic n'estompe pas les autres pins)
      const popping = !!box.current?.querySelector('.gm-marker.is-available:hover');
      if (!popping) box.current?.classList.remove('is-popping');
      const op = box.current?.classList.contains('is-terr-hover') ? 0.35
        : popping && window.innerWidth >= 900 ? 0.5
        : st.focus ? ['case', ['in', st.focus, ['get', 'tags']], 1, 0.1]
        : st.selected && window.innerWidth < 900 ? 0.8 : 1;
      m.setPaintProperty('gm-pins', 'icon-opacity', op);
      if (m.getLayer('gm-dots')) m.setPaintProperty('gm-dots', 'icon-opacity', op);
      if (m.getLayer('gm-pin-labels')) { m.setPaintProperty('gm-pin-labels', 'icon-opacity', op); m.setPaintProperty('gm-pin-labels', 'text-opacity', op); }
    };
    view.current.pinTheme = (theme) => {
      if (!m.getLayer('gm-pins')) return;
      const h = view.current.home?.zoom ?? 7.4;
      const base = theme === 'bd' ? (window.innerWidth < 900 ? 0.773 : 0.8) : (window.innerWidth < 900 ? 1.207 : 0.875); // mobile : +15 % puis +20 % // = tailles des repères « page »
      const [lo, hi] = theme === 'bd' ? [0.7, 0.95] : [0.6, 0.92];
      const mobile = window.innerWidth < 900;
      // Mobile : point XS jusqu'à 280 %, qui grossit avec le zoom (plus discret à 70 %, plus lisible vers 200 %),
      // puis petit repère S avec pictogramme à 280 %, qui grandit jusqu'à la taille normale vers 400 %
      const zx = h + Math.log2(PIN_S_FROM);
      const S = lo * base * 0.7; const L = hi * base * 0.85;
      const at = (pct) => h + Math.log2(pct);
      const stops = mobile ? [[at(0.7), 0.75], [at(1.2), 1], [at(2), 1.25], [zx - 0.001, 1.4], [zx, S * 1.15], [at(4), L]] : [[h, lo * base], [h + 0.64, hi * base]];
      const sizeAt = (z) => { if (z <= stops[0][0]) return stops[0][1]; for (let i = 1; i < stops.length; i++) { const [z1, v1] = stops[i]; const [z0, v0] = stops[i - 1]; if (z <= z1) return v0 + ((v1 - v0) * (z - z0)) / (z1 - z0); } return stops[stops.length - 1][1]; };
      const isXs = (z) => mobile && z < zx;
      const diamAt = (z) => (isXs(z) ? XS_PX * sizeAt(z) : (theme === 'bd' ? 44 : 36) * sizeAt(z));
      // Écart entre pins voisins : serré en vue d'ensemble (les pins se chevauchent d’environ 40 % à 100 %),
      // puis complet à partir de 300 % de zoom, où les pins sont grands et bien séparés
      // (ordinateur seulement : sur mobile, points et petits pins gardent leur écart)
      const tight = (z) => (mobile ? 1 : Math.min(1, Math.max(0.6, 0.6 + (0.4 * (z - h)) / Math.log2(3))));
      const gapAt = (z) => (tight(z) < 1 ? diamAt(z) * tight(z) - 2 : diamAt(z));
      const pinImg = ['concat', theme === 'bd' ? 'bd' : 'app', '-', ['get', 'type'], '-', ['get', 'st']];
      // Mobile : points et repères dans deux calques séparés, qui se relaient exactement à 280 % (une image qui
      // change avec le zoom n'est recalculée qu'aux niveaux entiers des tuiles : le relais tombait plus loin,
      // et les points prenaient entre-temps la taille, minuscule pour eux, des repères)
      m.setLayoutProperty('gm-pins', 'icon-image', pinImg);
      m.setLayoutProperty('gm-pins', 'icon-size', ['interpolate', ['linear'], ['zoom'], ...(mobile ? stops.filter(([z]) => z >= zx) : stops).flat()]);
      if (mobile && m.getLayer('gm-dots')) {
        m.setLayoutProperty('gm-dots', 'icon-image', ['concat', 'xs-', ['get', 'st']]);
        m.setLayoutProperty('gm-dots', 'icon-size', ['interpolate', ['linear'], ['zoom'], ...stops.filter(([z]) => z < zx).flat()]);
        m.setLayerZoomRange('gm-dots', 0, zx);
        m.setLayerZoomRange('gm-pins', zx, 24);
      }
      PIN_STATES.forEach((st) => { if (!m.hasImage(`xs-${st}`)) m.addImage(`xs-${st}`, drawDot(st), { pixelRatio: 2 }); });
      // Décalage des villes trop proches d'un autre lieu (en px écran, converti dans l'unité de icon-offset)
      const z0 = m.getMinZoom(); const zs = [];
      for (let z = z0; z <= h + 6; z += 0.25) zs.push(+z.toFixed(3));
      if (mobile) zs.push(zx - 0.001, zx);
      zs.sort((a, b) => a - b);
      const offs = pinOffsets(places, zs, gapAt);
      view.current.pinOff = { zs, offs };
      const atI = (i, f) => { const ids = Object.keys(offs[i]); return ids.length ? ['match', ['get', 'id'], ...ids.flatMap((id) => [id, ['literal', f(offs[i][id], zs[i])]]), ['literal', f([0, 0], zs[i])]] : ['literal', f([0, 0], zs[i])]; };
      const curve = (f) => ['interpolate', ['linear'], ['zoom'], ...zs.flatMap((z, i) => [z, atI(i, f)])];
      m.setLayoutProperty('gm-pins', 'icon-offset', curve(([x, y], z) => [x / sizeAt(z), y / sizeAt(z)]));
      if (m.getLayer('gm-dots')) m.setLayoutProperty('gm-dots', 'icon-offset', curve(([x, y], z) => [x / sizeAt(z), y / sizeAt(z)]));
      // Étiquette sous le pin : écart entre le bas du repère et l'étiquette réduit de 60 % (ordinateur et mobile)
      const zLab = h + (mobile ? LABELS_MOBILE : 2);
      const r = diamAt(zLab) / 2; const before = (theme === 'bd' ? 2.8 : 2.4) * 13;
      const lab = (r + LABEL_GAP_KEEP * (before - r)) / 13;
      if (m.getLayer('gm-pin-labels')) m.setLayoutProperty('gm-pin-labels', 'text-offset', curve(([x, y]) => [x / 13, lab + y / 13]));
      view.current.offsetMarkers?.();
      const types = [...new Set([...places.map((p) => pinType(p)), ...Object.values(FILTER_TYPE)])];
      types.forEach((t) => PIN_STATES.forEach((st) => {
        const name = `${theme === 'bd' ? 'bd' : 'app'}-${t}-${st}`;
        if (!m.hasImage(name)) drawPin(theme === 'bd' ? 'bd' : 'app', t, st).then((im) => { if (!m.hasImage(name)) m.addImage(name, im, { pixelRatio: 2 }); });
      }));
    };
    const addPins = () => {
      if (m.getSource('gm-places')) return;
      m.addSource('gm-places', { type: 'geojson', data: pinData() });
      const zl = (view.current.home?.zoom ?? 9.4) + (window.innerWidth < 900 ? LABELS_MOBILE : 2);
      m.addLayer({ id: 'gm-pins', type: 'symbol', source: 'gm-places',
        layout: { 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'icon-anchor': 'center', 'icon-image': '',
        },
        paint: { 'icon-opacity-transition': { duration: 200 } } });
      // Mobile : points (vue d'ensemble), relayés par les repères à 280 % (voir pinTheme)
      if (window.innerWidth < 900) m.addLayer({ id: 'gm-dots', type: 'symbol', source: 'gm-places',
        layout: { 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'icon-anchor': 'center', 'icon-image': '' },
        paint: { 'icon-opacity-transition': { duration: 200 } } });
      // Noms des lieux en zoom rapproché : étiquette noire, texte blanc (même rendu que le nom au survol)
      const tok = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
      if (!m.hasImage('gm-label-bg')) {
        const r = 8 * 2, w = 48 * 2, hh = 32 * 2; // rayon --r-sm, image étirable (x2 pour les écrans Retina)
        const cv = document.createElement('canvas'); cv.width = w; cv.height = hh;
        const cx = cv.getContext('2d'); cx.fillStyle = tok('--g-900'); cx.beginPath(); cx.roundRect(0, 0, w, hh, r); cx.fill();
        m.addImage('gm-label-bg', cx.getImageData(0, 0, w, hh), { pixelRatio: 2, stretchX: [[r, w - r]], stretchY: [[r, hh - r]], content: [8, 8, w - 8, hh - 8] });
      }
      m.addLayer({ id: 'gm-pin-labels', type: 'symbol', source: 'gm-places', minzoom: zl,
        layout: { 'text-field': ['get', 'name'], 'text-font': ['Rubik SemiBold'], 'text-size': 13, 'text-anchor': 'top', 'text-offset': [0, 2], 'text-optional': true,
          'icon-image': 'gm-label-bg', 'icon-text-fit': 'both', 'icon-text-fit-padding': [1, 8, 1, 8], 'icon-anchor': 'top', 'icon-offset': [0, 0] },
        paint: { 'text-color': tok('--g-0'), 'icon-opacity-transition': { duration: 200 }, 'text-opacity-transition': { duration: 200 } } }, 'gm-pins');
      view.current.pinTheme(stateRef.current.theme);
      view.current.syncPins();
      // survol (souris) : le repère « page » prend le relais pour l'info-bulle ; toucher : sélection
      // les repères « page » qui ne servent plus (ni survolés, ni sélectionnés, ni mis en avant) redeviennent des pins
      const tidy = (except) => Object.keys(markers.current).forEach((x) => { const el = markers.current[x].getElement(); if (x !== except && !keep(el)) view.current.release(x); });
      m.on('mousemove', 'gm-pins', (e) => { if (box.current?.classList.contains('is-terr-hover') || NO_HOVER || box.current?.classList.contains('is-popping')) return; /* écran tactile : pas de survol (sinon le pin touché est remplacé avant le clic) */ m.getCanvas().style.cursor = 'pointer'; const id = e.features?.[0]?.properties.id; if (id) { tidy(id); view.current.ensure(id); } });
      m.on('mouseleave', 'gm-pins', () => { m.getCanvas().style.cursor = ''; setTimeout(() => tidy(null), 300); });
      m.on('click', 'gm-pins', (e) => { const id = e.features?.[0]?.properties.id; if (id) onSelectRef.current(id, true); });
      if (m.getLayer('gm-dots')) m.on('click', 'gm-dots', (e) => { const id = e.features?.[0]?.properties.id; if (id) onSelectRef.current(id, true); });
    };
    if (m.loaded()) addPins(); else m.once('load', addPins);
    onZoom();
    return () => m.remove();
  }, [places]); // eslint-disable-line react-hooks/exhaustive-deps -- marges de départ seulement (le recadrage suit padding)

  // Recadrage quand la place disponible change (panneau latéral, carrousel)
  useEffect(() => {
    if (!map.current || !padding) return;
    if (Date.now() - (view.current.heldAt || 0) < 1000) return; // un cadrage vient d'être demandé (popup de progression)
    map.current.fitBounds(FINISTERE_BOUNDS, { padding, duration: 0 });
  }, [padding?.left, padding?.bottom]); // eslint-disable-line react-hooks/exhaustive-deps

  // Filtre de type : les pins prennent l'icône du filtre ; les repères « page » sont recréés avec la bonne icône
  const filterKey = (typeFilter || []).join();
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    view.current.pinData?.();
    Object.keys(markers.current).forEach((id) => view.current.release?.(id));
    if (selectedId) view.current.ensure?.(selectedId);
  }, [filterKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Points secondaires d'une fiche ouverte (phare, statue, baie…)
  useEffect(() => {
    if (!map.current || !pois?.length) return;
    const list = pois.map((p) => {
      const el = document.createElement('div');
      el.className = 'gm-poi';
      el.innerHTML = '<span class="gm-poi-dot"></span><span class="gm-poi-label"></span>';
      el.lastChild.textContent = p.name;
      const mk = new maplibregl.Marker({ element: el, anchor: 'left' }).setLngLat(p.coords).addTo(map.current);
      el.removeAttribute('aria-label'); el.setAttribute('aria-hidden', 'true');
      return mk;
    });
    return () => list.forEach((mk) => mk.remove());
  }, [pois]);

  // Lieux visités : épingle verte et petite coche
  useEffect(() => {
    Object.entries(markers.current).forEach(([id, mk]) => {
      const el = mk.getElement();
      const v = !!visitedIds?.includes(id);
      el.classList.toggle('is-visited', v);
      el.style.setProperty('--c', v ? '#16a34a' : el.dataset.color);
    });
    view.current.pinData?.();
  }, [visitedIds?.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  // « Je veux y aller » : petit drapeau orange sur le repère
  useEffect(() => {
    Object.entries(markers.current).forEach(([id, mk]) => mk.getElement().classList.toggle('is-wanted', !!wantedIds?.includes(id)));
    view.current.pinData?.();
  }, [wantedIds?.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  // Repères masqués par le filtre de catégorie
  useEffect(() => {
    Object.entries(markers.current).forEach(([id, mk]) => {
      mk.getElement().classList.toggle('is-hidden', !!visibleIds && !visibleIds.includes(id));
    });
    view.current.syncPins?.();
  }, [visibleIds?.join()]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    // un lieu est sélectionné : les autres repères s'estompent un peu (mobile)
    box.current?.classList.toggle('has-pop', !!selectedId);
    if (selectedId) view.current.ensure?.(selectedId);
    view.current.syncPins?.();
    Object.entries(markers.current).forEach(([id, mk]) => {
      mk.getElement().classList.toggle('is-selected', id === selectedId);
      mk.getElement().classList.remove('is-pop');
      // ancien lieu sélectionné, plus survolé : il redevient un simple pin de la carte
      if (id !== selectedId) setTimeout(() => { const el = mk.getElement(); if (markers.current[id] === mk && !el.matches(':hover') && !el.classList.contains('is-hinted') && !el.classList.contains('is-pop')) view.current.release?.(id); }, 50);
    });
    // Sélection (clic sur une mini-carte ou un repère) : l'info-bulle s'ouvre, une fois la carte arrivée
    const el = selectedId && markers.current[selectedId]?.getElement();
    if (!el || !el.classList.contains('is-available')) return undefined;
    const desk = window.innerWidth >= 900;
    // la photo se charge dès le clic, pendant que la carte glisse
    if (desk) el.dispatchEvent(new Event('mouseenter'));
    let done = false;
    const open = () => {
      if (done) return; done = true;
      if (!desk) el.dispatchEvent(new Event('mouseenter')); // charge la photo
      if (desk) el.classList.add('pop-below', 'is-pop-in'); // ordinateur : toujours sous le pin (placé à 30 % du haut), en fondu
      el.classList.add('is-pop');
      view.current.syncPins?.();
    };
    // ordinateur : on ouvre quand la carte est arrivée (rien ne bouge sous la pop-over) ; mobile : dès le toucher
    const m1 = map.current;
    if (desk) m1?.once('moveend', open);
    const t = setTimeout(open, desk ? 700 : 30);
    return () => { clearTimeout(t); m1?.off('moveend', open); el.classList.remove('is-pop-in'); };
  }, [selectedId]);

  // Une autre info-bulle survolée, ou un clic sur le fond de carte : on referme celle de la sélection
  useEffect(() => {
    const node = box.current;
    if (!node) return undefined;
    const close = (e) => {
      const m = e.target.closest?.('.gm-marker');
      if (e.type === 'mouseover' && (!m || m.classList.contains('is-pop'))) return;
      // toucher la pop-over ouverte (Voir la fiche, to-do, visité) : elle doit rester ouverte pour recevoir le clic
      if (m?.classList.contains('is-pop')) return;
      node.querySelectorAll('.gm-marker.is-pop').forEach((x) => x.classList.remove('is-pop'));
      view.current.syncPins?.();
    };
    node.addEventListener('mouseover', close);
    node.addEventListener('pointerdown', close);
    // demandé ailleurs dans l'app (survol des territoires de la progression) : tout refermer
    const closeAll = () => node.querySelectorAll('.gm-marker.is-pop').forEach((x) => x.classList.remove('is-pop'));
    const offPops = onChange('closePops', closeAll);
    // survol des drapeaux de territoires : repères estompés et inactifs
    const offTerr = onChange('terrHover', (on) => { node.classList.toggle('is-terr-hover', !!on); view.current.syncPins?.(); });
    return () => { node.removeEventListener('mouseover', close); node.removeEventListener('pointerdown', close); offPops(); offTerr(); };
  }, []);

  // Taille des repères choisie par l'utilisateur : petit (point), moyen (point avec pictogramme), gros (repère)
  useEffect(() => {
    const c = box.current?.classList;
    if (!c) return;
    ['small', 'medium', 'large', 'app', 'bd'].forEach((s) => c.toggle(`m-${s}`, s === markerSize));
    view.current.pinTheme?.(markerSize);
    // Style BD : les textes de la carte passent dans la typo du logo (Mochiy Pop One)
    let m;
    const fonts = () => {
      if (!m) return false;
      // polices d'origine : celles du style Icônes (la carte a pu être créée directement en BD)
      if (!view.current.fonts) view.current.fonts = Object.fromEntries(m.getStyle().layers.filter((l) => l.layout?.['text-font'] && !l.id.startsWith('gm-pin')).map((l) => [l.id, [appLayer(l.id)?.layout?.['text-font'] || l.layout['text-font'], l.layout['text-size']]]));
      // noms de lieux (villes, villages) : 36 % plus petits ; mers et rivières : 20 %
      Object.entries(view.current.fonts).forEach(([id, [f, size]]) => {
        try { m.setLayoutProperty(id, 'text-font', markerSize === 'bd' ? BD_FONT : f); /* tailles d'origine (la réduction prévue pour le thème BD n'a jamais été appliquée : le rendu validé la garde ainsi) */ } catch (e) { /* calque absent */ }
      });
      return true;
    };
    const theme = () => {
      if (!view.current.home) return false; // (fonts() vient de modifier le style : isStyleLoaded() peut être faux)
      const bd = markerSize === 'bd';
      if (!view.current.bdOrig) view.current.bdOrig = BD_PAINT.map(([id, k]) => [id, k, appLayer(id) ? appLayer(id).paint?.[k] : m.getLayer(id) ? m.getPaintProperty(id, k) : undefined]);
      (bd ? BD_PAINT : view.current.bdOrig).forEach(([id, k, v]) => { if (m.getLayer(id)) try { m.setPaintProperty(id, k, v === undefined ? null : v); } catch (e) { /* propriété absente */ } });
      // Thème BD « carte jouet » : le fond est la mer, une couche « terre » (contours IGN) passe au-dessus
      // du dégradé côtier : le bleu ne déborde jamais sur les terres.
      // (carte créée en Icônes puis passée en BD : mêmes sources et calques que mapStyle('bd'), voir theme.js)
      if (bd && !m.getSource('terre-bd')) {
        const first = m.getStyle().layers[1].id; // juste au-dessus du fond
        ['terre-bd', 'cote-bd', 'rive-29'].forEach((id) => m.addSource(id, BD_SOURCES[id]));
        BD_UNDER.forEach((l) => m.addLayer(l, first));
      }
      // Vue du ciel : 4 gros nuages aux coins de la partie visible (référence : vue 110 %).
      // Performances : chaque nuage est dessiné une seule fois en image (flou compris) ; ensuite on ne fait que
      // le déplacer / l'agrandir (transform, géré par la carte graphique), uniquement quand la carte bouge.
      // La dérive horizontale est une animation CSS (aucun calcul JavaScript en continu).
      if (!view.current.clouds) {
        const host = m.getCanvasContainer();
        const o = document.createElement('div');
        o.className = 'gm-sky';
        const rnd = () => Math.random();
        // haut-gauche dans le coin, haut-droite à cheval sur la baie de Morlaix, bas-gauche sur le Cap Sizun, bas-droite sur Concarneau
        const clouds = [[-1, -1, [-5.05, 48.66], 0, 20], [1, -1, [-3.82, 48.78], 300, 12], [-1, 1, [-4.72, 47.8], 0, 25], [1, 1, [-3.86, 47.97], 60, -40]].map(([sx, sy, g, ox, oy]) => ({ sx, sy, g, ox, oy, s: 1.45 + rnd() * 0.25 }));
        // ox / oy : réglage fin de la position à l'ouverture (pixels, vue 90 %)
        const GULLS = [];
        const cloudPath = () => {
          const n = 3 + Math.floor(rnd() * 3), x0 = 40, x1 = 280, base = 112;
          const xs = [x0]; for (let j = 1; j < n; j++) xs.push(x0 + ((x1 - x0) * j) / n + (rnd() - 0.5) * 30); xs.push(x1);
          const ys = xs.map((x, j) => (j === 0 || j === xs.length - 1 ? base - 18 : base - 34 - rnd() * 30));
          let d = `M${x0} ${base} C${x0 - 26} ${base} ${x0 - 22} ${ys[0] - 4} ${x0} ${ys[0]}`;
          for (let j = 1; j < xs.length; j++) {
            const w = xs[j] - xs[j - 1], h = 30 + rnd() * 34 + (j === 1 || j === xs.length - 1 ? 0 : 14);
            d += ` C${(xs[j - 1] - w * 0.15).toFixed(0)} ${(ys[j - 1] - h).toFixed(0)} ${(xs[j] + w * 0.15).toFixed(0)} ${(ys[j] - h).toFixed(0)} ${xs[j].toFixed(0)} ${ys[j].toFixed(0)}`;
          }
          d += ` C${x1 + 22} ${ys[ys.length - 1] + 4} ${x1 + 26} ${base} ${x1} ${base}`;
          const m2 = 3 + Math.floor(rnd() * 3); let px = x1;
          for (let j = 1; j <= m2; j++) { const nx = x1 - ((x1 - x0) * j) / m2, dip = 8 + rnd() * 10; d += ` C${(px - 6).toFixed(0)} ${(base + dip).toFixed(0)} ${(nx + 6).toFixed(0)} ${(base + dip).toFixed(0)} ${nx.toFixed(0)} ${base}`; px = nx; }
          return d + 'Z';
        };
        // image du nuage (2× pour rester net une fois agrandi), flou intégré une fois pour toutes
        const cloudImage = (el) => {
          const d = cloudPath();
          // zones plus transparentes à l'intérieur du nuage (dégradés doux, placés au hasard)
          let grads = '', holes = '';
          for (let h = 0; h < 3; h++) {
            grads += `<radialGradient id="h${h}"><stop offset="0" stop-color="#000" stop-opacity="${(0.35 + rnd() * 0.25).toFixed(2)}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>`;
            holes += `<ellipse cx="${(70 + rnd() * 180).toFixed(0)}" cy="${(60 + rnd() * 45).toFixed(0)}" rx="${(30 + rnd() * 35).toFixed(0)}" ry="${(18 + rnd() * 20).toFixed(0)}" fill="url(#h${h})"/>`;
          }
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" width="640" height="320"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient>${grads}<filter id="f" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs><mask id="mk"><rect width="320" height="160" fill="#fff"/>${holes}</mask><g filter="url(#f)"><path d="${d}" transform="translate(8 18)" fill="rgba(20,70,110,.14)"/><path d="${d}" fill="url(#lg)" mask="url(#mk)"/></g></svg>`;
          // dessiné une fois dans un <canvas> (même rendu qu'une image) : un décor n'est pas pris par les
          // navigateurs pour le « plus grand élément affiché » de la page (mesure LCP des Core Web Vitals)
          const img = new Image();
          img.onload = () => {
            try { el.getContext('2d').drawImage(img, 0, 0); el.classList.add('is-ready'); } catch (e) { /* nuage absent */ }
          };
          img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        };
        o.innerHTML = clouds.map((cl, i) => `<div class="gm-cloud-pos"><canvas class="gm-cloud" width="640" height="320" aria-hidden="true" style="animation-duration:${(46 + rnd() * 30).toFixed(0)}s;animation-delay:-${(rnd() * 40).toFixed(0)}s;animation-direction:${i % 2 ? 'alternate' : 'alternate-reverse'}"></canvas></div>`).join('')
          + GULLS.map(() => '<svg class="gm-gull" viewBox="0 0 22 10"><path d="M1 8 Q6 1 11 7 Q16 1 21 8"/></svg>').join('');
        host.appendChild(o); // devant la carte et les repères (on traverse les nuages en zoomant)
        const els = [...o.children];
        els.slice(0, 4).forEach((el) => cloudImage(el.firstChild));
        const place = () => {
          if (o.style.display === 'none') return;
          const r = 2 ** (m.getZoom() - view.current.home.zoom); // 1 = 100 % ; ouverture à 90 %
          const W = m.getCanvas().clientWidth, H = m.getCanvas().clientHeight;
          const vl = window.innerWidth >= 900 ? Math.min(W * 0.5, 480) : 0; // colonne de navigation
          const vw = W - vl;
          const f = Math.max(view.current.cloudOut || 0, Math.max(0, Math.min(1, (r - 1) / 0.1))); // de 100 à 110 % (ou intro mobile) : départ vers les coins
          const op = r < 0.9 ? Math.max(0, (r - 0.7) / 0.2) : 1 - f; // s'estompent en dézoomant, et en partant
          o.style.visibility = op <= 0.01 ? 'hidden' : '';
          if (op > 0.01) {
            const push = f * f * 0.9; // départ rapide en fin de course
            clouds.forEach((cl, i) => {
              const q = m.project(cl.g); // accroché à la carte : en dézoomant il reste à sa place
              const z = r / 0.9; const x = q.x + cl.ox * z + cl.sx * push * vw, y = q.y + cl.oy * z + cl.sy * push * H;
              const sc = cl.s * (r / 0.9) * (1 + f * 0.6); // grossit en zoomant
              els[i].style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(sc * 1.3).toFixed(3)}, ${sc.toFixed(3)})`;
            });
          }
          o.style.opacity = op.toFixed(3);
          GULLS.forEach(([lng, lat], j) => { const q = m.project([lng, lat]); els[4 + j].style.transform = `translate3d(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px, 0)`; });
        };
        m.on('move', place); m.on('resize', place); place();
        view.current.clouds = o; view.current.placeClouds = place;
      }
      // Finistère un peu plus vert (léger voile vert limité au département)
      if (bd && !m.getLayer('finistere-vert')) {
        if (!m.getSource('finistere-zone')) m.addSource('finistere-zone', BD_SOURCES['finistere-zone']);
        m.addLayer(BD_VERT, m.getLayer('natural_earth') ? 'natural_earth' : undefined);
      }
      if (m.getLayer('finistere-vert')) m.setLayoutProperty('finistere-vert', 'visibility', bd ? 'visible' : 'none');
      view.current.clouds.style.display = bd ? '' : 'none';
      // couleurs mer / terre du thème BD
      if (!bd && m.getLayer('background')) m.setPaintProperty('background', 'background-pattern', null);
      if (bd) {
        const sea = BD_SEA;
        m.setPaintProperty('background', 'background-color', sea); m.getContainer().style.background = sea;
        // Vagues du thème BD, version légère : la couleur de la mer et les vagues forment un seul motif répété
        // par le fond de carte (une seule surface à peindre, aucune géométrie à traiter), au lieu d'un calque
        // de motif posé sur tous les polygones d'eau des tuiles.
        const seaImg = `gm-sea-${sea.slice(1)}`;
        if (!m.hasImage(seaImg)) m.addImage(seaImg, patternImage((ctx, n) => { ctx.fillStyle = sea; ctx.fillRect(0, 0, n, n); drawWavesBD(ctx); }, 40), { pixelRatio: 2 });
        m.setPaintProperty('background', 'background-pattern', seaImg);
      }
      view.current.themed = true;
      if (bd) view.current.placeClouds?.();
      ['cote-bd', 'water_waves_bd', 'terre-bd', 'terre-bd-rive', 'rive-29'].forEach((id) => { if (m.getLayer(id)) m.setLayoutProperty(id, 'visibility', bd ? 'visible' : 'none'); });
      // Carte très épurée : on masque les détails (bâtiments, petites routes, voies ferrées, limites communales)
      const CLEAN = m.getStyle().layers.filter((l) => BD_CLEAN.test(l.id)).map((l) => l.id);
      CLEAN.forEach((id) => { if (!view.current.vis) view.current.vis = {}; if (!(id in view.current.vis)) view.current.vis[id] = appLayer(id)?.layout?.visibility || 'visible'; m.setLayoutProperty(id, 'visibility', bd ? 'none' : view.current.vis[id]); });
      // L'eau d'OpenMapTiles ne sert plus qu'aux lacs et rivières (au-dessus de la terre)
      if (!('water' in (view.current.filt || {}))) { view.current.filt = { water: appLayer('water')?.filter ?? m.getFilter('water') }; }
      m.setFilter('water', bd ? bdWaterFilter(view.current.filt.water) : view.current.filt.water);
      
      return true;
    };
    // La carte peut ne pas être prête au premier rendu : on réessaie jusqu'à ce qu'elle le soit
    let t;
    const run = () => { m = map.current; if (!m || !m.isStyleLoaded() || !view.current.home) { t = setTimeout(run, 250); return; } theme(); fonts(); };
    run();
    return () => clearTimeout(t);
  }, [markerSize]);

  return <div ref={box} className="map" data-pop="t-tall" role="application" aria-label="Carte du Finistère" />; // info-bulle : photo plein cadre, titre sur le fondu
});

export default MapView;

