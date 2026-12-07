import { useEffect, useRef } from 'react';

// Ouverture au survol (ordinateur, souris) avec un petit délai de fermeture pour passer du bouton au menu
export default function useHoverOpen(setOpen) {
  const t = useRef(0);
  const can = typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
  useEffect(() => () => clearTimeout(t.current), []);
  if (!can) return {};
  return {
    onMouseEnter: () => { clearTimeout(t.current); t.current = setTimeout(() => setOpen(true), 80); },
    onMouseLeave: () => { clearTimeout(t.current); t.current = setTimeout(() => setOpen(false), 260); },
  };
}
