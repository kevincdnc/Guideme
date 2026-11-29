// Référencement : titre (balise <title>, ≤ 65 caractères avec la marque) et meta description
// (≤ 155 caractères) de chaque fiche. Écrits à la main pour les lieux prioritaires, générés
// automatiquement pour les autres (et pour les futurs lieux) à partir du nom, de la commune
// et des chiffres clés de la fiche. Les faits cités doivent figurer dans la fiche.
export const BRAND = 'guideme.bzh';

const SEO = {
  'pointe-du-raz': {
    title: 'Pointe du Raz : histoire, nature et visite',
    description: 'Pointe du Raz, Grand Site de France : 72 m de falaises face au raz de Sein, oiseaux de mer, phares, histoire, anecdotes et infos pratiques pour la visite.',
  },
  'baie-des-trepasses': {
    title: 'Baie des Trépassés : légende, histoire et plage',
    description: 'Baie des Trépassés, entre la pointe du Raz et la pointe du Van : origine du nom, légendes, écrivains, surf et infos pratiques pour venir à la plage.',
  },
  'pointe-du-van': {
    title: 'Pointe du Van et chapelle Saint-They : visite',
    description: 'Pointe du Van à Cléden-Cap-Sizun : falaises, chapelle Saint-They classée en 1914, naufrages, légendes, randonnée sur le GR34 et infos pratiques.',
  },
  'ile-de-sein': {
    title: 'Île de Sein : histoire, Résistance et visite',
    description: 'Île de Sein, sans voiture : ses hommes rallient de Gaulle en 1940, murs engloutis vieux de 7 000 ans, phares, anecdotes et traversée depuis Audierne.',
  },
  'audierne': {
    title: 'Audierne : port, histoire et que voir',
    description: 'Audierne, port de pêche du Cap Sizun : histoire depuis 1321, conserveries, viviers, sauvetage en mer, anecdotes et départ des bateaux pour l\'île de Sein.',
  },
  'menez-dregan': {
    title: 'Menez Dregan : l\'un des plus vieux feux du monde',
    description: 'Menez Dregan à Plouhinec : une grotte où l\'on entretenait un feu il y a 465 000 ans, dolmens du Souc\'h, fouilles et centre d\'interprétation.',
  },
  'pointe-du-millier': {
    title: 'Pointe du Millier : phare, moulin et falaises',
    description: 'Pointe du Millier à Beuzec-Cap-Sizun : maison-phare de 1881, moulin de Kériolet, bateau de pierre de saint Conogan, oiseaux de mer et GR34.',
  },
  'phare-ar-men': {
    title: 'Phare d\'Ar-Men : l\'enfer des enfers, en mer',
    description: 'Phare d\'Ar-Men sur la chaussée de Sein : 14 ans de chantier, 33,5 m de tour allumée en 1881, vie des gardiens jusqu\'en 1990, anecdotes et photos.',
  },
  'phare-tevennec': {
    title: 'Phare de Tévennec : le phare hanté du raz de Sein',
    description: 'Phare de Tévennec, allumé en 1875 sur un îlot du raz de Sein : légendes, gardiens qui s\'y sont succédé, vie sur le rocher, anecdotes et photos.',
  },
  'phare-vieille': {
    title: 'Phare de la Vieille, sentinelle du raz de Sein',
    description: 'Phare de la Vieille, face à la pointe du Raz : allumé en 1887, 26,9 m de tour, construction dans le courant, gardiens jusqu\'en 1995, anecdotes et photos.',
  },
  'phare-sein': {
    title: 'Grand phare de Sein : histoire et visite',
    description: 'Grand phare de l\'île de Sein : premier phare détruit en 1944, phare actuel de 52,9 m allumé en 1952, portée de 54 km, histoire et infos pratiques.',
  },
};

const clip = (t, n) => (t.length <= n ? t : `${t.slice(0, t.lastIndexOf(' ', n - 1)).replace(/[ ,;:·]+$/, '')}…`);
const communeOf = (p) => p.commune.split(' · ')[0].split(' & ')[0];

// Titre complet (avec la marque), 65 caractères au plus
export function seoTitle(p) {
  const own = SEO[p.id]?.title;
  const c = communeOf(p);
  const cands = [
    own,
    `${p.shortTitle} (${c}) : histoire et visite`,
    `${p.shortTitle} : histoire, anecdotes et visite`,
    `${p.shortTitle} : histoire et visite`,
    p.shortTitle,
  ].filter(Boolean).map((t) => `${t} | ${BRAND}`);
  return cands.find((t) => t.length <= 65) || cands[cands.length - 1];
}

// Meta description, 155 caractères au plus
export function seoDescription(p) {
  const own = SEO[p.id]?.description;
  if (own) return clip(own, 155);
  const facts = (p.facts || []).slice(0, 2).map((f) => `${f.value} ${f.label}`).join(', ');
  return clip(`${p.shortTitle} (${communeOf(p)}, Finistère) : ${facts}. Histoire, anecdotes, photos et infos pratiques.`, 155);
}
