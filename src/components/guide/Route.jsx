// Fiche : itinéraire (Google Maps, Waze, Plans).
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../Icon.jsx';
import GoIcon from './GoIcon.jsx';

// Logos des applis d'itinéraire (Google Maps et Plans : Wikimedia Commons ; Waze : Simple Icons, silhouette blanche sous le contour),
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
      <g transform="translate(3.6 3.8) scale(.68)">
        <path fill="#fff" d="M13.218 0C9.915 0 6.835 1.49 4.723 4.148c-1.515 1.913-2.31 4.272-2.31 6.706v1.739c0 .894-.62 1.738-1.862 1.813c-.298.025-.547.224-.547.522c-.05.82.82 2.31 2.012 3.502c.82.844 1.788 1.515 2.832 2.036a3 3 0 0 0 2.955 3.528a2.966 2.966 0 0 0 2.931-2.385h2.509c.323 1.689 2.086 2.856 3.974 2.21c1.64-.546 2.36-2.409 1.763-3.924a13 13 0 0 0 1.838-1.465a10.73 10.73 0 0 0 3.18-7.65c0-2.882-1.118-5.589-3.155-7.625A10.9 10.9 0 0 0 13.218 0" />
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

// Fenêtre « Itinéraire » : applis + infos pratiques
// Itinéraire : le choix de l'application s'ouvre juste sous le bouton (Escape ou clic ailleurs pour fermer)
export function RouteMenu({ place, label = 'Itinéraire' }) {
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
      <button className={`go-btn ${open ? 'is-open' : ''}`} data-track="itineraire" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu"><GoIcon name="navigate" size={18} /> {label}</button>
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

export function RouteModal({ place, onClose }) {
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
