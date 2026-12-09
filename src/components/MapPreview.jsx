import { useEffect, useState } from 'react';
import { previewRect } from '../lib/mapPreview.js';
import { consumeIntro, when } from '../state/index.js';
const BASE = import.meta.env.BASE_URL;

// Mobile : aperçu image de la carte (public/map-preview.webp, scripts/build-map-preview.cjs), calé au pixel près
// sur la vue d'ouverture. Affiché tout de suite ; la vraie carte, lourde, n'est chargée qu'au premier geste.
// À la toute première visite, les nuages s'écartent sur l'aperçu (comme l'ouverture de la carte BD).
// Ordinateur (desk) : même principe, sans nuages, sous le loader et la popup d'accueil, jusqu'à ce que la carte soit prête.
// Nuage dessiné dans un <canvas> (même rendu qu'une image) : un décor n'est pas pris par les navigateurs pour
// le « plus grand élément affiché » de la page (mesure LCP des Core Web Vitals)
let cloudImg;
function drawCloud(el) {
  if (!el) return;
  if (!cloudImg) { cloudImg = new Image(); cloudImg.src = `${BASE}cloud.svg`; }
  const draw = () => { try { el.getContext('2d').drawImage(cloudImg, 0, 0, el.width, el.height); } catch (e) { /* nuage absent */ } };
  if (cloudImg.complete && cloudImg.naturalWidth) draw(); else cloudImg.addEventListener('load', draw, { once: true });
}

export default function MapPreview({ gone, desk = false }) {
  const [r] = useState(() => previewRect(document.documentElement.clientWidth, window.innerHeight, desk));
  const [clouds] = useState(() => (desk ? false : !consumeIntro()));
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (!clouds) return undefined;
    let t;
    const off = when('loaderDone', () => { t = setTimeout(() => setOut(true), 250); });
    return () => { off(); clearTimeout(t); };
  }, [clouds]);
  return (
    <div className={`map-preview ${desk ? 'map-preview--desk' : ''} ${gone ? 'is-gone' : ''}`} aria-hidden="true">
      <img src={`${BASE}${desk ? 'map-preview-desk' : 'map-preview'}.webp`} alt="" fetchpriority="high" decoding="async"
        style={{ left: r.left, top: r.top, width: r.width, height: r.height }} />
      {clouds && <div className={`map-preview-sky ${out ? 'is-out' : ''}`}>{[0, 1, 2, 3].map((i) => <canvas key={i} ref={drawCloud} className={`pv-cloud pv-cloud--${i}`} width="640" height="320" />)}</div>}
      {!desk && <span className="map-preview-attrib">© OpenStreetMap</span>}
    </div>
  );
}
