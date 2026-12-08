// Fiche : chiffres clés (date ou nombre, libellé court, icône, bulle d'info).


// Icône de chaque compteur, devinée d'après la valeur et le libellé (ou f.icon si précisé)
// Une année (1000-2099, « v. 1450 ») ou un siècle (« XIe s. », « IIe-IVe s. ») ; un nombre à 3 chiffres n'est pas
// une date (« 300 tonneaux », « 397 marches »)
export const isDate = (v) => /^((v\. ?)?(1\d{3}|20\d{2})|[IVX]+e(-[IVX]+e)? s\.)$/.test(v);

// Bulle d'info d'un compteur : f.info si précisé, sinon la ligne correspondante de la carte d'identité du phare
export function factInfo(place, f) {
  if (f.info) return f.info;
  const lh = place.lighthouse;
  if (!lh) return null;
  const l = f.label.toLowerCase();
  if (/hauteur de tour|de hauteur/.test(l)) return `Hauteur de la tour : ${lh.height}. Feu à ${lh.elevation}.`;
  if (/portée/.test(l)) return `Feu : ${lh.light}.`;
  if (/mise en service|allumage|inauguration/.test(l)) return `Construction : ${lh.built}.`;
  if (/gardien/.test(l)) return lh.keepers;
  if (/visiteur/.test(l)) return lh.visit;
  return null;
}

// Libellé court, au-dessus du chiffre clé (« Allumage », « Hauteur », « Portée »…)
export function factKicker(f, place) {
  const l = f.label.toLowerCase();
  const moyenAge = /moyen âge/.test(l);
  const rules = [[/en breton|le nom de/, 'Le nom'], [/allumage|mise en service/, 'Allumage'], [/inauguration/, place?.lighthouse ? 'Allumage' : 'Inauguration'], [/achèvement/, 'Achèvement'],
    [/construction/, 'Construction'], [/portée/, 'Portée'], [/longueur|de long\b/, 'Longueur'], [/de large\b/, 'Largeur'], [/hauteur/, 'Hauteur'], [/altitude/, 'Altitude'], [/courant/, 'Courant'],
    [/âge/, moyenAge ? null : 'Âge'], [/chantier/, 'Chantier'], [/tempête|submerge/, 'Tempête'], [/tonneaux/, 'Tonnage'], [/volées?\b/, 'Vol'], [/première mention/, 'Première mention'], [/premier récit/, 'Premier récit'], [/découverte/, 'Découverte'],
    [/classée?|classement/, 'Classement'], [/naufrage|coule/, 'Naufrage'], [/grève/, 'Grève'], [/remparts/, 'Remparts'], [/gardien/, 'Gardiens'],
    [/bateaux/, 'Flottille'], [/sardines/, 'Pêche'], [/objets/, 'Fouilles'], [/moulins/, 'Moulins'], [/troménie/, 'Troménie'], [/de terre/, 'Superficie'],
    [/gauguin/, 'Gauguin'], [/galette/, 'Galette'], [/conserverie/, 'Conserverie'], [/sauvetage/, 'Sauvetage'], [/ville/, 'Statut'], [/de gaulle|rallient/, 'Résistance'],
    [/du guesclin|anglais/, 'Reconquête'], [/label/, 'Label']];
  const hit = rules.find(([rx, k]) => k && rx.test(l));
  if (hit) return hit[1];
  return ({ calendar: 'Date', ruler: 'Hauteur', beam: 'Portée', users: 'Personnes', area: 'Superficie', hourglass: 'Âge', wave: 'Courant', route: 'Distance', stairs: 'Marches', film: 'Cinéma' })[f.icon || factIcon(f)] || 'Le chiffre';
}

export function factIcon(f) {
  const v = String(f.value), l = f.label.toLowerCase();
  if (isDate(v)) return 'calendar';
  if (/visiteur|entrée/.test(l)) return 'users';
  if (/gardien|habitant|îlien/.test(l)) return 'users';
  if (/marche/.test(l)) return 'stairs';
  if (/portée/.test(l)) return 'beam';
  if (/nœud/.test(v)) return 'wave';
  if (/km²|m²|\d\s?ha$/.test(v)) return 'area';
  if (/\d\s?m$/.test(v) || /hauteur|altitude/.test(l)) return 'ruler';
  if (/\bans?\b/.test(l) || (/âge/.test(l) && !/moyen âge/.test(l)) || /ans$/.test(v)) return 'hourglass';
  if (/film|tournage/.test(l)) return 'film';
  if (/km/.test(v)) return 'route';
  return 'spark';
}
