// Anneau de progression (Mon compte, popup de progression) : piste + arc proportionnel au pourcentage,
// contenu centré. `cls` donne le préfixe des classes (acc-ring, pm-ring…) ; `track` / `arc` : couleurs
// passées en attributs quand le style ne les fixe pas.
export default function Ring({ cls, pct = 0, size, stroke = 6, track, arc, children }) {
  const r = (size - stroke) / 2;
  const L = 2 * Math.PI * r;
  const c = size / 2;
  return (
    <span className={cls} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        <circle cx={c} cy={c} r={r} fill="none" className={track ? undefined : `${cls}-track`} stroke={track} strokeWidth={stroke} />
        <circle cx={c} cy={c} r={r} fill="none" className={arc ? undefined : `${cls}-arc`} stroke={arc} strokeWidth={stroke} strokeLinecap="round" opacity={pct > 0 ? 1 : 0}
          strokeDasharray={`${(Math.max(pct, pct > 0 ? 2 : 0) / 100) * L} ${L}`} transform={`rotate(-90 ${c} ${c})`} />
      </svg>
      <span className={`${cls}-in`}>{children}</span>
    </span>
  );
}
