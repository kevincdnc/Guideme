import { useSyncExternalStore } from 'react';

// Petit magasin d'état partagé : lecture, écriture, abonnement. Les composants s'y branchent avec useStore().
export function createStore(initial) {
  let state = initial;
  const subs = new Set();
  return {
    get: () => state,
    set(patch) {
      const next = typeof patch === 'function' ? patch(state) : { ...state, ...patch };
      if (next === state) return;
      state = next;
      subs.forEach((f) => f(state));
    },
    subscribe(f) { subs.add(f); return () => subs.delete(f); },
  };
}

// Le sélecteur doit renvoyer une valeur stable (champ du magasin, pas un tableau recalculé à chaque appel).
export function useStore(store, select = (s) => s) {
  return useSyncExternalStore(store.subscribe, () => select(store.get()), () => select(store.get()));
}
