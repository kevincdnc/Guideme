// Page « Mon compte » : onglets Ma conquête / Mes pépites visitées / Ma to-do list (ordinateur et mobile),
// et popup « Partager ma conquête » (image de partage dessinée par src/lib/shareImage.js).
import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import TypeIcon from './TypeIcon.jsx';
import SafeImg from './SafeImg.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { PLACES, TAGS, GRANDS_PAYS, getPlace } from '../data/placesLight.js';
import { sized } from '../lib/img.js';
import { ACCOUNT_MAP, mapPoint } from '../lib/accountMap.js';
import { renderShareImage, SHARE_FORMATS } from '../lib/shareImage.js';
import { isDev } from '../lib/geoPref.js';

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
    const f = (e) => { if (e.detail?.denied) { setDenied(true); setWant(null); } else if (e.detail?.on) { setDenied(false); setWant(null); } };
    window.addEventListener('gm-geo', f); return () => window.removeEventListener('gm-geo', f);
  }, []);
  const on = want ?? geoOn;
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
        <li>
          <span className="acc-set-ico"><Icon name="lock" size={18} /></span>
          <span className="acc-set-txt"><strong>Ma progression</strong><small>Tes pépites visitées et ta to-do list sont enregistrées sur cet appareil.</small></span>
        </li>
        {isDev() && (
          <li className="acc-set-dev">
            <span className="acc-set-ico"><Icon name="gear" size={18} /></span>
            <span className="acc-set-txt"><strong>Mode test activé</strong><small>Sur la carte, recliquer sur le bouton de localisation coupe la géoloc pour revoir la pop-up. Pour quitter le mode test : ajoute ?dev=0 à l'adresse.</small></span>
          </li>
        )}
      </ul>
    </section>
  );
}

const BASE = import.meta.env.BASE_URL;
const NAME_KEY = 'guideme:name';
const SITE = () => `${location.origin}${BASE}`;

// Grades : progression du joueur, de mousse à légende (ligne sous le nom)
const GRADES = [[0, 'Mousse'], [10, 'Matelot'], [25, 'Second'], [50, 'Capitaine'], [75, 'Amiral'], [100, 'Légende']];
function gradeOf(done, total) {
  const pct = total ? (done / total) * 100 : 0;
  let i = 0; while (i + 1 < GRADES.length && pct >= GRADES[i + 1][0]) i++;
  const next = GRADES[i + 1];
  const need = next ? Math.max(1, Math.ceil((next[0] / 100) * total) - done) : 0;
  return { title: GRADES[i][1], next: next?.[1], need };
}

// Anneau de progression (même dessin que la popup de progression, version claire)
function Ring({ pct = 0, size = 72, stroke = 6, children }) {
  const r = (size - stroke) / 2; const L = 2 * Math.PI * r;
  return (
    <span className="acc-ring" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" className="acc-ring-track" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" className="acc-ring-arc" strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={`${(Math.max(pct, pct > 0 ? 2 : 0) / 100) * L} ${L}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <span className="acc-ring-in">{children}</span>
    </span>
  );
}

const Pencil = () => <svg className="acc-pencil" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></svg>;

// Carte du Finistère (fond BD à 100 %) avec les pépites cochées en vert
function MyMap({ visited, others }) {
  const { width: W, height: H } = ACCOUNT_MAP;
  return (
    <svg className="acc-map" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Carte du Finistère : ${visited.length} pépites cochées`}>
      <image href={`${BASE}account-map.webp`} width={W} height={H} />
      {others.map((p) => { const [x, y] = mapPoint(p.coords); return <circle key={p.id} cx={x} cy={y} r="7" className="acc-map-dot" />; })}
      {visited.map((p) => { const [x, y] = mapPoint(p.coords); return <circle key={p.id} cx={x} cy={y} r="15" className="acc-map-dot is-on" />; })}
    </svg>
  );
}

