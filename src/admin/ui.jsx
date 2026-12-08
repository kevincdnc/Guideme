// Briques d'interface partagées des onglets du Studio (styles : studio.css).
import { useState } from 'react';
import { GATE, signIn, signOut } from './adminAuth.js';

// Titre de section : pastille, titre, compteur, actions à droite (comme le back-office Printrace)
export function Section({ title, count, actions, children, hint }) {
  return (
    <section className="st-sec">
      <div className="st-sec-head">
        <span className="st-sec-dot" />
        <h2>{title}</h2>
        {count != null && <span className="st-sec-count">{count}</span>}
        {actions && <div className="st-sec-actions">{actions}</div>}
      </div>
      {hint && <p className="st-sec-hint">{hint}</p>}
      {children}
    </section>
  );
}

// Valeur à recopier ailleurs (Supabase, Google Cloud…)
export function Copy({ v }) {
  const [ok, setOk] = useState(false);
  return (
    <span className="st-copy">
      <code>{v}</code>
      <button type="button" onClick={() => navigator.clipboard?.writeText(v).then(() => { setOk(true); setTimeout(() => setOk(false), 1200); }).catch(() => {})}>{ok ? 'Copié' : 'Copier'}</button>
    </span>
  );
}

// Compte connecté, en haut à droite des onglets App
export function Who({ email }) {
  if (!email) return null;
  return <span className="st-who"><i />{email}<button type="button" onClick={signOut}>Se déconnecter</button></span>;
}

// Écran d'attente : connexion, compte non autorisé, base pas à jour…
export function Gate({ phase, tab, msg, children }) {
  const [t, d] = GATE[phase] || ['Chargement impossible', msg || ''];
  return (
    <div className="st-card st-gate">
      <b>{t}</b>
      {d && <p>{d}</p>}
      <div className="st-gate-actions">
        {phase === 'signin' && <button className="st-btn st-btn--primary" onClick={() => signIn(tab)}>Se connecter avec Google</button>}
        {(phase === 'not_admin' || phase === 'error') && <button className="st-btn st-btn--ghost" onClick={signOut}>Changer de compte</button>}
        {children}
      </div>
    </div>
  );
}

export const day = (t, o = { day: 'numeric', month: 'short', year: '2-digit' }) => (t ? new Date(t).toLocaleDateString('fr-FR', o) : '');
export const ago = (t) => {
  if (!t) return '';
  const m = Math.round((Date.now() - new Date(t).getTime()) / 6e4);
  return m < 1 ? 'à l’instant' : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : m < 2880 ? 'hier' : day(t, { day: 'numeric', month: 'short' });
};
export const num = (n) => Math.round(n || 0).toLocaleString('fr-FR');
