// Adresse du projet Supabase : seulement l'origine (https://xxxx.supabase.co), même si la variable
// VITE_SUPABASE_URL a été copiée avec un chemin (…/rest/v1/) ou une barre finale.
const raw = import.meta.env.VITE_SUPABASE_URL;
let origin = '';
try { origin = raw ? new URL(raw).origin : ''; } catch { origin = ''; }
export const SUPABASE_URL = origin;