function Conquest({ places, done, todo, visited, onShare }) {
  const pct = places.length ? Math.round((done.length / places.length) * 100) : 0;
  const others = places.filter((p) => !visited.includes(p.id));
  return (
    <>
      <section className="acc-sec">
        <div className="acc-sec-head">
          <h2>Ma conquête</h2>
          <button className="acc-share-btn" onClick={onShare}><Icon name="share" size={16} /><span>Partager ma conquête</span></button>
        </div>
        <div className="acc-row">
          <div className="acc-tiles4">
            <div className="acc-tile acc-tile--main"><img className="acc-tile-flag" src={`${BASE}territoires/finistere.svg`} alt="" /><b>{pct} %</b><small>du Finistère conquis</small><span className="acc-meter"><span style={{ width: `${pct}%` }} /></span></div>
            <div className="acc-tile acc-tile--done"><i><Icon name="check" size={16} stroke={2.8} /></i><b>{done.length}</b><small>pépite{done.length > 1 ? 's' : ''} visitée{done.length > 1 ? 's' : ''} sur {places.length}</small></div>
            <div className="acc-tile acc-tile--want"><i><Icon name="star" size={16} stroke={2.2} /></i><b>{todo.length}</b><small>dans ta to-do list</small></div>
            <div className="acc-tile acc-tile--rest"><i><Icon name="pin" size={16} /></i><b>{places.length - done.length}</b><small>pépite{places.length - done.length > 1 ? 's' : ''} t'attende{places.length - done.length > 1 ? 'nt' : ''} encore</small></div>
          </div>
          <div className="acc-card acc-mapcard">
            <div className="acc-card-head"><h3>Ma carte</h3><small><i className="acc-legend" />{done.length} pépite{done.length > 1 ? 's' : ''} cochée{done.length > 1 ? 's' : ''}</small></div>
            <MyMap visited={done} others={others} />
          </div>
        </div>
      </section>
      <div className="acc-row acc-row--even">
        <section className="acc-card">
          <div className="acc-card-head"><h3>Par type de pépite</h3></div>
          <ul className="acc-types">
            {TAGS.map((t) => {
              const all = places.filter((p) => p.tags?.includes(t.id)); if (!all.length) return null;
              const n = all.filter((p) => visited.includes(p.id)).length; const c = Math.round((n / all.length) * 100);
              return <li key={t.id}><Ring pct={c}><TypeIcon name={t.type} size={24} /></Ring><span>{t.label}</span><b>{c} %</b><small>{n}/{all.length}</small></li>;
            })}
          </ul>
        </section>
        <section className="acc-card">
          <div className="acc-card-head"><h3>Par territoire</h3></div>
          <div className="acc-terr">
            {GRANDS_PAYS.map((g) => {
              const pays = g.pays.filter((r) => r.ids.length);
              const ids = pays.flatMap((r) => r.ids); if (!ids.length) return null;
              const n = ids.filter((id) => visited.includes(id)).length;
              return (
                <div key={g.id} className="acc-terr-group">
                  <div className="acc-terr-head"><span className="acc-flag acc-flag--lg"><TerritoryFlag region={g} /></span><strong>{g.label}</strong><small>{n}/{ids.length}</small><b>{Math.round((n / ids.length) * 100)} %</b></div>
                  <ul>
                    {pays.map((r) => {
                      const m = r.ids.filter((id) => visited.includes(id)).length; const c = Math.round((m / r.ids.length) * 100);
                      return <li key={r.id}><span className="acc-flag"><TerritoryFlag region={r} /></span><span className="acc-terr-name">{r.label}<small>{m}/{r.ids.length}</small></span><span className="acc-meter"><span style={{ width: `${c}%` }} /></span><b>{c} %</b></li>;
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}

function PlaceGrid({ list, kind, onOpen, onShare }) {
  const title = kind === 'done' ? 'Mes pépites visitées' : 'Ma to-do list';
  return (
    <section className="acc-sec">
      <div className="acc-sec-head">
        <h2>{title} <em>{list.length}</em></h2>
        {kind === 'done' && list.length > 0 && <button className="acc-share-btn" onClick={onShare}><Icon name="share" size={16} /><span>Partager</span></button>}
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
function ShareSheet({ stats, onClose }) {
  const [format, setFormat] = useState('post');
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
  const text = `J'ai déjà conquis ${stats.pct} % du Finistère sur GuideMe.bzh 🏴 Et toi, combien de pépites du bout du monde connais-tu ?`;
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
  const actions = [
    { id: 'story', label: 'Story', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r="0.6" fill="currentColor" /></svg>, run: () => shareFile('story', 'story') },
    { id: 'fb', label: 'Facebook', icon: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" /></svg>, run: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SITE())}&quote=${encodeURIComponent(text)}`, '_blank', 'noopener,width=600,height=640') },
    { id: 'copy', label: 'Copier le lien', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" /></svg>, run: async () => { try { await navigator.clipboard.writeText(`${text} ${SITE()}`); setMsg('Lien copié !'); } catch { setMsg('Copie impossible sur cet appareil.'); } } },
    { id: 'save', label: 'Enregistrer', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5" /><path d="M5 19h14" /></svg>, run: () => { download(format); setMsg('Image enregistrée.'); } },
  ];
  if (typeof navigator !== 'undefined' && navigator.share) actions.push({ id: 'more', label: 'Plus', icon: <Icon name="share" size={20} />, run: () => shareFile(format, format === 'story' ? 'story' : 'post') });
  return (
    <div className="share" role="dialog" aria-modal="true" aria-label="Partager ma conquête">
      <div className="share-scrim" onClick={onClose} />
      <div className="share-box">
        <div className="share-head">
          <h2>Partager ma conquête</h2>
          <button className="acc-close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={20} /></button>
        </div>
        <div className="seg seg--fill" role="tablist" aria-label="Format de l'image">
          {Object.entries(SHARE_FORMATS).map(([id, f]) => <button key={id} role="tab" aria-selected={format === id} className={format === id ? 'is-on' : ''} onClick={() => setFormat(id)}>{f.label}</button>)}
        </div>
        <div className={`share-preview share-preview--${format}`}>
          {img[format] ? <img src={img[format]} alt={`Aperçu : ${stats.pct} % du Finistère conquis`} /> : <span className="share-loading" />}
        </div>
        <ul className="share-actions">
          {actions.map((a) => <li key={a.id}><button onClick={a.run}><span className={`share-ico share-ico--${a.id}`}>{a.icon}</span>{a.label}</button></li>)}
        </ul>
        <p className={`share-msg ${msg ? 'is-on' : ''}`} role="status">{msg}</p>
      </div>
    </div>
  );
}

export default function AccountPage({ visited, wanted, tab: tab0 = 0, geoOn = false, onGeo = () => {}, onClose, onOpen }) {
  const [tab, setTab] = useState(tab0);
  const [share, setShare] = useState(false);
  const places = useMemo(() => PLACES.filter((p) => p.available), []);
  const done = places.filter((p) => visited.includes(p.id));
  const todo = wanted.map((id) => getPlace(id)).filter(Boolean);
  const pct = places.length ? Math.round((done.length / places.length) * 100) : 0;
  const grade = gradeOf(done.length, places.length);
  const [name, setName] = useState(() => { try { return localStorage.getItem(NAME_KEY) || ''; } catch { return ''; } });
  const [editing, setEditing] = useState(false);
  const saveName = (v) => { const n = v.trim().slice(0, 40); setName(n); setEditing(false); try { if (n) localStorage.setItem(NAME_KEY, n); else localStorage.removeItem(NAME_KEY); localStorage.setItem('guideme:initials', n ? n.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() : ''); } catch { /* stockage indisponible */ } };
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
              <p><b>{grade.title} du Penn-ar-Bed</b>{grade.next ? <> · plus que {grade.need} pépite{grade.need > 1 ? 's' : ''} pour passer {grade.next}</> : ' · tu as tout conquis !'}</p>
            </div>
            <button className="acc-edit" onClick={() => setEditing(true)}><Pencil /><span className="seg-long">Modifier le profil</span><span className="seg-short">Modifier</span></button>
          </div>
        </header>
        <div className="acc-body" ref={body}>
          {tab === 0 && <Conquest places={places} done={done} todo={todo} visited={visited} onShare={() => setShare(true)} />}
          {tab === 1 && <PlaceGrid list={done} kind="done" onOpen={onOpen} onShare={() => setShare(true)} />}
          {tab === 2 && <PlaceGrid list={todo} kind="want" onOpen={onOpen} />}
          {tab === 3 && <Settings geoOn={geoOn} onGeo={onGeo} />}
          {tab !== 3 && <p className="acc-note">Ta progression est enregistrée sur cet appareil.</p>}
        </div>
      </div>
      {share && <ShareSheet stats={stats} onClose={() => setShare(false)} />}
    </div>
  );
}
