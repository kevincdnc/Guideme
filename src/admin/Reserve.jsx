// Réserve de contenus (src/admin/data/reserve.js) : idées vérifiées et rédigées, pas encore sur la fiche.
// Chaque idée s'ajoute au brouillon de la fiche en un clic (puis « Publier »), ou s'écarte.
// Les idées écartées sont gardées dans le champ `reserveDismissed` de la fiche (publié avec elle).
import RESERVE from './data/reserve.js';

const TYPE_LABEL = { legend: 'Légende', anecdote: 'Anecdote', truth: "Ce qu'on en sait", source: 'Source', note: 'À vérifier' };

const hasSources = (v, list = []) => list.every((s) => (v.sources || []).some((x) => x.url === s.url));

// Idée déjà présente dans la fiche ?
function isIn(idea, v) {
  if (!v) return false;
  switch (idea.type) {
    case 'legend': return (v.legends || []).some((l) => l.title === idea.item.title);
    case 'anecdote': return (v.sections || []).some((s) => (s.anecdotes || []).some((a) => a.title === idea.item.title));
    case 'truth': return (v.legends || []).some((l) => l.title === idea.legend && l.truth === idea.text);
    case 'source': return hasSources(v, idea.sources);
    default: return false;
  }
}

// État d'une idée : 'live' (sur le site), 'draft' (ajoutée au brouillon), 'out' (écartée), 'todo' (en réserve)
export function ideaState(idea, value, original) {
  if (isIn(idea, original)) return 'live';
  if (isIn(idea, value)) return 'draft';
  if ((value.reserveDismissed || []).includes(idea.id)) return 'out';
  if (isArchived(idea, original)) return 'archive';
  return 'todo';
}

export const ideasOf = (pid) => RESERVE.filter((i) => i.place === pid);

// Note d'une idée sur 10 : champ `score`, note de l'anecdote, ou « grille X/10 » dans l'origine (sinon inconnue)
export const ideaScore = (i) => {
  const n = i.score ?? i.item?.note ?? Number((i.origin || '').match(/grille (\d+)\/10/)?.[1]);
  return Number.isFinite(n) ? n : null;
};

// Anecdotes d'une fiche : 15 au plus, toutes notées 6 ou plus ; à partir de 10 bonnes, la fiche est assez fournie
// pour ranger les idées faibles (voir CLAUDE.md)
export const ANEC_MAX = 15;
export const ANEC_ENOUGH = 10;
const anecCount = (v) => (v?.sections || []).reduce((s, x) => s + (x.anecdotes || []).length, 0);

// Idée archivée : anecdote notée sous 5, sur une fiche qui a déjà au moins 10 anecdotes
const isArchived = (idea, v) => idea.type === 'anecdote' && ideaScore(idea) != null && ideaScore(idea) < 5 && anecCount(v) >= ANEC_ENOUGH;

// Nombre d'idées en attente pour une fiche
export const pendingCount = (pid, value, original) => ideasOf(pid).filter((i) => ideaState(i, value, original) === 'todo').length;

// Applique une idée au brouillon de la fiche
function apply(idea, v) {
  const next = { ...v };
  if (idea.type === 'legend') next.legends = [...(v.legends || []), idea.item];
  if (idea.type === 'truth') next.legends = (v.legends || []).map((l) => (l.title === idea.legend ? { ...l, truth: idea.text } : l));
  if (idea.type === 'anecdote') {
    const sections = v.sections || [];
    const at = sections.findIndex((s) => s.anecdotes);
    next.sections = at >= 0
      ? sections.map((s, i) => (i === at ? { ...s, anecdotes: [...s.anecdotes, idea.item] } : s))
      : [...sections, { id: 'insolite', nav: 'Insolite', title: 'Anecdotes insolites', anecdotes: [idea.item] }];
  }
  const add = [...(idea.sources || []), ...(idea.type === 'legend' && idea.item.source ? [idea.item.source] : [])]
    .filter((s, i, a) => s.url && a.findIndex((x) => x.url === s.url) === i && !(v.sources || []).some((x) => x.url === s.url));
  if (add.length) next.sources = [...(v.sources || []), ...add];
  return next;
}

