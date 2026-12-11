// Score d'enrichissement d'une fiche par rapport à Wikipédia (Studio, onglets Fiches et Statistiques).
//
// Méthode (volontairement simple et explicable) :
//   1. Référence : le texte des articles Wikipédia cités en source par la fiche, copié à une date donnée
//      (src/admin/data/wiki-baseline.json, généré par scripts/wiki-baseline.mjs).
//   2. On relève dans la fiche les « éléments d'information » vérifiables : années et dates, chiffres
//      avec leur unité, noms propres (personnes, lieux, bateaux, œuvres).
//   3. Un élément est « nouveau » s'il n'apparaît nulle part dans la référence Wikipédia.
//   4. Indice sur 100 = 70 % × part d'éléments nouveaux + 30 % × part de sources hors Wikipédia.
// Le détail (éléments nouveaux, sources, volume) est affiché à côté, pour pouvoir le justifier.
import BASELINE_JSON from './data/wiki-baseline.json';
// BASELINE remplaçable : le script de build (pied de fiche « % absent de Wikipédia ») lit le fichier lui-même
let BASELINE = BASELINE_JSON;
export function setBaseline(b) { BASELINE = b; }

export const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’`]/g, "'").replace(/[  ]/g, ' ');
const numNorm = (s) => s.replace(/[\s  ]/g, '').replace(',', '.');

// Mots à majuscule qui ne sont pas des noms propres (débuts de phrase fréquents, mois…)
const STOP = new Set(['le', 'la', 'les', 'l', 'un', 'une', 'des', 'de', 'du', 'd', 'en', 'au', 'aux', 'a', 'il', 'elle', 'ils', 'elles', 'on', 'ce', 'cette', 'ces', 'son', 'sa', 'ses', 'leur', 'leurs', 'depuis', 'pour', 'par', 'avec', 'dans', 'sur', 'sous', 'entre', 'apres', 'avant', 'puis', 'mais', 'et', 'ou', 'si', 'quand', 'lors', 'chaque', 'tout', 'tous', 'toute', 'toutes', 'aujourd', 'ici', 'la-bas', 'pres', 'face', 'vers', 'selon', 'comme', 'plus', 'moins', 'tres', 'nord', 'sud', 'est', 'ouest', 'janvier', 'fevrier', 'mars', 'avril', 'mai', 'juin', 'juillet', 'aout', 'septembre', 'octobre', 'novembre', 'decembre', 'xixe', 'xxe', 'xviiie', 'xviie', 'premier', 'premiere', 'dernier', 'derniere', 'monument', 'phare', 'pointe', 'ile', 'port', 'baie']);

const UNITS = 'm|km|mètres?|milles?|nœuds?|noeuds?|ha|hectares?|km²|m²|%|habitants|marches|ans|jours|heures|francs|euros|€|tonnes|kg|litres|morts|victimes|bateaux|visiteurs|entrées|gardiens|watts';

export function extractAtoms(text) {
  const out = [];
  if (!text) return out;
  // années (et siècles en chiffres romains)
  for (const m of text.matchAll(/\b(1[0-9]{3}|20[0-9]{2})\b/g)) out.push({ kind: 'date', key: m[1], label: m[1], at: m.index });
  // chiffres avec unité
  for (const m of text.matchAll(new RegExp(`\\b(\\d{1,3}(?:[\\s\\u00a0\\u202f]\\d{3})*(?:,\\d+)?)\\s?(${UNITS})\\b`, 'giu'))) {
    if (/^(1[0-9]{3}|20[0-9]{2})$/.test(numNorm(m[1]))) continue;
    out.push({ kind: 'chiffre', key: numNorm(m[1]), label: `${m[1]} ${m[2]}`, at: m.index });
  }
  // noms propres : suites de mots à majuscule, hors début de phrase
  for (const m of text.matchAll(/(?<![.!?»:]\s|^)\b([A-ZÉÈÀÂÎÔÛÇ][\p{L}'’-]+(?:\s(?:de|du|des|la|le|d['’])?\s?[A-ZÉÈÀÂÎÔÛÇ][\p{L}'’-]+){0,3})/gu)) {
    const words = norm(m[1]).split(/[\s'-]+/).filter((w) => w.length > 2 && !STOP.has(w));
    if (!words.length) continue;
    out.push({ kind: 'nom', key: norm(m[1]), label: m[1], at: m.index });
  }
  return out;
}

const legendTexts = (l) => [l.title, ...(l.paragraphs || []), l.quote?.translation, l.truth, l.teller];

// Texte rédigé de la fiche (tout ce que le lecteur lit)
export function ficheTexts(p) {
  return [
    p.teaser,
    ...(p.sections || []).flatMap((s) => [s.title, ...(s.paragraphs || []), ...(s.anecdotes || []).flatMap((a) => [a.title, a.text])]),
    ...(p.records || []).flatMap((r) => [r.title, r.text, r.more]),
    ...(p.timeline || []).map((t) => `${t.year} ${t.text}`),
    ...(p.facts || []).map((f) => `${f.value} ${f.label}`),
    p.funFact && `${p.funFact.title} ${p.funFact.text}`,
    ...(p.practical || []).map((x) => `${x.title}. ${x.text}`),
    // Légendes & contes : récits recueillis (texte, traduction de la citation, « Le fin mot », conteur)
    ...(p.legends || []).flatMap(legendTexts),
  ].filter(Boolean);
}

export function baselineOf(id) {
  const titres = BASELINE.fiches?.[id] || [];
  const arts = titres.map((t) => BASELINE.articles?.[t]).filter(Boolean);
  return { titres, texte: arts.map((a) => a.texte).join('\n'), date: arts.map((a) => a.recupere).sort().pop() };
}

const wordCount = (s) => (s.match(/\p{L}+/gu) || []).length;

export function enrichment(p) {
  const base = baselineOf(p.id);
  const texts = ficheTexts(p);
  const ref = norm(base.texte);
  const refNums = new Set([...base.texte.matchAll(/\d{1,3}(?:[\s  ]\d{3})*(?:,\d+)?/g)].map((m) => numNorm(m[0])));
  // éléments uniques de la fiche
  const seen = new Map();
  texts.forEach((t) => extractAtoms(t).forEach((a) => {
    const k = `${a.kind}:${a.key}`;
    if (!seen.has(k)) seen.set(k, { ...a, context: t.slice(Math.max(0, a.at - 50), a.at + a.label.length + 60).trim() });
  }));
  const atoms = [...seen.values()];
  const isNew = (a) => (a.kind === 'nom' ? !ref.includes(a.key) : !refNums.has(a.key));
  const nouveaux = atoms.filter(isNew);
  const sources = p.sources || [];
  const horsWiki = sources.filter((s) => !/wikipedia\.org/.test(s.url || '')).length;
  const partNouveaux = atoms.length ? nouveaux.length / atoms.length : 0;
  const partSources = sources.length ? horsWiki / sources.length : 0;
  const motsFiche = texts.reduce((n, t) => n + wordCount(t), 0);
  const motsWiki = wordCount(base.texte);
  // nombre d'informations (dates, chiffres, noms) dans la référence Wikipédia, pour un « avant / après »
  const wikiSeen = new Set(extractAtoms(base.texte).map((a) => `${a.kind}:${a.key}`));
  const infosWiki = wikiSeen.size;
  // Dans l'autre sens : informations de Wikipédia que la fiche ne reprend pas (souvent sans intérêt pour le
  // lecteur : population, élus, codes… mais utile pour repérer un oubli)
  const ourText = norm(texts.join('\n'));
  const ourNums = new Set(texts.flatMap((t) => [...t.matchAll(/\d{1,3}(?:[\s\u00a0\u202f]\d{3})*(?:,\d+)?/g)].map((m) => numNorm(m[0]))));
  const wikiAtoms = new Map();
  extractAtoms(base.texte).forEach((a) => { const k = `${a.kind}:${a.key}`; if (!wikiAtoms.has(k)) wikiAtoms.set(k, { ...a, context: base.texte.slice(Math.max(0, a.at - 50), a.at + a.label.length + 60).replace(/\s+/g, ' ').trim() }); });
  const wikiOnly = [...wikiAtoms.values()].filter((a) => (a.kind === 'nom' ? !ourText.includes(a.key) : !ourNums.has(a.key)));
  // Contenus qui apportent du neuf : un bloc compte s'il contient au moins une information absente de Wikipédia
  const isNewText = (t) => extractAtoms(t || '').some(isNew);
  const anecdotes = (p.sections || []).flatMap((x) => x.anecdotes || []);
  const blocs = [
    ['anecdotes', anecdotes.map((x) => `${x.title}. ${x.text}`)],
    ['légendes', (p.legends || []).map((l) => legendTexts(l).filter(Boolean).join(' '))],
    ['médailles', (p.records || []).map((r) => `${r.title}. ${r.text || ''} ${r.more || ''}`)],
    ['repères', (p.timeline || []).map((t) => `${t.year} ${t.text}`)],
    ['chiffres clés', (p.facts || []).map((f) => `${f.value} ${f.label}`)],
    ['le saviez-vous', p.funFact ? [`${p.funFact.title} ${p.funFact.text}`] : []],
  ].filter(([, l]) => l.length).map(([label, l]) => ({ label, total: l.length, neufs: l.filter(isNewText).length }));
  return {
    commun: atoms.length - nouveaux.length,
    infosWikiTotal: wikiAtoms.size,
    wikiOnly: wikiOnly.length,
    wikiOnlyExemples: wikiOnly.filter((a) => a.kind !== 'nom').slice(0, 6).concat(wikiOnly.filter((a) => a.kind === 'nom').slice(0, 6)),
    blocs,
    indice: base.texte ? Math.round(100 * (0.7 * partNouveaux + 0.3 * partSources)) : null,
    elements: atoms.length,
    nouveaux: nouveaux.length,
    parType: ['date', 'chiffre', 'nom'].map((k) => ({ kind: k, total: atoms.filter((a) => a.kind === k).length, nouveaux: nouveaux.filter((a) => a.kind === k).length })),
    exemples: nouveaux.filter((a) => a.kind !== 'nom').slice(0, 8).concat(nouveaux.filter((a) => a.kind === 'nom').slice(0, 6)),
    sources: sources.length,
    sourcesHorsWiki: horsWiki,
    motsFiche,
    motsWiki,
    infosWiki,
    // part de la fiche qui n'est pas dans Wikipédia
    partNouveaux: Math.round(partNouveaux * 100),
    reference: base,
    medias: (p.photos?.length || 0) + (p.archives?.length || 0) + (p.videos?.length || 0) + (p.hero ? 1 : 0),
  };
}
