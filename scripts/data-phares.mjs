// Données structurées des phares : validation, points à vérifier et tableau triable.
//   node scripts/data-phares.mjs          valide et affiche le bilan
//   node scripts/data-phares.mjs --html   génère aussi docs/phares-tableau.html (hors site)
import fs from 'node:fs';
import { validerFiche, completude, PHARE } from '../src/data/schema/fiche.js';
import { PHARES } from '../src/data/structured/phares.js';
import { PLACES } from '../src/data/places.js';

const nom = (id) => PLACES.find((p) => p.id === id)?.shortTitle || id;
let erreurs = 0;
const aVerifier = [];
for (const f of PHARES) {
  validerFiche(f).forEach((e) => { erreurs++; console.log('ERREUR', f.id, e); });
  const cells = [...Object.entries(f.socle).map(([k, c]) => [`socle.${k}`, c]), ...Object.entries(f.phare).map(([k, c]) => [k, c])];
  cells.forEach(([k, c]) => { if (c?.note?.startsWith('À vérifier')) aVerifier.push(`${nom(f.id)} · ${k} : ${c.note.replace(/^À vérifier : /, '')}`); });
}
console.log(`${PHARES.length} phares, ${erreurs} erreur(s) de schéma.`);
const tot = PHARES.map(completude).reduce((a, c) => ({ ok: a.ok + c.ok, total: a.total + c.total }), { ok: 0, total: 0 });
console.log(`Complétude : ${tot.ok}/${tot.total} champs (${Math.round((tot.ok / tot.total) * 100)} %).`);
console.log('\nÀ vérifier :'); aVerifier.forEach((x) => console.log(' -', x));

const val = (c) => (c && c.v !== undefined ? c.v : null);
const top = (key, label, unit, desc = true) => {
  const rows = PHARES.map((f) => [nom(f.id), val(f.phare[key])]).filter(([, x]) => x != null).sort((a, b) => (desc ? b[1] - a[1] : a[1] - b[1]));
  console.log(`\n${label} :`); rows.slice(0, 5).forEach(([n, x], i) => console.log(`  ${i + 1}. ${n} — ${x} ${unit}`));
};
top('hauteurTour', 'Les plus hautes tours', 'm');
top('portee', 'Les plus longues portées', 'milles');
const an = (c) => (val(c) == null ? null : parseInt(String(val(c)), 10));
const age = (key, label) => {
  const rows = PHARES.map((f) => [nom(f.id), an(f.phare[key])]).filter(([, x]) => x != null).sort((a, b) => a[1] - b[1]);
  console.log(`\n${label} :`); rows.slice(0, 5).forEach(([n, x], i) => console.log(`  ${i + 1}. ${n} — ${x}`));
};
age('premierFeu', 'Les plus anciens (premier feu sur le site)');
age('allumage', 'Les plus anciens (tour actuelle)');

if (process.argv.includes('--html')) {
  const cols = ['premierFeu', 'allumage', 'hauteurTour', 'hauteurFeu', 'portee', 'situation', 'finGardiennage', 'marches', 'protectionMH'];
  const defs = Object.fromEntries(PHARE.map((d) => [d.key, d]));
  const LAB = { 'en-mer': 'en mer', ilot: 'îlot', ile: 'île', cote: 'côte', classe: 'classé', inscrit: 'inscrit' };
  const cell = (c) => {
    if (!c) return '<td class="na">—</td>';
    if (c.etat) return `<td class="na" title="${c.note || ''}">${c.etat === 'sans-objet' ? 'sans objet' : c.etat === 'inconnu' ? 'inconnu' : '?'}</td>`;
    const raw = typeof c.v === 'number' ? c.v : String(c.v);
    const sortKey = typeof c.v === 'number' ? c.v : parseInt(String(c.v), 10) || String(c.v);
    const shown = typeof c.v === 'number' ? String(c.v).replace('.', ',') : (LAB[c.v] || String(c.v));
    const warn = c.note?.startsWith('À vérifier') ? ' warn' : '';
    return `<td data-s="${sortKey}" class="${typeof raw === 'number' ? 'num' : ''}${warn}" title="${(c.note || '').replace(/"/g, '&quot;')}">${c.approx ? '≈ ' : ''}${shown}${c.note ? ' <sup>•</sup>' : ''}</td>`;
  };
  const head = `<tr><th data-k="txt">Phare</th>${cols.map((k) => `<th>${defs[k].label}${defs[k].unit ? ` (${defs[k].unit})` : ''}</th>`).join('')}</tr>`;
  const body = PHARES.map((f) => `<tr><td data-s="${nom(f.id)}"><b>${nom(f.id)}</b><small>${val(f.socle.commune) || 'commune ?'}</small></td>${cols.map((k) => cell(f.phare[k])).join('')}</tr>`).join('\n');
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Phares du Finistère</title>
<style>:root{--ink:#111;--ink3:#737373;--line:#e7e5df;--bg:#fbfaf6}body{margin:0;padding:24px 16px;background:var(--bg);color:var(--ink);font:14px/1.4 system-ui,sans-serif}
h1{font-size:22px;margin:0 0 4px}p{color:var(--ink3);margin:0 0 16px;max-width:760px}.wrap{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:12px}
table{border-collapse:collapse;width:100%;min-width:900px}th,td{padding:9px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{position:sticky;top:0;background:#f5f4ef;font-size:12px;cursor:pointer;user-select:none;white-space:nowrap}th:hover{background:#ecebe5}th.asc::after{content:" ▲"}th.desc::after{content:" ▼"}
td small{display:block;color:var(--ink3);font-size:12px}td.num{font-variant-numeric:tabular-nums}td.na{color:#b0aea6}td.warn{background:#fff6e0}sup{color:#c68400}</style></head><body>
<h1>Phares du Finistère : données structurées</h1>
<p>Clique sur un en-tête pour trier. Les cases marquées <sup>•</sup> ont une note (survol) ; en jaune, les valeurs à vérifier. « ? » : non renseigné. Données extraites des fiches GuideMe le 30 novembre 2026, à relire.</p>
<div class="wrap"><table><thead>${head}</thead><tbody>
${body}
</tbody></table></div>
<script>
document.querySelectorAll('th').forEach((th,i)=>th.addEventListener('click',()=>{const tb=th.closest('table').tBodies[0];const asc=!th.classList.contains('asc');document.querySelectorAll('th').forEach(x=>x.classList.remove('asc','desc'));th.classList.add(asc?'asc':'desc');
const key=r=>{const c=r.cells[i];const s=c.dataset.s;if(s===undefined)return null;const n=Number(s);return isNaN(n)?s:n};
[...tb.rows].sort((a,b)=>{const x=key(a),y=key(b);if(x===null)return 1;if(y===null)return -1;return (x>y?1:x<y?-1:0)*(asc?1:-1)}).forEach(r=>tb.appendChild(r))}));
</script></body></html>`;
  fs.writeFileSync(new URL('../docs/phares-tableau.html', import.meta.url), html);
  console.log('\n→ docs/phares-tableau.html');
}
process.exit(erreurs ? 1 : 0);
