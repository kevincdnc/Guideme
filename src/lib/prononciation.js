// Prononciation des noms bretons par la synthèse vocale du navigateur.
// Les voix françaises lisent les noms bretons « à la française » (le z final de Douarnenez, le c'h de
// Penmarc'h…). Avant la lecture, on réécrit ces noms comme on les dit sur place. Le texte affiché ne change pas.
// À compléter au fil des fiches : clé = forme écrite (expression régulière), valeur = forme à prononcer.
const LEXIQUE = [
  // z final muet
  [/\bDouarnenez\b/g, 'Douarnené'],
  [/\b([Rr])az\b/g, '$1a'], // pointe du Raz, le raz de Sein, raz-de-marée
  // c'h (son guttural) : approché par un « r » ou supprimé en fin de mot
  [/\bPenmarc'h\b/g, 'Penmar'],
  // noms souvent mal lus
  [/\bPenn-ar-Bed\b/g, 'Penn ar Bède'],
  [/\bBreizh\b/g, 'Breiz'],
  [/\bAr[- ]Men\b/g, 'Ar Mène'],
  [/\b(ville|cité) d'Ys\b/gi, "$1 d'Isse"],
  [/\bYs\b/g, 'Isse'],
  [/\bKer-Ys\b/g, 'Ker Isse'],
  // Bigouden se dit « bigoudun » ; Bigoudène (au féminin) se lit déjà bien. Le (?![\wÀ-ÿ]) évite de couper « Bigoudène ».
  [/\b([Bb])igouden(s?)(?![\wÀ-ÿ])/g, '$1igoudun$2'],
  // Cap Sizun : « Sizun » se lit déjà « sizun », rien à corriger.
];

export function prononce(text) {
  return LEXIQUE.reduce((t, [re, say]) => t.replace(re, say), text);
}
