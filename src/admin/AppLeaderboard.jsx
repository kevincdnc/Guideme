// Studio › App › Classement : les joueurs triés par pépites déjà visitées (ou par favoris, au clic sur l'en-tête).
// Données : fonction admin_users() (supabase/schema.sql), la même que « Comptes et e-mails » :
// visited = pépites cochées « déjà visité », todo = favoris (« je veux y aller »), team = camp voté (Léon / Cornouaille).
// En haut : le match Léon vs Cornouaille (nombre de votants de chaque camp, barre VS).
import { useEffect, useMemo, useState } from 'react';
import { useAdminSession, rpc } from './adminAuth.js';
import { Section, Gate, Who, ago, num } from './ui.jsx';
import { PLACES } from '../data/placesLight.js';
import { GRANDS_PAYS } from '../data/meta.js';
import { TerritoryFlag } from '../components/Territory.jsx';

const TOTAL = PLACES.filter((p) => p.available).length;

// Exemple pour voir l'écran sans vraie base (adresses fictives en example.com)
const DEMO = [
  ['Maëlle', 'maelle@example.com', 14, 6, 1], ['', 'yann.k@example.com', 3, 9, 2], ['Soizic', 'soizic@example.com', 22, 0, 0],
  ['Erwan', 'erwan@example.com', 1, 4, 5], ['', 'gwen@example.com', 0, 2, 12], ['Nolwenn', 'nolwenn@example.com', 9, 11, 3],
].map(([name, email, visited, todo, d], i) => ({ id: String(i), name, email, visited, todo, team: ['leon', 'cornouaille', 'cornouaille', null, 'leon', 'cornouaille'][i], last_sign_in_at: new Date(Date.now() - d * 864e5).toISOString() }));

// Match Léon vs Cornouaille : votants de chaque camp (comptes seulement) et barre VS aux pourcentages
function TeamMatch({ users }) {
  const [leon, corn] = ['leon', 'cornouaille'].map((id) => GRANDS_PAYS.find((g) => g.id === id));
  const n = (id) => users.filter((u) => u.team === id).length;
  const l = n('leon'), r = n('cornouaille'), total = l + r;
  const pl = total ? Math.round((l / total) * 100) : 50;
  const side = (g, v, pct, right) => (
    <div className={`st-vs-side ${right ? 'is-r' : ''}`}>
      <span className="st-vs-flag"><TerritoryFlag region={g} /></span>
      <div><b>{g.label}</b><span>{num(v)} votant{v > 1 ? 's' : ''}{total ? ` · ${pct} %` : ''}</span></div>
    </div>
  );
  return (
    <div className="st-card st-vs" style={{ '--leon': leon.color, '--corn': corn.color, '--pl': `${pl}%` }}>
      <div className="st-vs-head">{side(leon, l, pl)}{side(corn, r, 100 - pl, true)}</div>
      <div className="st-vs-bar" role="img" aria-label={total ? `Léon ${pl} %, Cornouaille ${100 - pl} %` : 'Aucun vote pour le moment'}>
        <span className="st-vs-l" /><span className="st-vs-r" /><b className="st-vs-x" aria-hidden="true">VS</b>
      </div>
      <p className="st-muted">{total ? `${num(total)} votant${total > 1 ? 's' : ''} sur ${num(users.length)} joueur${users.length > 1 ? 's' : ''}` : 'Aucun vote pour le moment'} · vote dans la pop-up de géolocalisation, compté seulement avec un compte.</p>
    </div>
  );
}

const COLS = { visited: 'Déjà visités', todo: 'Favoris' };

