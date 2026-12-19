// Studio GuideMe.bzh (/admin) : back-office pour corriger les fiches, comparer les listes de spots
// et, plus tard, suivre l'audience. Pas de compte pour l'instant (un seul utilisateur).
import { saveLocalSrc, clearLocalSrc, withLocalSrc } from '../lib/localSrc.js';
import { orderGallery } from '../lib/gallery.js';
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PLACES, REGIONS, TAGS } from '../data/places.js';
import { GRANDS_PAYS } from '../data/meta.js';
import logoSvg from '../assets/logo-guideme.svg?raw';
import { readDrafts, writeDrafts, pick } from './drafts.js';
import { readSettings, writeSettings, testAccess, publish, deployStatus } from './github.js';
import { videoFromLink, hostOf } from '../lib/videoLink.js';
import { rightsOf, RIGHTS } from '../lib/photoRights.js';
import SpotsCompare from './SpotsCompare.jsx';
import { NO_TRACK_KEY } from '../lib/trackKey.js';
import { useAdminSession, rpc, signIn, signOut, signInPasskey, passkeyReady } from './adminAuth.js';

import { enrichment } from './enrichment.js';
import { ficheScore, scoreLabel, scoreLevel } from './ficheScore.js';
import { REGION_ORDER } from './data/ficheStatus.js';
import { Reserve, ideasOf, pendingCount } from './Reserve.jsx';
import { Pending, pendingInfos } from './Pending.jsx';
import { sectionImages, imagePool } from '../lib/sectionImages.js';
// image affichée : l'image locale tant que le fichier publié n'est pas encore en ligne
const shownSrc = (src) => withLocalSrc({ hero: { src } }).hero.src;

// Onglets App : chargés à la demande (ils embarquent le client Supabase)
const AppStats = lazy(() => import('./AppStats.jsx'));
const AppAccounts = lazy(() => import('./AppAccounts.jsx'));
const AppLeaderboard = lazy(() => import('./AppLeaderboard.jsx'));
const AppConfig = lazy(() => import('./AppConfig.jsx'));
const Benchmark = lazy(() => import('./Benchmark.jsx'));
// Enrichissement : chargé à la demande (il embarque les infos extraites des documents)
const Enrichissement = lazy(() => import('./Enrichissement.jsx'));

