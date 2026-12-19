// Fiches fusionnées dans une autre : ancienne adresse → fiche qui la remplace.
// Sert à rediriger /lieu/<ancien>/ et à reporter les coches des joueurs (visité, je veux y aller).
export const MOVED = {
  'phare-penfret': 'archipel-glenan', // décembre 2026 : Penfret devient un chapitre de la fiche des Glénan
};
// Nouvel identifiant d'une fiche fusionnée, ou l'identifiant tel quel (Object.hasOwn : ignore __proto__ & co.)
export const movedTo = (id) => (Object.hasOwn(MOVED, id) ? MOVED[id] : id);
