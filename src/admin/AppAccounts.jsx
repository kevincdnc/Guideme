// Studio › App › Comptes et e-mails : tous les comptes (Google ou e-mail) et leurs adresses, exportables.
// Données : fonction admin_users() (supabase/schema.sql), réservée aux adresses de la table admins.
import { useEffect, useMemo, useState } from 'react';
import { useAdminSession, rpc } from './adminAuth.js';
import { Section, Gate, Who, day, ago, num } from './ui.jsx';

const PROVIDER = { google: 'Google', email: 'E-mail' };
const provName = (u) => PROVIDER[u.provider] || u.provider;

// Exemple pour voir l'écran sans vraie base (adresses fictives en example.com)
const DEMO = [
  ['Maëlle', 'maelle@example.com', 'google', 2, 14, 6], ['', 'yann.k@example.com', 'email', 5, 3, 1], ['Soizic', 'soizic@example.com', 'google', 9, 22, 0],
  ['Erwan', 'erwan@example.com', 'google', 15, 1, 4], ['', 'gwen@example.com', 'email', 31, 0, 2],
].map(([name, email, provider, d, visited, todo], i) => ({
  id: String(i), name, email, provider, providers: [provider], visited, todo, admin: i === 0,
  created_at: new Date(Date.now() - d * 864e5).toISOString(), last_sign_in_at: new Date(Date.now() - (d / 3) * 864e5).toISOString(),
}));