const BASE = import.meta.env.BASE_URL;
const LOGO = logoSvg.replace(/<svg width="296" height="56"/, '<svg width="124" height="24"');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Deux familles : le contenu des fiches, et l'application elle-même (icônes au trait, 24 × 24)
const NAV = [
  { title: 'Contenu', items: [
    ['fiches', 'Fiches', 'M4 5h16M4 12h16M4 19h10'],
    ['enrich', 'Enrichissement', 'M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4zM5 17a3 3 0 013-3h11'],
    ['spots', 'Liste des spots', 'M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z'],
    ['stats', 'Statistiques', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
  ] },
  { title: 'App', items: [
    ['app-stats', 'Statistiques', 'M3 17l6-6 4 4 8-8M15 7h6v6'],
    ['app-leaderboard', 'Classement', 'M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0V4zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3'],
    ['app-accounts', 'Comptes et e-mails', 'M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 10a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 19v-1a4 4 0 00-3-3.9M16 3.1a3.5 3.5 0 010 6.8'],
    ['app-config', 'Configuration', 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z'],
  ] },
  { title: 'Veille', items: [
    ['benchmark', 'Benchmark', 'M3 3v18h18M7 15l4-4 3 3 6-6M20 8V4h-4'],
  ] },
];
const Ico = ({ d, size = 18 }) => <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

// Tout l'admin est derrière la connexion : compte présent dans la table admins de Supabase, vérifié par la base
// (is_admin). Sans Supabase (aperçu local), l'admin s'ouvre directement.
export default function Admin() {
  const s = useAdminSession();
  const [ok, setOk] = useState(null);
  useEffect(() => {
    if (s.phase !== 'ready') { setOk(null); return; }
    rpc('is_admin').then((v) => setOk(v ? 'yes' : 'not_admin'), (e) => setOk(e.code === 'not_admin' ? 'not_admin' : 'error'));
  }, [s.phase, s.email]);
  if (s.phase === 'off' || ok === 'yes') return <Studio />;
  return <Login phase={s.phase === 'ready' && ok ? ok : s.phase === 'signin' ? 'signin' : 'checking'} email={s.email} />;
}

function Login({ phase, email }) {
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const face = async () => {
    setBusy(true); setMsg('');
    try { await signInPasskey(); } catch (e) { setMsg(e.text || e.message); }
    setBusy(false);
  };
  const tab = location.hash.slice(1) || 'fiches';
  return (
    <div className="st st-login">
      <div className="st-card st-login-box">
        <span className="st-logo"><span dangerouslySetInnerHTML={{ __html: LOGO }} /><span className="st-logo-tag">Admin</span></span>
        {phase === 'checking' && <p className="st-muted">Connexion…</p>}
        {phase === 'signin' && (
          <>
            <h1>Connexion à l’admin</h1>
            <p className="st-muted">Réservé à l’administrateur de GuideMe.bzh.</p>
            {passkeyReady() && <button className="st-btn st-btn--primary" disabled={busy} onClick={face}>{busy ? 'Patiente…' : 'Se connecter avec Face ID ou empreinte'}</button>}
            <button className="st-btn st-btn--ghost" onClick={() => signIn(tab)}>Continuer avec Google</button>
            {msg && <p className="st-login-msg">{msg}</p>}
            <small className="st-muted">Première fois ou nouvel appareil : connecte-toi avec Google, puis ajoute Face ID ou ton empreinte dans Configuration › Accès à l’admin.</small>
          </>
        )}
        {(phase === 'not_admin' || phase === 'error') && (
          <>
            <h1>{phase === 'not_admin' ? 'Accès refusé' : 'Vérification impossible'}</h1>
            <p className="st-muted">{phase === 'not_admin' ? `${email} n’est pas administrateur de GuideMe.bzh.` : 'La base de données ne répond pas : réessaie dans un instant.'}</p>
            <button className="st-btn st-btn--ghost" onClick={signOut}>{phase === 'not_admin' ? 'Changer de compte' : 'Se déconnecter'}</button>
          </>
        )}
      </div>
    </div>
  );
}

function Studio() {
  // Onglet : d'après l'adresse (#…) ; au retour de la connexion Google, celui mémorisé avant de partir
  const [tab, setTab] = useState(() => {
    let saved = null; try { saved = localStorage.getItem('guideme:studio-tab'); localStorage.removeItem('guideme:studio-tab'); } catch { /* ignore */ }
    return saved || location.hash.slice(1) || 'fiches';
  });
  useEffect(() => { history.replaceState(null, '', `${location.pathname}${location.search}#${tab}`); }, [tab]);
  // Le navigateur de l'administrateur n'est pas compté dans les statistiques du site
  useEffect(() => { try { localStorage.setItem(NO_TRACK_KEY, '1'); } catch { /* ignore */ } }, []);
  const page = <div className="st-page" />;
  // Depuis l'Enrichissement : ouvrir une fiche dans l'onglet Fiches
  const openFiche = useCallback((pid) => { history.replaceState(null, '', `${location.pathname}?fiche=${pid}#fiches`); setTab('fiches'); }, []);
  return (
    <div className="st">
      <aside className="st-nav">
        <a className="st-logo" href={BASE} title="Voir le site">
          <span dangerouslySetInnerHTML={{ __html: LOGO }} />
          <span className="st-logo-tag">Admin</span>
        </a>
        {NAV.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <span className="st-nav-group">{group.title}</span>
            {group.items.map(([id, label, d]) => (
              <button key={id} className={tab === id ? 'is-on' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)}>
                <Ico d={d} />{label}
              </button>
            ))}
          </nav>
        ))}
        <div className="st-nav-foot">
          <a href={BASE} target="_blank" rel="noreferrer"><Ico d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" size={16} />Voir le site</a>
          <button onClick={() => location.reload()}><Ico d="M4 12a8 8 0 0113.7-5.7L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 01-13.7 5.7L4 15.4M4 20v-4.6h4.6" size={16} />Actualiser</button>
          <small>Accès admin seul · page non référencée</small>
        </div>
      </aside>
      <main className="st-main">
        {tab === 'fiches' && <Fiches />}
        {tab === 'enrich' && <Suspense fallback={page}><Enrichissement openFiche={openFiche} /></Suspense>}
        {tab === 'spots' && <SpotsCompare />}
        {tab === 'stats' && <Stats />}
        {tab === 'app-stats' && <Suspense fallback={page}><AppStats /></Suspense>}
        {tab === 'app-accounts' && <Suspense fallback={page}><AppAccounts /></Suspense>}
        {tab === 'app-leaderboard' && <Suspense fallback={page}><AppLeaderboard /></Suspense>}
        {tab === 'app-config' && <Suspense fallback={page}><AppConfig /></Suspense>}
        {tab === 'benchmark' && <Suspense fallback={page}><Benchmark /></Suspense>}
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ Fiches */
// Brouillons déjà en ligne (publiés puis déployés) : retirés au chargement
function pruneDrafts() {
  const d = readDrafts();
  let changed = false;
  for (const [pid, fields] of Object.entries(d)) {
    const p = PLACES.find((x) => x.id === pid);
    if (!p) continue;
    const orig = pick(p);
    const rest = Object.fromEntries(Object.entries(fields).filter(([k, v]) => !same(v, orig[k])));
    if (Object.keys(rest).length !== Object.keys(fields).length) { changed = true; if (Object.keys(rest).length) d[pid] = rest; else delete d[pid]; }
  }
  if (changed) writeDrafts(d);
  return d;
}
const PENDING_KEY = 'guideme:studio:pending';
const readPending = () => { try { return JSON.parse(localStorage.getItem(PENDING_KEY) || 'null'); } catch { return null; } };

function Fiches() {
  const [drafts, setDrafts] = useState(pruneDrafts);
  const [gh, setGh] = useState(readSettings);
  const [showGh, setShowGh] = useState(false);
  const [pub, setPub] = useState(() => { const p = readPending(); return p ? { phase: 'done', ...p } : { phase: 'idle' }; });
  const toPublish = Object.keys(drafts).filter((pid) => !(pub.ids || []).includes(pid) || pub.phase !== 'done' || !same(drafts[pid], pub.snap?.[pid]));
  const doPublish = async (list = drafts) => {
    if (!gh.token) { setShowGh(true); return; }
    const drafts = list;
    const ids = Object.keys(drafts);
    const names = ids.map((pid) => PLACES.find((p) => p.id === pid)?.shortTitle || pid);
    if (!confirm(`Publier sur le site les modifications de ${names.length > 1 ? `${names.length} fiches` : 'la fiche'} : ${names.join(', ')} ?\n\nLe site sera à jour dans 2 à 3 minutes.`)) return;
    setPub({ phase: 'publishing' });
    try {
      const r = await publish(gh, drafts, names, BASE);
      saveLocalSrc(r.localSrc || {});
      setDrafts(r.drafts); writeDrafts(r.drafts);
      const p = { sha: r.sha, url: r.url, ids, snap: r.drafts, at: Date.now() };
      try { localStorage.setItem(PENDING_KEY, JSON.stringify(p)); } catch { /* ignore */ }
      setPub({ phase: 'done', ...p });
    } catch (e) {
      setPub({ phase: 'error', msg: e.message });
    }
  };
  // suivi de la mise en ligne (si la clé peut lire les « Actions »)
  useEffect(() => {
    if (pub.phase !== 'done' || !pub.sha || pub.deploy?.state === 'success' || pub.deploy?.state === 'failure') return undefined;
    let alive = true;
    const tick = async () => { const st = await deployStatus(gh, pub.sha); if (st?.state === 'success') clearLocalSrc(); if (alive && st) setPub((x) => ({ ...x, deploy: st })); };
    tick();
    const t = setInterval(tick, 15000);
    return () => { alive = false; clearInterval(t); };
  }, [pub.phase, pub.sha, pub.deploy?.state]); // eslint-disable-line react-hooks/exhaustive-deps
  const [id, setId] = useState(() => new URLSearchParams(location.search).get('fiche') || REGIONS.find((r) => r.id === 'cap-sizun').ids[0]);
  const place = PLACES.find((p) => p.id === id);
  const original = useMemo(() => pick(place), [place]);
  const value = drafts[id] ? { ...original, ...drafts[id] } : original;
  const dirty = (pid) => !!drafts[pid];

  const update = (next) => {
    const d = { ...drafts };
    const diff = Object.fromEntries(Object.entries(next).filter(([k, v]) => !same(v, original[k])));
    if (Object.keys(diff).length) d[id] = diff; else delete d[id];
    setDrafts(d); writeDrafts(d);
    return d;
  };
  // « Publier » d'un contenu en attente : l'ajoute à la fiche puis publie aussitôt
  const publishNow = (next) => doPublish(update(next));
  const set = (k, v) => update({ ...value, [k]: v });
  // Réserve : idées en attente, par fiche (brouillons compris)
  const ideasPending = useMemo(() => Object.fromEntries(PLACES.map((p) => {
    const o = pick(p);
    const v = drafts[p.id] ? { ...o, ...drafts[p.id] } : o;
    return [p.id, pendingCount(p.id, v, o) + pendingInfos(p.id, { ...p, ...v }).length];
  }).filter(([, n]) => n > 0)), [drafts]);
  const ideasTotal = Object.values(ideasPending).reduce((a, b) => a + b, 0);
  const reset = () => { if (confirm('Annuler toutes les modifications de cette fiche ?')) { const d = { ...drafts }; delete d[id]; setDrafts(d); writeDrafts(d); } };

  // Aperçu : la vraie page du site, avec les brouillons appliqués
  const frame = useRef(null);
  useEffect(() => {
    const t = setTimeout(() => { try { frame.current?.contentWindow?.location.reload(); } catch { /* ignore */ } }, 700);
    return () => clearTimeout(t);
  }, [drafts[id]]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="st-fiches">
      <div className="st-list">
        <h2>Fiches</h2>
        {ideasTotal > 0 && <p className="st-list-hint"><b>{ideasTotal}</b> infos supplémentaires réunies, pas encore sur les fiches</p>}
        <div className="st-cols"><span title="Note de qualité sur 10 : avancement du travail et qualité du contenu (détail au survol)">Note</span><span title="Fiche enrichie">Enr.</span><span title="Fiche équilibrée">Équil.</span><span title="Photos validées">Photos</span><span title="Infos supplémentaires réunies, pas affichées sur la fiche">Infos sup.</span></div>
        {ORDERED_REGIONS.map((r) => (
          <section key={r.id}>
            <h3>{r.label}</h3>
            {r.ids.map((pid) => {
              const p = PLACES.find((x) => x.id === pid);
              const n = ideasPending[pid] || 0;
              const v = drafts[pid] ? { ...p, ...drafts[pid] } : p;
              const sc = ficheScore(v);
              const q = sc.total;
              return (
                <button key={pid} className={`st-item ${pid === id ? 'is-on' : ''}`} onClick={() => setId(pid)} title={p.shortTitle}>
                  <span className="st-item-name">{p.shortTitle}{dirty(pid) && <i className="st-dot" title="Modifications non publiées" />}</span>
                  <span className={`st-tag st-tag--${scoreLevel(q)}`} title={sc.parts.map((x) => `${x.label} : ${scoreLabel(x.pts)}/${scoreLabel(x.max)}`).join('\n')}>{scoreLabel(q)}</span>
                  <StatusMark on={sc.status.enriched} label="Enrichie" />
                  <StatusMark on={sc.status.balanced} label="Équilibrée" />
                  <StatusMark on={sc.status.photosOk} label="Photos validées" />
                  <span className="st-item-sup" title={`${n} info${n > 1 ? 's' : ''} supplémentaire${n > 1 ? 's' : ''} réunie${n > 1 ? 's' : ''}, pas affichée${n > 1 ? 's' : ''} sur la fiche`}>{n > 0 ? n : ''}</span>
                </button>
              );
            })}
          </section>
        ))}
      </div>

      <div className="st-editor">
        <header className="st-bar">
          <div>
            <h1>{value.shortTitle}<QualityBadge place={{ ...place, ...value }} /><ScoreBadge place={{ ...place, ...value }} /></h1>
            <p>{dirty(id) && pub.phase === 'done' && (pub.ids || []).includes(id) && same(drafts[id], pub.snap?.[id])
              ? <span className="st-pill st-pill--ok">Publié · en ligne dans quelques minutes</span>
              : dirty(id) ? <span className="st-pill st-pill--draft">Brouillon enregistré dans ce navigateur</span> : <span className="st-pill">À jour avec le site</span>}</p>
          </div>
          <div className="st-actions">
            {dirty(id) && <button className="st-btn st-btn--ghost" onClick={reset}>Annuler les modifications</button>}
            {Object.keys(drafts).length > 0 && <button className="st-btn st-btn--ghost" onClick={() => exportDrafts(drafts)} title="Télécharge un fichier à envoyer pour publier tes modifications">Exporter mes modifications</button>}
            <a className="st-btn st-btn--ghost" href={`${BASE}lieu/${id}/`} target="_blank" rel="noreferrer">Voir en ligne</a>
            <button className="st-btn st-btn--ghost st-btn--icon" onClick={() => setShowGh(true)} title="Réglages de publication (clé GitHub)" aria-label="Réglages de publication">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" /></svg>
            </button>
            {/* retour sur le bouton : publication en cours, puis publié (mise en ligne en attente), puis en ligne */}
            {(() => {
              const sent = pub.phase === 'done' && !toPublish.length;
              const st = pub.phase === 'publishing' ? 'busy' : sent ? (pub.deploy?.state === 'success' ? 'live' : pub.deploy?.state === 'failure' ? 'fail' : 'wait') : null;
              return (
                <button className={`st-btn st-btn--primary ${st ? `st-btn--pub-${st}` : ''}`} disabled={!toPublish.length || pub.phase === 'publishing'} onClick={() => doPublish()}
                  title={toPublish.length ? `Publie d'un coup toutes les fiches modifiées : ${toPublish.map((pid) => PLACES.find((p) => p.id === pid)?.shortTitle || pid).join(', ')}` : 'Aucune modification à publier'}>
                  {st === 'busy' ? 'Publication…' : st === 'wait' ? '✓ Publié · en attente de mise en ligne' : st === 'live' ? '✓ En ligne' : st === 'fail' ? 'Mise en ligne échouée'
                    : toPublish.length ? `Publier ${toPublish.length} fiche${toPublish.length > 1 ? 's' : ''}` : 'Publier'}
                </button>
              );
            })()}
          </div>
        </header>
        {pub.phase === 'error' && <div className="st-banner st-banner--err"><b>La publication n'a pas abouti :</b> {pub.msg}. Tes modifications sont toujours là. <button className="st-link" onClick={() => setShowGh(true)}>Vérifier la clé</button></div>}
        {pub.phase === 'done' && (
          <div className={`st-banner ${pub.deploy?.state === 'failure' ? 'st-banner--err' : 'st-banner--ok'}`}>
            {pub.deploy?.state === 'success' ? <><b>En ligne.</b> Recharge le studio pour repartir de la version du site.</>
              : pub.deploy?.state === 'failure' ? <><b>Publié, mais la mise en ligne a échoué.</b> Préviens-moi, je regarde.</>
                : <><b>Publié.</b> Le site se met à jour, compte 2 à 3 minutes{pub.deploy ? ' (en cours…)' : ''}.</>}
            {' '}<a href={pub.deploy?.url || pub.url} target="_blank" rel="noreferrer">Voir sur GitHub</a>
            <button className="st-link" onClick={() => { try { localStorage.removeItem(PENDING_KEY); } catch { /* ignore */ } setPub({ phase: 'idle' }); }}>Fermer</button>
          </div>
        )}
        {showGh && <GithubSettings value={gh} onClose={() => setShowGh(false)} onSave={(v) => { setGh(v); writeSettings(v); }} />}

        <div className="st-form">
          <Group title="Identité" changed={['title', 'shortTitle', 'commune', 'tags'].some((k) => !same(value[k], original[k]))}>
            <Text label="Titre de la fiche" value={value.title} onChange={(v) => set('title', v)} />
            <div className="st-row">
              <Text label="Titre court (cartes, carte)" value={value.shortTitle} onChange={(v) => set('shortTitle', v)} />
              <Text label="Commune" value={value.commune} onChange={(v) => set('commune', v)} />
            </div>
            <label className="st-field"><span>Catégories</span>
              <div className="st-chips">
                {TAGS.map((t) => {
                  const on = value.tags?.includes(t.id);
                  return <button key={t.id} type="button" className={on ? 'is-on' : ''} onClick={() => set('tags', on ? value.tags.filter((x) => x !== t.id) : [...(value.tags || []), t.id])}>{t.label}</button>;
                })}
              </div>
            </label>
          </Group>

          <Group title="Accroche" changed={!same(value.teaser, original.teaser)}>
            <Teaser value={value.teaser} onChange={(v) => set('teaser', v)} />
          </Group>

          <Group title="Photos" hint="Toutes les images de la fiche, dans l'ordre de la galerie. Glisse-les pour les réordonner, n'importe laquelle peut passer en couverture : les 3 premières forment la couverture. Pastille : vert libre de droits, orange à vérifier, rouge sous droits." changed={['hero', 'photos', 'archives', 'galleryOrder', 'photosOk'].some((k) => !same(value[k], original[k]))}>
            <Photos value={value} onChange={(hero, photos, archives, galleryOrder) => update({ ...value, hero, photos, archives, galleryOrder, coverOrdered: true })} />
            <label className="st-ph-ai">
              <input type="checkbox" checked={!!value.photosOk} onChange={(e) => set('photosOk', e.target.checked || undefined)} />
              <span>Photos validées <small>toutes libres de droits, couverture soignée</small></span>
            </label>
          </Group>

          {(ideasOf(id).length > 0 || ideasPending[id] > 0) && (
            <Group title="En attente de publication" hint={ideasPending[id] ? `${ideasPending[id]} contenu${ideasPending[id] > 1 ? 's' : ''} pas encore sur la fiche : choisis où le ranger, puis publie-le ou écarte-le` : 'Tout est trié'}>
              <Reserve pid={id} value={value} original={original} onChange={update} />
              <Pending pid={id} value={{ ...place, ...value }} onChange={(next) => update(pick(next))} onPublish={(next) => publishNow(pick(next))} />
            </Group>
          )}
          <Enrichment place={{ ...place, ...value }} />


          <Group title="Vidéos" hint="Colle le lien d'une vidéo YouTube, Vimeo, Facebook ou Dailymotion : elle s'affiche en fin de fiche, avec le lecteur officiel." changed={!same(value.videos, original.videos)}>
            <Videos items={value.videos || []} onChange={(v) => set('videos', v)} />
          </Group>

          <Group title="Chiffres clés" hint="Les 3 premiers s'affichent en compteurs." changed={!same(value.facts, original.facts)}>
            <List items={value.facts} onChange={(v) => set('facts', v)} empty={{ value: '', label: '' }}
              fields={[{ k: 'value', label: 'Chiffre', w: 140 }, { k: 'label', label: 'Libellé' }, { k: 'info', label: 'Bulle d\'info (facultatif)' }]} />
          </Group>

          <Group title="Le saviez-vous ?" changed={!same(value.funFact, original.funFact)}>
            <Text label="Titre" value={value.funFact?.title} onChange={(v) => set('funFact', { ...value.funFact, title: v })} />
            <Text label="Texte" area value={value.funFact?.text} onChange={(v) => set('funFact', { ...value.funFact, text: v })} />
          </Group>

          {value.records && (
            <Group title="Médailles" changed={!same(value.records, original.records)}>
              <List items={value.records} onChange={(v) => set('records', v)} empty={{ medal: 'bronze', scope: '', title: '', text: '' }}
                fields={[{ k: 'medal', label: 'Médaille', w: 120, options: ['or', 'argent', 'bronze'] }, { k: 'scope', label: 'Portée', w: 160 }, { k: 'title', label: 'Titre' }, { k: 'text', label: 'Texte court', area: true }, { k: 'more', label: 'En savoir plus (facultatif)', area: true }]} />
            </Group>
          )}

          {value.sections?.map((s, si) => (
            <Group key={s.id} title={s.title} hint={s.anecdotes ? 'Anecdotes' : 'Partie du récit'} changed={!same(s, original.sections?.[si])}>
              {s.paragraphs && si > 0 && (
                <SectionPhoto place={{ ...place, ...value }} section={s}
                  onChange={(img) => set('sections', value.sections.map((x, i) => {
                    if (i !== si) return x;
                    const { image, ...rest } = x; // eslint-disable-line no-unused-vars
                    return img === undefined ? rest : { ...rest, image: img };
                  }))} />
              )}
              <Text label="Titre de la partie" value={s.title} onChange={(v) => set('sections', value.sections.map((x, i) => (i === si ? { ...x, title: v } : x)))} />
              {s.paragraphs && (
                <div className="st-paras">
                  {s.paragraphs.map((p, pi) => (
                    <div key={pi} className="st-para">
                      <Text label={`Paragraphe ${pi + 1}`} area value={p} onChange={(v) => set('sections', value.sections.map((x, i) => (i === si ? { ...x, paragraphs: x.paragraphs.map((y, j) => (j === pi ? v : y)) } : x)))} />
                      <button className="st-x" title="Supprimer ce paragraphe" onClick={() => set('sections', value.sections.map((x, i) => (i === si ? { ...x, paragraphs: x.paragraphs.filter((_, j) => j !== pi) } : x)))}>×</button>
                    </div>
                  ))}
                  <button className="st-add" onClick={() => set('sections', value.sections.map((x, i) => (i === si ? { ...x, paragraphs: [...x.paragraphs, ''] } : x)))}>+ Ajouter un paragraphe</button>
                </div>
              )}
              {s.anecdotes && (
                <List items={s.anecdotes} onChange={(v) => set('sections', value.sections.map((x, i) => (i === si ? { ...x, anecdotes: v } : x)))} empty={{ title: '', text: '' }}
                  fields={[{ k: 'title', label: 'Titre' }, { k: 'note', label: 'Note /10', w: 90, options: NOTE_OPTS, num: true }, { k: 'une', label: 'À la une', w: 90, options: [['', 'non'], ['true', 'oui']], bool: true }, { k: 'text', label: 'Texte', area: true }]} />
              )}
            </Group>
          ))}

          {value.practical && (
            <Group title="Infos pratiques" changed={!same(value.practical, original.practical)}>
              <List items={value.practical} onChange={(v) => set('practical', v)} empty={{ icon: 'hike', title: '', text: '' }}
                fields={[{ k: 'title', label: 'Titre', w: 200 }, { k: 'text', label: 'Texte', area: true }]} />
            </Group>
          )}

          <Group title="Sources" hint="Obligatoires : chaque fait doit être sourcé." changed={!same(value.sources, original.sources)}>
            <List items={value.sources || []} onChange={(v) => set('sources', v)} empty={{ label: '', url: '' }}
              fields={[{ k: 'label', label: 'Source' }, { k: 'url', label: 'Lien' }]} />
          </Group>
        </div>
      </div>

      <div className="st-preview">
        <div className="st-phone">
          <iframe ref={frame} title="Aperçu de la fiche" src={`${BASE}lieu/${id}/?preview=1`} key={id} />
        </div>
        <p>Aperçu en direct, avec tes modifications</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Photos */
// Photos de la fiche : la première est la photo principale, les 3 premières forment la couverture.
// Glisser-déposer pour réordonner ; ajout par lien (Wikimedia Commons…) ou par fichier (redimensionné).
function Photos({ value, onChange }) {
  const list = orderGallery([
    ...(value.hero?.src ? [{ src: value.hero.src, caption: value.hero.alt, credit: value.hero.credit, page: value.hero.page, ...(value.hero.rights ? { rights: value.hero.rights } : {}), ...(value.hero.ai ? { ai: true } : {}) }] : []),
    ...(value.photos || []),
    ...(value.archives || []).map((a) => ({ ...a, arch: true })),
  ], value.galleryOrder);
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(null);
  const [sel, setSel] = useState(null);
  const [url, setUrl] = useState('');
  // Ordre libre : n'importe quelle image (ancienne comprise) peut passer en couverture. L'ordre est gardé
  // à part (galleryOrder) ; les images anciennes restent dans « archives » (onglet Archives, frise), et la
  // photo principale des cartes et aperçus reste la 1re photo actuelle.
  const commit = (l) => {
    const [h, ...rest] = l.filter((x) => !x.arch);
    const archives = l.filter((x) => x.arch).map(({ arch: _arch, ...a }) => a);
    onChange(h ? { src: h.src, alt: h.caption || '', credit: h.credit || '', ...(h.page ? { page: h.page } : {}), ...(h.rights ? { rights: h.rights } : {}), ...(h.ai ? { ai: true } : {}) } : value.hero, rest, archives, l.map((x) => x.src));
  };
  const move = (from, to) => { if (from === to || from == null) return; const l = [...list]; const [x] = l.splice(from, 1); l.splice(to, 0, x); commit(l); setSel(null); };
  const addFile = (file) => {
    if (!file || !/^image\//.test(file.type)) return;
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      commit([...list, { src: c.toDataURL('image/webp', 0.82), caption: file.name.replace(/\.[^.]+$/, ''), credit: 'Photo fournie par GuideMe.bzh', local: true }]);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  };
  const cur = sel != null ? list[sel] : null;
  const edit = (k, v) => commit(list.map((x, i) => (i === sel ? { ...x, [k]: v } : x)));
  const role = (i) => (i === 0 ? 'Principale' : i < 3 ? 'Couverture' : list[i].arch ? `Ancienne${list[i].year ? ` · ${list[i].year}` : ''}` : null);
  return (
    <div className="st-photos">
      <div className="st-ph-grid" onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); }}
        onDrop={(e) => { if (e.dataTransfer.files?.length) { e.preventDefault(); [...e.dataTransfer.files].forEach(addFile); } }}>
        {list.map((ph, i) => (
          <figure key={ph.src + i} draggable title={ph.caption || ''} className={`st-ph ${i < 3 ? 'is-cover' : ''} ${over === i ? 'is-over' : ''} ${sel === i ? 'is-sel' : ''} ${drag === i ? 'is-drag' : ''}`}
            onDragStart={(e) => { setDrag(i); e.dataTransfer.effectAllowed = 'move'; }}
            onDragOver={(e) => { e.preventDefault(); setOver(i); }}
            onDragLeave={() => setOver((o) => (o === i ? null : o))}
            onDrop={(e) => { e.preventDefault(); if (drag != null) move(drag, i); setDrag(null); setOver(null); }}
            onDragEnd={() => { setDrag(null); setOver(null); }}
            onClick={() => setSel(i === sel ? null : i)}>
            <img src={shownSrc(ph.src)} alt="" loading="lazy" />
            <span className="st-ph-n">{i + 1}</span>
            {(() => { const r = rightsOf(ph); return <span className={`st-ph-rights is-${r.level}`} title={`${RIGHTS[r.level].label} · ${r.note}`} aria-label={RIGHTS[r.level].label} />; })()}
            {role(i) && <span className="st-ph-role">{role(i)}</span>}
            {ph.local && <span className="st-ph-local" title="Fichier ajouté depuis ton ordinateur : à exporter pour publication">local</span>}
            <button className="st-ph-x" title="Retirer cette photo" onClick={(e) => { e.stopPropagation(); if (confirm('Retirer cette photo de la fiche ?')) { commit(list.filter((_, j) => j !== i)); setSel(null); } }}>×</button>
          </figure>
        ))}
        <label className="st-ph-add">
          <input type="file" accept="image/*" multiple hidden onChange={(e) => [...e.target.files].forEach(addFile)} />
          <b>+</b><span>Ajouter un fichier<br /><small>ou glisse-le ici</small></span>
        </label>
      </div>
      <div className="st-row st-ph-url">
        <Text label="Ajouter par lien (Wikimedia Commons, photo en ligne)" value={url} onChange={setUrl} />
        <button className="st-btn st-btn--ghost" disabled={!/^https?:\/\//.test(url)} onClick={() => { commit([...list, { src: url.trim(), caption: '', credit: '' }]); setUrl(''); }}>Ajouter</button>
      </div>
      {cur && (
        <div className="st-ph-edit">
          <b>Photo {sel + 1}</b>
          <Text label="Légende" value={cur.caption} onChange={(v) => edit('caption', v)} />
          <div className="st-row">
            <label className="st-ph-ai">
              <input type="checkbox" checked={!!cur.arch} onChange={(e) => { commit(list.map((x, i) => (i === sel ? { ...x, arch: e.target.checked || undefined } : x))); setSel(null); }} />
              <span>Image ancienne <small>affichée aussi dans l'onglet Archives, avec sa date</small></span>
            </label>
            {cur.arch && <Text label="Date (ex. : vers 1900)" value={cur.year} onChange={(v) => edit('year', v)} />}
          </div>
          <div className="st-row">
            <Text label="Crédit : auteur, licence" value={cur.credit} onChange={(v) => edit('credit', v)} />
            <Text label="Page source (facultatif)" value={cur.page} onChange={(v) => edit('page', v)} />
          </div>
          {(() => { const r = rightsOf(cur); return (
            <div className="st-ph-rights-row">
              <span className={`st-ph-rights is-${r.level}`} /> <b>{RIGHTS[r.level].label}</b> <small>{r.note}</small>
              <label className="st-field st-ph-rights-sel"><span>Droits</span>
                <select value={cur.rights || ''} onChange={(e) => edit('rights', e.target.value || undefined)}>
                  <option value="">Automatique</option>
                  <option value="libre">Libre de droits (vert)</option>
                  <option value="inconnu">À vérifier (orange)</option>
                  <option value="protege">Sous droits (rouge)</option>
                </select>
              </label>
            </div>
          ); })()}
          <label className="st-ph-ai">
            <input type="checkbox" checked={!!cur.ai} onChange={(e) => edit('ai', e.target.checked || undefined)} />
            <span>Image générée ou retouchée par IA <small>affiche « Image générée par IA » à côté du crédit</small></span>
          </label>
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- Vidéos */
// Ajout par lien (converti en lecteur officiel intégrable), titre, légende, auteur et date pour chaque vidéo
function Videos({ items, onChange }) {
  const [url, setUrl] = useState('');
  const found = videoFromLink(url);
  const edit = (i, k, v) => onChange(items.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const move = (i, d) => { const a = [...items]; const [x] = a.splice(i, 1); a.splice(i + d, 0, x); onChange(a); };
  return (
    <div className="st-videos">
      {items.map((v, i) => (
        <div key={(v.embed || v.title) + i} className="st-video">
          <div className="st-video-th">
            {v.poster ? <img src={v.poster} alt="" loading="lazy" /> : <span>{v.embed ? hostOf(v.embed) : 'Fichier vidéo'}</span>}
          </div>
          <div className="st-video-body">
            <div className="st-row">
              <Text label="Titre" value={v.title} onChange={(x) => edit(i, 'title', x)} />
              <Text label="Lien de la page (bouton « Voir sur … »)" value={v.page} onChange={(x) => edit(i, 'page', x)} />
            </div>
            <Text label="Légende : ce qu'on y voit, le contexte" value={v.caption} area onChange={(x) => edit(i, 'caption', x)} />
            <Text label="Auteur, chaîne ou source, date (ex. : France 3 Bretagne, 2019)" value={v.credit} onChange={(x) => edit(i, 'credit', x)} />
          </div>
          <div className="st-li-tools">
            <button disabled={i === 0} onClick={() => move(i, -1)} title="Monter">↑</button>
            <button disabled={i === items.length - 1} onClick={() => move(i, 1)} title="Descendre">↓</button>
            <button onClick={() => { if (confirm('Retirer cette vidéo de la fiche ?')) onChange(items.filter((_, j) => j !== i)); }} title="Retirer">×</button>
          </div>
        </div>
      ))}
      <div className="st-row st-ph-url">
        <Text label="Ajouter une vidéo : colle son lien (YouTube, Vimeo, Facebook, Dailymotion)" value={url} onChange={setUrl} />
        <button className="st-btn st-btn--ghost" disabled={!found}
          onClick={() => { const { host: _host, ...v } = found; onChange([...items, { title: '', caption: '', credit: '', ...v }]); setUrl(''); }}>
          Ajouter
        </button>
      </div>
      {url && !found && <p className="st-hint-err">Lien non reconnu : colle l'adresse de la vidéo telle qu'elle apparaît dans ton navigateur.</p>}
      {found && <p className="st-hint-ok">Vidéo {found.host} reconnue{found.vertical ? ' (format vertical)' : ''} : pense à lui donner un titre et une légende.</p>}
    </div>
  );
}

/* ------------------------------------------------- Photo d'une partie du récit */
function SectionPhoto({ place, section, onChange }) {
  const cur = useMemo(() => sectionImages(place)[section.id], [place, section]);
  const pool = imagePool(place);
  const mode = section.image === false ? 'none' : section.image === undefined ? 'auto' : 'fixe';
  return (
    <div className="st-secph">
      <div className="st-secph-cur">
        {cur && mode !== 'none' ? <img src={cur.src} alt="" /> : <span>Pas de photo</span>}
      </div>
      <div className="st-secph-body">
        <b>Photo de cette partie</b>
        <small>{mode === 'auto' ? 'Choisie automatiquement d\'après les légendes' : mode === 'none' ? 'Aucune photo' : 'Choisie à la main'}</small>
        <div className="st-secph-pool">
          <button className={mode === 'auto' ? 'is-on' : ''} onClick={() => onChange(undefined)} title="Choix automatique">Auto</button>
          <button className={mode === 'none' ? 'is-on' : ''} onClick={() => onChange(false)} title="Aucune photo">Aucune</button>
          {pool.map((ph) => (
            <button key={ph.src} className={`st-secph-th ${mode === 'fixe' && cur?.src === ph.src ? 'is-on' : ''}`} onClick={() => onChange(ph.src)} title={ph.caption}>
              <img src={shownSrc(ph.src)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Note de qualité sur 10 (barème dans ficheScore.js), détail au survol
function QualityBadge({ place }) {
  const s = useMemo(() => ficheScore(place), [place]);
  const detail = s.parts.map((x) => `${x.label} : ${scoreLabel(x.pts)}/${scoreLabel(x.max)} · ${x.detail}`).join('\n');
  return <span className={`st-score is-${scoreLevel(s.total)}`} title={detail}><b>Qualité {scoreLabel(s.total)}/10</b></span>;
}

function ScoreBadge({ place }) {
  const e = useMemo(() => enrichment(place), [place]);
  if (e.indice == null) return <span className="st-score is-wait" title="La copie de référence de Wikipédia n'est pas encore récupérée">Comparaison Wikipédia : en attente</span>;
  return (
    <span className="st-score" title={`Informations comptées : dates, chiffres avec unité, noms propres. Fiche : ${e.elements} · Wikipédia : ${e.infosWikiTotal} · en commun : ${e.commun}.`}>
      <b>+{e.nouveaux} infos</b> absentes de Wikipédia ({e.partNouveaux} %) · {e.wikiOnly} de Wikipédia non reprises
    </span>
  );
}

/* --------------------------------------------------------- Enrichissement */
// Barre à trois parts : seulement chez nous · en commun · seulement sur Wikipédia
function EnrichBar({ e }) {
  const tot = e.nouveaux + e.commun + e.wikiOnly || 1;
  const seg = [['us', e.nouveaux, 'Seulement GuideMe'], ['both', e.commun, 'En commun'], ['wiki', e.wikiOnly, 'Seulement Wikipédia']];
  return (
    <div className="st-ebar">
      <div className="st-ebar-track">{seg.map(([k, n]) => n > 0 && <span key={k} className={`st-ebar-${k}`} style={{ flexGrow: n }} />)}</div>
      <div className="st-ebar-legend">{seg.map(([k, n, l]) => <span key={k}><i className={`st-ebar-${k}`} /><b>{n}</b> {l} <small>({Math.round((n / tot) * 100)} %)</small></span>)}</div>
    </div>
  );
}
function Enrichment({ place }) {
  const e = useMemo(() => enrichment(place), [place]);
  const [open, setOpen] = useState(false);
  if (e.indice == null) return <div className="st-enrich is-empty">{e.reference.titres.length ? `Score en attente : la copie de référence de Wikipédia (${e.reference.titres.join(', ')}) n'est pas encore récupérée.` : 'Pas d\'article Wikipédia de référence pour cette fiche.'}</div>;
  const KIND = { date: 'dates', chiffre: 'chiffres', nom: 'noms propres' };
  return (
    <section className="st-enrich">
      <div className="st-enrich-score"><b>+{e.nouveaux}</b><span>infos absentes de Wikipédia</span><small>{e.partNouveaux} % de la fiche</small></div>
      <div className="st-enrich-body">
        <strong>Ce que la fiche apporte par rapport à Wikipédia</strong>
        <EnrichBar e={e} />
        {e.blocs.length > 0 && (
          <p className="st-enrich-blocs">Contenus qui apportent du neuf : {e.blocs.map((b) => <span key={b.label} className={b.neufs === b.total ? 'is-full' : ''}><b>{b.neufs}/{b.total}</b> {b.label}</span>)}</p>
        )}
        <p>{e.elements} infos dans la fiche, {e.infosWikiTotal} dans Wikipédia · <b>{e.sourcesHorsWiki}</b> sources hors Wikipédia sur {e.sources} · {e.motsFiche.toLocaleString('fr-FR')} mots rédigés (Wikipédia : {e.motsWiki.toLocaleString('fr-FR')})</p>
        <p className="st-enrich-kinds">En plus de Wikipédia : {e.parType.map((t) => <span key={t.kind}>{t.nouveaux}/{t.total} {KIND[t.kind]}</span>)}</p>
        <button className="st-link" onClick={() => setOpen((o) => !o)}>{open ? 'Masquer le détail' : 'Voir les exemples, les pistes et la méthode'}</button>
        {open && (
          <div className="st-enrich-more">
            <h4>Exemples d'infos absentes de Wikipédia</h4>
            <ul>{e.exemples.map((a) => <li key={a.kind + a.key}><b>{a.label}</b> <small>… {a.context} …</small></li>)}</ul>
            <h4>Sur Wikipédia mais pas dans la fiche <small>(à trier : souvent sans intérêt pour le lecteur, parfois un oubli)</small></h4>
            <ul>{e.wikiOnlyExemples.map((a) => <li key={a.kind + a.key}><b>{a.label}</b> <small>… {a.context} …</small></li>)}</ul>
            <p className="st-enrich-method">Référence : {e.reference.titres.join(', ')} (copie du {e.reference.date}). Une info = une date, un chiffre avec unité ou un nom propre. « Seulement GuideMe » : absente des articles de référence ; « Seulement Wikipédia » : présente dans les articles mais nulle part dans la fiche. Un contenu (anecdote, médaille, repère…) « apporte du neuf » s'il contient au moins une info absente de Wikipédia.</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------ Réglages de publication */
function GithubSettings({ value, onSave, onClose }) {
  const [v, setV] = useState(value);
  const [test, setTest] = useState(null);
  const check = async () => {
    if (!v.token) { setTest({ state: 'err', msg: 'Colle d\'abord ta clé GitHub (github_pat_…) dans le champ ci-dessus.' }); return; }
    if (!/^(github_pat_|ghp_)/.test(v.token)) { setTest({ state: 'err', msg: 'Ce n\'est pas une clé GitHub : elle doit commencer par github_pat_.' }); return; }
    setTest({ state: 'run' });
    try {
      const name = await testAccess(v);
      setTest({ state: 'ok', msg: `Clé valide et enregistrée : publication possible sur ${name}.` });
      onSave(v);
      setTimeout(onClose, 1500);
    } catch (e) { setTest({ state: 'err', msg: e.message === 'Failed to fetch' ? 'GitHub ne répond pas : vérifie ta connexion et réessaie.' : e.message }); }
  };
  return (
    <div className="st-modal" role="dialog" aria-modal="true" aria-label="Réglages de publication" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="st-modal-box">
        <h3>Publier depuis le studio</h3>
        <p>Le bouton « Publier » enregistre tes modifications dans le dépôt GitHub du site, qui se met à jour tout seul en 2 à 3 minutes. Il lui faut une <b>clé d'accès GitHub</b>, à créer une seule fois :</p>
        <ol>
          <li>Ouvre <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">GitHub › Settings › Fine-grained tokens › Generate new token</a>.</li>
          <li>Nom : « Admin GuideMe ». Expiration : 1 an (ou ce que tu préfères).</li>
          <li><b>Repository access</b> : « Only select repositories » › <b>Guideme</b>.</li>
          <li><b>Permissions</b> › Repository permissions : <b>Contents : Read and write</b>. Facultatif : <b>Actions : Read-only</b> (pour suivre la mise en ligne ici).</li>
          <li>« Generate token », copie la clé (elle commence par <code>github_pat_</code>) et colle-la ci-dessous.</li>
        </ol>
        <label className="st-field"><span>Clé d'accès GitHub</span>
          <input type="password" value={v.token} placeholder="github_pat_…" autoComplete="off" spellCheck={false} onChange={(e) => setV({ ...v, token: e.target.value.trim() })} />
        </label>
        <div className="st-row">
          <label className="st-field"><span>Dépôt</span><input value={v.repo} onChange={(e) => setV({ ...v, repo: e.target.value.trim() })} /></label>
          <label className="st-field"><span>Branche</span><input value={v.branch} onChange={(e) => setV({ ...v, branch: e.target.value.trim() })} /></label>
        </div>
        <p className="st-modal-note">La clé est enregistrée une fois pour toutes dans ce navigateur : plus besoin de la recoller. Elle n'est jamais écrite dans le code du site. Pour l'oublier, clique sur « Effacer la clé » ; en cas de doute, supprime la clé sur GitHub et crée-en une nouvelle.</p>
        {test && <p className={`st-modal-test is-${test.state}`}>{test.state === 'run' ? 'Vérification…' : test.msg}</p>}
        <div className="st-modal-actions">
          {value.token && <button className="st-btn st-btn--ghost" onClick={() => { const n = { ...v, token: '' }; setV(n); onSave(n); setTest(null); }}>Effacer la clé</button>}
          <button className="st-btn st-btn--ghost" onClick={onClose}>Fermer</button>
          <button className="st-btn st-btn--primary" disabled={test?.state === 'run'} onClick={check}>Vérifier et enregistrer</button>
        </div>
      </div>
    </div>
  );
}

function exportDrafts(drafts) {
  const blob = new Blob([JSON.stringify({ exporte: new Date().toISOString(), modifications: drafts }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `guideme-modifications-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function Group({ title, hint, changed, children }) {
  const [open, setOpen] = useState(true);
  return (
    <section className={`st-group ${open ? 'is-open' : ''}`}>
      <button className="st-group-head" onClick={() => setOpen((o) => !o)}>
        <b>{title}</b>{hint && <small>{hint}</small>}{changed && <span className="st-pill st-pill--draft">modifié</span>}
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && <div className="st-group-body">{children}</div>}
    </section>
  );
}

function Text({ label, value, onChange, area }) {
  const ref = useRef(null);
  useEffect(() => { if (area && ref.current) { ref.current.style.height = 'auto'; ref.current.style.height = `${ref.current.scrollHeight + 2}px`; } }, [value, area]);
  return (
    <label className="st-field"><span>{label}</span>
      {area ? <textarea ref={ref} rows={2} value={value || ''} onChange={(e) => onChange(e.target.value)} />
        : <input value={value || ''} onChange={(e) => onChange(e.target.value)} />}
    </label>
  );
}

// Accroche : règles éditoriales (tutoiement, 2 à 3 phrases courtes, invitation finale)
function Teaser({ value = '', onChange }) {
  const sentences = value.split(/(?<=[.!?…])\s+/).filter((s) => s.trim()).length;
  const tu = /\b(tu|te|ton|ta|tes|toi)\b|\bt'/i.test(value);
  const checks = [
    [tu, 'Tutoiement'],
    [sentences >= 2 && sentences <= 3, `${sentences} phrase${sentences > 1 ? 's' : ''} (2 à 3 attendues)`],
    [value.length <= 260, `${value.length} caractères (260 max conseillé)`],
  ];
  return (
    <>
      <Text label="Accroche (2 à 3 phrases, tutoiement, finir par une invitation)" area value={value} onChange={onChange} />
      <ul className="st-checks">{checks.map(([ok, t]) => <li key={t} className={ok ? 'ok' : 'ko'}>{ok ? '✓' : '!'} {t}</li>)}</ul>
    </>
  );
}

// Liste d'éléments éditables (chiffres clés, records, sources…)
// Anecdotes : note sur 10 (ordre d'affichage) et « à la une » (les 3 premières de la fiche)
const NOTE_OPTS = [['', '—'], ...Array.from({ length: 11 }, (_, n) => [String(n), String(n)])];
// Valeur d'une liste déroulante : nombre ou booléen si le champ le demande ; vide = champ retiré
function parseOpt(f, v) {
  if (v === '') return f.num || f.bool ? undefined : v;
  if (f.num) return Number(v);
  if (f.bool) return v === 'true';
  return v;
}

function List({ items = [], onChange, fields, empty }) {
  const move = (i, d) => { const a = [...items]; const [x] = a.splice(i, 1); a.splice(i + d, 0, x); onChange(a); };
  return (
    <div className="st-items">
      {items.map((it, i) => (
        <div key={i} className="st-li">
          <div className="st-li-fields">
            {fields.map((f) => (
              f.options ? (
                <label key={f.k} className="st-field" style={{ flex: `0 0 ${f.w}px` }}><span>{f.label}</span>
                  <select value={it[f.k] == null ? '' : String(it[f.k])} onChange={(e) => onChange(items.map((x, j) => (j === i ? { ...x, [f.k]: parseOpt(f, e.target.value) } : x)))}>
                    {f.options.map((o) => (Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>))}
                  </select>
                </label>
              ) : (
                <div key={f.k} style={f.w ? { flex: `0 0 ${f.w}px` } : { flex: f.area ? '1 1 100%' : 1 }}>
                  <Text label={f.label} area={f.area} value={it[f.k]} onChange={(v) => onChange(items.map((x, j) => (j === i ? { ...x, [f.k]: v || undefined } : x)))} />
                </div>
              )
            ))}
          </div>
          <div className="st-li-tools">
            <button disabled={i === 0} onClick={() => move(i, -1)} title="Monter">↑</button>
            <button disabled={i === items.length - 1} onClick={() => move(i, 1)} title="Descendre">↓</button>
            <button onClick={() => onChange(items.filter((_, j) => j !== i))} title="Supprimer">×</button>
          </div>
        </div>
      ))}
      <button className="st-add" onClick={() => onChange([...items, { ...empty }])}>+ Ajouter</button>
    </div>
  );
}

/* ------------------------------------------------------------------ Stats */
function EnrichTable({ live }) {
  const rows = useMemo(() => live.map((p) => ({ p, e: enrichment(p) })).filter((r) => r.e.indice != null).sort((a, b) => b.e.nouveaux - a.e.nouveaux), [live]);
  const sum = (k) => rows.reduce((n, r) => n + r.e[k], 0);
  const totNew = sum('nouveaux'), totAll = sum('elements'), totWikiOnly = sum('wikiOnly');
  const anec = rows.reduce((a, r) => { const b = r.e.blocs.find((x) => x.label === 'anecdotes'); return b ? [a[0] + b.neufs, a[1] + b.total] : a; }, [0, 0]);
  const cell = (e, label) => { const b = e.blocs.find((x) => x.label === label); return b ? `${b.neufs}/${b.total}` : '—'; };
  return (
    <>
      <div className="st-kpis">
        <div className="st-kpi"><b>+{totNew.toLocaleString('fr-FR')}</b><span>infos absentes de Wikipédia ({Math.round((totNew / (totAll || 1)) * 100)} % des fiches)</span></div>
        <div className="st-kpi"><b>{anec[0]}/{anec[1]}</b><span>anecdotes qui apportent du neuf</span></div>
        <div className="st-kpi"><b>{totWikiOnly.toLocaleString('fr-FR')}</b><span>infos de Wikipédia non reprises (à trier)</span></div>
      </div>
      <table className="st-table">
        <thead><tr><th>Fiche</th><th>En plus de Wikipédia</th><th>Répartition</th><th>Wikipédia non reprises</th><th>Anecdotes neuves</th><th>Médailles neuves</th><th>Sources hors Wikipédia</th></tr></thead>
        <tbody>{rows.map(({ p, e }) => (
          <tr key={p.id}>
            <td>{p.shortTitle}</td>
            <td><b>+{e.nouveaux}</b> <small>({e.partNouveaux} %)</small></td>
            <td className="st-ebar-cell"><div className="st-ebar-track">{[['us', e.nouveaux], ['both', e.commun], ['wiki', e.wikiOnly]].map(([k, n]) => n > 0 && <span key={k} className={`st-ebar-${k}`} style={{ flexGrow: n }} />)}</div></td>
            <td>{e.wikiOnly}</td><td>{cell(e, 'anecdotes')}</td><td>{cell(e, 'médailles')}</td><td>{e.sourcesHorsWiki} / {e.sources}</td>
          </tr>
        ))}</tbody>
      </table>
      <p className="st-ebar-legend st-ebar-legend--table"><span><i className="st-ebar-us" />Seulement GuideMe</span><span><i className="st-ebar-both" />En commun</span><span><i className="st-ebar-wiki" />Seulement Wikipédia</span></p>
    </>
  );
}

// Filtre des statistiques : tout le Finistère, un grand pays (Léon, Cornouaille) ou un pays traditionnel
const ZONES = GRANDS_PAYS.flatMap((g) => [g, ...g.pays.filter((p) => p.ids.length)]);
function Stats() {
  const [zone, setZone] = useState('');
  const z = ZONES.find((x) => x.id === zone);
  const live = PLACES.filter((p) => p.available && (!z || z.ids.includes(p.id)));
  const nRegions = z ? (z.pays ? z.pays.filter((r) => r.ids.some((id) => live.some((p) => p.id === id))).length : 1) : REGIONS.length;
  const words = live.reduce((n, p) => n + (p.sections || []).flatMap((s) => [...(s.paragraphs || []), ...(s.anecdotes || []).map((a) => a.text)]).join(' ').split(/\s+/).length, 0);
  const photos = live.reduce((n, p) => n + (p.photos?.length || 0) + (p.archives?.length || 0) + (p.hero ? 1 : 0), 0);
  const sources = live.reduce((n, p) => n + (p.sources?.length || 0), 0);
  return (
    <div className="st-page">
      <h1>Statistiques</h1>
      <p className="st-page-lead">Le contenu des fiches en chiffres. L'audience du site (visites, fiches les plus lues, pépites cochées) est dans App › Statistiques.</p>
      <select className="as-period" value={zone} onChange={(e) => setZone(e.target.value)} aria-label="Territoire">
        <option value="">Tout le Finistère</option>
        {GRANDS_PAYS.map((g) => (
          <optgroup key={g.id} label={g.label}>
            <option value={g.id}>{g.id === 'cornouaille' ? 'Toute la' : 'Tout le'} {g.label}</option>
            {g.pays.filter((p) => p.ids.length).map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </optgroup>
        ))}
      </select>
      <h2>Enrichissement par rapport à Wikipédia</h2>
      <EnrichTable live={live} />
      <h2>Volume</h2>
      <div className="st-kpis">
        {[[live.length, 'fiches en ligne'], [nRegions, nRegions > 1 ? 'régions' : 'région'], [words.toLocaleString('fr-FR'), 'mots rédigés'], [photos, 'photos et archives'], [sources, 'sources citées']].map(([v, l]) => (
          <div key={l} className="st-kpi"><b>{v}</b><span>{l}</span></div>
        ))}
      </div>
    </div>
  );
}

// Pays dans l'ordre où on les traite (ficheStatus.js), puis les autres
const ORDERED_REGIONS = [...REGION_ORDER.map((k) => REGIONS.find((r) => r.id === k)).filter(Boolean), ...REGIONS.filter((r) => !REGION_ORDER.includes(r.id))];
// Case de la navigation : coche verte quand c'est fait, rien sinon
function StatusMark({ on, label }) {
  return <span className={`st-mark ${on ? 'is-on' : ''}`} title={`${label} : ${on ? 'oui' : 'non'}`}>{on && <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-label={label}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}</span>;
}
