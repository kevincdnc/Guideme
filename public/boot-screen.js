// Écran de chargement GuideMe dès le premier affichage (jamais d'écran blanc) :
// fond noir tant que l'app n'a pas pris le relais, sauf sur les pages fiche et pays.
// Le loader ne se joue qu'une fois par session (pas à chaque rechargement ou retour sur l'onglet)
var gmSeen = false; try { gmSeen = sessionStorage.getItem('gm-loader-seen') === '1'; } catch (e) {}
// téléphone : pas de loader (l'aperçu image de la carte s'affiche tout de suite)
if (!gmSeen && window.innerWidth >= 900 && !/\/(lieu|pays)\/|#\/lieu\//.test(location.pathname + location.hash)) {
  document.documentElement.classList.add('gm-booting');
  setTimeout(function () { document.documentElement.classList.remove('gm-booting'); }, 12000);
}
// Accueil (la carte) : le texte de la page destiné aux moteurs de recherche n'est pas montré le temps que l'app
// démarre (sinon il s'affiche une fraction de seconde puis la carte le remplace : saut de mise en page).
// Il reste dans le code de la page ; filet de sécurité si l'app ne démarre pas.
if (!/\/(lieu|pays|confidentialite)\/|#\/lieu\//.test(location.pathname + location.hash)) {
  document.documentElement.classList.add('gm-home');
  setTimeout(function () { document.documentElement.classList.remove('gm-home'); }, 12000);
}
