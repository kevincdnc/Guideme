// Empreinte des repères dessinés dans l'aperçu image de la carte mobile (public/map-preview.webp) :
// identifiant, position et pictogramme de chaque lieu. Le test tests/preview.test.js la compare à celle
// enregistrée à la génération de l'aperçu (scripts/build-map-preview.cjs) : un lieu ajouté ou déplacé sans
// régénérer l'aperçu ferait « sauter » les repères au passage de l'image à la vraie carte.
export function previewKey(places) {
  const s = places.map((p) => `${p.id}|${p.coords.map((c) => c.toFixed(5)).join(',')}|${p.icon || ''}|${p.available ? 1 : 0}`).sort().join(';');
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return `${places.length}-${h.toString(36)}`;
}
