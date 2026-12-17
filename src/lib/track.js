// Mesure d'audience de GuideMe (onglet App › Statistiques du Studio). Base : Supabase, fonction track()
// (supabase/schema.sql). Envoi par un simple fetch : la bibliothèque Supabase n'est pas chargée pour ça.
//
// Respect de la vie privée (mesure exemptée de consentement, recommandations CNIL) : ni cookie, ni adresse IP,
// ni e-mail. Visiteur et visite = identifiants tirés au hasard dans le navigateur (la base n'en garde qu'une
// empreinte) ; pays estimé d'après le fuseau horaire ; de l'adresse d'origine, seul le domaine est envoyé.
//
// Événements : view (page vue), fiche (fiche ouverte), visit / todo (coche, avec l'endroit : fiche, carte,
// liste…), cta (clic sur un élément marqué data-track="…"), signup (compte créé), geo (ville trouvée à la géolocalisation).
// Rien n'est envoyé : sans Supabase configuré, en mode test (?dev=1), depuis un navigateur automatisé
// (robots, tests) ou depuis le navigateur de l'administrateur (marqué à l'ouverture du Studio).

import { SUPABASE_URL as URL_ } from './supabaseUrl.js';
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const BASE = import.meta.env.BASE_URL;
import { NO_TRACK_KEY } from './trackKey.js';
const UID_KEY = 'guideme:aid';
const SID_KEY = 'guideme:sid';
const SESSION_MS = 30 * 60 * 1000; // une visite se termine après 30 minutes d'inactivité

