// Pophover « Activer ma position », ouverte par le bouton de géolocalisation de la carte, accrochée à ce bouton
// (sous le bouton s'il est à droite de l'écran, à sa droite sinon). Pas de voile : la carte reste visible.
// Haut : pin animé, titre, bouton, mention de confidentialité. Pied : le match Léon vs Cornouaille (vote).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { TerritoryFlag } from './Territory.jsx';
import { GRANDS_PAYS } from '../data/meta.js';
import { useTeam, setTeam, useAuth, useApp, progress } from '../state/index.js';
import { TEAMS } from '../state/validate.js';
import { fetchTeamScore } from '../lib/teamScore.js';

// Pin GPS à l'hermine (dessin fourni, aplat jaune, trait noir) : il flotte, et des ondes s'élargissent au sol
function GeoPin() {
  return (
    <svg className="geo-pin" viewBox="0 0 160 112" width="160" height="112" aria-hidden="true">
      {[0, 1, 2].map((i) => <ellipse key={i} className="geo-pin-ring" cx="80" cy="94" rx="58" ry="12" style={{ animationDelay: `${i * 1.4}s` }} />)}
      <ellipse className="geo-pin-shadow" cx="80" cy="94" rx="13" ry="3.5" />
      <g className="geo-pin-float"><g transform="translate(-97.8 -30)">
        <path className="geo-pin-body" strokeWidth="4.46" d="M177.802 38C159.773 38 145.207 52.1584 145.207 69.6781C145.207 92.3927 177.802 117.45 177.802 117.45C177.802 117.45 210.397 92.3927 210.397 69.6781C210.397 52.1584 195.831 38 177.802 38Z" />
        <path className="geo-pin-shine" opacity=".55" d="M159.465 53.0535C163.539 47.9605 169.651 45.4141 175.762 45.4141" />
        <g className="geo-pin-herm" transform="translate(178.2 74) scale(.8) translate(-178.2 -74)">
          <path d="M168.818 86.9862L178.209 68.6562V94.4817L173.59 86.5003C173.535 86.4057 173.425 86.3577 173.318 86.382L169.095 87.3433C168.889 87.3903 168.721 87.1748 168.818 86.9862Z" />
          <path d="M187.604 86.9862L178.213 68.6562V94.4817L182.832 86.5003C182.887 86.4057 182.997 86.3577 183.104 86.382L187.326 87.3433C187.533 87.3903 187.701 87.1748 187.604 86.9862Z" />
          <path d="M174.781 59.382C174.672 59.2195 174.667 59.0078 174.77 58.8409L177.83 53.8669C178.025 53.5503 178.485 53.5503 178.679 53.8669L181.739 58.8409C181.842 59.0078 181.838 59.2195 181.728 59.382L178.668 63.9211C178.47 64.2144 178.039 64.2144 177.841 63.9211L174.781 59.382Z" />
          <path d="M180.472 66.9725C180.179 66.7745 180.179 66.3427 180.472 66.1447L185.006 63.0808C185.169 62.9711 185.38 62.9667 185.547 63.0696L190.515 66.1335C190.831 66.3285 190.831 66.7887 190.515 66.9837L185.547 70.0476C185.38 70.1505 185.169 70.146 185.006 70.0363L180.472 66.9725Z" />
          <path d="M175.915 66.9881C176.208 66.7901 176.208 66.3583 175.915 66.1603L171.38 63.0965C171.218 62.9868 171.007 62.9824 170.84 63.0852L165.872 66.1491C165.555 66.3441 165.555 66.8043 165.872 66.9993L170.84 70.0632C171.007 70.1661 171.218 70.1617 171.38 70.052L175.915 66.9881Z" />
        </g>
      </g></g>
    </svg>
  );
}

