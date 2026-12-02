import { registerSW } from 'virtual:pwa-register';

// Mises à jour sans interrompre la visite : une nouvelle version est téléchargée en arrière-plan, puis
// appliquée (rechargement) seulement quand l'onglet n'est plus affiché, jamais pendant qu'on s'en sert.
// Avant, l'app se rechargeait d'elle-même dans la minute après chaque publication : le loader revenait.
// Exception : si la nouvelle version est trouvée juste à l'ouverture (dans les 10 premières secondes) et que
// la personne n'a encore rien touché, on l'applique tout de suite : sinon on garderait l'ancienne version
// pendant toute la visite.
let pending = false;
let touched = false;
const started = Date.now();
['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => { touched = true; }, { once: true, passive: true }));
const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    pending = true;
    if (!touched && Date.now() - started < 10000) updateSW(true);
  },
  onRegisteredSW(_url, reg) {
    if (!reg) return;
    setInterval(() => reg.update(), 15 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && pending) updateSW(true);
      else if (document.visibilityState === 'visible') reg.update();
    });
  },
});

// L'app se charge à part : la page statique (titre, texte, photo) s'affiche sans attendre le JavaScript.
// Les pages « pays » (pays/<id>/) restent de simples pages HTML : pas de carte à charger.
if (!/\/pays\/[\w-]+\/?$/.test(location.pathname)) import('./boot.jsx');
