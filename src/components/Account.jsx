// Page « Mon compte » : onglets Ma conquête / Mes pépites visitées / Ma to-do list (ordinateur et mobile),
// et popup « Partager ma conquête » (image de partage dessinée par src/lib/shareImage.js).
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import TypeIcon from './TypeIcon.jsx';
import SafeImg from './SafeImg.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { PLACES, TAGS, GRANDS_PAYS, getPlace } from '../data/placesLight.js';
import { sized } from '../lib/img.js';
import { ACCOUNT_MAP_WIDE, mapPoint } from '../lib/accountMap.js';
import { renderShareImage, SHARE_FORMATS } from '../lib/shareImage.js';
import { isDev, usePref, setPref, onChange, useAuth, signOut, deleteAccount, authError, AUTH_CONFIGURED } from '../state/index.js';
import Ring from './Ring.jsx';
const Auth = lazy(() => import('./Auth.jsx'));

// Interrupteur (toggle) : réglages
function Switch({ on, onChange, label }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={`switch ${on ? 'is-on' : ''}`} onClick={() => onChange(!on)}><span /></button>;
}

// Onglet « Réglages »
function Settings({ geoOn, onGeo }) {
  const [want, setWant] = useState(null); // choix en attente de la réponse du navigateur
  const [denied, setDenied] = useState(false);
  useEffect(() => {
    navigator.permissions?.query({ name: 'geolocation' }).then((p) => setDenied(p.state === 'denied')).catch(() => {});
    return onChange('geo', (g) => { if (g.denied) { setDenied(true); setWant(null); } else if (g.on) { setDenied(false); setWant(null); } });
  }, []);
  const on = want ?? geoOn;
  const { status, user } = useAuth();
  const accounts = AUTH_CONFIGURED || isDev();
  const [signIn, setSignIn] = useState(false);
  const [delErr, setDelErr] = useState('');
  const removeAccount = async () => {
    if (!window.confirm(`Supprimer définitivement ton compte GuideMe (${user.email}) et la progression enregistrée dessus ?`)) return;
    try { setDelErr(''); await deleteAccount(); } catch (e) { setDelErr(authError(e)); }
  };
  return (
    <section className="acc-sec">
      <div className="acc-sec-head"><h2>Réglages</h2></div>
      <ul className="acc-settings">
        <li>
          <span className="acc-set-ico"><Icon name="navigate" size={18} /></span>
          <span className="acc-set-txt"><strong>Ma position sur la carte</strong><small>Pour te voir sur la carte et repérer les pépites tout près. Ta position reste sur ton appareil&nbsp;: elle n'est ni enregistrée ni partagée.</small>
            {denied && <em>La localisation est bloquée pour ce site&nbsp;: autorise-la dans les réglages de ton navigateur.</em>}</span>
          <Switch on={on} label="Ma position sur la carte" onChange={(v) => { setWant(v ? true : null); onGeo(v); }} />
        </li>
        {status === 'signed' ? (
          <li>
            <span className="acc-set-ico"><Icon name="user" size={18} /></span>
            <span className="acc-set-txt"><strong>Mon compte GuideMe</strong><small>Connecté avec <b>{user.email}</b>. Tes pépites visitées et ta to-do list te suivent sur tous tes appareils.</small></span>
            <button className="acc-partage" onClick={() => signOut()}>Se déconnecter</button>
          </li>
        ) : null}
        {status === 'signed' ? (
          <li>
            <span className="acc-set-ico"><Icon name="warn" size={18} /></span>
            <span className="acc-set-txt"><strong>Supprimer mon compte</strong><small>Efface définitivement ton compte et la progression enregistrée dessus. Ce qui est déjà sur cet appareil y reste.</small>
              {delErr && <em role="alert">{delErr}</em>}</span>
            <button className="acc-partage" onClick={removeAccount}>Supprimer</button>
          </li>
        ) : (
          <li>
            <span className="acc-set-ico"><Icon name="lock" size={18} /></span>
            <span className="acc-set-txt"><strong>Ma progression</strong><small>Tes pépites visitées et ta to-do list sont enregistrées sur cet appareil.{accounts && ' Connecte-toi pour les retrouver sur tous tes appareils.'}</small></span>
            {accounts && <button className="acc-defi acc-set-btn" onClick={() => setSignIn(true)}>Se connecter</button>}
          </li>
        )}
        <li>
          <span className="acc-set-ico"><Icon name="info" size={18} /></span>
          <span className="acc-set-txt"><strong>Confidentialité</strong><small>Les données gardées par GuideMe, pourquoi, combien de temps, et tes droits.</small></span>
          <a className="acc-partage" href={`${import.meta.env.BASE_URL}confidentialite/`} target="_blank" rel="noreferrer">Lire</a>
        </li>
        {isDev() && (
          <li className="acc-set-dev">
            <span className="acc-set-ico"><Icon name="gear" size={18} /></span>
            <span className="acc-set-txt"><strong>Mode test activé</strong><small>Sur la carte, recliquer sur le bouton de localisation coupe la géoloc pour revoir la pop-up. Pour quitter le mode test : ajoute ?dev=0 à l'adresse.</small></span>
          </li>
        )}
      </ul>
      {signIn && <Suspense fallback={null}><Auth onClose={() => setSignIn(false)} onGuest={() => setSignIn(false)} /></Suspense>}
    </section>
  );
}

