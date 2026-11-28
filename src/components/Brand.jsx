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

export default function Brand() {
  const ref = useRef(null);
  // Un tour complet à chaque survol (pas de redémarrage en cours de tour)
  const spin = () => {
    const el = ref.current;
    if (!el || el.classList.contains('is-spinning')) return;
    el.classList.add('is-spinning');
    const beam = el.querySelector('.gmb-beam-r');
    const done = () => { el.classList.remove('is-spinning'); beam?.removeEventListener('animationend', done); };
    beam?.addEventListener('animationend', done);
  };
  return (
    <a className="brand" href={BASE} aria-label="GuideMe.bzh, accueil" ref={ref} onFocus={spin}>
      {/* Seul le logo déclenche le tour (pas toute la largeur de la barre) */}
      <span className="brand-svg" onMouseEnter={spin} dangerouslySetInnerHTML={{ __html: LOGO }} />
    </a>
  );
}

// Écran de chargement : fond noir, logo au centre, un tour du feu du phare, puis la page s'ouvre
// quand la carte est prête (tout est préchargé derrière).
export function BrandLoader() {
  const [state, setState] = useState('on'); // on → out → off
  const ref = useRef(null);
  useEffect(() => {
    let animDone = false, mapReady = !!window.__gmMapReady, closed = false;
    const close = () => {
      if (closed || !animDone || !mapReady) return;
      closed = true; setState('out');
      setTimeout(() => { setState('off'); window.__gmLoaderDone = true; window.dispatchEvent(new Event('gm-loader-done')); }, 450);
    };
    const t1 = setTimeout(() => ref.current?.classList.add('is-spinning'), 250);
    const t2 = setTimeout(() => { animDone = true; close(); }, 2350); // un tour (2 s) après un court temps d'arrivée
    const onReady = () => { mapReady = true; close(); };
    window.addEventListener('gm-map-ready', onReady);
    const t3 = setTimeout(() => { mapReady = true; animDone = true; close(); }, 8000); // filet de sécurité
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); window.removeEventListener('gm-map-ready', onReady); };
  }, []);
  if (state === 'off') return null;
  return (
    <div className={`brand-loader ${state === 'out' ? 'is-out' : ''}`} role="status" aria-label="Chargement de GuideMe.bzh">
      <span className="brand brand-loader-logo" ref={ref}><span className="brand-svg" dangerouslySetInnerHTML={{ __html: LOGO }} /></span>
    </div>
  );
}
