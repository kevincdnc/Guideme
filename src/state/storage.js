// Stockage des données de l'utilisateur. Aujourd'hui : le navigateur (localStorage), avec un repli en mémoire
// quand il est indisponible (navigation privée…). Demain : un compte en ligne, en branchant un autre adaptateur
// avec useAdapter(), sans toucher aux écrans.
const memory = new Map();

export const browserAdapter = {
  get(k) {
    if (memory.has(k)) return memory.get(k);
    try { return localStorage.getItem(k); } catch { return null; }
  },
  set(k, v) {
    try { localStorage.setItem(k, v); memory.delete(k); } catch { memory.set(k, v); }
  },
  remove(k) {
    memory.delete(k);
    try { localStorage.removeItem(k); } catch { /* stockage indisponible */ }
  },
  // changements faits dans un autre onglet
  watch(cb) {
    const f = (e) => cb(e.key);
    window.addEventListener('storage', f);
    return () => window.removeEventListener('storage', f);
  },
};

let adapter = browserAdapter;
export function useAdapter(a) { adapter = a; }

export const storage = {
  raw: (k) => adapter.get(k),
  setRaw: (k, v) => adapter.set(k, v),
  remove: (k) => adapter.remove(k),
  json(k, fallback = null) {
    try { const v = adapter.get(k); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  setJson: (k, v) => adapter.set(k, JSON.stringify(v)),
  watch: (cb) => adapter.watch(cb),
};
