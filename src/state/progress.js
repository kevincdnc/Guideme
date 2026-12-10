import { createStore, useStore } from './store.js';
import { storage } from './storage.js';
import { cleanProgress } from './validate.js';

// Progression du joueur : pépites visitées et to-do list.
// Chaque coche garde sa date (« at ») et son état (« on »), même décochée : deux appareils pourront
// ainsi fusionner leur progression (la coche la plus récente l'emporte), une fois les comptes en ligne.
//   { v: 1, started, visited: { id: { on, at } }, todo: { id: { on, at } }, team?: { id, at }, city?: { name, code, dep, at } }
export const PROGRESS_KEY = 'guideme:progress';
const LEGACY = { visited: 'guideme:visited', todo: 'guideme:favorites', started: 'guideme:started' };

// Reprise des anciennes clés (listes simples, sans date). Elles restent en place, intactes.
function migrate() {
  const list = (k) => { const a = storage.json(k, []); return Array.isArray(a) ? a : []; };
  const marks = (ids) => Object.fromEntries(ids.map((id) => [id, { on: true, at: null }]));
  return { v: 1, started: storage.raw(LEGACY.started) === '1', visited: marks(list(LEGACY.visited)), todo: marks(list(LEGACY.todo)) };
}

function load() {
  const saved = storage.json(PROGRESS_KEY);
  if (saved?.v === 1 && saved.visited && saved.todo) return cleanProgress(saved);
  const data = migrate();
  storage.setJson(PROGRESS_KEY, data);
  return data;
}

const onIds = (marks) => Object.keys(marks).filter((id) => marks[id].on);
const derive = (d) => ({ ...d, visitedIds: onIds(d.visited), todoIds: onIds(d.todo) });

export const progress = createStore(derive(load()));

function save(d) {
  storage.setJson(PROGRESS_KEY, d);
  progress.set(derive(d));
}

// Une coche cochée passe en fin de liste (ordre d'ajout, comme avant).
function mark(marks, id, on) {
  const { [id]: _old, ...rest } = marks;
  return { ...rest, [id]: { on, at: new Date().toISOString() } };
}

// Pépites cochables sans compte : à la suivante, l'app peut demander la connexion (pop-up « Crée ton compte… »,
// branchée par setVisitGate dans App.jsx) ; la coche n'est posée qu'une fois connecté
export const FREE_VISITS = 10;
let visitGate = null;
export const setVisitGate = (f) => { visitGate = f; };

export function toggleVisited(id) {
  const { visitedIds: _v, todoIds: _t, ...d } = progress.get();
  const on = !d.visited[id]?.on;
  if (on && visitGate?.(id, Object.values(d.visited).filter((v) => v.on).length)) return;
  const next = { ...d, started: true, visited: mark(d.visited, id, on) };
  // Visitée : la pépite quitte la to-do list (le bouton to-do est masqué une fois le lieu visité)
  if (on && d.todo[id]?.on) next.todo = mark(d.todo, id, false);
  save(next);
  if (on) emitMark('visit');
}

// Mesure d'audience (src/lib/track.js) : une coche vient d'être posée
const emitMark = (kind) => { try { window.dispatchEvent(new CustomEvent('gm-mark', { detail: { kind } })); } catch { /* hors navigateur */ } };

export function toggleTodo(id) {
  const { visitedIds: _v, todoIds: _t, ...d } = progress.get();
  const on = !d.todo[id]?.on;
  save({ ...d, todo: mark(d.todo, id, on) });
  if (on) emitMark('todo');
}

// Autre onglet : on recharge.
if (typeof window !== 'undefined') storage.watch((k) => { if (k === PROGRESS_KEY || k === null) progress.set(derive(load())); });

export function useVisited() {
  const ids = useStore(progress, (s) => s.visitedIds);
  const started = useStore(progress, (s) => s.started);
  return [ids, toggleVisited, started];
}

// Match Léon vs Cornouaille : camp choisi par le joueur (enregistré avec sa progression, donc dans son compte).
// id null : vote retiré (gardé daté, pour que le retrait l'emporte sur l'ancien vote du compte)
export function setTeam(id) {
  const { visitedIds: _v, todoIds: _t, ...d } = progress.get();
  if ((d.team?.id || null) === id) return;
  save({ ...d, team: { id, at: new Date().toISOString() } });
}
// Ville où le joueur s'est localisé (enregistrée avec sa progression, donc dans son compte s'il en a un)
export function setCity(c) {
  const { visitedIds: _v, todoIds: _t, ...d } = progress.get();
  if (d.city?.code === c.code) return false;
  save({ ...d, city: { ...c, at: new Date().toISOString() } });
  return true;
}
export const useTeam = () => useStore(progress, (s) => s.team?.id || null);

export function useTodo() {
  return [useStore(progress, (s) => s.todoIds), toggleTodo];
}

// --- Comptes : fusion de deux progressions (cet appareil + le compte en ligne) ---
// Pour chaque pépite, la coche la plus récente l'emporte ; une coche sans date (ancienne version) cède
// devant une coche datée. Une coche présente d'un seul côté est gardée.
export function mergeProgress(a, remote) {
  const b = cleanProgress(remote); // progression du compte : données extérieures, vérifiées
  if (!b) return a;
  const merge = (x = {}, y = {}) => {
    const out = { ...x };
    for (const [id, m] of Object.entries(y)) {
      const cur = out[id];
      if (!cur || (m.at && (!cur.at || m.at > cur.at))) out[id] = m;
    }
    return out;
  };
  const out = { v: 1, started: !!(a.started || b.started), visited: merge(a.visited, b.visited), todo: merge(a.todo, b.todo) };
  // camp : le choix le plus récent l'emporte
  const ta = a.team, tb = b.team;
  const team = !ta ? tb : !tb ? ta : (tb.at && (!ta.at || tb.at > ta.at) ? tb : ta);
  if (team) out.team = team;
  // ville : la plus récente
  const ca = a.city, cb = b.city;
  const city = !ca ? cb : !cb ? ca : (cb.at && (!ca.at || cb.at > ca.at) ? cb : ca);
  if (city) out.city = city;
  return out;
}

// Progression brute (telle qu'enregistrée) et remplacement après fusion
export function rawProgress() {
  const { visitedIds: _v, todoIds: _t, ...d } = progress.get();
  return d;
}
export function replaceProgress(d) { save(d); }
