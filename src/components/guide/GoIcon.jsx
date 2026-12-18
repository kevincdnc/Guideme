// Icônes pleines de la section « Y aller » (adresse, infos pratiques, tags, itinéraire) :
// aplats nets avec détails creusés, dans l'esprit de l'épingle d'adresse et des icônes de type de lieu.
// Grille 24 × 24, couleur currentColor. Les lieux déjà dessinés (église, phare, port, plage, ville,
// nature) reprennent les icônes de type ; un nom inconnu retombe sur l'icône au trait.
import { useId } from 'react';
import Icon from '../Icon.jsx';
import TypeIcon from '../TypeIcon.jsx';

const LINE = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' };

// glyphes simples (aplats) ; `knock` = détails creusés (masque : noir = trou)
const GLYPHS = {
  access: {
    body: (
      <>
        <circle cx="11.6" cy="3.7" r="2.2" fill="currentColor" />
        <path {...LINE} strokeWidth="2.3" d="M11.2 8.2v4.9h4.7l2.2 5.1" />
        <path {...LINE} strokeWidth="2.1" d="M7.6 11.4a5.3 5.3 0 1 0 7.5 7.2" />
      </>
    ),
  },
  sea: { body: <path fill="currentColor" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" d="M11 2.8v10.4H4.8ZM13 5.6v7.6h5.4ZM3.2 15.4h17.6l-1.9 3.4a1.6 1.6 0 0 1-1.4.8H6.5a1.6 1.6 0 0 1-1.4-.8Z" /> },
  ticket: {
    body: <path fill="currentColor" d="M4.2 5.5h15.6a2.2 2.2 0 0 1 2.2 2.2v2a2.3 2.3 0 0 0 0 4.6v2a2.2 2.2 0 0 1-2.2 2.2H4.2A2.2 2.2 0 0 1 2 16.3v-2a2.3 2.3 0 0 0 0-4.6v-2a2.2 2.2 0 0 1 2.2-2.2Z" />,
    knock: <path stroke="black" strokeWidth="1.6" strokeLinecap="round" d="M15.5 7.9v1M15.5 11.5v1M15.5 15.1v1" />,
  },
  parking: {
    body: <rect x="3" y="3" width="18" height="18" rx="4.5" fill="currentColor" />,
    knock: <path fill="black" fillRule="evenodd" d="M9 7h3.6a3.6 3.6 0 0 1 0 7.2h-1.6V17a1 1 0 0 1-2 0Zm2 1.9v3.4h1.6a1.7 1.7 0 0 0 0-3.4Z" />,
  },
  car: {
    body: <path fill="currentColor" d="M8.9 4h6.2a2 2 0 0 1 1.9 1.4l1.3 4h.4A2.3 2.3 0 0 1 21 11.7v4.6a1 1 0 0 1-1 1h-1v1.5a1.2 1.2 0 0 1-2.4 0v-1.5H7.4v1.5a1.2 1.2 0 0 1-2.4 0v-1.5H4a1 1 0 0 1-1-1v-4.6a2.3 2.3 0 0 1 2.3-2.3h.4l1.3-4A2 2 0 0 1 8.9 4Z" />,
    knock: <><path fill="black" d="M9.3 6h5.4l1 3.4H8.3Z" /><circle cx="7" cy="13.2" r="1.35" fill="black" /><circle cx="17" cy="13.2" r="1.35" fill="black" /></>,
  },
  bus: {
    body: <><rect x="4" y="2.8" width="16" height="15.4" rx="3" fill="currentColor" /><rect x="5.6" y="16" width="3" height="4.6" rx="1.2" fill="currentColor" /><rect x="15.4" y="16" width="3" height="4.6" rx="1.2" fill="currentColor" /></>,
    knock: <><rect x="6.4" y="5.4" width="11.2" height="5.2" rx="1.2" fill="black" /><circle cx="8.2" cy="14.2" r="1.25" fill="black" /><circle cx="15.8" cy="14.2" r="1.25" fill="black" /></>,
  },
  warn: {
    body: <path fill="currentColor" d="M10.3 3.7a2 2 0 0 1 3.4 0l8 13.8a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3Z" />,
    knock: <><rect x="11" y="8.6" width="2" height="6" rx="1" fill="black" /><circle cx="12" cy="17.2" r="1.15" fill="black" /></>,
  },
  hike: {
    body: (
      <>
        <circle cx="13.4" cy="3.6" r="2.1" fill="currentColor" />
        <path {...LINE} strokeWidth="2.3" d="M12.6 7.6 11 13.2l3 2.8 1 4.6M11 13.2l-2.2 7.2M12.4 8l3.8 3.2M12.2 8.2 8.8 10.4l-.8 3" />
      </>
    ),
  },
  users: {
    body: (
      <>
        <circle cx="9" cy="7.2" r="3.2" fill="currentColor" />
        <circle cx="17" cy="8.4" r="2.6" fill="currentColor" />
        <path fill="currentColor" d="M2.6 18.6a6.4 6.4 0 0 1 12.8 0v.6a1.2 1.2 0 0 1-1.2 1.2H3.8a1.2 1.2 0 0 1-1.2-1.2Z" />
        <path fill="currentColor" d="M16 13.1a5.2 5.2 0 0 1 5.6 5.1v1a1.2 1.2 0 0 1-1.2 1.2h-3.5a2.6 2.6 0 0 0 .3-1.2v-.6a7.6 7.6 0 0 0-1.2-4.1Z" />
      </>
    ),
  },
  clock: {
    body: <circle cx="12" cy="12" r="10" fill="currentColor" />,
    knock: <path stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" d="M12 6.8V12l3.4 2.2" />,
  },
  info: {
    body: <circle cx="12" cy="12" r="10" fill="currentColor" />,
    knock: <><rect x="11" y="10.4" width="2" height="7" rx="1" fill="black" /><circle cx="12" cy="7.4" r="1.25" fill="black" /></>,
  },
  pin: {
    body: <path fill="currentColor" fillRule="evenodd" d="M12 1.6a8.2 8.2 0 0 0-8.2 8.2c0 2.9 1.6 5 3.3 6.7l.8.8c1.4 1.4 2.8 2.8 3.4 4.2a.8.8 0 0 0 1.4 0c.6-1.4 2-2.8 3.4-4.2l.8-.8c1.7-1.7 3.3-3.8 3.3-6.7A8.2 8.2 0 0 0 12 1.6Zm0 5.3a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Z" />,
  },
  route: {
    body: <rect x="4.7" y="4.7" width="14.6" height="14.6" rx="3" transform="rotate(45 12 12)" fill="currentColor" />,
    knock: <path fill="none" stroke="black" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M9.4 15.4v-2.6a2.2 2.2 0 0 1 2.2-2.2h4.2M13.7 8.4l2.2 2.2-2.2 2.2" />,
  },
  // toilettes : homme et femme côte à côte
  wc: {
    body: (
      <>
        <circle cx="6.6" cy="3.8" r="2.1" fill="currentColor" />
        <rect x="4.2" y="7" width="4.8" height="7.6" rx="1.5" fill="currentColor" />
        <rect x="4.9" y="12.5" width="1.6" height="8.3" rx=".8" fill="currentColor" />
        <rect x="6.7" y="12.5" width="1.6" height="8.3" rx=".8" fill="currentColor" />
        <circle cx="17.4" cy="3.8" r="2.1" fill="currentColor" />
        <path fill="currentColor" d="M16 7h2.8a1.3 1.3 0 0 1 1.25.95L21.9 15h-9l1.85-7.05A1.3 1.3 0 0 1 16 7Z" />
        <rect x="15.7" y="14" width="1.6" height="6.8" rx=".8" fill="currentColor" />
        <rect x="17.5" y="14" width="1.6" height="6.8" rx=".8" fill="currentColor" />
      </>
    ),
  },
  // flèche de navigation : bouton « Lancer l'itinéraire »
  navigate: { body: <path fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" d="M19.8 4.2 4.6 10.4a.5.5 0 0 0 0 .9l6.2 1.9 1.9 6.2a.5.5 0 0 0 .9 0Z" /> },
  fire: { body: <path fill="currentColor" d="M12.4 2.2c.5 3.3 6.1 5.7 6.1 11.4a6.5 6.5 0 0 1-13 0c0-3 1.6-4.9 2.9-6.2.3 1.8 1.3 3 2.5 3.4-.6-3.5.2-6.4 1.5-8.6Z" /> },
  quote: { body: <path fill="currentColor" d="M4 11.2C4 7.6 6 5.2 9.4 4.4l.7 1.9c-1.9.7-2.9 1.9-3.1 3.5h2.3a1.5 1.5 0 0 1 1.5 1.5v4.6a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 15.9Zm9.2 0c0-3.6 2-6 5.4-6.8l.7 1.9c-1.9.7-2.9 1.9-3.1 3.5h2.3a1.5 1.5 0 0 1 1.5 1.5v4.6a1.5 1.5 0 0 1-1.5 1.5h-3.8a1.5 1.5 0 0 1-1.5-1.5Z" /> },
  book: { body: <path fill="currentColor" d="M2.5 5.4c3.2-.9 6.4-.5 8.5 1.3v13.5c-2.1-1.5-5.3-1.9-8.5-1.1Zm19 0c-3.2-.9-6.4-.5-8.5 1.3v13.5c2.1-1.5 5.3-1.9 8.5-1.1Z" /> },
};

// lieux : on reprend les icônes de type de lieu (déjà pleines)
// bateau (traversées, vedettes, bacs) : même dessin que l'adresse « en mer »
GLYPHS.boat = GLYPHS.sea;

const AS_TYPE = { church: 'histoire', lighthouse: 'phare', port: 'port', beach: 'plage', town: 'villes', cliff: 'nature' };

export default function GoIcon({ name, size = 18, className = '', slash = false }) {
  const uid = `gi${useId().replace(/[^\w-]/g, '')}`;
  if (AS_TYPE[name]) return <TypeIcon name={AS_TYPE[name]} size={size} className={className} />;
  const g = GLYPHS[name];
  if (!g) return <Icon name={name} size={size} />;
  // barré (accessibilité « non ») : le trait se détache du picto par un liseré creusé
  const knock = slash ? <>{g.knock}<path stroke="black" strokeWidth="4.2" strokeLinecap="round" d="M3.5 3.5l17 17" /></> : g.knock;
  return (
    <svg className={`go-icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {knock ? (
        <>
          <mask id={uid} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="white" />{knock}</mask>
          <g mask={`url(#${uid})`}>{g.body}</g>
        </>
      ) : g.body}
      {slash && <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M3.5 3.5l17 17" />}
    </svg>
  );
}
