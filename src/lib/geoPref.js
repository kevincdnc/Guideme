// Géolocalisation : préférence de l'utilisateur (réglage « Ma position » de Mon compte) et mode test.
// La position elle-même n'est jamais enregistrée : seulement « on » / « off ».
const GEO_KEY = 'guideme:geo';
const DEV_KEY = 'guideme:dev';

export function getGeoPref() { try { return localStorage.getItem(GEO_KEY); } catch { return null; } }
export function setGeoPref(v) { try { localStorage.setItem(GEO_KEY, v); } catch { /* stockage indisponible */ } }

// Mode test (réservé à l'équipe) : ?dev=1 l'active sur cet appareil, ?dev=0 le retire.
// Il permet notamment de couper la géoloc en recliquant sur le bouton de la carte, pour revoir la pop-up.
export function isDev() {
  try {
    const q = new URLSearchParams(location.search).get('dev');
    if (q === '1') localStorage.setItem(DEV_KEY, '1');
    if (q === '0') localStorage.removeItem(DEV_KEY);
    return localStorage.getItem(DEV_KEY) === '1';
  } catch { return false; }
}

// État de la géoloc partagé entre la carte, le bouton et les réglages (événement « gm-geo »)
export const emitGeo = (detail) => window.dispatchEvent(new CustomEvent('gm-geo', { detail }));
