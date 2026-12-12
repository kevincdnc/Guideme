// Contenu en attente sur une fiche : infos extraites des documents de terrain (Studio › Enrichissement)
// qui visent cette fiche et n'y sont pas encore. Pour chacune, une catégorie est suggérée (anecdote,
// paragraphe du récit, légende, repère chronologique…) ; on peut la changer puis publier en un clic, ou écarter.
// Les infos écartées sont gardées dans le champ `reserveDismissed` de la fiche, comme les idées de la réserve.
import { useMemo, useState } from 'react';
import { DOCUMENTS, DATA } from './data/enrich/documents.js';
import RESERVE from './data/reserve.js';
import { extractAtoms, ficheTexts, norm } from './enrichment.js';

const docOf = (id) => DOCUMENTS.find((d) => d.id === id);
const plain = (t) => t.replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1').trim();
const linkedToIdea = new Set(RESERVE.map((i) => i.info).filter(Boolean));

// Toutes les infos de documents destinées à une fiche
const ALL = Object.entries(DATA).flatMap(([doc, d]) => d.infos.map((i) => ({ ...i, doc })));
const infosFor = (pid) => ALL.filter((i) => !linkedToIdea.has(i.id) && i.dests.some((d) => d.kind === 'fiche' && d.id === pid));

export const CATS = {
  anecdote: 'Anecdote',
  recit: 'Paragraphe du récit',
  legend: 'Légende',
  timeline: 'Repère chronologique',
  verify: 'À vérifier (ne pas publier)',
};

// Catégorie suggérée : d'abord les consignes de lecture (`note`, `flag`), puis la forme du texte
export function suggest(info) {
  const t = plain(info.text);
  const note = info.note || '';
  if (info.flag === 'doute' || /à vérifier|à confirmer|coquille/i.test(note)) return 'verify';
  if (/legends|légende/i.test(note) || info.flag === 'tradition' || /^selon la (tradition|légende)|\b(dit-on|raconte-t-on|la légende)\b/i.test(t)) return 'legend';
  if (/anecdote|insolite/i.test(note)) return 'anecdote';
  if (/timeline|chronolog/i.test(note)) return 'timeline';
  if (t.length < 200 && /^(en|dès|vers|le \d{1,2}\w*\s\w+)\s+\d{3,4}\b|^\d{3,4}\s?:/i.test(t)) return 'timeline';
  if (/«[^»]+»/.test(t) && t.length < 420) return 'anecdote';
  return t.length > 260 ? 'recit' : 'anecdote';
}

// Titre proposé pour une anecdote ou une légende : début de la première phrase (à retoucher au besoin)
function titleOf(info) {
  const first = plain(info.text).split(/(?<=[.!?;:])\s/)[0].replace(/[.;:]$/, '');
  const words = first.split(/\s+/);
  return words.length <= 9 ? first : `${words.slice(0, 8).join(' ')}…`;
}
const yearOf = (t) => (plain(t).match(/\b(1\d{3}|20\d{2}|[5-9]\d{2})\b/) || [])[1] || '';

const sourceOf = (info) => {
  const d = docOf(info.doc);
  return { label: `${d.author}, ${d.title} (${d.year})${info.page && info.page !== 'intro' ? `, p. ${info.page}` : ''}` };
};

// L'info est-elle déjà sur la fiche ? (dates, chiffres et noms propres tous présents dans le texte de la fiche)
function isKnown(info, value) {
  const ref = norm(ficheTexts(value).join(' '));
  const atoms = extractAtoms(info.text);
  return atoms.length > 0 && atoms.every((a) => ref.includes(a.kind === 'nom' ? a.key : norm(a.key)));
}
const isIn = (info, value) => JSON.stringify(value).includes(JSON.stringify(plain(info.text)).slice(1, 60));

