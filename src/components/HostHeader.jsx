import Icon from './Icon.jsx';

// Guide de séjour : en-tête de l'hébergeur (logo, nom, mot d'accueil, infos pratiques), à la place du titre de l'accueil
export function HostBadge({ host, size = 'md' }) {
  return (
    <span className={`host-badge host-badge--${size}`} aria-hidden="true">
      {host.logo ? <img src={host.logo} alt="" /> : host.short}
    </span>
  );
}

export default function HostHeader({ host, compact = false }) {
  if (compact) {
    return (
      <h1 className="sheet-hero host-hero">
        <HostBadge host={host} size="sm" />
        <span>Autour du {host.name}</span>
      </h1>
    );
  }
  return (
    <header className="host-head">
      <div className="host-id">
        <HostBadge host={host} />
        <div className="host-id-txt">
          <p className="host-kicker">Ton guide de séjour</p>
          <h1 className="host-name">{host.name}</h1>
        </div>
      </div>
      <p className="host-msg">{host.message}</p>
      {host.infos?.length > 0 && (
        <div className="host-infos">
          {host.infos.map((i) => <span key={i.label} className="tag host-info"><small>{i.label}</small>{i.value}</span>)}
        </div>
      )}
    </header>
  );
}

// Bonne adresse de l'hébergeur : même carte que les pépites, coeur vert à la place de la photo ; ouvre l'itinéraire
export function HostReco({ reco, km }) {
  const href = `https://www.google.com/maps/dir/?api=1&destination=${reco.coords[1]},${reco.coords[0]}`;
  return (
    <a className="place-card host-reco" href={href} target="_blank" rel="noopener noreferrer">
      <div className="pc-thumb host-reco-thumb"><Icon name="star" size={22} stroke={2.2} /></div>
      <div className="pc-body">
        <h3><span className="pc-title">{reco.name}</span></h3>
        <span className="pc-meta"><span>{km < 1 ? 'à moins d\'1 km' : `à ${Math.round(km)} km`} · {reco.kind}</span></span>
        {reco.note && <span className="host-reco-note">{reco.note}</span>}
      </div>
    </a>
  );
}
