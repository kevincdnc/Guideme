import { useEffect, useRef, useState } from 'react';
import logoSvg from '../assets/logo-guideme.svg?raw';
import { DEFS, BACK, GLASS, BEAM_L, FLARE } from './brandAnim.js';
import '../brand-anim.css';
import { app, setApp, when } from '../state/index.js';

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
export function spinLogo(el) {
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
    if (window.innerWidth < 900) t = go();
    const off = window.innerWidth < 900 ? () => {} : when('loaderDone', () => { t = go(); });
    return () => { off(); clearTimeout(t); };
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

// Écran de chargement : fond noir, logo au centre, le feu du phare tourne jusqu'à ce que la carte soit
// prête, puis la page s'ouvre. L'animation est une planche d'images pré-rendue (public/loader-phare.webp,
// scripts/build-loader-sprite.cjs) jouée uniquement avec transform/opacity : la carte graphique la
// déroule seule, elle reste fluide même pendant le chargement de la carte.
const SPRITE_FRAMES = 50;
export function BrandLoader() {
  const [state, setState] = useState('on'); // on → out → off
  const [play, setPlay] = useState(false);
  // l'écran noir de démarrage (index.html) passe la main au loader
  useEffect(() => { document.documentElement.classList.remove('gm-booting'); }, []);
  useEffect(() => {
    // Le phare tourne (en boucle) jusqu'à ce que la carte soit prête, au moins un tour : on arrive ensuite
    // directement sur le produit, carte chargée. La popup d'accueil s'ouvre après (useWelcome).
    let closed = false, started = false, turned = false, ready = false;
    const timers = [];
    const close = () => {
      if (closed) return;
      closed = true; setState('out'); setApp({ loaderDone: true }); // l'ouverture de la carte part avec le fondu
      timers.push(setTimeout(() => setState('off'), 500));
    };
    // carte pas encore demandée (elle se crée au premier geste) : l'aperçu image de la carte prend le relais
    const maybe = () => { if (turned && (ready || !app.get().mapWanted)) close(); };
    const offReady = when('mapReady', () => { ready = true; maybe(); });
    const start = () => { if (started) return; started = true; setPlay(true); timers.push(setTimeout(() => { turned = true; maybe(); }, 1100)); };
    new Image().src = `${BASE}welcome/explore.svg?v=2`; // illustration de la popup d'accueil
    const img = new Image(); img.onload = start; img.onerror = close; img.src = `${BASE}loader-phare.webp`;
    timers.push(setTimeout(start, 800)); // si l'image tarde, on démarre quand même
    timers.push(setTimeout(close, 12000)); // filet de sécurité (connexion très lente : l'aperçu de la carte est déjà là)
    return () => { offReady(); timers.forEach(clearTimeout); };
  }, []);
  if (state === 'off') return null;
  return (
    <div className={`brand-loader ${state === 'out' ? 'is-out' : ''} ${play ? 'is-play' : ''}`} role="status" aria-label="Chargement de GuideMe.bzh">
      <div className="loader-sprite">
        <img src={`${BASE}loader-phare.webp`} alt="" style={{ '--frames': SPRITE_FRAMES }} />
      </div>
    </div>
  );
}
