import { useEffect, useRef, useState } from 'react';
import logoSvg from '../assets/logo-guideme.svg?raw';
import { DEFS, BACK, GLASS, BEAM_L, FLARE } from './brandAnim.js';
import '../brand-anim.css';

const BASE = import.meta.env.BASE_URL;

// Logo : phare de l'île Vierge et « GuideMe.bzh » (typo Mochiy Pop One, vectorisée).
// Les blancs suivent la couleur du texte (currentColor) pour fonctionner sur fond clair comme sur la barre noire.
// Survol : le feu du phare fait un tour (calques de lumière invisibles au repos, le SVG d'origine reste intact).
let LOGO = logoSvg
  .replace(/<svg width="296" height="56"/, '<svg class="brand-logo" width="148" height="28" role="img" aria-hidden="true" focusable="false"')
  .replace(/fill="#F2F2F2"/g, 'fill="currentColor"')
  .replace(/fill="#FEFEFE" fill-opacity="0.95"/g, 'fill="currentColor"')
  .replace(/fill="#909194"/g, 'fill="currentColor" fill-opacity="0.55"')
  .replace(/fill="#05070D"/g, 'style="fill:var(--logo-bg, #111)"')
  .replace(/stroke="#05070D"/g, 'style="stroke:var(--logo-bg, #111)"');
// Calques de lumière
LOGO = LOGO.replace(/(<svg[^>]*>)/, `$1${BACK}`);
LOGO = LOGO.replace(/(<path d="M14\.6118[^>]*\/>)/, `$1${GLASS}`);
{
  const a = LOGO.indexOf('<use xlink:href="#stroke0_38_2065"');
  const endTag = 'fill="url(#paint4_linear_38_2065)"/>';
  const b = LOGO.indexOf(endTag, a) + endTag.length;
  if (a > 0 && b > a) LOGO = `${LOGO.slice(0, a)}<g class="gmb-beam-r">${LOGO.slice(a, b)}</g>${BEAM_L}${FLARE}${LOGO.slice(b)}`;
}
LOGO = LOGO.replace(/<path d="(M219\.057[^"]*)" fill="#FFB900"\/>/, '<path class="gmb-starglow" d="$1" fill="#FFB900" filter="url(#gmb-sblur)"/><path d="$1" fill="url(#gmb-star)"/>');
LOGO = LOGO.replace('<defs>', `<defs>${DEFS}`);

// Fait faire un tour au feu du phare (pas de redémarrage en cours de tour)
function spinLogo(el) {
  if (!el || el.classList.contains('is-spinning')) return;
  el.classList.add('is-spinning');
  const beam = el.querySelector('.gmb-beam-r');
  const done = () => { el.classList.remove('is-spinning'); beam?.removeEventListener('animationend', done); };
  beam?.addEventListener('animationend', done);
}

// Le phare tourne au chargement de la page (après l'écran de chargement s'il y en a un), au survol et au toucher
function useLogoSpin(ref, delay = 500, auto = true) {
  useEffect(() => {
    if (!auto) return undefined;
    const go = () => setTimeout(() => spinLogo(ref.current), delay);
    let t;
    if (window.__gmLoaderDone || window.innerWidth < 900) t = go();
    else { const on = () => { t = go(); }; window.addEventListener('gm-loader-done', on, { once: true }); return () => { window.removeEventListener('gm-loader-done', on); clearTimeout(t); }; }
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return () => spinLogo(ref.current);
}

export default function Brand() {
  const ref = useRef(null);
  const spin = useLogoSpin(ref);
  return (
    <a className="brand" href={BASE} aria-label="GuideMe.bzh, accueil" ref={ref} onFocus={spin} onPointerDown={spin}>
      {/* Seul le logo déclenche le tour (pas toute la largeur de la barre) */}
      <span className="brand-svg" onMouseEnter={spin} dangerouslySetInnerHTML={{ __html: LOGO }} />
    </a>
  );
}

// Logo seul (popup d'accueil) : même dessin et même animation que la barre, sans lien.
// Ordinateur : pas de tour automatique (le phare vient de tourner dans l'écran de chargement), au survol seulement.
export function BrandMark({ className = '' }) {
  const ref = useRef(null);
  const spin = useLogoSpin(ref, 350, typeof window !== 'undefined' && window.innerWidth < 900);
  return (
    <span className={`brand ${className}`} ref={ref} role="img" aria-label="GuideMe.bzh" onPointerDown={spin}>
      <span className="brand-svg" onMouseEnter={spin} dangerouslySetInnerHTML={{ __html: LOGO }} />
    </span>
  );
}

// Écran de chargement : fond noir, logo au centre, un tour du feu du phare, puis la page s'ouvre
// quand la carte est prête. L'animation est une planche d'images pré-rendue (public/loader-phare.webp,
// scripts/build-loader-sprite.cjs) jouée uniquement avec transform/opacity : la carte graphique la
// déroule seule, elle reste fluide même pendant le chargement de la carte.
const SPRITE_FRAMES = 50;
export function BrandLoader() {
  const [state, setState] = useState('on'); // on → out → off
  const [play, setPlay] = useState(false);
  // l'écran noir de démarrage (index.html) passe la main au loader
  useEffect(() => { document.documentElement.classList.remove('gm-booting'); }, []);
  useEffect(() => {
    let animDone = false, mapReady = !!window.__gmMapReady, closed = false, started = false;
    const close = () => {
      if (closed || !animDone || !mapReady) return;
      closed = true; setState('end'); // le logo s'efface d'abord en douceur…
      setTimeout(() => setState('out'), 380); // …puis l'écran noir
      setTimeout(() => { setState('off'); window.__gmLoaderDone = true; window.dispatchEvent(new Event('gm-loader-done')); }, 880);
    };
    const timers = [];
    const start = () => { if (started) return; started = true; setPlay(true); timers.push(setTimeout(() => { animDone = true; close(); }, 1320) /* le fondu de sortie commence pendant la fin du tour */);
      // la liste s'affiche sans attendre indéfiniment la carte : au plus ~1,5 s d'attente après le tour du phare
      timers.push(setTimeout(() => { mapReady = true; close(); }, 2800)); };
    new Image().src = `${BASE}map-preview.webp`; // illustration de la popup d'accueil, prête à son ouverture
    const img = new Image(); img.onload = start; img.onerror = () => { animDone = true; close(); }; img.src = `${BASE}loader-phare.webp`;
    timers.push(setTimeout(start, 1500)); // si l'image tarde, on démarre quand même
    const onReady = () => { mapReady = true; close(); };
    window.addEventListener('gm-map-ready', onReady);
    // mobile : l'aperçu image de la carte suffit pour ouvrir l'app
    if (window.__gmPreviewReady) mapReady = true;
    window.addEventListener('gm-preview-ready', onReady);
    timers.push(setTimeout(() => { mapReady = true; animDone = true; close(); }, 9000)); // filet de sécurité
    return () => { timers.forEach(clearTimeout); window.removeEventListener('gm-map-ready', onReady); window.removeEventListener('gm-preview-ready', onReady); };
  }, []);
  if (state === 'off') return null;
  return (
    <div className={`brand-loader ${state === 'out' ? 'is-out is-ending' : state === 'end' ? 'is-ending' : ''} ${play ? 'is-play' : ''}`} role="status" aria-label="Chargement de GuideMe.bzh">
      <div className="loader-sprite">
        <img src={`${BASE}loader-phare.webp`} alt="" style={{ '--frames': SPRITE_FRAMES }} />
      </div>
    </div>
  );
}
