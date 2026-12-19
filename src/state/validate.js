// Contrôle des données venues de l'extérieur (compte en ligne, stockage du navigateur) avant de les utiliser.
// Tout ce qui ne respecte pas le format attendu est ignoré, sans erreur : on garde ce qui est valide.

import { movedTo } from '../data/moved.js';

const ID = /^[a-z0-9][a-z0-9-]{0,79}$/; // identifiant de fiche (« pointe-du-raz ») : exclut __proto__ & co.
const MAX_MARKS = 5000;

const isDate = (v) => typeof v === 'string' && v.length <= 40 && !Number.isNaN(Date.parse(v));

// { id: { on, at } } → copie propre (au plus MAX_MARKS coches, identifiants et dates valides)
function cleanMarks(m) {
  const out = {};
  if (!m || typeof m !== 'object' || Array.isArray(m)) return out;
  for (const [id, v] of Object.entries(m).slice(0, MAX_MARKS)) {
    if (!ID.test(id) || !v || typeof v !== 'object') continue;
    const to = movedTo(id); // fiche fusionnée : la coche passe à la fiche qui la remplace
    if (to !== id && out[to]?.on) continue;
    out[to] = { on: v.on !== false, at: isDate(v.at) ? v.at : null };
  }
  return out;
}

// Camp choisi dans le match Léon vs Cornouaille : { id, at }, ou rien
export const TEAMS = ['leon', 'cornouaille'];
function cleanTeam(t) {
  if (!t || typeof t !== 'object') return undefined;
  // vote retiré : { id: null, at } (daté, pour que le retrait l'emporte aussi à la fusion avec le compte)
  if (t.id === null && isDate(t.at)) return { id: null, at: t.at };
  if (!TEAMS.includes(t.id)) return undefined;
  return { id: t.id, at: isDate(t.at) ? t.at : null };
}

// Ville où le joueur s'est localisé (API Géo) : { name, code, dep, at }, ou rien
export function cleanCity(c) {
  if (!c || typeof c !== 'object' || typeof c.name !== 'string' || !/^[0-9AB]{5}$/.test(c.code || '')) return undefined;
  // eslint-disable-next-line no-control-regex -- on retire justement les caractères de contrôle
  const name = c.name.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 60);
  if (!name) return undefined;
  return { name, code: c.code, dep: /^[0-9AB]{2,3}$/.test(c.dep || '') ? c.dep : c.code.slice(0, 2), at: isDate(c.at) ? c.at : null };
}

// Progression : { v: 1, started, visited, todo, team?, city? }, ou null si ce n'en est pas une
export function cleanProgress(d) {
  if (!d || typeof d !== 'object' || d.v !== 1) return null;
  const out = { v: 1, started: d.started === true, visited: cleanMarks(d.visited), todo: cleanMarks(d.todo) };
  const team = cleanTeam(d.team);
  if (team) out.team = team;
  const city = cleanCity(d.city);
  if (city) out.city = city;
  return out;
}

// Prénom : texte court, sans caractères de contrôle
export function cleanName(n) {
  if (typeof n !== 'string') return '';
  // eslint-disable-next-line no-control-regex -- on retire justement les caractères de contrôle
  return n.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, '').trim().slice(0, 40);
}
