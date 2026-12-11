// Fiche : frise des repères.
import { useMemo, useState } from 'react';
import Icon from '../Icon.jsx';
import TypeIcon from '../TypeIcon.jsx';

// Année numérique d'un repère (« 1907 », « v. 1680 », « −465 000 »…), null pour « Néolithique », « XVe s. »
const yearNum = (y) => { const m = String(y).replace(/\s/g, '').match(/^(?:v\.)?([−-]?\d+)/); return m ? Number(m[1].replace('−', '-')) : null; };

const fmtInt = (n) => n.toLocaleString('fr-FR').replace(/ /g, ' ');

// « il y a 118 ans », « il y a 465 000 ans » ; pour les siècles et périodes : null
function agoLabel(y) {
  const n = yearNum(y);
  if (n == null) return null;
  const d = new Date().getFullYear() - n;
  if (d <= 0) return 'cette année';
  // très ancien ou daté « vers » : ordre de grandeur seulement
  if (d >= 10000) return `il y a environ ${fmtInt(Math.round(d / 1000) * 1000)} ans`;
  if (/^v\./.test(String(y).trim())) return `il y a environ ${fmtInt(Math.round(d / 10) * 10)} ans`;
  return d === 1 ? 'il y a 1 an' : `il y a ${fmtInt(d)} ans`;
}

// Type d'événement d'un repère (icône sur l'axe + libellé coloré dans la carte), d'après son texte
const EVENT_KINDS = [
  [/naufrage|coule|sombr|morts\b|victimes/, 'Naufrage', { icon: 'warnSolid' }],
  [/allemand|guerre|de gaulle|résistance|libération|anglais|siège|pris[e]? par|pillé|ligue|reprend/, 'Guerre', { icon: 'flagSolid' }],
  [/tempête|vague|foudre|incendie|submerge|arrache|abat/, 'Tempête', { type: 'nature' }],
  [/gardien|relève|automatis|exorcis|séjour/, 'Gardiens', { icon: 'usersSolid' }],
  [/allumage|allumé|feu\b|lanterne|optique|brûleur|radiophare|électrifi|lampe/, 'Le feu', { type: 'phare' }],
  [/chantier|construction|travaux|maçonnerie|pierres|bâti|achèvement|décret|décide|retenu|môle|remparts|moulin/, 'Chantier', { icon: 'bricksSolid' }],
  [/classé|classement|monument|label|grand site|inscri|préféré/, 'Patrimoine', { icon: 'medalSolid' }],
  [/film|tournage|photo|roman|peintre|gauguin|artiste|musée|festival|écrivain|décrit|évoque|publie|timbre|série/, 'Culture', { icon: 'filmSolid' }],
  [/sardine|conserverie|pêche|port\b|viviers|bateaux|sauvetage|canot/, 'La mer', { type: 'port' }],
  [/chapelle|église|saint|abbaye|moines|prieuré|croix|ermite|oracle/, 'Sacré', { type: 'histoire' }],
  [/feu maîtrisé|combustion|foyer|dolmen|néolithique|fossé|tectonique|murs de granit/, 'Préhistoire', { type: 'prehistoire' }],
];

function eventKind(t) {
  const l = t.toLowerCase();
  const k = EVENT_KINDS.find(([rx]) => rx.test(l));
  return k ? { label: k[1], ...k[2] } : { label: 'Histoire', type: 'hermine' };
}

const KindIcon = ({ kind, size = 12 }) => (kind.type ? <TypeIcon name={kind.type} size={size} /> : <Icon name={kind.icon} size={size} stroke={2} />);

// Phrases de la fiche qui parlent d'un repère (même année), pour le bouton « En savoir plus »
function yearContext(item, texts) {
  const y = String(item.year).replace(/^v\.\s*/, '').trim();
  if (!/^\d{3,4}$/.test(y)) return [];
  const rx = new RegExp(`(^|[^\\d])${y}([^\\d]|$)`);
  const out = [];
  texts.forEach((t) => (t.match(/[^.!?]+[.!?»]*/g) || []).forEach((sen) => {
    const x = sen.trim();
    if (x.length > 30 && rx.test(x) && !out.includes(x) && x !== item.text) out.push(x);
  }));
  return out.slice(0, 2);
}

