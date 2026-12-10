// Match Léon vs Cornouaille : nombre de joueurs (comptes) de chaque camp, lu par un simple fetch
// (fonction team_score, supabase/schema.sql) : la bibliothèque Supabase n'est pas chargée pour ça.
// Réponse : { leon, cornouaille } ou null (Supabase non branché, fonction absente, hors ligne).
import { SUPABASE_URL as URL_ } from './supabaseUrl.js';
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

let cache = null;
// fresh : relire les totaux sans le cache d'une minute (juste après un vote, pour voir son point compté)
export async function fetchTeamScore(fresh = false) {
  if (!URL_ || !KEY) return null;
  if (!fresh && cache && Date.now() - cache.t < 60000) return cache.v;
  try {
    const r = await fetch(`${URL_}/rest/v1/rpc/team_score`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: '{}' });
    if (!r.ok) return null;
    const j = await r.json();
    const n = (x) => (Number.isFinite(+x) && +x >= 0 ? Math.floor(+x) : 0);
    const v = { leon: n(j?.leon), cornouaille: n(j?.cornouaille) };
    cache = { t: Date.now(), v };
    return v;
  } catch { return null; }
}
