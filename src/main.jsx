import { registerSW } from 'virtual:pwa-register';

// Mises à jour sans interrompre la visite : une nouvelle version est téléchargée en arrière-plan, puis
// appliquée (rechargement) seulement quand l'onglet n'est plus affiché, jamais pendant qu'on s'en sert.
// Avant, l'app se rechargeait d'elle-même dans la minute après chaque publication : le loader revenait.
let pending = false;
const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() { pending = true; },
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
