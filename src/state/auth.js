import { createStore, useStore } from './store.js';
import { isDev } from './prefs.js';

// Compte GuideMe : connexion par Google ou par code reçu par e-mail (sans mot de passe).
// Le fournisseur (Supabase) n'est chargé qu'au besoin : la carte n'attend jamais la connexion.
// Configuration (npm run build) : VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY (clé publique du projet).
//   status : 'guest' (pas connecté) | 'signed' (connecté) ; user : { id, email, name, avatar }
import { SUPABASE_URL as URL } from '../lib/supabaseUrl.js';
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const AUTH_CONFIGURED = !!(URL && KEY);

export const auth = createStore({ status: 'guest', user: null, ready: false });
export const useAuth = () => useStore(auth);

let providerP = null;
function provider() {
  if (!providerP) {
    // mode test (?dev=1) : comptes simulés sur l'appareil, même quand Supabase est branché (tests, essais)
    providerP = isDev() ? import('./providers/demo.js').then((m) => m.create())
      : AUTH_CONFIGURED ? import('./providers/supabase.js').then((m) => m.create(URL, KEY)) : Promise.resolve(null);
    providerP.then((p) => p?.onChange((user) => auth.set({ status: user ? 'signed' : 'guest', user, ready: true })));
  }
  return providerP;
}

const NOT_OPEN = "La création de compte n'est pas encore ouverte. Ta progression reste enregistrée sur cet appareil.";
async function need() { const p = await provider(); if (!p) throw new Error(NOT_OPEN); return p; }

// Au démarrage : on ne charge le fournisseur que si une session a déjà été ouverte sur cet appareil,
// ou au retour de Google (?code=… dans l'adresse).
export function initAuth() {
  let had = false;
  try { had = Object.keys(localStorage).some((k) => /^sb-.*-auth-token$|^guideme:demo-auth$/.test(k)); } catch { /* stockage indisponible */ }
  const back = /[?&]code=/.test(location.search);
  if (had || back) provider().then((p) => { if (!p) auth.set({ ready: true }); });
  else auth.set({ ready: true });
}

export const signInWithGoogle = async () => (await need()).google();
export const sendCode = async (email) => (await need()).sendCode(email.trim().toLowerCase());
export const verifyCode = async (email, code) => (await need()).verifyCode(email.trim().toLowerCase(), code.trim());
export const signOut = async () => (await need()).signOut();
export const deleteAccount = async () => (await need()).deleteAccount();
export const authProvider = () => provider();

// Messages d'erreur lisibles (les fournisseurs répondent en anglais)
export function authError(e) {
  const m = String(e?.message || e || '');
  if (m === NOT_OPEN) return m;
  if (/rate|too many|security purposes/i.test(m)) return 'Trop d\'essais d\'affilée. Patiente une minute, puis réessaie.';
  if (/expired|invalid|token/i.test(m)) return 'Ce code ne marche pas ou a expiré. Vérifie-le ou demande un nouveau code.';
  if (/email/i.test(m)) return 'Cette adresse e-mail ne semble pas valide.';
  if (/fetch|network/i.test(m)) return 'Pas de connexion internet. Réessaie dans un instant.';
  return 'Oups, la connexion a échoué. Réessaie dans un instant.';
}
