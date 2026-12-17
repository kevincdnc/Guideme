// Démarrage de l'app, chargé après l'affichage de la page statique (contenu prérendu) :
// polices, styles, React, carte. Ainsi le premier affichage n'attend pas ~1,5 Mo de JavaScript.
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource/mochiy-pop-one/latin-400.css';
import '@fontsource/lancelot/latin-400.css'; // lettrine des légendes (téléchargée seulement quand une légende s'affiche)
import '@fontsource-variable/rubik';
import './styles/index.css';
import App from './App.jsx';

// Une seule app : l'adresse lieu/<id>/ (page générée au build pour le référencement)
// ouvre la carte avec la fiche du lieu par-dessus.
// Arrivée directe sur une fiche : on attend le module de la fiche avant de remplacer la page statique,
// pour ne jamais montrer d'écran vide entre le contenu prérendu et la fiche interactive.
const onPlace = /\/lieu\/[\w-]+\/?$/.test(location.pathname) || /^#\/lieu\//.test(location.hash);
(onPlace ? import('./components/Guide.jsx').catch(() => {}) : Promise.resolve())
  .then(() => createRoot(document.getElementById('root')).render(<App />));
