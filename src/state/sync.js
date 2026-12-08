import { auth, authProvider } from './auth.js';
import { progress, mergeProgress, rawProgress, replaceProgress } from './progress.js';
import { prefs, setPref } from './prefs.js';
import { cleanName } from './validate.js';

// Synchronisation avec le compte : à la connexion, la progression de cet appareil et celle du compte
// sont fusionnées (rien n'est perdu) ; ensuite, chaque coche est envoyée au compte (regroupées par 1,5 s).
let userId = null;
let provider = null;
let timer = 0;

const push = () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (userId && provider) provider.save(userId, { progress: rawProgress(), name: prefs.get().name || null }).catch(() => { /* hors ligne : renvoyé à la prochaine coche */ });
  }, 1500);
};

auth.subscribe(async (s) => {
  const id = s.status === 'signed' ? s.user.id : null;
  if (id === userId) return;
  userId = id;
  if (!id) { auth.set({ synced: false }); return; }
  provider = await authProvider();
  let remote = null;
  let loaded = false;
  try { remote = await provider.load(id); loaded = true; } catch { /* compte injoignable : on garde l'appareil */ }
  if (userId !== id) return;
  // Pas encore de profil enregistré : compte tout neuf (mesure d'audience, src/lib/track.js)
  if (loaded && !remote) { try { window.dispatchEvent(new Event('gm-signup')); } catch { /* hors navigateur */ } }
  replaceProgress(mergeProgress(rawProgress(), remote?.progress));
  const name = cleanName(remote?.name) || prefs.get().name || cleanName(s.user.name);
  if (name !== prefs.get().name) setPref({ name });
  auth.set({ synced: true });
  push();
});

progress.subscribe(() => userId && push());
prefs.subscribe(() => userId && push());
