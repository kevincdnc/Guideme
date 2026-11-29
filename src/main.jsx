import { registerSW } from 'virtual:pwa-register';

// Mises à jour rapides : dès qu'une nouvelle version est publiée, l'app la récupère et se recharge.
// Vérification toutes les minutes et à chaque retour sur l'onglet.
registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) {
    if (!reg) return;
    setInterval(() => reg.update(), 60 * 1000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update(); });
  },
});

// L'app se charge à part : la page statique (titre, texte, photo) s'affiche sans attendre le JavaScript.
// Les pages « pays » (pays/<id>/) restent de simples pages HTML : pas de carte à charger.
if (!/\/pays\/[\w-]+\/?$/.test(location.pathname)) import('./boot.jsx');
