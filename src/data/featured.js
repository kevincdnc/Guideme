// La légende et l'anecdote les plus populaires de chaque fiche : toujours affichées en premier
// (entrées de chapitre sous l'accroche, puis en tête de leur liste). Repérées par leur titre exact.
// Une fiche absente (ou un titre introuvable) garde l'ordre de ses données. Ne pas choisir l'anecdote déjà
// reprise en « Le saviez-vous ? » (funFact) : elle est masquée de la liste.
export const FEATURED = {
  'pointe-de-pen-hir': { anecdote: 'La Salle Verte' },
  'camaret-tour-vauban': { legend: 'Notre-Dame renvoie le boulet', anecdote: 'Un sous-marin dans la rade en 1801' },
  'alignements-lagatjar': { legend: 'Les six cents menhirs de Camaret', anecdote: "Le menhir qui n'était pas un dolmen" },
  'abbaye-landevennec': { legend: "L'avertissement de Guénolé au roi Gradlon", anecdote: 'Les cloches devenues canons' },
  'grottes-de-morgat': { legend: "L'autel des persécutés", anecdote: 'Un « couloir magique »' },
  'ile-vierge-crozon': { legend: "L'engoulevent qui tétait les chèvres", anecdote: 'Ni île ni vierge' },
  'pointe-de-dinan': { legend: 'Le château des Géants', anecdote: 'Le coton tombé du ciel' },
  huelgoat: { legend: 'Le roi Arthur et le trésor de Merlin', anecdote: 'Segalen, mort au-dessus du gouffre' },
  'mont-saint-michel-de-brasparts': { legend: 'La porte des Enfers', anecdote: 'Une charpente contre la foudre' },
  trevarez: { anecdote: "L'eau jusque sous les combles" },
  'enclos-pleyben': { legend: 'Le chien de Verouri et le bac de Trésiguidy', anecdote: 'Le reniement de saint Pierre' },
  'archipel-glenan': { legend: 'Quand on allait aux Glénan à pied', anecdote: 'Fouquet a failli acheter les Glénan' },
  quimperle: { legend: 'Gurthiern, le prince qui cherchait le pardon', anecdote: 'Passer sous le saint' },
  'allee-couverte-lesconil': { anecdote: 'Le nom officiel des korrigans' },
  audierne: { anecdote: 'Lézongar, le dernier bastion allemand du Finistère' },
  'baie-des-trepasses': { legend: 'Les âmes du jour des Morts', anecdote: "Johnny et Sylvie à la Ville d'Ys" },
  'cathedrale-quimper': { legend: 'Le poisson de saint Corentin', anecdote: 'Le pain de Santig Du' },
  'chateau-pont-l-abbe': { anecdote: 'Le berceau du kabig' },
  concarneau: { anecdote: 'Le Chien jaune de Simenon' },
  'diable-du-juch': { legend: 'La cloche portée par le diable', anecdote: "Les Diables du Juc'h" },
  douarnenez: { legend: 'Ys, Dahut et le trou de Pouldavid', anecdote: "Un gâteau né d'un jour de rush" },
  'gorges-du-stangala': { legend: 'Le bond de saint Alar', anecdote: 'Une tête de dragon' },
  'ile-de-sein': { legend: 'Les Crierien, les cris des naufragés', anecdote: "Cinq bateaux vers l'Angleterre" },
  'ile-tristan': { legend: "L'île de Tristan et Iseut", anecdote: 'Un brigand devenu pirate' },
  kerdevot: { legend: 'Le retable venu par la mer', anecdote: 'Le retable du Louvre' },
  'locmaria-quimper': { anecdote: 'Le bol à prénom' },
  locronan: { legend: 'La Troménie, de son vivant ou après sa mort', anecdote: 'Une reine en pèlerinage' },
  'menez-hom': { legend: "Le roi Marc'h et sa tombe trop basse", anecdote: 'Petit Bleu, le dernier loup' },
  'phare-ar-men': { anecdote: 'Quatorze ans de chantier' },
  'phare-eckmuhl': { anecdote: 'Le plus puissant du monde' },
  'phare-sein': { anecdote: 'Le premier tout en granite' },
  'phare-tevennec': { anecdote: '69 jours en solitaire' },
  'phare-vieille': { anecdote: 'Quatre gardiens pour la dernière nuit' },
  plomarch: { legend: "La ville d'Ys engloutie", anecdote: 'Du garum… et du bœuf salé' },
  'pointe-de-la-torche': { anecdote: "Le roi d'Hawaï à Plomeur" },
  'pointe-du-millier': { anecdote: 'Une fougère tropicale' },
  'pointe-du-raz': { legend: "Pourquoi le Trou de l'Enfer porte ce nom", anecdote: 'La centrale qui n\'a jamais vu le jour' },
  'pointe-du-van': { legend: 'La sirène de Mary-Morgant', anecdote: 'Le cargo englouti sur une dune de maërl' },
  'pont-aven': { anecdote: 'La galette, née par accident' },
  'pont-croix': { anecdote: 'Le séminaire sauvé par Stéphane Bern' },
  'port-du-guilvinec': { anecdote: 'La Reine de la langoustine' },
  'port-musee': { anecdote: '400 bistros' },
  quelarn: { anecdote: 'La Garenne des Korrigans' },
  quimper: { anecdote: 'La plus vieille maison du Finistère' },
  'reserve-cap-sizun': { anecdote: 'Le dernier couple de corbeaux' },
  'rochers-saint-guenole': { legend: "La sorcière du trou de l'Enfer", anecdote: "Le préfet noyé… qui ne l'était pas" },
};

const first = (list, title) => {
  const i = title ? list.findIndex((x) => x.title === title) : -1;
  return i > 0 ? [list[i], ...list.slice(0, i), ...list.slice(i + 1)] : list;
};

// Fiche avec sa légende et son anecdote vedettes en tête de liste
export function withFeatured(p) {
  const f = FEATURED[p.id];
  if (!f) return p;
  return {
    ...p,
    legends: p.legends && first(p.legends, f.legend),
    sections: p.sections && p.sections.map((s) => (s.anecdotes && !s.paragraphs ? { ...s, anecdotes: first(s.anecdotes, f.anecdote) } : s)),
  };
}
