// Glissés du panneau du bas sur mobile : il suit le doigt entre ses trois crans (réduit, intermédiaire, liste
// plein écran), avec une résistance élastique au-delà, puis se cale selon la distance et la vitesse du geste.
// Le glissé horizontal est laissé au carrousel. Renvoie les gestionnaires à poser sur la poignée, le panneau et la liste.
import { useRef } from 'react';

export default function useSheetDrag({ sheet, setT, miniY, openSheet, closeSheet, toMini, toMid, toggleSheet }) {
  const drag = useRef(null);
  const startDrag = (y, x, mode) => { drag.current = { y0: y, x0: x, t0: Date.now(), dy: 0, mode, base: mode === 'mini' ? miniY() : 0, active: false }; };
  const rubber = (v) => -Math.min(90, -v * 0.45); // au-delà d'un cran : résistance élastique
  const moveDrag = (y, x, e) => {
    const d = drag.current; if (!d) return;
    const dy = y - d.y0, dx = x - d.x0;
    if (!d.active) {
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) { drag.current = null; return; } // glissé horizontal : carrousel
      if (Math.abs(dy) < 8) return;
      if (d.mode === 'list' && dy < 0) { drag.current = null; return; } // dans la liste, on ne tire que vers le bas
      d.active = true;
    }
    d.dy = dy;
    if (e?.cancelable) e.preventDefault();
    if (d.mode === 'list') { setT(Math.max(0, dy)); return; } // la liste suit le doigt vers le bas
    // carte : le panneau suit le doigt entre le cran réduit et le cran intermédiaire, élastique au-delà
    const t = d.base + dy;
    const max = miniY();
    setT(t < 0 ? rubber(t) : t > max ? max + Math.min(24, (t - max) * 0.3) : t);
  };
  const endDrag = () => {
    const d = drag.current; drag.current = null;
    if (!d || !d.active) return false;
    const v = d.dy / Math.max(1, Date.now() - d.t0); // px / ms
    if (d.mode === 'list') { if (d.dy > 110 || v > 0.55) closeSheet(); else setT(0, 380); return true; }
    const max = miniY();
    const t = d.base + d.dy;
    if (d.mode === 'map') {
      if (d.dy < -36 || v < -0.4) openSheet(); // vers le haut : liste plein écran
      else if (d.dy > max / 2 || v > 0.4) toMini(); // vers le bas : panneau réduit
      else toMid(320);
    } else if (t < -36 || v < -1.2) openSheet(); // depuis le cran réduit, un grand geste vers le haut : liste
    else if (d.dy < -max / 3 || v < -0.3) toMid();
    else toMini(320);
    return true;
  };
  const dragged = useRef(false);
  const sheetDrag = {
    onTouchStart: (e) => { e.stopPropagation(); dragged.current = false; startDrag(e.touches[0].clientY, e.touches[0].clientX, sheet); },
    onTouchMove: (e) => { e.stopPropagation(); moveDrag(e.touches[0].clientY, e.touches[0].clientX, e); },
    onTouchEnd: (e) => { e.stopPropagation(); dragged.current = endDrag(); },
    onClick: () => { if (!dragged.current) toggleSheet(); dragged.current = false; },
  };
  // Panneau du bas : on peut le tirer vers le haut ou le bas depuis n'importe où (le glissé horizontal reste au carrousel)
  const panelSwipe = {
    onTouchStart: (e) => { if (e.target.closest('.tag-menu')) return; startDrag(e.touches[0].clientY, e.touches[0].clientX, sheet); },
    onTouchMove: (e) => moveDrag(e.touches[0].clientY, e.touches[0].clientX, e),
    onTouchEnd: () => { endDrag(); },
  };
  // Liste : en haut de liste, tirer vers le bas fait descendre la feuille sous le doigt
  const sheetListDrag = {
    onTouchStart: (e) => { const list = e.currentTarget.querySelector('.sheet-list'); const inList = list?.contains(e.target); if ((!inList || list.scrollTop <= 0) && !e.target.closest('.tag-menu, .pc-flags')) startDrag(e.touches[0].clientY, e.touches[0].clientX, 'list'); },
    onTouchMove: (e) => moveDrag(e.touches[0].clientY, e.touches[0].clientX, e),
    onTouchEnd: () => { endDrag(); },
  };
  return { sheetDrag, panelSwipe, sheetListDrag };
}