const rand = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`);
const get = (s, k) => { try { return s.getItem(k); } catch { return null; } };
const put = (s, k, v) => { try { s.setItem(k, v); } catch { /* stockage indisponible */ } };

function enabled() {
  if (!URL_ || !KEY || navigator.webdriver) return false;
  if (get(localStorage, NO_TRACK_KEY) || get(localStorage, 'guideme:dev')) return false;
  return !/[?&]dev=1/.test(location.search);
}

function ids() {
  let uid = get(localStorage, UID_KEY);
  if (!uid) { uid = rand(); put(localStorage, UID_KEY, uid); }
  const now = Date.now();
  let sid = null; let fresh = false;
  try { const s = JSON.parse(get(sessionStorage, SID_KEY) || get(localStorage, SID_KEY) || 'null'); if (s && now - s.t < SESSION_MS) sid = s.id; } catch { /* illisible */ }
  if (!sid) { sid = rand(); fresh = true; }
  const v = JSON.stringify({ id: sid, t: now });
  put(sessionStorage, SID_KEY, v); put(localStorage, SID_KEY, v);
  return { uid, sid, fresh };
}

// Pays estimé d'après le fuseau horaire du navigateur (sans adresse IP)
const TZ_COUNTRY = {
  'Europe/Paris': 'FR', 'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Brussels': 'BE', 'Europe/Luxembourg': 'LU',
  'Europe/Zurich': 'CH', 'Europe/Berlin': 'DE', 'Europe/Amsterdam': 'NL', 'Europe/Madrid': 'ES', 'Europe/Lisbon': 'PT',
  'Europe/Rome': 'IT', 'Europe/Vienna': 'AT', 'Europe/Prague': 'CZ', 'Europe/Warsaw': 'PL', 'Europe/Copenhagen': 'DK',
  'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO', 'Europe/Helsinki': 'FI', 'Europe/Athens': 'GR', 'Europe/Budapest': 'HU',
  'Europe/Bucharest': 'RO', 'Europe/Monaco': 'MC', 'Atlantic/Reykjavik': 'IS', 'Atlantic/Canary': 'ES', 'Atlantic/Madeira': 'PT',
  'America/Montreal': 'CA', 'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Halifax': 'CA', 'America/Edmonton': 'CA',
  'America/Winnipeg': 'CA', 'America/St_Johns': 'CA', 'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US',
  'America/Phoenix': 'US', 'America/Los_Angeles': 'US', 'America/Anchorage': 'US', 'Pacific/Honolulu': 'US', 'America/Detroit': 'US',
  'America/Mexico_City': 'MX', 'America/Sao_Paulo': 'BR', 'America/Argentina/Buenos_Aires': 'AR', 'America/Santiago': 'CL',
  'America/Martinique': 'MQ', 'America/Guadeloupe': 'GP', 'America/Cayenne': 'GF', 'Indian/Reunion': 'RE', 'Indian/Mayotte': 'YT',
  'Pacific/Noumea': 'NC', 'Pacific/Tahiti': 'PF', 'America/Miquelon': 'PM', 'Africa/Casablanca': 'MA', 'Africa/Algiers': 'DZ',
  'Africa/Tunis': 'TN', 'Africa/Dakar': 'SN', 'Africa/Abidjan': 'CI', 'Asia/Tokyo': 'JP', 'Asia/Shanghai': 'CN', 'Asia/Hong_Kong': 'HK',
  'Asia/Singapore': 'SG', 'Asia/Seoul': 'KR', 'Asia/Kolkata': 'IN', 'Asia/Dubai': 'AE', 'Asia/Bangkok': 'TH', 'Asia/Jerusalem': 'IL',
  'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Perth': 'AU', 'Australia/Brisbane': 'AU', 'Pacific/Auckland': 'NZ',
};
const country = () => { try { return TZ_COUNTRY[Intl.DateTimeFormat().resolvedOptions().timeZone] || ''; } catch { return ''; } };
const device = () => { const ua = navigator.userAgent; return /mobi|android|iphone|ipod/i.test(ua) ? 'mobile' : /ipad|tablet/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? 'tablet' : 'desktop'; };

function send(e) {
  if (!enabled()) return;
  const { uid, sid } = ids();
  const body = JSON.stringify({ e: { ...e, u: uid, s: sid } });
  try {
    fetch(`${URL_}/rest/v1/rpc/track`, { method: 'POST', keepalive: true, headers: { apikey: KEY, 'Content-Type': 'application/json' }, body }).catch(() => {});
  } catch { /* mesure facultative */ }
}

// Page vue : chemin sans l'adresse de base ; à la première page d'une visite, d'où vient le visiteur
let lastPath = null;
function view() {
  const path = `/${location.pathname.slice(BASE.length)}`.replace(/\/{2,}/g, '/');
  if (path === lastPath) return;
  lastPath = path;
  const { fresh } = enabled() ? ids() : { fresh: false };
  const e = { n: 'view', pg: path, d: device(), c: country() };
  if (fresh) {
    try { const r = new URL(document.referrer); if (r.host && r.host !== location.host) e.r = r.host; } catch { /* pas d'origine */ }
    const q = new URLSearchParams(location.search);
    ['us', 'um', 'uc'].forEach((k, i) => { const v = q.get(['utm_source', 'utm_medium', 'utm_campaign'][i]); if (v) e[k] = v; });
  }
  send(e);
  const fiche = path.match(/^\/lieu\/([\w-]+)\/?$/);
  if (fiche) send({ n: 'fiche', l: fiche[1] });
}

// Endroit du dernier geste, pour savoir d'où vient une coche « visité » ou « to-do »
let where = '';
const placeOf = (el) => (el.closest?.('.guide') ? 'fiche'
  : el.closest?.('.place-card') ? 'liste'
  : el.closest?.('.map, .maplibregl-marker, .maplibregl-popup') ? 'carte'
  : el.closest?.('.acc-body, .profile-menu, .progress-pop') ? 'compte' : 'autre');

export function initTrack() {
  if (!URL_ || !KEY) return;
  view();
  ['pushState', 'replaceState'].forEach((k) => {
    const orig = history[k];
    history[k] = function patched(...a) { const r = orig.apply(this, a); setTimeout(view, 0); return r; };
  });
  window.addEventListener('popstate', () => setTimeout(view, 0));
  document.addEventListener('pointerdown', (e) => { where = placeOf(e.target); }, { capture: true, passive: true });
  document.addEventListener('click', (e) => { const t = e.target.closest?.('[data-track]'); if (t) send({ n: 'cta', l: t.getAttribute('data-track') }); }, { capture: true });
  window.addEventListener('gm-mark', (e) => send({ n: e.detail.kind, l: where || 'autre' }));
  window.addEventListener('gm-signup', () => send({ n: 'signup' }));
  // ville trouvée à la géolocalisation (code INSEE et nom), avec ou sans compte
  window.addEventListener('gm-city', (e) => send({ n: 'geo', l: `${e.detail.code}:${e.detail.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}` }));
}

// Geste compté sans clic sur un élément data-track (ex. première recherche tapée dans l'Explorer)
export const trackCta = (label) => send({ n: 'cta', l: label });
