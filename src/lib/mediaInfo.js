// Légende complète d'une ressource (fin de fiche) : légende de la fiche, description d'origine
// (Wikimedia Commons, en français) et ligne « auteur · date · licence ».
// Les métadonnées Commons viennent de scripts/fetch-media-meta.mjs (src/data/mediaMeta.json).
import META from '../data/mediaMeta.json';

// Mention affichée à côté du crédit des images générées ou restaurées par IA (case à cocher du Studio)
export const AI_NOTE = 'Image générée par IA';
export const withAi = (credit, it) => (it && it.ai ? [credit, AI_NOTE].filter(Boolean).join(' · ') : credit);

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const fileOf = (src) => { const m = String(src || '').match(/upload\.wikimedia\.org\/wikipedia\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/); return m ? decodeURIComponent(m[1]) : null; };
const frDate = (d) => {
  const m = String(d || '').match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?/);
  if (!m) return d || '';
  const [, y, mo, da] = m;
  if (!mo) return y;
  return `${da ? `${Number(da)} ` : ''}${MOIS[Number(mo) - 1]} ${y}`;
};
// description en français : au moins deux mots outils français, aucun mot outil anglais
const isFr = (t) => {
  const s = ` ${String(t).toLowerCase()} `;
  const fr = (s.match(/ (le|la|les|du|des|de|et|sur|dans|au|aux|une|un|vue|depuis) /g) || []).length;
  return fr >= 2 && !/ (the|of|from|and|view|with|near|seen) /.test(s);
};
const words = (t) => new Set(String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[a-z0-9]{4,}/g) || []);
const overlap = (a, b) => { const A = words(a), B = words(b); if (!A.size || !B.size) return 0; let n = 0; B.forEach((w) => { if (A.has(w)) n += 1; }); return n / B.size; };

// légende sans intérêt pour le lecteur : nom de fichier (« 18020152094_3a9b612187_b »), dimensions
// (« 1200×680 »), identifiant encodé : un seul « mot » avec chiffres, tirets bas ou très long
const isJunk = (t) => {
  const s = String(t || '').trim();
  if (/^\d+\s*[×x]\s*\d+$/i.test(s)) return true;
  return !/\s/.test(s) && (/[\d_]/.test(s) || s.length > 16);
};

export function mediaInfo(it) {
  const m = META[fileOf(it.src)] || null;
  const raw = it.caption || (m && (isFr(m.description) ? m.description : m.titre)) || '';
  const caption = isJunk(raw) ? '' : raw;
  // description d'origine, si elle apporte du contexte en plus de la légende
  const description = m && m.description && isFr(m.description) && m.description !== caption && overlap(caption, m.description) < 0.7 ? m.description : '';
  const team = /GuideMe/.test(it.credit || '');
  const auteur = team ? 'Photo GuideMe.bzh' : (m?.auteur || String(it.credit || '').split(',')[0].trim());
  const date = it.year ? (m?.date && /^\d{4}/.test(m.date) && !String(it.year).includes(m.date.slice(0, 4)) ? String(it.year) : frDate(m?.date) || String(it.year)) : frDate(m?.date);
  const licence = m?.licence || (/(CC[ -][A-Z-]+ ?[\d.]*|domaine public|CC0)/i.exec(it.credit || '') || [])[0] || '';
  const line = [auteur, date, licence].filter(Boolean).filter((x, i, l) => l.indexOf(x) === i).join(' · ');
  return { caption, description, line: withAi(line || it.credit || '', it) };
}
