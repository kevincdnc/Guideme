import { createStore, useStore } from './store.js';
import { storage } from './storage.js';

// Préférences de l'utilisateur, gardées sur l'appareil.
//   name : prénom (Mon compte) ; geo : 'on' | 'off' | null (réglage « Ma position » ; la position elle-même
//   n'est jamais enregistrée) ; markers : thème de la carte 'app' | 'bd' ; introSeen / welcomeSeen : déjà vus.
export const PREFS_KEY = 'guideme:prefs';
const LEGACY = { name: 'guideme:name', geo: 'guideme:geo', markers: 'guideme:markers-mode', introSeen: 'guideme:intro-seen', welcomeSeen: 'guideme:welcome-seen' };
const DEV_KEY = 'guideme:dev';

function migrate() {
  return {
    v: 2,
    name: storage.raw(LEGACY.name) || '',
    geo: storage.raw(LEGACY.geo) || null,
    markers: 'bd', // thème BD par défaut partout (Icônes reste au choix sur ordinateur)
    introSeen: storage.raw(LEGACY.introSeen) === '1',
    welcomeSeen: storage.raw(LEGACY.welcomeSeen) === '1',
  };
}

function load() {
  const saved = storage.json(PREFS_KEY);
  if (saved?.v === 2) return saved;
  // v1 : le thème Icônes était enregistré par défaut sur ordinateur, sans choix de l'utilisateur → BD, une fois
  if (saved?.v === 1) { const data = { ...saved, v: 2, markers: 'bd' }; storage.setJson(PREFS_KEY, data); return data; }
  const data = migrate();
  storage.setJson(PREFS_KEY, data);
  return data;
}

export const prefs = createStore(load());

export function setPref(patch) {
  const next = { ...prefs.get(), ...patch };
  storage.setJson(PREFS_KEY, next);
  prefs.set(next);
}

export const initialsOf = (name) => (name ? name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() : '');

// Ouverture de la carte : jouée une seule fois par appareil. Renvoie « déjà vue ? » puis la marque comme vue.
export function consumeIntro() {
  const seen = prefs.get().introSeen;
  if (!seen) setPref({ introSeen: true });
  return seen;
}

// Mode test (réservé à l'équipe) : ?dev=1 l'active sur cet appareil, ?dev=0 le retire.
// Il permet notamment de couper la géoloc en recliquant sur le bouton de la carte, pour revoir la pop-up.
export function isDev() {
  try {
    const q = new URLSearchParams(location.search).get('dev');
    if (q === '1') storage.setRaw(DEV_KEY, '1');
    if (q === '0') storage.remove(DEV_KEY);
  } catch { /* adresse illisible */ }
  return storage.raw(DEV_KEY) === '1';
}

export const usePref = (k) => useStore(prefs, (s) => s[k]);
