// Icône pleine du set validé (tags, menu des catégories). Couleur : currentColor.
import { useId } from 'react';
import { TYPE_ICONS } from '../data/typeIcons.js';

// mono : icône d'une seule couleur sur fond sombre (les détails blancs ou noirs prennent la couleur du fond `bg`)
const monoBody = (svg, bg) => svg.split(/(<mask[\s\S]*?<\/mask>)/).map((p) => (p.startsWith('<mask') ? p
  : p.replace(/(fill|stroke)="white"/g, `$1="${bg}"`).replace(/(fill|stroke)="black"/g, '$1="currentColor"'))).join('');

export default function TypeIcon({ name, size = 16, className = '', mono = null }) {
  const uid = useId().replace(/[^\w-]/g, '');
  const raw = TYPE_ICONS[name];
  const body = raw && mono ? monoBody(raw, mono) : raw;
  if (!body) return null;
  return <svg className={`type-icon ${className}`} viewBox="0 0 48 48" width={size} height={size} fill="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: body.replace(/__U__/g, uid) }} />;
}
