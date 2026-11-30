// Zones des territoires calées sur le trait de côte de la carte (public/territoires/zones.json)
// Les contours des communes (IGN, généralisés) ne suivent pas exactement la terre dessinée sur la carte
// (public/territoires/terre.json) : des bouts de plage dépassaient de la zone colorée. Chaque zone est donc
// élargie de 250 m, découpée sur la terre de la carte, puis privée des zones voisines (même niveau) :
// la côte suit exactement la carte, les limites intérieures restent celles des communes.
// Lancé par scripts/build-territoires.mjs (ou seul : node scripts/fit-zones-coast.mjs).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const ZONES = path.join(ROOT, 'public', 'territoires', 'zones.json');
const TERRE = path.join(ROOT, 'public', 'territoires', 'terre.json');
const GRANDS = ['leon', 'cornouaille'];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'zones-'));
const zones = JSON.parse(fs.readFileSync(ZONES, 'utf8'));
const out = [];
for (const f of zones.features) {
  const id = f.properties.id;
  const level = GRANDS.includes(id);
  const others = zones.features.filter((g) => g.properties.id !== id && GRANDS.includes(g.properties.id) === level);
  const a = path.join(tmp, 'a.json'), o = path.join(tmp, 'o.json'), r = path.join(tmp, 'r.json');
  fs.writeFileSync(a, JSON.stringify({ type: 'FeatureCollection', features: [f] }));
  fs.writeFileSync(o, JSON.stringify({ type: 'FeatureCollection', features: others }));
  execSync(`npx -y mapshaper "${a}" -buffer 250m -clip "${TERRE}" -erase "${o}" -dissolve id -simplify interval=12 keep-shapes -o precision=0.00001 format=geojson "${r}"`, { stdio: 'ignore' });
  const res = JSON.parse(fs.readFileSync(r, 'utf8')).features[0];
  out.push(res ? { ...res, properties: { id } } : f);
}
fs.writeFileSync(ZONES, JSON.stringify({ type: 'FeatureCollection', features: out }));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`zones calées sur la côte : ${out.length} · ${Math.round(fs.statSync(ZONES).size / 1024)} Ko`);
