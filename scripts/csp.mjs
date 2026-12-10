// Politique de sécurité du contenu (CSP) et politique de référent, ajoutées au build dans les pages publiques
// (carte, fiches et pays prérendus : ils partent du même index.html). Pas en développement : Vite y injecte un
// script en ligne pour le rechargement à chaud.
//
// Ce qu'elle garantit : aucun script ne s'exécute s'il ne vient pas du site lui-même (pas de script en ligne,
// pas de domaine tiers), pas de plugin (object), pas de détournement de formulaire ni de <base>.
// Les autres règles listent exactement ce que l'app charge :
//   - connect : tuiles et polices de carte (OpenFreeMap), relief (tuiles d'altitude AWS), comptes (Supabase), ville du joueur (API Géo de l'État) ;
//   - frame : lecteurs vidéo officiels (YouTube sans cookie, Vimeo, Dailymotion, Facebook) ;
//   - img / media : photos libres de droits venant de nombreux fonds d'archives (https uniquement) ;
//   - worker : la carte dessine dans un worker créé à partir d'un blob ;
//   - style : 'unsafe-inline' nécessaire aux styles posés par la carte et par React (style="…").
// Ajouter un service externe = ajouter son domaine ici.
export const CONNECT = ['https://tiles.openfreemap.org', 'https://elevation-tiles-prod.s3.amazonaws.com', 'https://*.supabase.co', 'https://geo.api.gouv.fr'];
export const FRAMES = ['https://www.youtube-nocookie.com', 'https://player.vimeo.com', 'https://www.dailymotion.com', 'https://www.facebook.com'];

export function cspContent(extraConnect = []) {
  return [
    "default-src 'self'",
    "script-src 'self'",
    `connect-src 'self' ${[...CONNECT, ...extraConnect].join(' ')}`,
    "img-src 'self' data: blob: https:",
    "media-src 'self' https:",
    "font-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    "worker-src 'self' blob:",
    "child-src blob:",
    `frame-src ${FRAMES.join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ');
}

export default function csp() {
  const supa = process.env.VITE_SUPABASE_URL ? [new URL(process.env.VITE_SUPABASE_URL).origin] : [];
  return {
    name: 'guideme-csp',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (ctx.filename && /admin[\\/]index\.html$/.test(ctx.filename)) return html; // Studio : outil interne
        const tags = `    <meta http-equiv="Content-Security-Policy" content="${cspContent(supa.filter((o) => !o.endsWith('.supabase.co')))}" />\n`
          + '    <meta name="referrer" content="strict-origin-when-cross-origin" />\n';
        return html.replace(/(<meta charset="UTF-8" \/>\n)/, `$1${tags}`);
      },
    },
  };
}