const BASE = import.meta.env.BASE_URL;
const SITE = () => `${location.origin}${BASE}`;


const Pencil = () => <svg className="acc-pencil" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg>;

// Carte du Finistère entier (fond BD, version large) avec les pépites cochées en vert
function MyMap({ visited, others }) {
  const M = ACCOUNT_MAP_WIDE;
  return (
    <svg className="acc-map" viewBox={`0 0 ${M.width} ${M.height}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Carte du Finistère : ${visited.length} pépites cochées`}>
      <image href={`${BASE}${M.src}`} width={M.width} height={M.height} />
      {others.map((p) => { const [x, y] = mapPoint(p.coords, M); return <circle key={p.id} cx={x} cy={y} r="8" className="acc-map-dot" />; })}
      {visited.map((p) => { const [x, y] = mapPoint(p.coords, M); return <circle key={p.id} cx={x} cy={y} r="16" className="acc-map-dot is-on" />; })}
    </svg>
  );
}

function Conquest({ places, done, todo, visited, onShare }) {
  const pct = places.length ? Math.round((done.length / places.length) * 100) : 0;
  const others = places.filter((p) => !visited.includes(p.id));
  const rest = places.length - done.length;
  const pays = GRANDS_PAYS.flatMap((g) => g.pays.filter((r) => r.ids.length).map((r) => { const m = r.ids.filter((id) => visited.includes(id)).length; return { ...r, g: g.id, m, n: r.ids.length, c: Math.round((m / r.ids.length) * 100) }; }));
  // Léon / Cornouaille : part des pépites de chaque grand pays (comme « Mes tampons de territoires »)
  const fams = GRANDS_PAYS.map((g) => { const list = pays.filter((r) => r.g === g.id); const n = list.reduce((t, r) => t + r.m, 0); const all = list.reduce((t, r) => t + r.n, 0); return { g, all, c: all ? Math.round((n / all) * 100) : 0 }; }).filter((f) => f.all);
  const types = TAGS.map((t) => { const all = places.filter((p) => p.tags?.includes(t.id)); const n = all.filter((p) => visited.includes(p.id)).length; return { ...t, all: all.length, n, c: all.length ? Math.round((n / all.length) * 100) : 0 }; }).filter((t) => t.all);
  return (
    <>
      <div className="acc-bento">
        {/* Ma conquête du Finistère : même style que l'illustration de la connexion (photo de côte assombrie,
            titre + étiquette jaune, anneau jaune, Léon / Cornouaille dans deux pastilles noires) */}
        <section className="acc-hero" style={{ '--conq-bg': `url(${BASE}conquete-fond.webp)` }}>
          <div className="conq-head">
            <h2 className="conq-title">Ma Conquête <span className="conq-tag">du Finistère</span></h2>
            <img className="conq-flag" src={`${BASE}territoires/finistere.svg`} alt="" width="56" height="40" />
          </div>
          <Ring cls="conq-ring" pct={pct} size={200} stroke={18}><b className="conq-pct">{pct}<small>%</small></b></Ring>
          <div className="conq-txt">
            <strong>du Finistère conquis</strong>
            <span>Pépites visitées <b>{done.length}/{places.length}</b></span>
          </div>
          <ul className="conq-fams">
            {fams.map((f) => <li key={f.g.id}><span className="conq-fam-flag"><TerritoryFlag region={f.g} /></span><b>{f.c}&nbsp;%</b><span className="sr-only">{f.g.label}</span></li>)}
          </ul>
          <div className="conq-btns">
            <button className="conq-btn conq-btn--light" onClick={() => onShare('defi')}><Icon name="trophy" size={16} />Défier mes amis</button>
            <button className="conq-btn conq-btn--dark" data-track="partager-conquete" onClick={() => onShare('share')}><Icon name="share" size={16} />Partager</button>
          </div>
          <p className="conq-rank"><Icon name="trophy" size={14} />Ton classement parmi les joueurs GuideMe arrive bientôt</p>
        </section>
        <section className="acc-mapcard"><MyMap visited={done} others={others} /><span className="acc-map-chip"><i className="acc-legend" />{done.length} pépite{done.length > 1 ? 's' : ''} cochée{done.length > 1 ? 's' : ''}</span></section>
        <div className="acc-minis">
          <div className="acc-tile acc-tile--done"><i><Icon name="check" size={16} stroke={2.8} /></i><b>{done.length}</b><small>visitée{done.length > 1 ? 's' : ''}</small></div>
          <div className="acc-tile acc-tile--want"><i><Icon name="star" size={16} stroke={2.2} /></i><b>{todo.length}</b><small>à faire</small></div>
          <div className="acc-tile acc-tile--rest"><i className="acc-eyes" aria-hidden="true">👀</i><b>{rest}</b><small>à découvrir</small></div>
        </div>
      </div>
      <section className="acc-sec">
        <div className="acc-sec-head"><h2>Mes tampons de territoires</h2><small className="acc-count">{pays.filter((r) => r.m).length}/{pays.length} tamponnés</small></div>
        {GRANDS_PAYS.map((g) => {
          const list = pays.filter((r) => r.g === g.id); if (!list.length) return null;
          const n = list.reduce((t, r) => t + r.m, 0); const all = list.reduce((t, r) => t + r.n, 0); const c = Math.round((n / all) * 100);
          return (
            <div key={g.id} className="acc-fam" style={{ '--fam': g.color }}>
              <div className="acc-fam-head"><span className="acc-flag acc-flag--lg"><TerritoryFlag region={g} /></span><strong>{g.label}</strong><small>{n}/{all} pépites</small><span className="acc-meter"><span style={{ width: `${c}%` }} /></span><b>{c} %</b></div>
              <ul className="acc-stamps">
                {list.map((r, i) => (
                  <li key={r.id} className={r.m ? 'is-on' : ''} style={{ '--rot': `${((i * 37) % 7) - 3}deg` }}>
                    <span className="acc-stamp-flag"><TerritoryFlag region={r} /></span>
                    <strong>{r.label}</strong>
                    <small>{r.m ? `${r.m}/${r.n} · ${r.c} %` : `0/${r.n}`}</small>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
      <section className="acc-sec">
        <div className="acc-sec-head"><h2>Ma collection de pépites</h2></div>
        <ul className="acc-badges">
          {types.map((t) => (
            <li key={t.id} className={t.n ? 'is-on' : ''}>
              <span className="acc-badge"><TypeIcon name={t.type} size={28} /></span>
              <strong>{t.label}</strong><small>{t.n}/{t.all}</small>
              <span className="acc-meter"><span style={{ width: `${t.c}%` }} /></span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

function PlaceGrid({ list, kind, onOpen, onShare }) {
  const title = kind === 'done' ? 'Mes pépites visitées' : 'Ma to-do list';
  return (
    <section className="acc-sec">
      <div className="acc-sec-head">
        <h2>{title} <em>{list.length}</em></h2>
        {kind === 'done' && list.length > 0 && <button className="acc-share-btn" data-track="partager-conquete" onClick={onShare}><Icon name="share" size={16} /><span>Partager</span></button>}
      </div>
      {list.length === 0 ? (
        <p className="acc-empty">{kind === 'done' ? 'Et si on commençait ? Coche les pépites que tu as déjà visitées, elles apparaîtront ici.' : 'Le bout du monde t\'attend ! Ajoute à ta to-do list les pépites que tu aimerais découvrir.'}</p>
      ) : (
        <ul className="acc-grid">
          {list.map((p) => (
            <li key={p.id}>
              <button onClick={() => onOpen(p.id)}>
                <span className="acc-grid-img">{(p.thumb || p.hero) && <SafeImg src={sized(p.thumb || p.hero.src, 640)} alt="" loading="lazy" />}
                  <span className={`acc-grid-badge acc-grid-badge--${kind}`}><Icon name={kind === 'done' ? 'check' : 'star'} size={14} stroke={kind === 'done' ? 2.8 : 2.2} /></span>
                </span>
                <strong>{p.shortTitle}</strong><small>{p.commune.split(' · ')[0]}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// Popup de partage : aperçu de l'image (post ou story) et partages classiques
// Ordinateur : la story se publie depuis le téléphone (Instagram n'accepte pas d'image venue d'un site sur ordinateur)
const TOUCH = () => typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
function PhoneQr({ onBack }) {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    import('qrcode-generator').then(({ default: qrcode }) => {
      const q = qrcode(0, 'M'); q.addData(`${SITE()}?partage=story`); q.make();
      setSvg(q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }));
    });
  }, []);
  return (
    <div className="share-qr">
      <span className="share-qr-code" aria-label="QR code vers GuideMe sur ton téléphone" role="img" dangerouslySetInnerHTML={{ __html: svg }} />
      <b>Ouvre GuideMe sur ton téléphone</b>
      <p>Scanne ce code avec l'appareil photo : ta story s'ouvre, prête à publier sur Instagram. Si tu n'es pas encore connecté sur ton téléphone, GuideMe te le proposera.</p>
      <button type="button" className="share-qr-back" onClick={onBack}><Icon name="back" size={16} /> Revenir à l'aperçu</button>
    </div>
  );
}

function ShareSheet({ stats, intent = 'share', format0 = 'post', onClose }) {
  const [format, setFormat] = useState(format0);
  const [qr, setQr] = useState(false);
  const [img, setImg] = useState({});
  const [msg, setMsg] = useState('');
  const blobs = useRef({});
  useEffect(() => {
    let alive = true;
    Object.keys(SHARE_FORMATS).forEach((f) => renderShareImage({ ...stats, format: f }).then((b) => { if (!alive || !b) return; blobs.current[f] = b; setImg((o) => ({ ...o, [f]: URL.createObjectURL(b) })); }).catch(() => {}));
    return () => { alive = false; };
  }, [stats]);
  useEffect(() => () => Object.values(img).forEach((u) => URL.revokeObjectURL(u)), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!msg) return undefined; const t = setTimeout(() => setMsg(''), 2600); return () => clearTimeout(t); }, [msg]);
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } }; window.addEventListener('keydown', k, true); return () => window.removeEventListener('keydown', k, true); }, [onClose]);
  const text = intent === 'defi'
    ? `Je te défie ! J'ai déjà conquis ${stats.pct} % du Finistère sur GuideMe.bzh 🏴 Tu crois faire mieux ?`
    : `J'ai déjà conquis ${stats.pct} % du Finistère sur GuideMe.bzh 🏴 Et toi, combien de pépites du bout du monde connais-tu ?`;
  const file = (f) => blobs.current[f] && new File([blobs.current[f]], `ma-conquete-guideme-${f}.png`, { type: 'image/png' });
  const download = (f) => {
    const u = img[f]; if (!u) return;
    const a = document.createElement('a'); a.href = u; a.download = `ma-conquete-guideme-${f}.png`; document.body.appendChild(a); a.click(); a.remove();
  };
  const shareFile = async (f, label) => {
    const fl = file(f);
    if (fl && navigator.canShare?.({ files: [fl] })) { try { await navigator.share({ files: [fl], text }); } catch { /* partage annulé */ } return; }
    download(f); setMsg(`Image enregistrée : publie-la en ${label}.`);
  };
  // Facebook : sur téléphone, l'image part avec le partage du système (choisir Facebook) ;
  // sur ordinateur, Facebook ne reçoit pas d'image d'un site : on l'enregistre et on ouvre Facebook pour l'ajouter
  const shareFb = async () => {
    const fl = file(format);
    if (TOUCH() && fl && navigator.canShare?.({ files: [fl] })) { try { await navigator.share({ files: [fl], text }); } catch { /* partage annulé */ } return; }
    download(format);
    window.open('https://www.facebook.com/', '_blank', 'noopener');
    setMsg('Image enregistrée : ajoute-la à ta publication Facebook.');
  };
  const actions = [
    { id: 'story', label: 'Story', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r="0.6" fill="currentColor" /></svg>, run: () => { if (TOUCH()) shareFile('story', 'story'); else { setFormat('story'); setQr(true); } } },
    { id: 'fb', label: 'Facebook', icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" /></svg>, run: () => shareFb() },
    { id: 'save', label: 'Enregistrer', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5" /><path d="M5 19h14" /></svg>, run: () => { download(format); setMsg('Image enregistrée.'); } },
  ];
  if (typeof navigator !== 'undefined' && navigator.share) actions.push({ id: 'more', label: 'Plus', icon: <Icon name="share" size={20} />, run: () => shareFile(format, format === 'story' ? 'story' : 'post') });
  return (
    <div className="share" role="dialog" aria-modal="true" aria-label="Partager ma conquête">
      <div className="share-scrim" onClick={onClose} />
      <div className="share-box">
        <div className="share-head">
          <h2>{intent === 'defi' ? 'Défier mes amis' : 'Partager ma conquête'}</h2>
          <button className="acc-close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={20} /></button>
        </div>
        <div className="seg seg--fill" role="tablist" aria-label="Format de l'image">
          {Object.entries(SHARE_FORMATS).map(([id, f]) => <button key={id} role="tab" aria-selected={format === id} className={format === id ? 'is-on' : ''} onClick={() => { setFormat(id); setQr(false); }}>{f.label}</button>)}
        </div>
        {qr ? <PhoneQr onBack={() => setQr(false)} /> : (
          <div className={`share-preview share-preview--${format}`}>
            {img[format] ? <img src={img[format]} alt={`Aperçu : ${stats.pct} % du Finistère conquis`} /> : <span className="share-loading" />}
          </div>
        )}
        <ul className="share-actions">
          {actions.map((a) => <li key={a.id}><button onClick={a.run}><span className={`share-ico share-ico--${a.id}`}>{a.icon}</span>{a.label}</button></li>)}
        </ul>
        <p className={`share-msg ${msg ? 'is-on' : ''}`} role="status">{msg}</p>
      </div>
    </div>
  );
}

export default function AccountPage({ visited, wanted, tab: tab0 = 0, shareStory = false, geoOn = false, onGeo = () => {}, onClose, onOpen }) {
  const [tab, setTab] = useState(tab0);
  const [share, setShare] = useState(shareStory ? 'share' : false); // arrivée par le QR code : la story s'ouvre tout de suite
  const [fmt0] = useState(shareStory ? 'story' : 'post');
  const places = useMemo(() => PLACES.filter((p) => p.available), []);
  const done = places.filter((p) => visited.includes(p.id));
  const todo = wanted.map((id) => getPlace(id)).filter(Boolean);
  const pct = places.length ? Math.round((done.length / places.length) * 100) : 0;
  const name = usePref('name');
  const [editing, setEditing] = useState(false);
  const saveName = (v) => { setPref({ name: v.trim().slice(0, 40) }); setEditing(false); };
  const body = useRef(null);
  useEffect(() => { body.current?.scrollTo({ top: 0 }); }, [tab]);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && !share && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose, share]);
  const stats = useMemo(() => ({ pct, done: done.length, total: places.length, visited: done, others: places.filter((p) => !visited.includes(p.id)) }), [visited.join(), places]); // eslint-disable-line react-hooks/exhaustive-deps
  const TABS = [
    { label: 'Ma conquête', short: 'Conquête', icon: <Icon name="flag" size={16} /> },
    { label: 'Mes pépites visitées', short: 'Visitées', n: done.length, icon: <Icon name="check" size={16} stroke={2.8} />, cls: 'done' },
    { label: 'Ma to-do list', short: 'To-do', n: todo.length, icon: <Icon name="star" size={16} stroke={2.2} />, cls: 'want' },
    { label: 'Réglages', short: '', icon: <Icon name="gear" size={16} />, cls: 'set', aria: 'Réglages' },
  ];
  return (
    <div className="account" role="dialog" aria-modal="true" aria-label="Mon compte">
      <div className="account-backdrop" onClick={onClose} />
      <div className="account-page">
        <header className="acc-top">
          <div className="acc-tabsrow">
            <div className="seg acc-tabs" role="tablist" aria-label="Mon compte">
              {TABS.map((t, i) => (
                <button key={t.label} role="tab" aria-selected={tab === i} className={`${tab === i ? 'is-on' : ''} seg-${t.cls || 'main'}`} aria-label={t.aria} onClick={() => setTab(i)}>
                  {t.icon}<span className="seg-long">{t.label}</span><span className="seg-short">{t.short}</span>{t.n != null && <em>{t.n}</em>}
                </button>
              ))}
            </div>
            <button className="acc-close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={20} /></button>
          </div>
          <div className="acc-id">
            <span className="profile-avatar acc-avatar">{name ? name[0].toUpperCase() : <Icon name="user" size={26} />}</span>
            <div className="acc-id-txt">
              {editing ? (
                <form onSubmit={(e) => { e.preventDefault(); saveName(e.currentTarget.elements.n.value); }} className="acc-name-form">
                  <input name="n" defaultValue={name} placeholder="Ton prénom" autoFocus maxLength={40} onBlur={(e) => saveName(e.target.value)} aria-label="Ton prénom" />
                </form>
              ) : <h1>{name || 'Mon compte'}</h1>}
            </div>
            <button className="acc-edit" onClick={() => setEditing(true)}><Pencil /><span className="seg-long">Modifier le profil</span><span className="seg-short">Modifier</span></button>
          </div>
        </header>
        <div className="acc-body" ref={body}>
          {tab === 0 && <Conquest places={places} done={done} todo={todo} visited={visited} onShare={(k) => setShare(k)} />}
          {tab === 1 && <PlaceGrid list={done} kind="done" onOpen={onOpen} onShare={() => setShare('share')} />}
          {tab === 2 && <PlaceGrid list={todo} kind="want" onOpen={onOpen} />}
          {tab === 3 && <Settings geoOn={geoOn} onGeo={onGeo} />}
          {tab !== 3 && <p className="acc-note">Ta progression est enregistrée sur cet appareil.</p>}
        </div>
      </div>
      {share && <ShareSheet stats={stats} intent={share} format0={fmt0} onClose={() => setShare(false)} />}
    </div>
  );
}
