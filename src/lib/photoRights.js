// Droits d'une photo, pour le suivi dans le Studio (pastille verte / orange / rouge).
//  - réglage manuel dans le Studio (champ `rights` de la photo) s'il existe ;
//  - sinon : rouge si la recherche inversée a montré qu'elle est sous droits (liste ci-dessous,
//    détail dans docs/photos-sans-source.md) ; vert si elle vient de Wikimedia Commons ou si son crédit
//    porte une licence libre / le domaine public ; orange sinon (origine inconnue).
export const PROTECTED = {
  'audierne-1.webp': 'Vue sur une annonce Airbnb, auteur inconnu',
  'audierne-3.webp': 'Banque d\'images (Shutterstock, Adobe Stock)',
  'locronan.webp': 'Banque d\'images (Alamy, Adobe Stock, 123RF)',
  'phare-ile-vierge.webp': 'Banque d\'images (Shutterstock, Adobe Stock)',
  'phare-petit-minou.webp': 'Banque d\'images (Shutterstock, Alamy, Adobe Stock)',
  'phare-petit-minou-2.webp': 'Banque d\'images (Alamy, Adobe Stock)',
  'phare-tevennec.webp': 'Photographe (tempête Ruzica 2016, attribuée à Mathieu Rivrin ; Getty Images)',
  'phare-jument.webp': 'Photographe (tempête 2016, probablement Mathieu Rivrin ; Adobe Stock)',
  'phare-saint-mathieu.webp': 'Photo de l\'Hostellerie de la Pointe Saint-Mathieu, reprise par Le Monde',
  'phare-eckmuhl.webp': 'Vue sur une annonce Airbnb, auteur inconnu',
  'ile-de-sein-732808fe0c.webp': 'Tourisme Bretagne / photographe Yannick Derennes',
  'ile-de-sein-4c1cc5d012.webp': 'Photographe Julien Amic (photo de communication)',
};
export const RIGHTS = {
  libre: { label: 'Libre de droits', color: '#16a34a' },
  inconnu: { label: 'Droits à vérifier', color: '#f59e0b' },
  protege: { label: 'Sous droits', color: '#dc2626' },
};
const FREE = /(CC[ -]?(BY|0)|creative commons|domaine public|public domain|CC0|unsplash|pexels|pixabay)/i;
export function rightsOf(it) {
  if (!it) return { level: 'inconnu', note: '' };
  if (it.rights && RIGHTS[it.rights]) return { level: it.rights, note: 'Réglé à la main dans le Studio' };
  const file = String(it.src || '').split('/').pop();
  if (PROTECTED[file]) return { level: 'protege', note: PROTECTED[file] };
  if (/upload\.wikimedia\.org/.test(it.src || '')) return { level: 'libre', note: 'Wikimedia Commons' };
  if (FREE.test(it.credit || '')) return { level: 'libre', note: it.credit };
  return { level: 'inconnu', note: 'Origine inconnue : auteur et licence à trouver' };
}