function Body({ idea }) {
  if (idea.type === 'legend') {
    const l = idea.item;
    return (
      <>
        {(l.paragraphs || (l.text ? [l.text] : [])).map((p, i) => <p key={i}>{p}</p>)}
        {l.quote && <blockquote>« {l.quote.text} »</blockquote>}
        {l.truth && <p><b>Ce qu'on en sait : </b>{l.truth}</p>}
        <p className="st-muted">{l.teller}</p>
      </>
    );
  }
  if (idea.type === 'anecdote') return <p>{idea.item.text}</p>;
  return <p>{idea.text ?? idea.item?.text}</p>;
}

export function Reserve({ pid, value, original, onChange }) {
  const ideas = ideasOf(pid);
  if (!ideas.length) return null;
  const dismissed = value.reserveDismissed || [];
  const setOut = (id, out) => {
    const list = out ? [...dismissed, id] : dismissed.filter((x) => x !== id);
    const { reserveDismissed, ...rest } = value; // eslint-disable-line no-unused-vars
    onChange(list.length ? { ...rest, reserveDismissed: list } : rest);
  };
  // En réserve : de la meilleure note à la moins bonne (sans note = 6) ; les archivées à part, repliées
  const order = { todo: 0, draft: 1, live: 2, out: 3, archive: 4 };
  const sc = (i) => ideaScore(i) ?? 6;
  const all = ideas.map((i) => ({ idea: i, state: ideaState(i, value, original) }))
    .sort((a, b) => order[a.state] - order[b.state] || sc(b.idea) - sc(a.idea));
  const rows = all.filter((r) => r.state !== 'archive');
  const archived = all.filter((r) => r.state === 'archive');
  const card = ({ idea, state }) => (
        <article key={idea.id} className={`st-idea is-${state}`}>
          <header className="st-idea-head">
            <span className="st-tag">{TYPE_LABEL[idea.type]}</span>
            <b>{idea.title}</b>
            {state === 'live' && <span className="st-pill">En ligne</span>}
            {state === 'draft' && <span className="st-pill st-pill--draft">Ajoutée · à publier</span>}
            {state === 'out' && <span className="st-pill st-muted">Écartée</span>}
          </header>
          {idea.type === 'truth' && <p className="st-idea-meta">Pour la légende « {idea.legend} »</p>}
          {idea.note && <p className="st-note"><b>À vérifier : </b>{idea.note}</p>}
          {idea.type === 'note' && state !== 'out' && <p className="st-idea-text">{idea.text ?? idea.item?.text}</p>}
          {state !== 'out' && idea.type !== 'note' && (
            <details className="st-idea-more">
              <summary>Lire le texte</summary>
              <div className="st-idea-text"><Body idea={idea} /></div>
            </details>
          )}
          {[...(idea.type === 'legend' ? [idea.item.source] : []), ...(idea.sources || [])].filter(Boolean).map((s) => (
            <p key={s.url} className="st-idea-meta">Source : <a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></p>
          ))}
          <footer className="st-idea-actions">
            {(state === 'todo' || state === 'archive') && idea.type !== 'note' && <button className="st-btn st-btn--primary" onClick={() => onChange(apply(idea, value))}>Ajouter à la fiche</button>}
            {state === 'todo' && <button className="st-btn st-btn--ghost" onClick={() => setOut(idea.id, true)}>{idea.type === 'note' ? 'Marquer comme traité' : 'Écarter'}</button>}
            {state === 'out' && <button className="st-link" onClick={() => setOut(idea.id, false)}>Remettre en réserve</button>}
            {state === 'draft' && <span className="st-muted">Clique sur « Publier » pour la mettre en ligne.</span>}
            {ideaScore(idea) != null && <span className="st-muted">{ideaScore(idea)}/10</span>}
            <span className="st-idea-origin">{idea.origin}</span>
          </footer>
        </article>
  );
  return (
    <div className="st-ideas">
      {rows.map(card)}
      {archived.length > 0 && (
        <details className="st-idea-more">
          <summary>Archivées ({archived.length}) : notées sous 5, la fiche a déjà au moins {ANEC_ENOUGH} anecdotes</summary>
          <div className="st-ideas">{archived.map(card)}</div>
        </details>
      )}
    </div>
  );
}
