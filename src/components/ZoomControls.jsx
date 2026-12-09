import { useEffect, useRef, useState } from 'react';

// Indicateur de zoom (en haut à gauche de la carte) : apparaît en fondu pendant le zoom,
// s'efface ~2,5 s après. 100 % = vue par défaut du Finistère. En dessous : taille des lieux.
export const MARKER_MODES = [['app', 'Icônes'], ['bd', 'BD']]; // styles des lieux sur la carte
// Niveau de zoom partagé sans faire re-rendre toute l'application à chaque image du zoom
export function createZoomStore() {
  let v = null; const subs = new Set();
  return { set: (x) => { v = x; subs.forEach((f) => f(x)); }, get: () => v, sub: (f) => { subs.add(f); return () => subs.delete(f); } };
}
export default function ZoomChip({ store, left, markerSize, onMarkerSize }) {
  // seul ce petit composant se met à jour pendant le zoom (et seulement quand le pourcentage change)
  const [zoom, setZoom] = useState(() => store.get());
  useEffect(() => store.sub((z) => setZoom((prev) => (prev && z && Math.round(2 ** (prev.z - prev.z0) * 100) === Math.round(2 ** (z.z - z.z0) * 100) ? prev : z))), [store]);
  const [shown, setShown] = useState(false);
  const hover = useRef(false);
  const timer = useRef(0);
  const mountedAt = useRef(Date.now());
  const hideLater = () => { clearTimeout(timer.current); timer.current = setTimeout(() => { if (!hover.current) setShown(false); }, 2500); };
  useEffect(() => {
    if (!zoom) return;
    if (Date.now() - mountedAt.current < 1500) return; // pas d'affichage pendant le cadrage initial
    setShown(true); hideLater();
  }, [zoom?.z]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimeout(timer.current), []);
  // Visible tant que la souris survole la carte ; s'efface quand on passe sur la colonne de navigation
  useEffect(() => {
    let inside = false;
    const move = (e) => {
      const map = document.querySelector('.map');
      const r = map?.getBoundingClientRect();
      const now = !!r && e.clientX > Math.max(r.left, left - 12) && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      if (now === inside) return;
      inside = now; hover.current = now;
      if (now) { clearTimeout(timer.current); setShown(true); } else { clearTimeout(timer.current); timer.current = setTimeout(() => setShown(false), 400); }
    };
    const out = (e) => { if (!e.relatedTarget) move({ clientX: -1, clientY: -1 }); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('mouseout', out);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('mouseout', out); };
  }, [left]);
  const pct = zoom ? Math.round(2 ** (zoom.z - zoom.z0) * 100) : 100;
  return (
    <div className={`zoom-hud ${shown ? 'is-shown' : ''}`} style={{ left }}
      onMouseEnter={() => { hover.current = true; clearTimeout(timer.current); setShown(true); }}
      onMouseLeave={() => { hover.current = false; hideLater(); }}>
      <div className="zoom-chip" role="group" aria-label={`Zoom ${pct} %`}>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="7.2" /><path d="M15.4 15.4L20.5 20.5" />
        </svg>
        <span>{pct} %</span>
      </div>
      <div className="zoom-sizes" role="group" aria-label="Affichage des pépites sur la carte">
        {MARKER_MODES.map(([id, label]) => (
          <button key={id} className={markerSize === id ? 'is-on' : ''} onClick={() => onMarkerSize(id)} aria-pressed={markerSize === id}>
            <i className={`zs-${id}`} aria-hidden="true" />{label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Mobile : niveau de zoom toujours affiché en haut à gauche de la carte, sous la barre
export function ZoomBadge({ store }) {
  const [pct, setPct] = useState(() => { const z = store.get(); return z ? Math.round(2 ** (z.z - z.z0) * 100) : 100; });
  useEffect(() => store.sub((z) => { if (z) setPct(Math.round(2 ** (z.z - z.z0) * 100)); }), [store]);
  // Comme sur ordinateur : n'apparaît que pendant le zoom (fondu), puis s'efface ; rien pendant le cadrage initial
  const [shown, setShown] = useState(false);
  const mountedAt = useRef(Date.now());
  const timer = useRef(0);
  useEffect(() => {
    if (Date.now() - mountedAt.current < 1500) return undefined;
    setShown(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShown(false), 2500);
    return undefined;
  }, [pct]);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className={`zoom-chip zoom-chip--mobile ${shown ? 'is-shown' : ''}`} role="group" aria-label={`Zoom ${pct} %`}>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <circle cx="10" cy="10" r="7.2" /><path d="M15.4 15.4L20.5 20.5" />
      </svg>
      <span>{pct} %</span>
    </div>
  );
}
