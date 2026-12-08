// Studio › App › Statistiques : audience de l'application (même tableau de bord que Printrace).
// Données : Supabase, fonction admin_stats() (supabase/schema.sql), réservée aux adresses de la table admins.
// Connexion : compte Google de l'administrateur (même session que sur le site). Sans Supabase branché,
// ou pour voir la maquette, des données de démonstration sont proposées.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { getPlace } from '../data/placesLight.js';
import './appstats.css';

import { SUPABASE_URL as SB_URL } from '../lib/supabaseUrl.js';
const SB_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const BASE = import.meta.env.BASE_URL;
const PERIODS = [7, 30, 90];
export const TAB_KEY = 'guideme:studio-tab';

let sbClient = null;
const sb = () => (sbClient ||= createClient(SB_URL, SB_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } }));

// ---------------------------------------------------------------- mise en forme
const num = (n) => Math.round(n || 0).toLocaleString('fr-FR');
const pct = (n) => `${(Math.round((n || 0) * 10) / 10).toLocaleString('fr-FR')} %`;
const addDays = (day, n) => { const d = new Date(`${day}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const range = (from, n) => Array.from({ length: n }, (_, i) => addDays(from, i));
const date = (day, o = { day: 'numeric', month: 'short' }) => new Date(`${day}T12:00:00Z`).toLocaleDateString('fr-FR', { timeZone: 'UTC', ...o });

// Libellés lisibles (boutons marqués data-track sur le site, endroits des coches)
const LABELS = {
  'accueil-cta': 'Accueil · Combien j’en connais ?', 'connexion-google': 'Connexion Google', 'connexion-email': 'Connexion par e-mail',
  'continuer-sans-compte': 'Continuer sans compte', avatar: 'Avatar (profil)', jauge: 'Jauge de conquête', filtres: 'Filtres',
  'partager-fiche': 'Partager une fiche', 'partager-conquete': 'Partager ma conquête', itineraire: 'Itinéraire', localiser: 'Me localiser',
  fiche: 'Fiche', carte: 'Carte', liste: 'Liste', compte: 'Mon compte', autre: 'Autre',
  mobile: 'Mobile', desktop: 'Ordinateur', tablet: 'Tablette', '': 'Inconnu',
};
const label = (k) => LABELS[k] ?? k;
const pageName = (p) => {
  if (!p || p === '/') return p === '/' ? 'Accueil' : 'Inconnue';
  const lieu = p.match(/^\/lieu\/([\w-]+)\/?$/);
  if (lieu) return getPlace(lieu[1])?.shortTitle || getPlace(lieu[1])?.title || lieu[1];
  const pays = p.match(/^\/pays\/([\w-]+)\/?$/);
  if (pays) return `Pays · ${pays[1].replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())}`;
  return p;
};
const flag = (cc) => (/^[A-Z]{2}$/.test(cc || '') ? String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)) : '🌐');
const countryName = (() => { let dn = null; try { dn = new Intl.DisplayNames(['fr'], { type: 'region' }); } catch { /* ancien navigateur */ } return (cc) => { if (!cc) return 'Inconnu'; try { return dn?.of(cc) || cc; } catch { return cc; } }; })();

// ---------------------------------------------------------------- canaux (comme Printrace)
const CHANNELS = [
  { id: 'paid', label: 'Publicité', color: 'var(--red-500)', hint: 'Liens sponsorisés (utm_medium=cpc…)' },
  { id: 'search', label: 'Moteurs de recherche', color: 'var(--blue-500)', hint: 'Google, Bing, Qwant, Ecosia, DuckDuckGo…' },
  { id: 'social', label: 'Réseaux sociaux', color: 'var(--y-500)', hint: 'Instagram, Facebook, TikTok, Pinterest, YouTube…' },
  { id: 'ai', label: 'Assistants IA', color: 'var(--navy)', hint: 'ChatGPT, Perplexity, Claude, Gemini, Copilot' },
  { id: 'email', label: 'E-mail', color: 'var(--y-700)', hint: 'Newsletters et e-mails (utm_medium=email, webmails)' },
  { id: 'referral', label: 'Sites référents', color: 'var(--green-500)', hint: 'Liens depuis d’autres sites (offices de tourisme, blogs…)' },
  { id: 'direct', label: 'Accès direct', color: 'var(--g-400)', hint: 'Adresse tapée, favori, application, lien sans origine' },
];
const RE = {
  search: /(^|\.)(google|bing|qwant|ecosia|duckduckgo|yahoo|yandex|baidu|startpage|brave|search\.lilo|ask)\./,
  social: /(^|\.)(facebook|fb|instagram|l\.instagram|twitter|x|linkedin|lnkd|pinterest|pin|reddit|youtube|youtu|tiktok|threads|snapchat|whatsapp|telegram|discord|bsky|mastodon)\.|^t\.co$|^lm\.facebook/,
  ai: /(^|\.)(chatgpt|openai|perplexity|claude|gemini|copilot|you|phind|mistral)\./,
  email: /(^|\.)(mail\.google|outlook\.live|outlook\.office|mail\.yahoo|webmail|mail\.proton|proton|laposte|orange|free|sfr)\./,
};
function channelOf(o) {
  const med = o.med || ''; const src = (o.src || '').toLowerCase(); const ref = (o.ref || '').toLowerCase();
  if (/cpc|ppc|paid|ads?$|display|retarget/.test(med)) return 'paid';
  if (/e-?mail|newsletter/.test(med)) return 'email';
  const host = src ? `${src}.` : ref;
  if (/social|influence|story|reel|post/.test(med)) return 'social';
  for (const k of ['ai', 'search', 'social', 'email']) if (RE[k].test(host)) return k;
  return src || ref ? 'referral' : 'direct';
}
const chOf = (id) => CHANNELS.find((c) => c.id === id);
const sourceName = (o) => (o.src ? o.src.replace(/^./, (c) => c.toUpperCase()) : o.ref ? o.ref.replace(/^(l|lm|m|out)\./, '') : 'Accès direct');

// ---------------------------------------------------------------- données
async function fetchStats(days) {
  const { data, error } = await sb().rpc('admin_stats', { days });
  if (error) { const e = new Error(error.message); e.code = /not_admin/.test(error.message) ? 'not_admin' : 'error'; throw e; }
  return data;
}

// Données de démonstration (même forme que admin_stats), pour voir le tableau de bord sans vraies visites
function demo(days) {
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const to = new Date().toISOString().slice(0, 10); const from = addDays(to, -(days - 1)); const prevFrom = addDays(from, -days);
  const all = range(prevFrom, days * 2);
  const daily = []; const visitors = []; const sessions = [];
  all.forEach((day, i) => {
    const wk = [0, 6].includes(new Date(`${day}T12:00:00Z`).getUTCDay()) ? 1.6 : 1;
    const s = Math.round((8 + i * 0.25 + rnd() * 10) * wk);
    sessions.push({ day, n: s }); visitors.push({ day, n: Math.round(s * 0.82) });
    daily.push({ day, name: 'view', n: Math.round(s * 2.6) }, { day, name: 'cta', n: Math.round(s * 0.7) }, { day, name: 'fiche', n: Math.round(s * 1.1) },
      { day, name: 'visit', n: Math.round(s * 0.35) }, { day, name: 'todo', n: Math.round(s * 0.2) }, { day, name: 'signup', n: rnd() < 0.3 ? 1 : 0 });
  });
  const cur = (k) => daily.filter((r) => r.day >= from && r.name === k).reduce((a, r) => a + r.n, 0);
  const sess = sessions.filter((r) => r.day >= from).reduce((a, r) => a + r.n, 0);
  const fiches = ['pointe-du-raz', 'phare-ar-men', 'locronan', 'pointe-du-van', 'phare-vieille', 'baie-des-trepasses', 'ile-de-sein'];
  const o = (ref, src, med, camp, page, share) => ({ ref, src, med, camp, page, sessions: Math.round(sess * share), visitors: Math.round(sess * share * 0.85), fiche: Math.round(sess * share * 0.62), visit: Math.round(sess * share * 0.21), signups: Math.round(sess * share * 0.02) });
  return {
    demo: true, days, from, to, prevFrom, since: prevFrom, daily, visitors, sessions,
    uniques: [{ period: 'cur', n: Math.round(sess * 0.7) }, { period: 'prev', n: Math.round(sess * 0.55) }],
    countries: [['FR', 0.86], ['BE', 0.04], ['DE', 0.03], ['GB', 0.03], ['CH', 0.02], ['US', 0.02]].map(([country, s]) => ({ country, visitors: Math.round(sess * 0.7 * s), sessions: Math.round(sess * s), views: Math.round(cur('view') * s) })),
    labels: [
      ...[['accueil-cta', 0.45], ['jauge', 0.18], ['filtres', 0.14], ['partager-fiche', 0.08], ['itineraire', 0.08], ['connexion-google', 0.04], ['avatar', 0.03]].map(([l, s]) => ({ name: 'cta', label: l, n: Math.round(cur('cta') * s) })),
      ...[['fiche', 0.58], ['carte', 0.27], ['liste', 0.12], ['compte', 0.03]].map(([l, s]) => ({ name: 'visit', label: l, n: Math.round(cur('visit') * s) })),
      ...fiches.map((l, i) => ({ name: 'fiche', label: l, n: Math.round(cur('fiche') * (0.3 / (i + 1))) })),
    ],
    refs: [['google.com', 0.22], ['instagram.com', 0.08], ['qwant.com', 0.04], ['toutcommenceenfinistere.com', 0.03], ['ecosia.org', 0.02]].map(([ref, s]) => ({ ref, n: Math.round(sess * s) })),
    devices: [{ device: 'mobile', n: Math.round(sess * 0.48) }, { device: 'desktop', n: Math.round(sess * 0.19) }, { device: 'tablet', n: Math.round(sess * 0.03) }],
    signups: all.filter((d, i) => i % 4 === 0).map((day) => ({ day, n: 1 })),
    origins: [o('', '', '', '', '/', 0.38), o('google.com', '', '', '', '/lieu/pointe-du-raz/', 0.12), o('google.com', '', '', '', '/lieu/phare-ar-men/', 0.06),
      o('', 'instagram', 'social', 'lancement-hiver', '/', 0.08), o('qwant.com', '', '', '', '/lieu/locronan/', 0.04), o('toutcommenceenfinistere.com', '', '', '', '/pays/cap-sizun/', 0.03),
      o('ecosia.org', '', '', '', '/', 0.02), o('', 'newsletter', 'email', 'decembre', '/', 0.02)],
  };
}

function model(raw) {
  const cur = range(raw.from, raw.days); const prev = range(raw.prevFrom, raw.days);
  const idx = {};
  raw.daily.forEach((r) => { idx[`${r.name}|${r.day}`] = (idx[`${r.name}|${r.day}`] || 0) + r.n; });
  raw.visitors.forEach((r) => { idx[`visitors|${r.day}`] = r.n; });
  raw.sessions.forEach((r) => { idx[`sessions|${r.day}`] = r.n; });
  // comptes créés : chiffres de la base des comptes (fiables, même sans mesure côté navigateur)
  [...prev, ...cur].forEach((d) => { idx[`signup|${d}`] = 0; });
  (raw.signups || []).forEach((r) => { idx[`signup|${r.day}`] = r.n; });
  const metric = (name) => {
    const values = cur.map((d) => idx[`${name}|${d}`] || 0);
    return { values, total: values.reduce((a, b) => a + b, 0), before: prev.reduce((a, d) => a + (idx[`${name}|${d}`] || 0), 0) };
  };
  const uniq = () => {
    const m = metric('visitors'); const u = raw.uniques || [];
    const get = (p) => u.find((x) => x.period === p)?.n;
    return { ...m, total: get('cur') ?? m.total, before: get('prev') ?? m.before };
  };
  const labels = (name) => raw.labels.filter((r) => r.name === name).map((r) => ({ key: r.label, n: r.n }));
  return { raw, days: cur, metric, uniq, labels };
}

// ---------------------------------------------------------------- éléments
function Delta({ m }) {
  if (!m.before && !m.total) return <span className="as-muted">—</span>;
  if (!m.before) return <span className="as-muted">nouveau</span>;
  const d = ((m.total - m.before) / m.before) * 100;
  return <span className={`as-delta ${d >= 0 ? 'is-up' : 'is-down'}`} title={`Période précédente : ${num(m.before)}`}>{d >= 0 ? '↗' : '↘'} {(d >= 0 ? '+' : '') + pct(d)}</span>;
}

function Spark({ values, h = 28 }) {
  const max = Math.max(1, ...values); const n = values.length;
  if (n < 2) return null;
  const pts = values.map((v, i) => [(i / (n - 1)) * 100, h - 2 - (v / max) * (h - 4)]);
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(' ');
  return (
    <svg className="as-spark" aria-hidden="true" viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" style={{ height: h }}>
      <path d={`${line} L100 ${h} L0 ${h} Z`} className="as-spark-fill" />
      <path d={line} className="as-spark-line" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Stat({ title, m, hint, sub }) {
  return (
    <div className="as-card as-stat">
      <div className="as-stat-label">{title}{hint && <span className="as-hint" title={hint}>ⓘ</span>}</div>
      <div className="as-stat-row"><b className="as-num">{num(m.total)}</b><Delta m={m} /></div>
      <div className="as-stat-sub">{sub}</div>
      <Spark values={m.values} />
    </div>
  );
}

function Bars({ days, values, extra }) {
  const [hover, setHover] = useState(-1);
  const max = Math.max(1, ...values);
  const half = [1, 2, 2.5, 5, 10].map((k) => k * 10 ** Math.max(0, Math.floor(Math.log10(max / 2)))).filter(Number.isInteger).find((k) => k * 2 >= max) || Math.ceil(max / 2);
  const top = half * 2; const n = days.length;
  return (
    <div className="as-bars">
      <div className="as-bars-plot">
        <div className="as-bars-axis">{[top, half, 0].map((t) => <span key={t} style={{ top: `${(1 - t / top) * 100}%` }}>{num(t)}</span>)}</div>
        <div className="as-bars-area" onMouseLeave={() => setHover(-1)}>
          {[top, half, 0].map((t) => <i key={t} className="as-bars-grid" style={{ top: `${(1 - t / top) * 100}%` }} />)}
          <div className={`as-bars-cols ${n > 45 ? 'is-dense' : ''}`}>
            {values.map((v, i) => (
              <div key={days[i]} className={`as-bar ${hover >= 0 && hover !== i ? 'is-dim' : ''}`} onMouseEnter={() => setHover(i)}>
                <span style={{ height: `${(v / top) * 100}%` }} className={v ? 'is-on' : ''} />
              </div>
            ))}
          </div>
          {hover >= 0 && (
            <div className="as-tip" style={{ left: `${((hover + 0.5) / n) * 100}%`, transform: `translate(${hover / n > 0.7 ? '-100%' : hover / n < 0.3 ? '0' : '-50%'}, -100%)` }}>
              <div className="as-muted">{date(days[hover], { weekday: 'long', day: 'numeric', month: 'long' })}</div>
              <div><b>{num(values[hover])}</b> visites</div>
              {extra.map((x) => <div key={x.label} className="as-muted"><b>{num(x.values[hover])}</b> {x.label}</div>)}
            </div>
          )}
        </div>
      </div>
      <div className="as-bars-dates"><span>{date(days[0])}</span><span>{date(days[Math.floor(n / 2)])}</span><span>{date(days[n - 1])}</span></div>
    </div>
  );
}

function Breakdown({ title, rows, fmt = label, empty = 'Aucune donnée sur la période' }) {
  const total = rows.reduce((a, r) => a + r.n, 0); const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <div className="as-card">
      <div className="as-card-head"><h3>{title}</h3>{total > 0 && <span className="as-muted">{num(total)}</span>}</div>
      {!rows.length ? <p className="as-empty">{empty}</p> : (
        <ul className="as-break">
          {rows.slice(0, 7).map((r) => (
            <li key={r.key} title={`${fmt(r.key)} : ${num(r.n)} (${pct((r.n / total) * 100)})`}>
              <i style={{ width: `${(r.n / max) * 100}%` }} />
              <span className="as-break-name">{fmt(r.key)}</span>
              <span className="as-break-n"><b>{num(r.n)}</b> · {pct((r.n / total) * 100)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Countries({ rows }) {
  const [all, setAll] = useState(false);
  const total = rows.reduce((a, r) => a + r.visitors, 0); const max = Math.max(1, ...rows.map((r) => r.visitors));
  const shown = all ? rows : rows.slice(0, 8);
  return (
    <div className="as-card">
      <div className="as-card-head"><h3>Pays</h3>{rows.length > 0 && <span className="as-muted">{rows.length} pays · d’après le fuseau horaire</span>}</div>
      {!rows.length ? <p className="as-empty">Aucune donnée sur la période</p> : (
        <div className="as-table-wrap">
          <table className="as-table">
            <thead><tr><th>Pays</th><th>Visiteurs</th><th>Visites</th><th>Pages vues</th><th>Part</th></tr></thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.country || 'xx'}>
                  <td><span className="as-cell-bar"><i style={{ width: `calc(${(r.visitors / max) * 100}% + 6px)` }} /><span className="as-flag">{flag(r.country)}</span>{countryName(r.country)}</span></td>
                  <td><b>{num(r.visitors)}</b></td><td>{num(r.sessions)}</td><td>{num(r.views)}</td><td>{pct((r.visitors / Math.max(1, total)) * 100)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length > 8 && <button className="as-more" onClick={() => setAll((v) => !v)}>{all ? 'Voir moins' : `Voir les ${rows.length} pays`}</button>}
        </div>
      )}
    </div>
  );
}

function OriginsTable({ title, col, rows, empty }) {
  const [all, setAll] = useState(false);
  const shown = all ? rows : rows.slice(0, 8); const max = Math.max(1, ...rows.map((r) => r.sessions));
  return (
    <div className="as-card">
      <div className="as-card-head"><h3>{title}</h3>{rows.length > 0 && <span className="as-muted">{rows.length}</span>}</div>
      {!rows.length ? <p className="as-empty">{empty}</p> : (
        <div className="as-table-wrap">
          <table className="as-table as-table--wide">
            <thead><tr><th>{col}</th><th>Visites</th><th>Visiteurs</th><th title="Visites qui ont ouvert au moins une fiche">→ Fiche</th><th title="Visites avec au moins une pépite cochée « visité »">Pépite cochée</th><th>Comptes</th></tr></thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.key}>
                  <td><span className="as-cell-bar" title={r.title || r.name}><i style={{ width: `calc(${(r.sessions / max) * 100}% + 6px)`, background: r.color }} /><span className="as-dot" style={{ background: r.color }} />{r.name}{r.tag && r.tag !== r.name && <small>{r.tag}</small>}</span></td>
                  <td><b>{num(r.sessions)}</b></td><td>{num(r.visitors)}</td>
                  <td>{pct((r.fiche / Math.max(1, r.sessions)) * 100)}</td><td>{pct((r.visit / Math.max(1, r.sessions)) * 100)}</td><td>{num(r.signups)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length > 8 && <button className="as-more" onClick={() => setAll((v) => !v)}>{all ? 'Voir moins' : `Voir les ${rows.length}`}</button>}
        </div>
      )}
    </div>
  );
}

function UtmBuilder() {
  const [f, setF] = useState({ page: '', source: 'instagram', medium: 'social', campaign: '' });
  const [copied, setCopied] = useState(false);
  const site = import.meta.env.PROD && location.hostname !== 'localhost' ? `${location.origin}${BASE}` : 'https://guideme.bzh/';
  const slug = (v) => v.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9._-]+/g, '-').replace(/^-|-$/g, '');
  const q = new URLSearchParams(Object.entries({ utm_source: slug(f.source), utm_medium: slug(f.medium), utm_campaign: slug(f.campaign) }).filter(([, v]) => v));
  const url = site + f.page.replace(/^\/+/, '') + (q.toString() ? `?${q}` : '');
  const copy = () => navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }).catch(() => {});
  return (
    <div className="as-card">
      <h3>Créer un lien de campagne</h3>
      <p className="as-muted as-lead">À mettre dans une bio, une story, une pub ou un e-mail : ses visites apparaîtront ici sous leur source et leur campagne.</p>
      <div className="as-utm">
        <input value={f.page} onChange={(e) => setF({ ...f, page: e.target.value })} placeholder="Page (vide = accueil, ex. lieu/pointe-du-raz/)" aria-label="Page" />
        <input value={f.source} onChange={(e) => setF({ ...f, source: e.target.value })} placeholder="Source (instagram, newsletter…)" aria-label="Source" />
        <input value={f.medium} onChange={(e) => setF({ ...f, medium: e.target.value })} placeholder="Support (social, email, cpc…)" aria-label="Support" />
        <input value={f.campaign} onChange={(e) => setF({ ...f, campaign: e.target.value })} placeholder="Campagne (ex. lancement-hiver)" aria-label="Campagne" />
      </div>
      <div className="as-utm-out"><code>{url}</code><button className="st-btn st-btn--ghost" onClick={copy}>{copied ? 'Copié' : 'Copier'}</button></div>
    </div>
  );
}

function Origins({ rows }) {
  const sum = (xs) => xs.reduce((a, r) => ({ sessions: a.sessions + r.sessions, visitors: a.visitors + r.visitors, fiche: a.fiche + r.fiche, visit: a.visit + r.visit, signups: a.signups + r.signups }), { sessions: 0, visitors: 0, fiche: 0, visit: 0, signups: 0 });
  const group = (keyOf, meta) => {
    const m = new Map();
    rows.forEach((r) => { const k = keyOf(r); if (k == null) return; if (!m.has(k)) m.set(k, []); m.get(k).push(r); });
    return [...m.entries()].map(([k, xs]) => ({ key: k, ...sum(xs), ...meta(k, xs) })).sort((a, b) => b.sessions - a.sessions);
  };
  const channels = group(channelOf, (k) => ({ name: chOf(k).label, color: chOf(k).color, title: chOf(k).hint }));
  const sources = group((r) => sourceName(r).toLowerCase(), (k, xs) => { const ch = chOf(channelOf(xs[0])); return { name: sourceName(xs[0]), color: ch.color, tag: ch.label }; });
  const campaigns = group((r) => (r.camp ? `${r.camp}|${r.src || ''}` : null), (k, xs) => ({ name: xs[0].camp, color: chOf(channelOf(xs[0])).color, tag: [sourceName(xs[0]), xs[0].med].filter(Boolean).join(' · ') }));
  const pages = group((r) => r.page || '', (k) => ({ name: pageName(k), color: 'var(--y-500)', title: k }));
  const total = sum(rows); const maxCh = Math.max(1, ...channels.map((c) => c.sessions));
  return (
    <section className="as-section">
      <h2><span className="as-rainbow" />Provenance des visites</h2>
      <p className="as-muted as-lead">Chaque visite est rattachée à sa première page : d’où vient le visiteur, par quelle page il arrive, et ce qu’il fait ensuite (fiches ouvertes, pépites cochées, compte créé).</p>
      <div className="as-card">
        <div className="as-card-head"><h3>Canaux</h3><span className="as-muted">{num(total.sessions)} visites</span></div>
        {total.sessions > 0 && <div className="as-stack">{channels.map((c) => <span key={c.key} title={`${c.name} : ${pct((c.sessions / total.sessions) * 100)}`} style={{ width: `${(c.sessions / total.sessions) * 100}%`, background: c.color }} />)}</div>}
        {!channels.length ? <p className="as-empty">Aucune visite sur la période</p> : (
          <ul className="as-channels">
            {channels.map((c) => (
              <li key={c.key} title={c.title}>
                <div><span><i className="as-dot" style={{ background: c.color }} />{c.name}</span>
                  <span className="as-muted"><b>{num(c.sessions)}</b> · {pct((c.sessions / Math.max(1, total.sessions)) * 100)} · {pct((c.visit / Math.max(1, c.sessions)) * 100)} cochée</span></div>
                <p><i style={{ width: `${(c.sessions / maxCh) * 100}%`, background: c.color }} /></p>
              </li>
            ))}
          </ul>
        )}
      </div>
      <OriginsTable title="Sources" col="Source" rows={sources} empty="Aucune visite sur la période" />
      <OriginsTable title="Campagnes" col="Campagne" rows={campaigns} empty="Aucune campagne : ajoute des paramètres utm à tes liens (outil ci-dessous)" />
      <OriginsTable title="Pages d’arrivée" col="Page" rows={pages} empty="Aucune visite sur la période" />
      <UtmBuilder />
    </section>
  );
}

function Dashboard({ raw, period, setPeriod, onRefresh, loading }) {
  const m = useMemo(() => model(raw), [raw]);
  const s = { visitors: m.uniq(), sessions: m.metric('sessions'), views: m.metric('view'), cta: m.metric('cta'), fiche: m.metric('fiche'), visit: m.metric('visit'), signup: m.metric('signup') };
  const origins = raw.origins || [];
  const withFiche = origins.reduce((a, r) => a + r.fiche, 0); const allSess = origins.reduce((a, r) => a + r.sessions, 0);
  return (
    <>
      <div className="as-head">
        <div>
          <h1>Statistiques de l’app{raw.demo && <span className="as-badge">Démonstration</span>}</h1>
          <p className="as-muted">Du {date(raw.from, { day: 'numeric', month: 'long' })} au {date(raw.to, { day: 'numeric', month: 'long', year: 'numeric' })} · comparé aux {raw.days} jours précédents</p>
        </div>
        <div className="as-head-actions">
          <a className="st-btn st-btn--ghost" href={BASE} target="_blank" rel="noreferrer">Ouvrir le site ↗</a>
          {!raw.demo && <button className="st-btn st-btn--ghost" onClick={onRefresh} disabled={loading}>{loading ? 'Chargement…' : 'Actualiser'}</button>}
          <select className="as-period" value={period} onChange={(e) => setPeriod(Number(e.target.value))} aria-label="Période">
            {PERIODS.map((p) => <option key={p} value={p}>{p} derniers jours</option>)}
          </select>
        </div>
      </div>
      <div className="as-grid as-grid--3">
        <Stat title="Visiteurs uniques" m={s.visitors} hint="Personnes différentes sur la période : un visiteur qui revient plusieurs fois compte une fois (identifiant anonyme du navigateur)" />
        <Stat title="Visites" m={s.sessions} hint="Une visite se termine après 30 minutes d’inactivité" sub={s.visitors.total ? `${(s.sessions.total / s.visitors.total).toFixed(1).replace('.', ',')} visite par visiteur` : ''} />
        <Stat title="Pages vues" m={s.views} hint="Accueil, fiches et pages pays affichées" sub={s.sessions.total ? `${(s.views.total / s.sessions.total).toFixed(1).replace('.', ',')} page par visite` : ''} />
        <Stat title="Clics sur les boutons" m={s.cta} hint="Boutons clés : accueil, jauge, filtres, partage, itinéraire, connexion…" sub={allSess ? `${pct((withFiche / allSess) * 100)} des visites ouvrent une fiche` : ''} />
        <Stat title="Fiches ouvertes" m={s.fiche} sub={s.sessions.total ? `${(s.fiche.total / s.sessions.total).toFixed(1).replace('.', ',')} fiche par visite` : ''} />
        <Stat title="Pépites cochées" m={s.visit} hint="Coches « visité » (le cœur du jeu)" sub={`${num(m.metric('todo').total)} ajouts à la to-do · ${num(s.signup.total)} comptes créés`} />
      </div>
      <div className="as-card">
        <h3>Visites par jour</h3>
        <Bars days={m.days} values={s.sessions.values} extra={[{ label: 'visiteurs', values: s.visitors.values }, { label: 'pages vues', values: s.views.values }, { label: 'fiches ouvertes', values: s.fiche.values }, { label: 'pépites cochées', values: s.visit.values }]} />
      </div>
      <Countries rows={raw.countries || []} />
      <div className="as-grid as-grid--4">
        <Breakdown title="Clics par bouton" rows={m.labels('cta')} />
        <Breakdown title="Pépites cochées par endroit" rows={m.labels('visit')} />
        <Breakdown title="Sites d’origine" rows={(raw.refs || []).map((r) => ({ key: r.ref, n: r.n }))} fmt={(k) => k} empty="Accès direct uniquement" />
        <Breakdown title="Appareils" rows={(raw.devices || []).map((r) => ({ key: r.device, n: r.n }))} />
      </div>
      <Breakdown title="Fiches les plus ouvertes" rows={m.labels('fiche')} fmt={(k) => pageName(`/lieu/${k}/`)} />
      <Origins rows={origins} />
    </>
  );
}

// ---------------------------------------------------------------- page
export default function AppStats() {
  const [period, setPeriod] = useState(30);
  const [state, setState] = useState({ phase: SB_URL && SB_KEY ? 'checking' : 'off' });
  const [isDemo, setDemo] = useState(false);

  const load = useCallback(async (days) => {
    setState((s) => ({ ...s, loading: true }));
    try { setState({ phase: 'ready', raw: await fetchStats(days) }); }
    catch (e) { setState({ phase: e.code === 'not_admin' ? 'not_admin' : 'error', msg: e.message }); }
  }, []);

  useEffect(() => {
    if (!SB_URL || !SB_KEY) return undefined;
    const { data } = sb().auth.onAuthStateChange((_e, session) => {
      if (session) { if (/[?&]code=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash); load(period); }
      else setState({ phase: 'signin' });
    });
    return () => data.subscription.unsubscribe();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (state.phase === 'ready') load(period); }, [period]); // eslint-disable-line react-hooks/exhaustive-deps

  const signIn = async () => {
    try { localStorage.setItem(TAB_KEY, 'app-stats'); } catch { /* ignore */ }
    await sb().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: `${location.origin}${location.pathname}` } });
  };
  const demoRaw = useMemo(() => (isDemo ? demo(period) : null), [isDemo, period]);

  if (demoRaw) return <div className="st-page as"><Dashboard raw={demoRaw} period={period} setPeriod={setPeriod} /><button className="st-btn st-btn--ghost as-leave" onClick={() => setDemo(false)}>Quitter la démonstration</button></div>;
  if (state.phase === 'ready') return <div className="st-page as"><Dashboard raw={state.raw} period={period} setPeriod={setPeriod} loading={state.loading} onRefresh={() => load(period)} /></div>;
  const msg = {
    off: ['Mesure d’audience pas encore branchée', 'Les chiffres apparaîtront ici dès que Supabase sera relié au site (docs/comptes.md). En attendant, tu peux voir le tableau de bord avec des données d’exemple.'],
    checking: ['Connexion…', ''],
    signin: ['Connecte-toi pour voir les statistiques', 'Avec le compte Google déclaré administrateur dans Supabase (table admins).'],
    not_admin: ['Ce compte n’a pas accès aux statistiques', 'Ajoute son adresse à la table admins de Supabase (docs/comptes.md), puis recharge la page.'],
    error: ['Les statistiques n’ont pas pu être chargées', state.msg || ''],
  }[state.phase];
  return (
    <div className="st-page as">
      <h1>Statistiques de l’app</h1>
      <div className="as-card as-gate">
        <b>{msg[0]}</b>
        {msg[1] && <p className="as-muted">{msg[1]}</p>}
        <div className="as-head-actions">
          {state.phase === 'signin' && <button className="st-btn st-btn--primary" onClick={signIn}>Se connecter avec Google</button>}
          {(state.phase === 'not_admin' || state.phase === 'error') && <button className="st-btn st-btn--ghost" onClick={() => sb().auth.signOut()}>Changer de compte</button>}
          {state.phase !== 'checking' && <button className="st-btn st-btn--ghost" onClick={() => setDemo(true)}>Voir avec des données d’exemple</button>}
        </div>
      </div>
    </div>
  );
}