// Repères : frise (option C). Un axe avec toutes les pastilles ; en dessous, sans fond ni carte, une seule ligne :
// l'année du repère choisi (survol sur ordinateur, toucher ou flèches partout), son type, sa phrase et les flèches.
export function Timeline({ items, linkify = (t) => t, texts = [], onMore }) {
  const [info, setInfo] = useState(false);
  const [cur, setCur] = useState(0);
  const n = items.length;
  const x = (i) => (n > 1 ? (i / (n - 1)) * 100 : 50);
  const go = (d) => { setInfo(false); setCur((c) => Math.max(0, Math.min(n - 1, c + d))); };
  const ctx = useMemo(() => items.map((it) => yearContext(it, texts)), [items, texts]);
  const it = items[cur];
  const kind = eventKind(it.text);
  const ago = agoLabel(it.year);
  return (
    <section id="sec-reperes" data-nav="reperes" className="section tlx" data-chap="Dates clés">
      <div className="section-head"><h2>Dates clés</h2></div>
      <div className="tlx-box" onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
        <div className="tlx-axis">
          <span className="tlx-line" aria-hidden="true"><span className="tlx-fill" style={{ width: `${x(cur)}%` }} /></span>
          <ol className="tlx-stops">
            {items.map((s, i) => (
              <li key={s.year + s.text} style={{ left: `${x(i)}%` }} className={`${i === cur ? 'is-on' : ''} ${i < cur ? 'is-past' : ''} ${i === 0 ? 'is-first' : ''} ${i === n - 1 ? 'is-last' : ''}`}>
                <button onMouseEnter={() => { if (i !== cur) { setInfo(false); setCur(i); } }} onFocus={() => setCur(i)} onClick={() => setCur(i)} aria-label={`${s.year} : ${s.text}`} aria-current={i === cur}>
                  <span className="tlx-dot" aria-hidden="true"><KindIcon kind={eventKind(s.text)} size={13} /></span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="tlx-ends" aria-hidden="true"><span>{items[0].year}</span><span>{items[n - 1].year}</span></div>
        <div className="tlx-now" aria-live="polite">
          <span className="tlx-now-year" key={`y${cur}`}>{it.year}</span>
          <div className="tlx-now-body" key={`b${cur}`}>
            <span className="tlx-now-kind"><KindIcon kind={kind} size={13} /> {kind.label}{ago && ` · ${ago}`}</span>
            <p>{linkify(it.text)}</p>
            {ctx[cur].length > 0 && (
              <div className={`tlx-more ${info ? 'is-open' : ''}`}>
                <button className="tlx-info" onClick={() => setInfo((v) => !v)} aria-expanded={info}>
                  <Icon name="info" size={14} stroke={2} /> {info ? 'Masquer' : 'En savoir plus'}
                </button>
                {info && (
                  <div className="tlx-pop" role="note">
                    <span className="tlx-pop-k">Dans la fiche</span>
                    {ctx[cur].map((t) => <p key={t}>{linkify(t)}</p>)}
                    {onMore && <button className="uniq-link" onClick={() => onMore(it)}>Lire le passage<Icon name="chevron" size={12} stroke={2.6} /></button>}
                  </div>
                )}
              </div>
            )}
          </div>
          <span className="tlx-nav">
            <button onClick={() => go(-1)} disabled={cur === 0} aria-label="Repère précédent"><Icon name="chevron" size={14} stroke={2.6} dir="left" /></button>
            <button onClick={() => go(1)} disabled={cur === n - 1} aria-label="Repère suivant"><Icon name="chevron" size={14} stroke={2.6} /></button>
          </span>
        </div>
      </div>
    </section>
  );
}