export default function AppLeaderboard() {
  const s = useAdminSession();
  const [data, setData] = useState({ phase: 'idle' });
  const [demo, setDemo] = useState(false);
  const [sort, setSort] = useState({ key: 'visited', dir: 'desc' });

  const load = () => {
    setData((d) => ({ ...d, loading: true }));
    rpc('admin_users').then((users) => setData({ phase: 'ready', users: users || [] })).catch((e) => setData({ phase: e.code, msg: e.message }));
  };
  useEffect(() => { if (s.phase === 'ready') load(); }, [s.phase]);

  const users = demo ? DEMO : data.users;
  // Tri par la colonne choisie ; à égalité, par l'autre critère puis par prénom / e-mail
  const rows = useMemo(() => {
    const other = sort.key === 'visited' ? 'todo' : 'visited';
    const k = sort.dir === 'desc' ? -1 : 1;
    return [...(users || [])].sort((a, b) => (a[sort.key] - b[sort.key]) * k || (b[other] - a[other]) || (a.name || a.email).localeCompare(b.name || b.email, 'fr'));
  }, [users, sort]);
  // Clic sur un en-tête : tri décroissant (les meilleurs en haut), un second clic inverse l'ordre
  const sortBy = (key) => setSort((x) => (x.key === key ? { key, dir: x.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }));

  const head = (
    <div className="st-page-head">
      <div>
        <h1>Classement{demo && <span className="st-tag st-tag--y">Démonstration</span>}</h1>
        <p>Les joueurs classés par pépites déjà visitées. Clique sur « Déjà visités » ou « Favoris » pour changer le tri.</p>
      </div>
      <div className="st-page-actions">
        <Who email={demo ? '' : s.email} />
        {users && !demo && <button className="st-btn st-btn--ghost" onClick={load} disabled={data.loading}>{data.loading ? 'Chargement…' : 'Actualiser'}</button>}
        {demo && <button className="st-btn st-btn--ghost" onClick={() => setDemo(false)}>Quitter la démonstration</button>}
      </div>
    </div>
  );

  if (!users) {
    const phase = s.phase !== 'ready' ? s.phase : data.phase === 'idle' ? 'checking' : data.phase;
    return (
      <div className="st-page">
        {head}
        <Gate phase={phase} tab="app-leaderboard" msg={data.msg}>
          {phase !== 'checking' && <button className="st-btn st-btn--ghost" onClick={() => setDemo(true)}>Voir avec des données d’exemple</button>}
        </Gate>
      </div>
    );
  }

  const th = (key) => {
    const on = sort.key === key;
    return (
      <th className="is-num" aria-sort={on ? (sort.dir === 'desc' ? 'descending' : 'ascending') : 'none'}>
        <button type="button" className={`st-sort ${on ? 'is-on' : ''}`} onClick={() => sortBy(key)}>
          {COLS[key]}
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={on && sort.dir === 'asc' ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
          </svg>
        </button>
      </th>
    );
  };

  return (
    <div className="st-page">
      {head}
      <Section title="Léon vs Cornouaille" count={num(users.filter((u) => u.team).length)}>
        <TeamMatch users={users} />
      </Section>
      <Section title="Joueurs" count={num(users.length)}>
        <div className="st-card">
          <div className="st-tablebox">
            <table className="st-grid">
              <thead><tr><th className="is-num">Rang</th><th>Prénom</th><th>E-mail</th>{th('visited')}{th('todo')}<th>Camp</th><th>Dernière connexion</th></tr></thead>
              <tbody>
                {rows.map((u, i) => (
                  <tr key={u.id}>
                    <td className="is-num st-muted">{i + 1}</td>
                    <td>{u.name || <span className="st-muted">—</span>}</td>
                    <td className="st-strong">{u.email}</td>
                    <td className="is-num">{num(u.visited)} <span className="st-muted">/ {num(TOTAL)}</span></td>
                    <td className="is-num">{num(u.todo)}</td>
                    <td>{u.team ? <span className="st-team"><span className="st-vs-flag"><TerritoryFlag region={GRANDS_PAYS.find((g) => g.id === u.team)} /></span>{GRANDS_PAYS.find((g) => g.id === u.team)?.label}</span> : <span className="st-muted">—</span>}</td>
                    <td className="st-muted">{ago(u.last_sign_in_at)}</td>
                  </tr>
                ))}
                {!rows.length && <tr><td colSpan={7} className="st-muted">Aucun joueur pour le moment.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </Section>
    </div>
  );
}
