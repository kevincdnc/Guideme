// Écran de chargement GuideMe dès le premier affichage (jamais d'écran blanc) :
// fond noir tant que l'app n'a pas pris le relais, sauf sur les pages fiche et pays.
// Le loader ne se joue qu'une fois par session (pas à chaque rechargement ou retour sur l'onglet)
var gmSeen = false; try { gmSeen = sessionStorage.getItem('gm-loader-seen') === '1'; } catch (e) {}
// téléphone : pas de loader (l'aperçu image de la carte s'affiche tout de suite)
if (!gmSeen && window.innerWidth >= 900 && !/\/(lieu|pays)\/|#\/lieu\//.test(location.pathname + location.hash)) {
  document.documentElement.classList.add('gm-booting');
  setTimeout(function () { document.documentElement.classList.remove('gm-booting'); }, 12000);
}
