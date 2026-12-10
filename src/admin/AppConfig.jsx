// Studio › App › Configuration : tout ce qui doit fonctionner pour que le site tourne, vérifié en direct
// (jamais de secret affiché). Côté navigateur : version en ligne, Supabase, connexion Google, pages publiques ;
// côté base (administrateur connecté) : fonction admin_health() de supabase/schema.sql.
import { useCallback, useEffect, useState } from 'react';
import { useAdminSession, rpc, SB_URL, SB_KEY, hasSupabase, viaPasskey, passkeyReady, listPasskeys, addPasskey, removePasskey } from './adminAuth.js';
import { readSettings } from './github.js';
import { Section, Copy, Who, ago, day, num } from './ui.jsx';

// Version de supabase/schema.sql attendue par le site (même valeur que « version » dans admin_health)
const SCHEMA_VERSION = '2026-12-10.2';
const BASE = import.meta.env.BASE_URL;
const BUILD_SHA = import.meta.env.VITE_BUILD_SHA || '';
const BUILD_TIME = import.meta.env.VITE_BUILD_TIME || '';
const REPO = 'kevincdnc/Guideme';
const SITE = 'https://guideme.bzh';
const AUTH_EMAIL = import.meta.env.VITE_AUTH_EMAIL === '1';

const getJson = async (url, opts) => { const r = await fetch(url, { cache: 'no-store', ...opts }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); };
const getText = async (url) => { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text(); };
const settle = (p) => p.then((v) => ({ v }), (e) => ({ e: e.message || String(e) }));