// Match Léon vs Cornouaille : un sélecteur sous chaque drapeau. Barre fine à 50/50 tant qu'il n'y a pas de chiffres ;
// au vote (dès que les pourcentages s'affichent), elle s'épaissit, glisse aux vrais pourcentages (comptes, fonction team_score), « VS » à la limite.
function TeamVote({ onSignIn }) {
  const team = useTeam();
  const { status, synced } = useAuth();
  // score : totaux du serveur ; base : camp de ce compte déjà compté dans ces totaux (connecté et synchronisé)
  const [score, setScore] = useState(null);
  const [base, setBase] = useState(null);
  useEffect(() => {
    let on = true;
    const known = status === 'signed' && synced ? progress.get().team?.id || null : null;
    fetchTeamScore().then((v) => { if (on) { setScore(v); setBase(known); } });
    return () => { on = false; };
  }, [status, synced]);
  // après un vote (ou son retrait) connecté : le camp part au compte (1,5 s) ; on relit les totaux pour qu'ils en tiennent compte
  useEffect(() => {
    if (status !== 'signed' || !synced) return;
    let on = true;
    const t = setTimeout(() => fetchTeamScore(true).then((v) => { if (on && v) { setScore(v); setBase(team); } }), 3000);
    return () => { on = false; clearTimeout(t); };
  }, [team, status, synced]);
  const [leon, corn] = TEAMS.map((id) => GRANDS_PAYS.find((g) => g.id === id));
  // le vote du joueur compte tout de suite à l'écran, même avant que le serveur l'ait reçu ; totaux
  // illisibles (hors ligne, fonction team_score absente) : on part de zéro, son vote seul est compté
  // pl : part du Léon affichée en chiffres ; bar : position de la jauge (bornée pour garder les deux couleurs)
  let pl = 50;
  if (team) {
    const c = { leon: 0, cornouaille: 0, ...score };
    if (base !== team) {
      if (base && c[base] > 0) c[base] -= 1;
      c[team] += 1;
    }
    const total = c.leon + c.cornouaille;
    if (total) pl = Math.round((c.leon / total) * 100);
  }
  const bar = Math.min(92, Math.max(8, pl));
  const pct = !!team;
  // tout le côté (drapeau + sélecteur) est cliquable : zone de clic plus large, surtout sur mobile ;
  // recliquer sur le camp coché retire le vote (la jauge revient fine, à 50/50, sans chiffres)
  const side = (g, i) => (
    <button className={`geo-team-side ${team === g.id ? 'is-on' : ''}`} role="radio" aria-checked={team === g.id} aria-label={`Je joue pour ${i ? 'la ' : 'le '}${g.label}`} data-track={`camp-${g.id}`} onClick={() => setTeam(team === g.id ? null : g.id)}>
      <span className="geo-vs-flag"><TerritoryFlag region={g} /></span>
      <span className="geo-team-pick" aria-hidden="true">{team === g.id && <Icon name="check" size={14} stroke={3} />}</span>
    </button>
  );
  return (
    <div className={`geo-team ${pct ? 'is-voted' : ''}`} role="radiogroup" aria-label="Léon ou Cornouaille ?" style={{ '--leon': leon.color, '--corn': corn.color, '--pl': `${bar}%` }}>
      {side(leon, 0)}
      <div className="geo-team-mid">
        <div className="geo-team-bar" role="img" aria-label={pct ? `Léon ${pl} %, Cornouaille ${100 - pl} %` : 'Léon et Cornouaille à égalité'}>
          {/* un camp à 0 % n'affiche pas de chiffre : sa part de jauge est trop courte (le VS la couvre) */}
          <span className="geo-team-l">{pct && pl > 0 && <b>{pl}&nbsp;%</b>}</span>
          <span className="geo-team-r">{pct && pl < 100 && <b>{100 - pl}&nbsp;%</b>}</span>
          <b className="geo-team-x" aria-hidden="true">VS</b>
        </div>
        <p aria-live="polite">{team
          ? <b>Ton point va {team === 'leon' ? 'au Léon' : 'à la Cornouaille'}&nbsp;!</b>
          : <><b>Léon ou Cornouaille&nbsp;?</b><br />Marque un point pour ta team.</>}</p>
      </div>
      {side(corn, 1)}
      {team && status !== 'signed' && <button className="geo-team-link" data-track="camp-connexion" onClick={onSignIn}>Connecte-toi pour qu'il soit comptabilisé</button>}
    </div>
  );
}

// Position de la pophover d'après le bouton de géoloc de la carte
const GAP = 12;
function place(el) {
  const btn = document.querySelector('.tool-btn--locate');
  if (!btn || !el) return null;
  const b = btn.getBoundingClientRect();
  const vw = window.innerWidth, vh = window.innerHeight;
  if (b.left > vw / 2) return { top: b.bottom + GAP, right: Math.max(GAP, vw - b.right) };
  const h = el.offsetHeight;
  const top = Math.max(GAP, Math.min(b.top + b.height / 2 - h / 2, vh - h - GAP));
  return { top, left: b.right + GAP, maxWidth: vw - b.right - GAP * 2 };
}

export default function GeoPrompt({ denied = false, onAccept, onClose, onSignIn }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);
  // « Me localiser » ne choisit pas de camp à la place du joueur : aucun camp coché tant qu'il n'a pas cliqué
  const geo = useApp('geo');
  useLayoutEffect(() => {
    const up = () => setPos(place(ref.current));
    up();
    window.addEventListener('resize', up);
    return () => window.removeEventListener('resize', up);
  }, [denied]);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <>
      <div className="geo-pop-catch" onClick={onClose} />
      <div ref={ref} className="geo-pop" role="dialog" aria-modal="false" aria-labelledby="geo-title" style={pos || { visibility: 'hidden' }}>
        <button className="geo-pop-x" onClick={onClose} aria-label="Fermer"><Icon name="close" size={14} stroke={2.5} /></button>
        <div className="geo-pop-main">
          <GeoPin />
          <h2 id="geo-title">Et toi, tu joues d'où&nbsp;?</h2>
          <p>Repère les pépites autour de toi.</p>
          {geo.on
            ? <button className="geo-btn geo-btn--go is-on" data-track="geoloc-recentrer" onClick={onAccept}><i className="geo-btn-dot" aria-hidden="true" />Localisé</button>
            : <button className="geo-btn geo-btn--go" data-track="geoloc-accepter" onClick={onAccept}><Icon name="navigate" size={16} />Me localiser</button>}
          <small className="geo-pop-priv"><Icon name="lock" size={12} />Ta position reste sur ton appareil</small>
          {(denied || geo.denied) && !geo.on && <p className="geo-denied">La localisation est bloquée pour ce site. Autorise-la dans les réglages de ton navigateur, puis réessaie.</p>}
        </div>
        <div className="geo-pop-foot">
          <TeamVote onSignIn={onSignIn} />
        </div>
      </div>
    </>
  );
}
