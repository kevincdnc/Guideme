// Échappement du texte inséré dans du HTML construit à la main (bulles de la carte, info-bulles des
// distinctions) : & < > " ' deviennent des entités, le texte s'affiche tel quel et ne peut pas devenir du code.
const ENT = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeHtml = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ENT[c]);
