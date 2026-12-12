// Studio › Benchmark : sites et projets intéressants repérés (concurrents, sources d'idées).
// Pour en ajouter un : une entrée ici, et ses captures (réduites, 960 px de large) dans public/admin-bench/.
// Seulement ce qu'on a vu nous-mêmes (captures, publications) : pas de chiffre inventé.
export default [
  {
    id: 'lenvers-de-louest',
    name: "L'Envers de l'Ouest",
    url: 'https://lenversdelouest.fr',
    kind: 'Concurrent proche',
    zone: 'Brest, et le Finistère Nord sur Instagram (déjà un épisode sur la coiffe bigoudène)',
    seen: '2026-12-12',
    images: [
      { src: 'admin-bench/lenvers-de-louest-carte.webp', caption: 'La carte de Brest en 3D, avec les épisodes posés dessus' },
      { src: 'admin-bench/lenvers-de-louest-jeu-du-jour.webp', caption: 'Le jeu du jour : cinq énigmes sur photos d\'archives' },
      { src: 'admin-bench/lenvers-de-louest-jeu-3d.webp', caption: 'Le jeu « Brest en 3D, à plusieurs »' },
    ],
    summary: "Un média vidéo sur ce qu'on voit tous les jours en Bretagne et ce qu'il y a dessous : un épisode court par jour sur Instagram, à partir de Brest refaite en 3D. Une seule personne choisit les sujets et valide ; voix, musique et montage sont produits avec l'IA. Autour des vidéos : une carte 3D de Brest avec les épisodes, un jeu pour se balader dans la ville en 3D à plusieurs, et un jeu du jour de géolocalisation sur photos d'archives.",
    figures: [
      { value: '55', label: 'épisodes' },
      { value: '32,1 k', label: 'abonnés Instagram' },
      { value: '≈ 7 M', label: 'vues' },
    ],
    strengths: [
      'Rythme : un épisode par jour, grâce à une chaîne de production automatisée',
      'Brest entière en 3D, réutilisée pour les vidéos, la carte et le jeu',
      'Jeu du jour sans compte : « Où est-ce ? Et en quelle année ? », le même pour tout le monde',
      'Page de transparence très détaillée : ce qui vient des archives, du code ou de l\'IA, erreurs corrigées',
      'Lettre d\'info et page « Collaborer »',
    ],
    model: 'Pas de vente visible : audience Instagram, partenariats et vidéos sur commande (supposé).',
    vsUs: "Lui fait découvrir Brest depuis le canapé (vidéo, 3D virtuelle) ; GuideMe fait sortir sur le terrain, dans tout le Finistère, avec la conquête des lieux visités.",
    ideas: [
      'Un défi du jour GuideMe : une photo d\'une fiche, une épingle à poser sur la carte du Finistère',
      'Des vidéos courtes générées à partir des fiches (accroche, légende, fin mot, « va le voir »)',
      'Une page « Comment on vérifie » qui explique nos sources et l\'usage de l\'IA',
    ],
  },
];
