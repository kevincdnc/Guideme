// Construit src/data/territoires.json : un polygone par grand pays (Léon, Cornouaille) et par pays traditionnel,
// pour les mettre en avant sur la carte.
// Zones = réunions d'intercommunalités (EPCI) ; quelques communes ajoutées à la main (îles hors EPCI, Porzay).
// Sources : communes IGN Admin Express via github.com/gregoiredavid/france-geojson (Licence Ouverte) ;
// composition des EPCI : @etalab/decoupage-administratif (Licence Ouverte).
//   node scripts/build-territoires.mjs   (utilise npx mapshaper pour fusionner les communes)
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const communes = JSON.parse(fs.readFileSync(new URL('./data/communes-29.geojson', import.meta.url)));
const epci = JSON.parse(fs.readFileSync(new URL('./data/epci-29.json', import.meta.url)));
const byName = Object.fromEntries(communes.features.map((f) => [f.properties.nom, f.properties.code]));
const E = (...codes) => codes.flatMap((c) => epci[c].communes);
const N = (...names) => names.map((n) => { if (!byName[n]) throw new Error(`Commune inconnue : ${n}`); return byName[n]; });

// Deux grands pays (évêchés), limites approchées par intercommunalités : Léon au nord, Cornouaille au sud
// (le Trégor finistérien est rattaché au Léon avec Morlaix Communauté)
const LEON = E('242900314', '242900074', '242900553', '242900793', '200067072', '242900751', '242900801', '242900835').concat(N('Ouessant', 'Ponthou'));
const leonSet = new Set(LEON);
const CORNOUAILLE = communes.features.map((f) => f.properties.code).filter((c) => !leonSet.has(c));
// Pays traditionnels qui ont au moins une fiche
const PAYS = {
  'cap-sizun': [...E('242900629'), ...N('Île-de-Sein')],
  ouessant: N('Ouessant'),
  'pays-pagan': N('Plouguerneau', 'Kerlouan', 'Guissény', 'Plounéour-Brignogan-plages', 'Goulven'),
  'bas-leon': [...E('242900314'), ...E('242900074'), ...E('242900553')].filter((c) => !N('Plougastel-Daoulas', 'Plouguerneau').includes(c)), // Brest, Iroise, Abers (Plougastel : pays à part)
  'haut-leon': E('200067072'),
  'pays-bigouden': E('242900702', '242900710'),
  'penn-sardin': E('242900645'), // Douarnenez Communauté
  // Glazik : pays de Quimper, qui couvre aussi le Porzay (carte Geobreizh)
  'pays-glazik': [...new Set([...E('200068120'), ...N('Plonévez-Porzay', 'Plomodiern', 'Saint-Nic', 'Ploéven')])], // Quimper Bretagne Occidentale + Porzay
  crozon: E('200066868'), // CC Presqu'île de Crozon-Aulne maritime
  'pays-de-l-aven': E('242900769', '242900660', '242900694'), // Concarneau Cornouaille Agglomération, Pays Fouesnantais (Glénan) & Quimperlé Communauté
  // Poher : Cornouaille intérieure, des monts d'Arrée aux Montagnes Noires (Carhaix, Huelgoat, Brasparts, Trévarez, Pleyben)
  poher: [...E('242900744', '200067197', '242900561'), ...N('Pleyben', 'Lannédern', 'Cloître-Pleyben', 'Lennon')],
};
// Une couche par niveau (les zones se superposent) : grands pays, puis pays traditionnels
const layer = (groups) => { const of = {}; Object.entries(groups).forEach(([id, codes]) => codes.forEach((c) => { of[c] = id; })); return of; };
const outFile = new URL('../public/territoires/zones.json', import.meta.url); // chargé à la demande par la carte
const merged = [];
// Contours précis (25 m) pour coller au trait de côte de la carte ; 60 m suffisent pour les pays
[[layer({ leon: LEON, cornouaille: CORNOUAILLE }), 25], [layer(PAYS), 60]].forEach(([of, interval], i) => {
  const tmp = new URL(`./data/.territoires-${i}.geojson`, import.meta.url);
  const out = new URL(`./data/.territoires-${i}-out.geojson`, import.meta.url);
  fs.writeFileSync(tmp, JSON.stringify({ type: 'FeatureCollection', features: communes.features.filter((f) => of[f.properties.code]).map((f) => ({ ...f, properties: { id: of[f.properties.code] } })) }));
  execSync(`npx -y mapshaper -i "${tmp.pathname}" -dissolve id -simplify interval=${interval} keep-shapes -o precision=0.00001 format=geojson "${out.pathname}"`, { stdio: 'inherit' });
  merged.push(...JSON.parse(fs.readFileSync(out)).features);
  fs.unlinkSync(tmp); fs.unlinkSync(out);
});
fs.writeFileSync(outFile, JSON.stringify({ type: 'FeatureCollection', features: merged }));
console.log(`zones.json : ${(fs.statSync(outFile).size / 1024).toFixed(0)} Ko`);
// côte : chaque zone suit exactement la terre dessinée sur la carte (plus de bouts de plage qui dépassent)
execSync('node ' + JSON.stringify(new URL('./fit-zones-coast.mjs', import.meta.url).pathname), { stdio: 'inherit' });
