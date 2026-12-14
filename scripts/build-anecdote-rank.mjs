// Ordre d'affichage des anecdotes : à partir du tri (src/admin/data/anecdoteTri.json), écrit
// src/data/anecdoteRank.json = { <fiche>: { u: [titres à la une], s: { <titre>: note } } }.
// La fiche affiche les 3 « à la une », puis les autres de la meilleure note à la moins bonne.
// À relancer après un nouveau tri : node scripts/build-anecdote-rank.mjs
import fs from 'node:fs';

const tri = JSON.parse(fs.readFileSync('src/admin/data/anecdoteTri.json', 'utf8'));
const out = {};
for (const [id, list] of Object.entries(tri.fiches)) {
  out[id] = {
    u: list.filter((a) => a.une).sort((a, b) => b.score - a.score).map((a) => a.title),
    s: Object.fromEntries(list.map((a) => [a.title, a.score])),
  };
}
fs.writeFileSync('src/data/anecdoteRank.json', JSON.stringify(out) + '\n');
console.log(`anecdoteRank.json : ${Object.keys(out).length} fiches`);