// Ajoute l'info à la fiche selon la catégorie choisie
export function applyInfo(info, cat, opts, v) {
  const text = plain(info.text);
  const src = sourceOf(info);
  const next = { ...v };
  const sections = v.sections || [];
  if (cat === 'anecdote') {
    const item = { title: opts.title, text };
    const at = sections.findIndex((s) => s.anecdotes);
    next.sections = at >= 0
      ? sections.map((s, i) => (i === at ? { ...s, anecdotes: [...s.anecdotes, item] } : s))
      : [...sections, { id: 'insolite', nav: 'Insolite', title: 'Anecdotes insolites', anecdotes: [item] }];
  }
  if (cat === 'recit') {
    const at = Math.max(0, sections.findIndex((s) => s.id === opts.section));
    next.sections = sections.map((s, i) => (i === at ? { ...s, paragraphs: [...(s.paragraphs || []), text] } : s));
  }
  if (cat === 'legend') {
    next.legends = [...(v.legends || []), { kind: 'legend', title: opts.title, paragraphs: [text], truth: `Récit rapporté par ${docOf(info.doc).author} (${docOf(info.doc).year}) : tradition, non vérifiée par ailleurs.`, teller: `D'après ${src.label}`, source: src }];
  }
  if (cat === 'timeline') {
    const year = opts.year || yearOf(text);
    next.timeline = [...(v.timeline || []), { year, text }].sort((a, b) => parseInt(a.year, 10) - parseInt(b.year, 10));
  }
  if (!(v.sources || []).some((s) => s.label === src.label)) next.sources = [...(v.sources || []), src];
  return next;
}

export function pendingInfos(pid, value) {
  const out = value.reserveDismissed || [];
  return infosFor(pid).filter((i) => !out.includes(i.id) && !isIn(i, value) && !isKnown(i, value));
}

function Row({ info, value, onApply, onPublish, onDismiss }) {
  const [cat, setCat] = useState(() => suggest(info));
  const [title, setTitle] = useState(() => titleOf(info));
  const [year, setYear] = useState(() => yearOf(info.text));
  const recits = (value.sections || []).filter((s) => s.paragraphs);
  const [section, setSection] = useState(recits[0]?.id || '');
  const suggested = useMemo(() => suggest(info), [info]);
  const d = docOf(info.doc);
  const next = () => applyInfo(info, cat, { title, year, section }, value);
  const ready = cat !== 'verify' && (cat === 'recit' ? !!section : cat === 'timeline' ? !!year : !!title.trim());
  return (
    <article className="st-idea">
      <header className="st-idea-head">
        <span className="st-tag">Suggestion : {CATS[suggested].replace(/ \(.*\)/, '')}</span>
        {info.flag === 'tradition' && <span className="st-pill">Tradition</span>}
        {info.flag === 'doute' && <span className="st-pill st-pill--draft">À vérifier</span>}
      </header>
      <p className="st-idea-text">{plain(info.text)}</p>
      {info.note && <p className="st-note"><b>Note de lecture : </b>{plain(info.note)}</p>}
      <p className="st-idea-meta">Source : {d.author}, <i>{d.title}</i> ({d.year}){info.page ? `, p. ${info.page}` : ''}</p>
      <div className="st-row">
        <label className="st-field"><span>Publier comme</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            {Object.entries(CATS).map(([k, l]) => <option key={k} value={k}>{l}{k === suggested ? ' (suggéré)' : ''}</option>)}
          </select>
        </label>
        {(cat === 'anecdote' || cat === 'legend') && (
          <label className="st-field"><span>Titre</span><input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        )}
        {cat === 'recit' && (
          <label className="st-field"><span>Dans la partie</span>
            <select value={section} onChange={(e) => setSection(e.target.value)}>
              {recits.map((s) => <option key={s.id} value={s.id}>{s.title || s.nav}</option>)}
            </select>
          </label>
        )}
        {cat === 'timeline' && (
          <label className="st-field"><span>Année</span><input value={year} onChange={(e) => setYear(e.target.value)} /></label>
        )}
      </div>
      <footer className="st-idea-actions">
        {cat !== 'verify' && <button className="st-btn st-btn--primary" disabled={!ready} onClick={() => onPublish(next())}>Publier</button>}
        {cat !== 'verify' && <button className="st-btn st-btn--ghost" disabled={!ready} onClick={() => onApply(next())} title="Ajoute au brouillon sans publier tout de suite">Ajouter au brouillon</button>}
        <button className="st-btn st-btn--ghost" onClick={onDismiss}>{cat === 'verify' ? 'Marquer comme traité' : 'Ne pas publier'}</button>
      </footer>
    </article>
  );
}

export function Pending({ pid, value, onChange, onPublish }) {
  const list = pendingInfos(pid, value);
  if (!list.length) return null;
  const dismiss = (id) => onChange({ ...value, reserveDismissed: [...(value.reserveDismissed || []), id] });
  return (
    <div className="st-ideas">
      {list.map((info) => (
        <Row key={info.id} info={info} value={value} onApply={onChange} onPublish={onPublish} onDismiss={() => dismiss(info.id)} />
      ))}
    </div>
  );
}
