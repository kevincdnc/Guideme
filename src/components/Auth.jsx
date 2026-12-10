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
  const [info, setInfo] = useState(false); // infobulle des mentions (connexion de base)
  const [mail, setMail] = useState(false); // connexion de base : champ e-mail ouvert par le lien discret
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
      <div className={`geo-box ${step === 'start' ? (place ? 'gate-box' : 'gate-box login-box') : ''} ${place ? 'is-gate' : ''}`}>
        <button className="auth-close" onClick={onClose} aria-label="Fermer"><Icon name="close" size={step === 'start' ? 14 : 18} stroke={step === 'start' ? 2.5 : 2.4} /></button>
        {step === 'start' && place && (
          <div className="login-cover" aria-hidden="true">
          <BrandMark className="auth-logo" />
          <div className="gate-cover">
            <span className="gate-photo">{(place.hero?.src || place.thumb) && <SafeImg src={sized(place.hero?.src || place.thumb, 480)} alt="" width="156" height="156" />}</span>
            <img className="gate-stamp" src={`${BASE}stamp-visite-photo.svg`} alt="" width="146" height="101" />
          </div>
          </div>
        )}
        {/* connexion de base : les mentions (données, mode test) rangées dans une infobulle en haut à gauche,
            ouverte au survol ou au toucher, pour garder le bas de la pop-up aéré */}
        {step === 'start' && (
          <div className={`auth-info ${info ? 'is-open' : ''}`}>
            <button className="auth-info-btn" aria-label="Tes données" aria-expanded={info} onClick={() => setInfo(!info)}><Icon name="info" size={16} /></button>
            <div className="auth-info-tip" role="note">
              Aucune revente de tes données. <a href={`${BASE}confidentialite/`} target="_blank" rel="noreferrer">En savoir plus</a>
              {isDev() && <><br />Mode test : comptes simulés sur cet appareil (code 123456).</>}
            </div>
          </div>
        )}
        {step === 'start' && !place && (
          // connexion de base (avatar, « Voir toutes mes stats », vote) : logo GuideMe.bzh puis l'illustration
          // « Ma conquête du Finistère » + photo tamponnée (dessinée sur Figma, design/illustrations/login-basic.svg)
          <div className="login-cover" aria-hidden="true">
            <BrandMark className="auth-logo" />
            <img className="login-illu" src={`${BASE}login-illu.webp`} alt="" width="356" height="228" />
          </div>
        )}
        <div className="geo-body">
          {step === 'start' && place && (
            <>
              <h2 id="auth-title">Continue ta conquête&nbsp;!</h2>
              <p>Crée ton compte pour tamponner ta 11<sup>e</sup> pépite.</p>
              <ul className="gate-perks">
                {['100 % gratuit', 'Zéro pub', 'Sans mot de passe'].map((t) => <li key={t}><Icon name="check" size={14} stroke={3} />{t}</li>)}
              </ul>
              <button className="auth-google" data-track="gate-google" onClick={google} disabled={busy}><img src={`${BASE}icons/google.svg`} alt="" width="18" height="18" />Continuer avec Google</button>
              {EMAIL_LOGIN && !mail && !email && (
                <button className="auth-mail" data-track="gate-email-lien" onClick={() => { setMail(true); setTimeout(() => document.getElementById('auth-email')?.focus(), 50); }}>Pas de compte Google&nbsp;? <u>Continuer avec un e-mail</u></button>
              )}
              {EMAIL_LOGIN && (mail || email) && (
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
              <h2 id="auth-title">Connecte-toi à GuideMe</h2>
              <p>Retrouve tes pépites et tes stats sur tous tes appareils.<br className="login-br" /> Nouveau ou déjà inscrit, c'est le même bouton.</p>
              <ul className="gate-perks">
                {['100 % gratuit', 'Zéro pub', 'Sans mot de passe'].map((t) => <li key={t}><Icon name="check" size={14} stroke={3} />{t}</li>)}
              </ul>
              <button className="auth-google" data-track="connexion-google" onClick={google} disabled={busy}><img src={`${BASE}icons/google.svg`} alt="" width="18" height="18" />Continuer avec Google</button>
              {/* l'e-mail reste possible (pas de compte Google, iPhone…) mais discret : un lien qui ouvre le champ */}
              {EMAIL_LOGIN && !mail && !email && (
                <button className="auth-mail" data-track="connexion-email-lien" onClick={() => { setMail(true); setTimeout(() => document.getElementById('auth-email')?.focus(), 50); }}>Pas de compte Google&nbsp;? <u>Continuer avec un e-mail</u></button>
              )}
              {EMAIL_LOGIN && (mail || email) && (
                <>
                  <div className="auth-or"><span>ou</span></div>
                  <form onSubmit={askCode} noValidate>
                    <input id="auth-email" className="auth-input" type="email" inputMode="email" autoComplete="email" placeholder="Ton e-mail" aria-label="Ton e-mail" value={email} onChange={(e) => { setEmail(e.target.value); setErr(''); }} />
                    <button className="geo-btn geo-btn--go auth-submit" data-track="connexion-email" disabled={busy}><span>Recevoir mon code<span className="gate-m"> par email</span></span></button>
                  </form>
                </>
              )}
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
          {isDev() && !place && step !== 'start' && <p className="auth-note">Mode test : comptes simulés sur cet appareil (code 123456).</p>}
        </div>
      </div>
    </div>
  );
}
