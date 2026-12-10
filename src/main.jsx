import { registerSW } from 'virtual:pwa-register';
import { NO_TRACK_KEY } from './lib/trackKey.js';

// « guideme.bzh/admin » tapé sans barre finale : une ancienne version hors ligne du site pouvait répondre à la
// place de l'admin. On renvoie vers la vraie page (/admin/, /confidentialite/).
const SUB = /\/(admin|confidentialite)$/.exec(location.pathname);
if (SUB) location.replace(`${location.pathname}/${location.search}${location.hash}`);

// Test des favicons A / B : « ?favicon=a », « b » ou « c » change l'icône de l'onglet et s'en souvient
// sur cet appareil (« ?favicon=0 » revient à l'icône par défaut, B). À retirer une fois le choix fait.
try {
  const f = new URLSearchParams(location.search).get('favicon');
  if (f) localStorage.setItem('guideme:favicon', f);
  const v = localStorage.getItem('guideme:favicon');
  if (['a', 'b', 'c'].includes(v)) document.querySelector('link[rel="icon"]')?.setAttribute('href', `${import.meta.env.BASE_URL}icons/favicon-${v}.svg`);
} catch { /* stockage bloqué : icône par défaut */ }

// Mises à jour sans interrompre la visite : une nouvelle version est téléchargée en arrière-plan, puis
// appliquée (rechargement) seulement quand l'onglet n'est plus affiché, jamais pendant qu'on s'en sert.
// Avant, l'app se rechargeait d'elle-même dans la minute après chaque publication : le loader revenait.
// Exception : si la nouvelle version est trouvée juste à l'ouverture (dans les 15 premières secondes) et que
// la personne n'a encore rien touché, on l'applique tout de suite : sinon on garderait l'ancienne version
// pendant toute la visite.
let pending = false;
let touched = false;
const started = Date.now();
['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => { touched = true; }, { once: true, passive: true }));
// Le service worker (mise en cache hors ligne, plusieurs Mo) s'installe une fois la carte affichée :
// au premier passage, il ne doit pas disputer la bande passante aux tuiles de la carte.
let updateSW = () => {};
const startSW = () => { if (startSW.done) return; startSW.done = true; updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    pending = true;
    // nouvelle version trouvée en début de visite : appliquée tout de suite si rien n'a été touché, ou si la
    // popup d'accueil est encore ouverte (téléphone : sans ça, l'ancienne version restait affichée longtemps)
    if ((!touched || appState?.get().welcomeOpen) && Date.now() - started < 60000) updateSW(true);
  },
  onRegisteredSW(_url, reg) {
    if (!reg) return;
    setInterval(() => reg.update(), 15 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && pending) updateSW(true);
      else if (document.visibilityState === 'visible') reg.update();
    });
  },
}); };
let appState = null;
import('./state/app.js').then(({ app, when }) => { appState = app; when('mapReady', () => setTimeout(startSW, 1500)); });
setTimeout(startSW, 8000); // pages sans carte (et filet de sécurité)

// L'app se charge à part : la page statique (titre, texte, photo) s'affiche sans attendre le JavaScript.
// Les pages « pays » (pays/<id>/) restent de simples pages HTML : pas de carte à charger.
const STATIC_PAGE = /\/pays\/[\w-]+\/?$|\/confidentialite\/?$/.test(location.pathname);
if (!STATIC_PAGE) import('./boot.jsx');

// Page Confidentialité : « Ne plus compter mes visites » (mesure d'audience coupée sur cet appareil)
const optout = document.getElementById('gm-optout');
if (optout) {
  const show = () => { let off = false; try { off = !!localStorage.getItem(NO_TRACK_KEY); } catch { /* ignore */ } if (off) { optout.textContent = 'Tes visites ne sont plus comptées sur cet appareil'; optout.disabled = true; } };
  optout.addEventListener('click', () => { try { localStorage.setItem(NO_TRACK_KEY, '1'); } catch { /* ignore */ } show(); });
  show();
}

// Mesure d'audience (src/lib/track.js) : seulement quand Supabase est configuré, chargée à part (2 Ko)
if (import.meta.env.VITE_SUPABASE_URL) import('./lib/track.js').then((m) => m.initTrack()).catch(() => {});