// Rôle porté par la clé Supabase du site : elle doit être publique (anon / sb_publishable_), jamais secrète
function keyKind(k) {
  if (!k) return 'none';
  if (k.startsWith('sb_publishable_')) return 'public';
  if (k.startsWith('sb_secret_')) return 'secret';
  try { const role = JSON.parse(atob(k.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role; return role === 'anon' ? 'public' : role === 'service_role' ? 'secret' : 'unknown'; } catch { return 'unknown'; }
}

async function browserChecks() {
  const sbHead = { headers: { apikey: SB_KEY || '' } };
  const [head, runs, health, settings, privacy, sitemap, robots] = await Promise.all([
    settle(getJson(`https://api.github.com/repos/${REPO}/commits/main`, { headers: { Accept: 'application/vnd.github+json' } })),
    settle(getJson(`https://api.github.com/repos/${REPO}/actions/runs?per_page=1&branch=main`, { headers: { Accept: 'application/vnd.github+json' } })),
    hasSupabase ? settle(fetch(`${SB_URL}/auth/v1/health`, { ...sbHead, cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return true; })) : null,
    hasSupabase ? settle(getJson(`${SB_URL}/auth/v1/settings`, sbHead)) : null,
    settle(getText(`${BASE}confidentialite/`)),
    settle(getText(`${BASE}sitemap.xml`)),
    settle(getText(`${BASE}robots.txt`)),
  ]);
  return { head, runs, health, settings, privacy, sitemap, robots, at: Date.now() };
}

function siteSteps(b) {
  const https = location.protocol === 'https:';
  const local = /^(localhost|127\.|192\.168\.)/.test(location.hostname);
  const head = b.head?.v; const run = b.runs?.v?.workflow_runs?.[0];
  const short = (s) => (s || '').slice(0, 7);
  let version;
  if (!BUILD_SHA) version = { s: 'info', d: 'Version locale (aperçu sur cet ordinateur) : rien à comparer.' };
  else if (!head) version = { s: 'wait', d: `En ligne : ${short(BUILD_SHA)}. GitHub ne répond pas (${b.head?.e}) : impossible de comparer.` };
  else if (head.sha === BUILD_SHA) version = { s: 'ok', d: `À jour : dernière version (${short(BUILD_SHA)}, « ${head.commit.message.split('\n')[0].slice(0, 80)} »), mise en ligne ${ago(BUILD_TIME)}.` };
  else if (run && run.head_sha === head.sha && run.status !== 'completed') version = { s: 'wait', d: `Nouvelle version en cours de mise en ligne (${short(head.sha)}) : recharge dans quelques minutes.` };
  else if (run && run.head_sha === head.sha && run.conclusion !== 'success') version = { s: 'ko', d: `La dernière mise en ligne a échoué (${short(head.sha)}) : préviens-moi, je regarde.`, link: run.html_url };
  else version = { s: 'wait', d: `En ligne : ${short(BUILD_SHA)} · dernière version : ${short(head.sha)}. Recharge la page (la version en ligne a peut-être déjà changé).` };
  const urls = (b.sitemap?.v?.match(/<loc>/g) || []).length;
  return [
    { t: 'Adresse sécurisée (HTTPS)', s: https ? 'ok' : local ? 'info' : 'ko', d: https ? `${location.host} répond en https : le cadenas s’affiche.` : local ? 'Aperçu local, sans https : normal sur cet ordinateur.' : 'L’admin est ouvert en http : vérifie GitHub › Settings › Pages › « Enforce HTTPS ».' },
    { t: 'Version en ligne', ...version },
    { t: 'Page Confidentialité et mentions légales', s: b.privacy?.v ? 'ok' : 'ko', d: b.privacy?.v ? 'En ligne.' : `Introuvable (${b.privacy?.e}).`, copy: [['Lien (Google Cloud › Branding)', `${SITE}/confidentialite/`]] },
    { t: 'Référencement (sitemap et robots.txt)', s: b.sitemap?.v && b.robots?.v ? 'ok' : 'ko', d: b.sitemap?.v ? `${num(urls)} pages déclarées aux moteurs de recherche${b.robots?.v ? '' : ' · robots.txt introuvable'}.` : `sitemap.xml introuvable (${b.sitemap?.e}).` },
  ];
}

function authSteps(b) {
  if (!hasSupabase) return [{ t: 'Supabase', s: 'todo', d: 'Pas encore branché : variables VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans GitHub › Settings › Secrets and variables › Actions › Variables (docs/comptes.md).' }];
  const kind = keyKind(SB_KEY);
  const st = b.settings?.v; const ext = st?.external || {};
  return [
    { t: 'Supabase branché', s: kind === 'secret' ? 'ko' : b.health?.v ? 'ok' : 'ko',
      d: kind === 'secret' ? 'Attention : la clé mise dans le site est une clé SECRÈTE. Remplace-la tout de suite par la clé publique (Publishable / anon) et régénère la clé secrète dans Supabase.'
        : b.health?.v ? `${new URL(SB_URL).host} répond · clé publique${kind === 'public' ? '' : ' (format non reconnu)'}.` : `Supabase ne répond pas (${b.health?.e}) : projet en pause ? Ouvre-le dans supabase.com pour le réveiller.` },
    { t: 'Connexion Google', s: !st ? 'wait' : ext.google ? 'ok' : 'ko', d: !st ? 'Réglages illisibles pour le moment.' : ext.google ? 'Activée dans Supabase (Authentication › Sign In / Providers › Google).' : 'Désactivée : Supabase › Authentication › Sign In / Providers › Google.',
      copy: [['Google Cloud › Origine JavaScript autorisée', SITE], ['Google Cloud › URI de redirection autorisée', `${SB_URL}/auth/v1/callback`], ['Supabase › URL configuration › Site URL', SITE], ['Supabase › Redirect URLs', `${SITE}/**`]] },
    { t: 'Inscriptions ouvertes', s: !st ? 'wait' : st.disable_signup ? 'ko' : 'ok', d: !st ? '' : st.disable_signup ? 'Fermées : plus personne ne peut créer de compte (Supabase › Authentication › Sign In / Providers › « Allow new users to sign up »).' : 'Les nouveaux joueurs peuvent créer un compte.' },
    { t: 'Connexion par code e-mail', s: AUTH_EMAIL ? (ext.email ? 'ok' : 'ko') : 'todo',
      d: AUTH_EMAIL ? (ext.email ? 'Affichée sur le site. L’envoi passe par le serveur d’e-mails réglé dans Supabase : fais un essai avec ton adresse.' : 'Affichée sur le site mais désactivée dans Supabase (provider Email).')
        : 'Masquée sur le site tant que l’envoi d’e-mails (Brevo) n’est pas réglé. Ensuite : variable GitHub VITE_AUTH_EMAIL = 1.' },
  ];
}

function baseSteps(h) {
  const missing = [...Object.entries(h.tables || {}), ...Object.entries(h.functions || {})].filter(([, ok]) => !ok).map(([k]) => k);
  const rlsOff = Object.entries(h.rls || {}).filter(([, on]) => !on).map(([k]) => k);
  const fresh = h.last_event && Date.now() - new Date(h.last_event).getTime() < 48 * 36e5;
  return [
    { t: 'Base de données à jour', s: h.version === SCHEMA_VERSION && !missing.length ? 'ok' : 'ko',
      d: h.version === SCHEMA_VERSION && !missing.length ? `Script supabase/schema.sql du ${day(h.version.slice(0, 10), { day: 'numeric', month: 'long', year: 'numeric' })} : tables et fonctions en place.`
        : `${missing.length ? `Manque : ${missing.join(', ')}. ` : ''}Version ${h.version || 'inconnue'}, attendue ${SCHEMA_VERSION} : recolle tout supabase/schema.sql dans le SQL Editor, puis « Run ».` },
    { t: 'Données protégées', s: !rlsOff.length && !h.anon_stats && h.anon_track ? 'ok' : 'ko',
      d: !rlsOff.length && !h.anon_stats && h.anon_track ? 'Chacun ne lit que son propre compte ; statistiques et comptes réservés aux administrateurs.'
        : [rlsOff.length && `Protection (RLS) coupée sur : ${rlsOff.join(', ')}`, h.anon_stats && 'statistiques lisibles sans connexion', !h.anon_track && 'le site ne peut pas envoyer ses mesures'].filter(Boolean).join(' · ') + ' : recolle supabase/schema.sql.' },
    { t: 'Administrateurs', s: h.admins ? 'ok' : 'ko', d: `${num(h.admins)} adresse${h.admins > 1 ? 's' : ''} dans la table admins, dont la tienne (${h.me}).` },
    { t: 'Comptes', s: 'ok', d: `${num(h.users)} compte${h.users > 1 ? 's' : ''} (+${num(h.users_week)} en 7 jours) · ${num(h.profiles)} progression${h.profiles > 1 ? 's' : ''} enregistrée${h.profiles > 1 ? 's' : ''}.` },
    { t: 'Mesure d’audience', s: fresh ? 'ok' : 'wait',
      d: h.last_event ? `${num(h.events_day)} événement${h.events_day > 1 ? 's' : ''} en 24 h · dernier ${ago(h.last_event)} · ${num(h.events)} au total depuis le ${day(h.first_event, { day: 'numeric', month: 'long' })}.${fresh ? '' : ' Rien depuis 2 jours : vérifie le site (tes propres visites ne comptent pas).'}`
        : 'Aucun événement reçu pour le moment (tes propres visites ne comptent pas : ouvre le site depuis un autre appareil pour tester).' },
  ];
}

// Accès à l'admin : clés d'accès (Face ID, empreinte) enregistrées pour ton compte, et méthode de la connexion en cours
function usePasskeys(ready) {
  const [st, setSt] = useState({ list: null, busy: false, msg: '' });
  const load = useCallback(() => { listPasskeys().then((list) => setSt((x) => ({ ...x, list })), (e) => setSt((x) => ({ ...x, list: [], msg: e.text }))); }, []);
  useEffect(() => { if (ready) load(); }, [ready, load]);
  const act = (fn, ok) => async () => {
    setSt((x) => ({ ...x, busy: true, msg: '' }));
    try { await fn(); setSt((x) => ({ ...x, busy: false, msg: ok })); load(); } catch (e) { setSt((x) => ({ ...x, busy: false, msg: e.text || e.message })); }
  };
  return { ...st, add: act(addPasskey, 'Clé d’accès ajoutée : déconnecte-toi puis reconnecte-toi avec Face ID ou ton empreinte pour tester.'), remove: (id) => act(() => removePasskey(id), 'Clé d’accès supprimée.')() };
}
function accessSteps(s, pk) {
  const n = pk.list?.length || 0;
  const via = viaPasskey(s.methods);
  return [
    { t: 'Connexion par Face ID ou empreinte', s: pk.list == null ? 'wait' : n ? 'ok' : 'todo',
      d: pk.list == null ? 'Vérification…' : n ? `${n} clé${n > 1 ? 's' : ''} d’accès enregistrée${n > 1 ? 's' : ''} pour ton compte. Ajoutes-en une sur chaque appareil (iPhone, Mac…) pour ne jamais être bloqué.`
        : passkeyReady() ? 'Aucune clé d’accès : ajoute celle de cet appareil, puis reconnecte-toi avec Face ID ou ton empreinte.' : 'Ce navigateur ne gère pas les clés d’accès.',
      children: (
        <>
          {n > 0 && (
            <ul className="st-keys">
              {pk.list.map((k) => (
                <li key={k.id}>
                  <b>{k.friendly_name || 'Clé d’accès'}</b>
                  <span className="st-muted">ajoutée le {day(k.created_at)}{k.last_used_at ? ` · utilisée ${ago(k.last_used_at)}` : ''}</span>
                  <button type="button" className="st-link" disabled={pk.busy || n < 2} title={n < 2 ? 'Garde au moins une clé' : undefined} onClick={() => pk.remove(k.id)}>Supprimer</button>
                </li>
              ))}
            </ul>
          )}
          {passkeyReady() && <button className="st-btn st-btn--primary st-step-btn" disabled={pk.busy} onClick={pk.add}>{pk.busy ? 'Patiente…' : 'Ajouter Face ID / empreinte de cet appareil'}</button>}
          {pk.msg && <p className="st-keys-msg">{pk.msg}</p>}
        </>
      ) },
    { t: 'Connexion en cours', s: via ? 'ok' : 'info',
      d: via ? 'Ouverte avec une clé d’accès (Face ID, empreinte ou code de l’appareil).'
        : `Ouverte avec Google${s.methods?.length ? ` (${s.methods.join(', ')})` : ''}. Une fois la connexion par Face ID testée, l’admin pourra être réservé aux seules clés d’accès.` },
  ];
}

function Steps({ steps, from = 1 }) {
  return (
    <div className="st-card st-steps">
      {steps.map((x, i) => (
        <div key={x.t} className="st-step">
          <span className={`st-dot st-dot--${x.s}`} />
          <div>
            <b>{from + i}. {x.t}</b>
            {x.d && <p>{x.d}{x.link && <> <a href={x.link} target="_blank" rel="noreferrer">Voir sur GitHub</a></>}</p>}
            {x.copy && <dl className="st-step-copy">{x.copy.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><Copy v={v} /></dd></div>)}</dl>}
            {x.children}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AppConfig() {
  const s = useAdminSession();
  const [b, setB] = useState(null);
  const [h, setH] = useState(null);
  const run = useCallback(() => {
    setB(null); browserChecks().then(setB);
    if (s.phase === 'ready') { setH(null); rpc('admin_health').then((v) => setH({ v }), (e) => setH({ e })); }
  }, [s.phase]);
  useEffect(run, [run]);

  const pk = usePasskeys(s.phase === 'ready');
  const access = s.phase === 'ready' ? accessSteps(s, pk) : [];
  const gh = readSettings();
  const site = b ? siteSteps(b) : [];
  const auth = b ? authSteps(b) : [];
  const studio = [{ t: 'Publication depuis l’admin', s: gh.token ? 'ok' : 'info', d: gh.token ? `Clé GitHub chargée dans cet onglet (${gh.repo}, branche ${gh.branch}).` : 'La clé GitHub se colle au moment de publier (Fiches › roue crantée) et reste le temps de l’onglet.' }];
  let base = [];
  if (s.phase === 'off') base = [];
  else if (s.phase !== 'ready') base = [{ t: 'Base de données', s: 'wait', d: 'Connexion…' }];
  else if (!h) base = [{ t: 'Base de données', s: 'wait', d: 'Vérification…' }];
  else if (h.e) base = [{ t: 'Base de données', s: 'ko', d: h.e.code === 'missing' ? 'La fonction de vérification n’existe pas encore : recolle tout supabase/schema.sql dans Supabase › SQL Editor, puis « Run ».' : h.e.code === 'not_admin' ? `${s.email} n’est pas dans la table admins.` : h.e.message }];
  else base = baseSteps(h.v);

  const all = [...site, ...auth, ...access, ...base, ...studio];
  const ko = all.filter((x) => x.s === 'ko').length; const wait = all.filter((x) => x.s === 'wait' || x.s === 'todo').length;
  const done = all.filter((x) => x.s === 'ok').length; const checked = all.filter((x) => x.s !== 'info').length;

  return (
    <div className="st-page">
      <div className="st-page-head">
        <div>
          <h1>Configuration</h1>
          <p>Ce qui doit fonctionner pour que guideme.bzh tourne, vérifié en direct{b ? ` (${ago(b.at)})` : ''}.</p>
        </div>
        <div className="st-page-actions">
          <Who email={s.email} />
          <button className="st-btn st-btn--ghost" onClick={run} disabled={!b}>{b ? 'Revérifier' : 'Vérification…'}</button>
        </div>
      </div>
      {b && (
        <div className={`st-card st-summary is-${ko ? 'ko' : wait ? 'wait' : 'ok'}`}>
          <span className={`st-dot st-dot--${ko ? 'ko' : wait ? 'wait' : 'ok'}`} />
          <b>{ko ? `${ko} point${ko > 1 ? 's' : ''} à corriger` : wait ? `Tout fonctionne · ${wait} point${wait > 1 ? 's' : ''} à surveiller` : 'Tout fonctionne et tout est à jour'}</b>
          <span className="st-muted">{done}/{checked} vérifications au vert</span>
        </div>
      )}
      <Section title="Site en ligne" count={b ? `${site.filter((x) => x.s === 'ok').length}/${site.length}` : null}>{b ? <Steps steps={site} /> : <div className="st-card st-steps st-loading">Vérification…</div>}</Section>
      <Section title="Comptes et connexion" count={b ? `${auth.filter((x) => x.s === 'ok').length}/${auth.length}` : null}>{b ? <Steps steps={auth} from={site.length + 1} /> : <div className="st-card st-steps st-loading">Vérification…</div>}</Section>
      {access.length > 0 && <Section title="Accès à l’admin"><Steps steps={access} from={site.length + auth.length + 1} /></Section>}
      {base.length > 0 && <Section title="Base de données" count={h?.v ? `${base.filter((x) => x.s === 'ok').length}/${base.length}` : null}><Steps steps={base} from={site.length + auth.length + access.length + 1} /></Section>}
      <Section title="Publication"><Steps steps={studio} from={site.length + auth.length + access.length + base.length + 1} /></Section>
      <p className="st-foot">Après une modification dans Supabase ou GitHub : attends la fin de la mise en ligne (2 à 3 min), puis « Revérifier ».</p>
    </div>
  );
}
