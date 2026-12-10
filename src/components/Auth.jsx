// Connexion / création de compte : une seule porte d'entrée, sans mot de passe.
// Google en un clic, ou un code à 6 chiffres reçu par e-mail (même parcours pour un nouveau compte).
// Même pop-up que « Activer ma position » (GeoPrompt) : classes geo-* partagées.
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { BrandMark } from './Brand.jsx';
import SafeImg from './SafeImg.jsx';
import { sized } from '../lib/img.js';
import { signInWithGoogle, sendCode, verifyCode, authError, useAuth, usePref, setPref, isDev } from '../state/index.js';

const BASE = import.meta.env.BASE_URL;
// Connexion par code e-mail : seulement quand l'envoi d'e-mails est branché (SMTP, docs/comptes.md) ou en mode test
const EMAIL_LOGIN = isDev() || import.meta.env.VITE_AUTH_EMAIL === '1';
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// place : pop-up du 11e « Déjà visité » sans compte (maquette Figma « Web 382px » / « Mobile 356px ») :
// photo de la pépite à cocher, tampon VISITÉ, titre « Crée ton compte… », atouts, Google / e-mail, « Plus tard »
export default function Auth({ onClose, onGuest, place }) {
  const { status, synced } = useAuth();
  const name = usePref('name');
  const [step, setStep] = useState('start'); // start → code → (name) → fini
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [first, setFirst] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [wait, setWait] = useState(0); // secondes avant de pouvoir renvoyer un code
  const codeRef = useRef(null);

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  useEffect(() => { if (!wait) return undefined; const t = setTimeout(() => setWait(wait - 1), 1000); return () => clearTimeout(t); }, [wait]);
  // Connecté et progression fusionnée : on demande le prénom s'il manque, sinon c'est fini
  useEffect(() => {
    if (status !== 'signed' || !synced) return;
    if (name) onClose(); else setStep('name');
  }, [status, synced]); // eslint-disable-line react-hooks/exhaustive-deps

  const run = async (f) => { setErr(''); setBusy(true); try { await f(); } catch (e) { setErr(authError(e)); } finally { setBusy(false); } };
  const google = () => run(signInWithGoogle);
  const askCode = (e) => {
    e?.preventDefault();
    if (!EMAIL.test(email.trim())) { setErr('Entre une adresse e-mail valide, par exemple anne@gmail.com.'); return; }
    run(async () => { await sendCode(email); setCode(''); setStep('code'); setWait(30); setTimeout(() => codeRef.current?.focus(), 50); });
  };
  const check = (v) => run(async () => { await verifyCode(email, v); });
  const onCode = (v) => { const c = v.replace(/\D/g, '').slice(0, 6); setCode(c); setErr(''); if (c.length === 6) check(c); };
  const saveName = (e) => { e.preventDefault(); const n = first.trim().slice(0, 40); if (!n) return; setPref({ name: n }); onClose(); };

  return (
    <div className="geo-prompt auth" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <div className="geo-scrim" onClick={onClose} />
      <div className={`geo-box ${step === 'start' ? (place ? 'gate-box' : 'auth-has-cover') : ''} ${place ? 'is-gate' : ''}`}>
        <button className="auth-close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={place ? 14 : 18} stroke={place ? 2 : 2.4} /></button>
        {/* mini-couverture GuideMe.bzh : la carte du Finistère (même image que la popup d'accueil) sous un voile noir, logo par-dessus */}
        {step === 'start' && place && (
          <div className="gate-cover" aria-hidden="true">
            <span className="gate-photo">{(place.hero?.src || place.thumb) && <SafeImg src={sized(place.hero?.src || place.thumb, 480)} alt="" width="156" height="156" />}</span>
            <img className="gate-stamp" src={`${BASE}stamp-visite-photo.svg`} alt="" width="146" height="101" />
          </div>
        )}
        {step === 'start' && !place && (
          <div className="auth-cover" aria-hidden="true" style={{ backgroundImage: `url(${BASE}map-preview.webp)` }}>
            <BrandMark className="auth-logo" />
          </div>
        )}
        <div className="geo-body">
          {step === 'start' && place && (
            <>
              <h2 id="auth-title">Crée ton compte pour continuer ta conquête</h2>
              <p>et tamponner ta 11<sup>e</sup> pépite&nbsp;!</p>
              <ul className="gate-perks">
                {['100 % gratuit', 'Zéro pub', 'Sans mot de passe'].map((t) => <li key={t}><Icon name="check" size={14} stroke={3} />{t}</li>)}
              </ul>
              <button className="auth-google" data-track="gate-google" onClick={google} disabled={busy}><img src={`${BASE}icons/google.svg`} alt="" width="18" height="18" />Continuer avec Google</button>
              {EMAIL_LOGIN && (
                <>
                  <div className="auth-or"><span>ou</span></div>
                  <form onSubmit={askCode} noValidate>
                    <input id="auth-email" className="auth-input" type="email" inputMode="email" autoComplete="email" placeholder="Ton e-mail" aria-label="Ton e-mail" value={email} onChange={(e) => { setEmail(e.target.value); setErr(''); }} />
                    <button className="geo-btn geo-btn--go auth-submit" data-track="gate-email" disabled={busy}><span>Recevoir mon code<span className="gate-m"> par email</span></span></button>
                  </form>
                </>
              )}
            </>
          )}
          {step === 'start' && !place && (
            <>
              <h2 id="auth-title">Ton Penn&#8209;ar&#8209;Bed en poche</h2>
              <p>Ta conquête te suit sur tous tes écrans.</p>
              <button className="auth-google" data-track="connexion-google" onClick={google} disabled={busy}><img src={`${BASE}icons/google.svg`} alt="" width="18" height="18" />Continuer avec Google</button>
              {EMAIL_LOGIN && (
                <>
                  <div className="auth-or"><span>ou</span></div>
                  <form onSubmit={askCode} noValidate>
                    <label className="auth-label" htmlFor="auth-email">Ton e-mail</label>
                    <input id="auth-email" className="auth-input" type="email" inputMode="email" autoComplete="email" placeholder="anne@gmail.com" value={email} onChange={(e) => { setEmail(e.target.value); setErr(''); }} />
                    <button className="geo-btn geo-btn--go auth-submit" data-track="connexion-email" disabled={busy}><Icon name="mail" size={16} />Recevoir mon code</button>
                  </form>
                  <p className="auth-note">Pas de mot de passe : on t'envoie un code à 6 chiffres. Nouveau ? Ton compte est créé au passage.</p>
                </>
              )}
              <p className="auth-note auth-privacy">Zéro pub, aucune revente de tes données. <a href={`${BASE}confidentialite/`} target="_blank" rel="noreferrer">En savoir plus</a></p>
            </>
          )}
          {step === 'code' && (
            <>
              <span className="auth-ico" aria-hidden="true"><Icon name="mail" size={22} /></span>
              <h2 id="auth-title">Regarde tes e-mails</h2>
              <p>Entre le code à 6 chiffres envoyé à <b>{email.trim()}</b>.</p>
              <input ref={codeRef} className="auth-input auth-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="••••••" aria-label="Code à 6 chiffres" value={code} onChange={(e) => onCode(e.target.value)} disabled={busy} />
              <div className="auth-links">
                <button onClick={() => { setStep('start'); setErr(''); }}>Changer d'adresse</button>
                <button onClick={() => askCode()} disabled={wait > 0 || busy}>{wait ? `Renvoyer le code (${wait} s)` : 'Renvoyer le code'}</button>
              </div>
            </>
          )}
          {step === 'name' && (
            <form onSubmit={saveName}>
              <span className="auth-ico" aria-hidden="true"><Icon name="flag" size={22} /></span>
              <h2 id="auth-title">Bienvenue à bord !</h2>
              <p>Comment tu t'appelles ? Ton prénom s'affiche sur ta conquête.</p>
              <input className="auth-input" autoComplete="given-name" placeholder="Ton prénom" value={first} onChange={(e) => setFirst(e.target.value)} autoFocus />
              <button className="geo-btn geo-btn--go auth-submit" disabled={!first.trim()}>C'est parti</button>
            </form>
          )}
          {err && <p className="geo-denied" role="alert">{err}</p>}
          {step === 'start' && <button className="auth-guest" data-track={place ? 'gate-plus-tard' : 'continuer-sans-compte'} onClick={onGuest}>{place ? 'Plus tard' : 'Continuer sans compte'}</button>}
          {isDev() && !place && <p className="auth-note">Mode test : comptes simulés sur cet appareil (code 123456).</p>}
        </div>
      </div>
    </div>
  );
}
