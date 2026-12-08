import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import prerender from './scripts/prerender.mjs';
import csp from './scripts/csp.mjs';

// Adresse publique du site. Par défaut GitHub Pages (/Guideme/) ; pour guideme.bzh :
//   GUIDEME_BASE=/ GUIDEME_SITE=https://guideme.bzh/ npm run build
const BASE = process.env.GUIDEME_BASE || '/Guideme/';
const SITE = process.env.GUIDEME_SITE || `https://kevincdnc.github.io${BASE}`;

// Carte : BASE (#/lieu/<id> ouvre la fiche en panneau).
// Fiche complète : BASE + lieu/<id>/ (vraie page HTML, générée au build pour le référencement).
// Version mise en ligne (Studio › Configuration la compare au dernier commit) : fournie par GitHub Actions
process.env.VITE_BUILD_SHA = process.env.GITHUB_SHA || '';
process.env.VITE_BUILD_TIME = new Date().toISOString();

export default defineConfig({
  base: BASE,
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      input: { main: 'index.html', admin: 'admin/index.html' }, // site + studio (/admin)
      output: {
        manualChunks: { maplibre: ['maplibre-gl'], supabase: ['@supabase/supabase-js'] },
        // Morceaux propres au Studio : préfixe « studio- », pour les laisser hors du cache hors ligne du site
        chunkFileNames: (c) => (c.moduleIds.length && c.moduleIds.every((id) => /[\\/]src[\\/]admin[\\/]/.test(id)) ? 'assets/studio-[name]-[hash].js' : 'assets/[name]-[hash].js'),
      },
    },
  },
  plugins: [
    react(),
    csp(),
    prerender({ base: BASE, site: SITE }),
    VitePWA({
      registerType: 'prompt', // mise à jour appliquée quand l'onglet est caché (src/main.jsx)
      injectRegister: false, // enregistrement fait dans main.jsx (mise à jour immédiate)
      includeAssets: ['icons/icon.svg', 'icons/apple-touch-icon.png', 'sprite/*.json'],
      manifest: {
        name: 'guideme.bzh — Guides du Finistère',
        short_name: 'guideme.bzh',
        description: 'Fiches de lieux du Finistère : histoire, anecdotes, archives et lecture audio.',
        lang: 'fr',
        start_url: BASE,
        scope: BASE,
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#fbfaf6',
        theme_color: '#fbfaf6',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // Le Studio (admin) n'a pas besoin d'être disponible hors ligne, ni le client des comptes (supabase-*,
        // chargé seulement par les joueurs qui se connectent) ; les pages HTML des lieux et des pays
        // (référencement, ~2 Mo) non plus : dans l'app, les fiches s'ouvrent sans elles
        // Polices : seuls les alphabets latins sont gardés hors ligne (les autres ne servent qu'à un texte
        // dans une autre écriture, le navigateur les télécharge alors à la demande). Drapeau du Trégor : pas encore utilisé.
        globIgnores: ['**/assets/admin-*', '**/assets/studio-*', '**/assets/supabase-*', '**/design-system/**', 'lieu/**', 'pays/**', 'confidentialite/**',
          '**/assets/*-{cyrillic,cyrillic-ext,greek,greek-ext,vietnamese,arabic,hebrew}-*.woff2', 'territoires/tregor.svg'],
        skipWaiting: false,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        // Les pages de lieux et de pays sont de vraies pages : ne pas les remplacer par la carte
        navigateFallbackDenylist: [/\/lieu\//, /\/pays\//, /\/admin\//, /\/confidentialite\//],
        // Hors ligne : tuiles de carte et images d'archives déjà vues restent disponibles
        // (utile à la Pointe du Raz, où le réseau est faible).
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/(tiles\.openfreemap\.org|elevation-tiles-prod\.s3\.amazonaws\.com)\/.*/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'map-tiles',
              expiration: { maxEntries: 3000, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /^https:\/\/upload\.wikimedia\.org\/.*\.(jpe?g|png|webp)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'archive-images',
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 90 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
});
