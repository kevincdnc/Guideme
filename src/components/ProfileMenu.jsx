import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import useHoverOpen from '../hooks/useHoverOpen.js';
import SafeImg from './SafeImg.jsx';
import { sized } from '../lib/img.js';
import { useVisited, useTodo, usePref, initialsOf, useAuth, signOut, isDev, AUTH_CONFIGURED } from '../state/index.js';
const Auth = lazy(() => import('./Auth.jsx'));
import { getPlace } from '../data/placesLight.js';

// Profil : avatar dans la barre noire ; ouvre la liste des favoris (étoile des fiches)
// Avatar par défaut : silhouette blanche sur fond gris
function AvatarPlaceholder() {
  return (
    <svg className="avatar-ph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="7.6" r="3.4" />
      <path d="M5.5 19.5c1.2-3.3 3.6-5 6.5-5s5.3 1.7 6.5 5" />
    </svg>
  );
}
export default function ProfileMenu({ onOpen, onAccount }) {
  const [fav, toggleFav] = useTodo();
  const [visitedIds] = useVisited();
  const name = usePref('name');
  const [open, setOpen] = useState(false);
  const { status, user } = useAuth();
  const initials = initialsOf(name || user?.name || '') || (user?.email?.[0] || '').toUpperCase();
  // Pas connecté : l'avatar ouvre la connexion (dès que les comptes sont ouverts, ou en mode test)
  const guest = status !== 'signed' && (AUTH_CONFIGURED || isDev());
  const [signIn, setSignIn] = useState(false);
  const hoverOpen = useHoverOpen(setOpen);
  const hoverProfile = guest ? {} : hoverOpen;
  const avatar = user?.avatar ? <img className="profile-photo" src={user.avatar} alt="" referrerPolicy="no-referrer" /> : null;
  const boxRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (boxRef.current?.contains(e.target)) return; if (window.innerWidth < 900 && e.target.closest?.('.map, .map-tools, .zoom-chip')) return; /* mobile : la carte reste jouable */ setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);
  const list = fav.map((id) => getPlace(id)).filter(Boolean);
  const visitedList = visitedIds.map((id) => getPlace(id)).filter(Boolean);
  return (
    <div className="profile" ref={boxRef} {...hoverProfile}>
      <button className={`profile-btn ${open ? 'is-open' : ''}`} data-track="avatar" onClick={() => (guest && !open ? setSignIn(true) : setOpen((o) => !o))} aria-label={guest ? 'Me connecter' : 'Ma conquête et ma to-do list'} aria-expanded={open}>
        {/* pas connecté : silhouette (le clic ouvre la connexion) ; connecté : photo ou initiales, et le menu */}
        {guest ? <AvatarPlaceholder /> : avatar || (initials ? <span className="profile-initials">{initials}</span> : <AvatarPlaceholder />)}
      </button>
      {signIn && <Suspense fallback={null}><Auth onClose={() => setSignIn(false)} onGuest={() => { setSignIn(false); setOpen(true); }} /></Suspense>}
      {open && (
        <div className="profile-menu">
          <button className="profile-id" onClick={() => { setOpen(false); onAccount(); }}>
            <span className="profile-avatar">{avatar || initials || <AvatarPlaceholder />}</span>
            <span><strong>Mon compte</strong><small>{user?.email || 'Enregistrée sur cet appareil'}</small></span>
            <Icon name="chevron" size={16} />
          </button>
          <strong className="profile-title profile-title--done"><Icon name="check" size={16} stroke={2.6} /> Mes pépites visitées <em>{visitedList.length}</em></strong>
          {visitedList.length === 0 && <p className="profile-empty">Et si on commençait ? Retrouve ici les pépites que tu as déjà visitées.</p>}
          <ul className="profile-list--done">
            {visitedList.slice(0, 4).map((p) => (
              <li key={p.id}>
                <button className="profile-item" onClick={() => { setOpen(false); onOpen(p.id); }}>
                  <span className="profile-thumb">{(p.thumb || p.hero) && <SafeImg src={sized(p.thumb || p.hero.src, 120)} alt="" />}</span>
                  <span>{p.shortTitle}<small>{p.commune.split(' · ')[0]}</small></span>
                </button>
              </li>
            ))}
          </ul>
          {visitedList.length > 4 && <button className="profile-more" onClick={() => { setOpen(false); onAccount(1); }}>Voir les {visitedList.length} pépites visitées</button>}
          <strong className="profile-title"><Icon name="star" size={16} /> Ma to-do list <em>{list.length}</em></strong>
          {list.length === 0 && <p className="profile-empty">Le bout du monde t'attend ! Ajoute les pépites que tu aimerais découvrir.</p>}
          <ul>
            {list.map((p) => (
              <li key={p.id}>
                <button className="profile-item" onClick={() => { setOpen(false); onOpen(p.id); }}>
                  <span className="profile-thumb">{(p.thumb || p.hero) && <SafeImg src={sized(p.thumb || p.hero.src, 120)} alt="" />}</span>
                  <span>{p.shortTitle}<small>{p.commune.split(' · ')[0]}</small></span>
                </button>
                <button className="profile-remove" onClick={() => toggleFav(p.id)} aria-label={`Retirer ${p.shortTitle} de ma to-do list`}><Icon name="close" size={14} stroke={2.4} /></button>
              </li>
            ))}
          </ul>
          {status === 'signed' && <button className="profile-logout" onClick={() => { setOpen(false); signOut(); }}><Icon name="back" size={16} />Se déconnecter</button>}
        </div>
      )}
    </div>
  );
}