// CSV lisible par Excel (séparateur « ; », accents conservés)
function download(name, rows) {
  const cell = (v) => { const s = String(v ?? ''); return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const blob = new Blob([`﻿${rows.map((r) => r.map(cell).join(';')).join('\r\n')}`], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${name}-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function AppAccounts() {
  const s = useAdminSession();
  const [data, setData] = useState({ phase: 'idle' });
  const [demo, setDemo] = useState(false);
  const [q, setQ] = useState('');
  const [copied, setCopied] = useState(false);

  const load = () => {
    setData((d) => ({ ...d, loading: true }));
    rpc('admin_users').then((users) => setData({ phase: 'ready', users: users || [] })).catch((e) => setData({ phase: e.code, msg: e.message }));
  };
  useEffect(() => { if (s.phase === 'ready') load(); }, [s.phase]);

  const users = demo ? DEMO : data.users;
  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    return (users || []).filter((u) => !k || u.email.includes(k) || (u.name || '').toLowerCase().includes(k));
  }, [users, q]);

  const head = (
    <div className="st-page-head">
      <div>
        <h1>Comptes et e-mails{demo && <span className="st-tag st-tag--y">Démonstration</span>}</h1>
        <p>Tous les comptes créés sur guideme.bzh, connexion Google comprise.</p>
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
        <Gate phase={phase} tab="app-accounts" msg={data.msg}>
          {phase !== 'checking' && <button className="st-btn st-btn--ghost" onClick={() => setDemo(true)}>Voir avec des données d’exemple</button>}
        </Gate>
      </div>
    );
  }

  const week = users.filter((u) => Date.now() - new Date(u.created_at).getTime() < 7 * 864e5).length;
  const google = users.filter((u) => u.provider === 'google').length;
  const playing = users.filter((u) => u.visited > 0).length;
  const emails = [...new Set(users.map((u) => u.email))];
  const exportAll = () => download('guideme-comptes', [
    ['E-mail', 'Prénom', 'Connexion', 'Pépites visitées', 'To-do', 'Administrateur', 'Inscription', 'Dernière connexion'],
    ...users.map((u) => [u.email, u.name, provName(u), u.visited, u.todo, u.admin ? 'oui' : 'non', day(u.created_at, {}), day(u.last_sign_in_at, {})]),
  ]);
  const exportEmails = () => download('guideme-emails', [['E-mail', 'Prénom', 'Connexion', 'Inscription'], ...users.map((u) => [u.email, u.name, provName(u), day(u.created_at, {})])]);
  const copyEmails = () => navigator.clipboard?.writeText(emails.join(', ')).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }).catch(() => {});

  return (
    <div className="st-page">
      {head}
      <Section title="Comptes" count={num(users.length)}>
        <div className="st-card st-split">
          <div className="st-split-side">
            <span className="st-label">Comptes créés</span>
            <b className="st-big">{num(users.length)}</b>
            <dl className="st-kv">
              <div><dt>7 derniers jours</dt><dd>+{num(week)}</dd></div>
              <div><dt>Google</dt><dd>{num(google)}</dd></div>
              <div><dt>E-mail</dt><dd>{num(users.length - google)}</dd></div>
              <div><dt>Ont coché une pépite</dt><dd>{num(playing)}</dd></div>
              <div><dt>Administrateurs</dt><dd>{num(users.filter((u) => u.admin).length)}</dd></div>
            </dl>
            <button className="st-btn st-btn--ghost st-btn--block" onClick={exportAll} disabled={demo} title={demo ? 'Indisponible en démonstration' : 'Tous les comptes, ouvrable dans Excel'}>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
              Exporter en CSV
            </button>
          </div>
          <div className="st-split-main">
            <input className="st-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un e-mail ou un prénom" aria-label="Rechercher" />
            <div className="st-tablebox">
              <table className="st-grid">
                <thead><tr><th>Prénom</th><th>E-mail</th><th>Connexion</th><th className="is-num">Visitées</th><th className="is-num">To-do</th><th>Rôle</th><th>Inscription</th><th>Dernière connexion</th></tr></thead>
                <tbody>
                  {list.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name || <span className="st-muted">—</span>}</td>
                      <td className="st-strong">{u.email}</td>
                      <td>{provName(u)}</td>
                      <td className="is-num">{num(u.visited)}</td>
                      <td className="is-num">{num(u.todo)}</td>
                      <td>{u.admin ? <span className="st-tag st-tag--y">Admin</span> : <span className="st-tag">Utilisateur</span>}</td>
                      <td>{day(u.created_at)}</td>
                      <td className="st-muted">{ago(u.last_sign_in_at)}</td>
                    </tr>
                  ))}
                  {!list.length && <tr><td colSpan={8} className="st-muted">{users.length ? 'Aucun compte ne correspond.' : 'Aucun compte pour le moment.'}</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Base e-mails" count={num(emails.length)}>
        <div className="st-card st-split">
          <div className="st-split-side">
            <span className="st-label">Adresses e-mail</span>
            <b className="st-big">{num(emails.length)}</b>
            <p className="st-muted">Une par compte : adresse Google ou adresse saisie à l’inscription.</p>
            <div className="st-stack">
              <button className="st-btn st-btn--primary st-btn--block" onClick={exportEmails} disabled={demo || !emails.length}>Exporter les e-mails (CSV)</button>
              <button className="st-btn st-btn--ghost st-btn--block" onClick={copyEmails} disabled={!emails.length}>{copied ? 'Adresses copiées' : 'Copier toutes les adresses'}</button>
            </div>
          </div>
          <div className="st-split-main">
            <span className="st-label">5 dernières adresses</span>
            {emails.length ? (
              <ul className="st-lines">
                {users.slice(0, 5).map((u) => <li key={u.id}><b>{u.email}</b><span className="st-muted">{provName(u)} · {ago(u.created_at)}</span></li>)}
              </ul>
            ) : <p className="st-muted">Personne pour le moment. Les adresses des nouveaux comptes arriveront ici.</p>}
            <p className="st-note">
              <b>À savoir :</b> ces adresses ont été données pour se connecter (c’est ce que dit la page Confidentialité). Pour envoyer une newsletter,
              il faudra d’abord demander l’accord de chacun, par exemple une case « Recevoir les nouveautés » dans Mon compte.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
