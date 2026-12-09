// Fiche : petite carte du lieu.
import { useEffect, useRef } from 'react';
import 'maplibre-gl/dist/maplibre-gl.css'; // positionnement du repère (Marker), même si la grande carte n'est pas encore chargée
import FINISTERE_MASK from '../../data/finistere.json';
import MAP_STYLE from '../../data/mapFonts.js';
import { FINISTERE_BOUNDS } from '../../data/meta.js';

// Petite carte du lieu. Avec onMap, c'est un bouton (carte figée) : un clic ouvre la grande carte, centrée sur le lieu
export function MiniMap({ place, overview, onMap }) {
  const ref = useRef(null);
  const isBtn = !!onMap;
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
            interactive: !isBtn, dragRotate: false, pitchWithRotate: false, touchPitch: false, cooperativeGestures: false,
            minZoom: 6.5, maxZoom: 15, attributionControl: false, fadeDuration: 0,
          });
          if (!isBtn) {
            map.touchZoomRotate.disableRotation();
            map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
          }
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
  }, [place, overview, isBtn]);
  const inner = (<>
    <div ref={ref} className="minimap-canvas" />
    <span className="minimap-label">{place.commune.split(' · ')[0]}</span>
  </>);
  if (onMap) return (
    <button type="button" className={`minimap minimap--btn ${overview ? 'minimap--overview' : ''}`} onClick={() => onMap(place.id)} aria-label={`Voir ${place.shortTitle} sur la carte`}>
      {inner}
      <span className="minimap-go" aria-hidden="true">Voir sur la carte</span>
    </button>
  );
  return (
    <div className={`minimap ${overview ? 'minimap--overview' : ''}`} aria-label={`Carte : ${place.shortTitle}`}>{inner}</div>
  );
}
