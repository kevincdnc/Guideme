// Studio › App : connexion de l'administrateur (compte Google, même projet Supabase que le site) et appels
// aux fonctions réservées (admin_stats, admin_users, admin_health : supabase/schema.sql, table admins).
// Chargé seulement par les onglets App (import différé), pour garder le reste du Studio léger.
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL } from '../lib/supabaseUrl.js';

export const SB_URL = SUPABASE_URL;
export const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const TAB_KEY = 'guideme:studio-tab';
export const hasSupabase = !!(SB_URL && SB_KEY);

let client = null;
export const sb = () => (client ||= createClient(SB_URL, SB_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } }));

// Méthodes de connexion de la session, lues dans le jeton (champ amr) : 'oauth' (Google), 'passkey' (Face ID…)
function methodsOf(session) {
  try {
    const part = session.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return (JSON.parse(atob(part)).amr || []).map((a) => a.method);
  } catch { return []; }
}
export const viaPasskey = (methods = []) => methods.includes('passkey');

// phase : off (Supabase non branché) · checking · signin · ready
export function useAdminSession() {
  const [s, setS] = useState({ phase: hasSupabase ? 'checking' : 'off', email: '' });
  useEffect(() => {
    if (!hasSupabase) return undefined;
    const { data } = sb().auth.onAuthStateChange((_e, session) => {
      if (session && /[?&]code=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
      setS(session ? { phase: 'ready', email: (session.user?.email || '').toLowerCase(), methods: methodsOf(session) } : { phase: 'signin', email: '' });
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return s;
}

// Retour au même onglet après le passage par Google
export async function signIn(tab) {
  try { localStorage.setItem(TAB_KEY, tab); } catch { /* ignore */ }
  await sb().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}${location.pathname}` } });
}
export const signOut = () => sb().auth.signOut();

// Clés d'accès (Face ID, empreinte, code de l'appareil) : fonction « Passkeys » de Supabase Auth (bêta).
export const passkeyReady = () => typeof window !== 'undefined' && !!window.PublicKeyCredential;
const passkeyError = (error) => {
  const e = new Error(error.message);
  const t = `${error.name || ''} ${error.code || ''} ${error.message || ''}`;
  e.text = /NotAllowed|ABORT|cancel/i.test(t) ? 'Demande annulée ou expirée : réessaie.'
    : /disabled|not enabled|passkeys?_?(are )?not|404/i.test(t) ? 'Les clés d’accès ne sont pas encore activées dans Supabase (Authentication › Passkeys).'
    : /InvalidState|already/i.test(t) ? 'Cet appareil a déjà une clé d’accès pour l’admin.'
    : `Échec : ${error.message}`;
  return e;
};
export async function signInPasskey() {
  const { error } = await sb().auth.signInWithPasskey();
  if (error) throw passkeyError(error);
}
export async function addPasskey() {
  const { data, error } = await sb().auth.registerPasskey();
  if (error) throw passkeyError(error);
  return data;
}
export async function listPasskeys() {
  const { data, error } = await sb().auth.passkey.list();
  if (error) throw passkeyError(error);
  return data || [];
}
export async function removePasskey(passkeyId) {
  const { error } = await sb().auth.passkey.delete({ passkeyId });
  if (error) throw passkeyError(error);
}

export async function rpc(name, args) {
  const { data, error } = await sb().rpc(name, args);
  if (error) {
    const e = new Error(error.message);
    e.code = /not_admin/.test(error.message) ? 'not_admin' : /Could not find the function|does not exist|PGRST202/i.test(`${error.code} ${error.message}`) ? 'missing' : 'error';
    throw e;
  }
  return data;
}

// Messages communs quand l'onglet ne peut pas afficher ses données
export const GATE = {
  off: ['Supabase n’est pas encore branché', 'Les données apparaîtront ici dès que Supabase sera relié au site (docs/comptes.md).'],
  checking: ['Connexion…', ''],
  signin: ['Connecte-toi pour continuer', 'Avec Face ID ou ton empreinte, ou avec le compte Google déclaré administrateur.'],
  not_admin: ['Ce compte n’a pas accès à l’admin', 'Ajoute son adresse à la table admins de Supabase (docs/comptes.md), puis recharge la page.'],
  missing: ['La base n’est pas à jour', 'Recolle tout le fichier supabase/schema.sql dans Supabase › SQL Editor, puis « Run » : il ajoute les fonctions manquantes sans rien effacer.'],
};
