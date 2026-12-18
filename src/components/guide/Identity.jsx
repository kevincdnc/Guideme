// Fiche : carte d'identité (commune, adresse, accessibilité, fiche technique des phares).
import { ADDRESSES } from '../../data/addresses.js';
import { TAGS, grandPaysOf, primaryTagOf, regionOf } from '../../data/meta.js';
import Icon from '../Icon.jsx';
import { Logo as ProtLogo, PROT_TYPES, ProtTip, protectionsOf, tipOf } from '../Protections.jsx';
import { TerritoryFlag } from '../Territory.jsx';
import TypeIcon from '../TypeIcon.jsx';
import { MiniMap } from './MiniMap.jsx';
import { BASE } from './parts.jsx';
import { withAi } from '../../lib/mediaInfo.js';
import { RouteMenu } from './Route.jsx';
import GoIcon from './GoIcon.jsx';

// Épingle pleine (même jeu d'icônes que les types de spots) : commune et adresse de la carte d'identité
function MarkerPin({ size = 18 }) {
  return (
    <svg className="marker-pin" width={Math.round(size * 70 / 86)} height={size} viewBox="0 0 70 86" fill="none" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M0 35C0 15.67 15.67 0 35 0C54.33 0 70 15.67 70 35C70 47.1298 63.2183 55.8658 56.2775 63.095C54.6027 64.8393 52.8752 66.5382 51.2055 68.1803L50.9887 68.3935C49.2363 70.1171 47.5509 71.7794 45.9634 73.4524C42.7719 76.8158 40.166 80.0304 38.4783 83.4058C37.8196 84.7233 36.473 85.5556 35 85.5556C33.527 85.5556 32.1804 84.7233 31.5217 83.4058C29.834 80.0304 27.2281 76.8158 24.0366 73.4524C22.449 71.7794 20.7637 70.1171 19.0113 68.3935L18.7942 68.18C17.1244 66.5379 15.3973 64.8393 13.7225 63.095C6.7817 55.8658 0 47.1298 0 35ZM46.6667 33.0556C46.6667 39.4989 41.4433 44.7222 35 44.7222C28.5567 44.7222 23.3333 39.4989 23.3333 33.0556C23.3333 26.6122 28.5567 21.3889 35 21.3889C41.4433 21.3889 46.6667 26.6122 46.6667 33.0556Z" />
    </svg>
  );
}

// Accessibilité : discrète (une ligne avec un pictogramme), le détail se déplie au clic.
// level : 'oui' (adapté), 'partiel', 'non' (non adapté ou non visitable)
const ACCESS_LABEL = { oui: 'Adapté aux personnes à mobilité réduite', partiel: 'Partiellement adapté', non: 'Non adapté aux personnes à mobilité réduite' };

export function AccessIcon({ level, size = 18 }) {
  return <GoIcon name="access" size={size} slash={level === 'non'} className={`access-ico access-ico--${level}`} />;
}

function AccessRow({ access }) {
  return (
    <details className={`idc-access idc-access--${access.level}`}>
      <summary title={ACCESS_LABEL[access.level]}>
        <span className="idc-access-dt">Accessibilité</span>
        <span className="idc-access-dd">{access.label}<Icon name="chevron" size={13} stroke={2.2} /><span className="idc-ico"><AccessIcon level={access.level} /></span></span>
      </summary>
      <p>{access.text}</p>
    </details>
  );
}

function Address({ place }) {
  const a = ADDRESSES[place.id];
  if (!a) return null;
  return (
    <address className="place-address">
      {a.sea ? <GoIcon name="sea" size={18} /> : <MarkerPin size={18} />}
      <span><b>{a.line}</b>{a.commune && <>{a.cp} {a.commune}, Finistère</>}{!a.commune && <>Finistère</>}</span>
    </address>
  );
}

// Carte d'identité d'un phare : mêmes rubriques pour tous
const LH_ROWS = [
  ['built', 'Construction', 'hourglass'], ['lit', 'Mise en service', 'calendar'], ['height', 'Hauteur de la tour', 'ruler'], ['elevation', 'Hauteur du feu', 'wave'],
  ['range', 'Portée', 'beam'], ['light', 'Feu', 'lighthouse'], ['keepers', 'Gardiens', 'users'], ['visit', 'Visite', 'hike'], ['visitors', 'Fréquentation', 'users'], ['protection', 'Protection', 'medal'],
];

const LIGHT_COLORS = { blanc: '#ffffff', blancs: '#ffffff', rouge: '#ef4444', rouges: '#ef4444', vert: '#22c55e', verts: '#22c55e' };

function lightDots(t) {
  const seen = [];
  (String(t).toLowerCase().match(/blancs?|rouges?|verts?/g) || []).forEach((c) => { const v = LIGHT_COLORS[c]; if (!seen.includes(v)) seen.push(v); });
  return seen;
}

export function LighthouseSheet({ place }) {
  const lh = place.lighthouse;
  const rows = LH_ROWS.filter(([k]) => lh[k] && lh[k] !== 'Non renseignée' && !['height', 'elevation', 'range'].includes(k));
  const num = (k, re) => String(lh[k] || '').match(re)?.[0];
  const big = [
    ['Hauteur de la tour', num('height', /^[\d,]+/), 'm'],
    ['Feu au-dessus de la mer', num('elevation', /^[\d,]+/), 'm'],
    ['Portée', num('range', /^[\d,]+/), 'milles'],
  ].filter(([, v]) => v);
  const dots = lightDots(lh.light);
  const art = lh.plan || (place.hero?.src ? { src: place.hero.src, credit: place.hero.credit, ai: place.hero.ai, photo: true } : null);
  return (
    <section id="sec-identite" data-nav="identite" className="section">
      <div className="section-head"><h2>Carte d'identité</h2></div>
      <div className={`lh-id ${art?.photo ? 'lh-id--photo' : ''}`}>
        {art && (
          <figure className="lh-id-art" style={{ '--art': `url("${/^(https?:|\/)/.test(art.src) ? art.src : BASE + art.src}")` }}>
            <img src={/^(https?:|\/)/.test(art.src) ? art.src : BASE + art.src} alt={art.caption || `Phare ${place.shortTitle}`} loading="lazy" />
            <figcaption>{art.caption ? `${art.caption} · ` : ''}{withAi(art.credit, art)}</figcaption>
          </figure>
        )}
        <div className="lh-id-body">
          <span className="lh-id-kicker">Phare · Finistère</span>
          <strong className="lh-id-name">{place.shortTitle}</strong>
          {dots.length > 0 && (
            <span className="lh-id-light">{dots.map((c) => <i key={c} style={{ background: c }} />)}{lh.light}</span>
          )}
          {big.length > 0 && (
            <dl className="lh-id-big">
              {big.map(([l, v, u]) => <div key={l}><dd>{v}<small>{u}</small></dd><dt>{l}</dt></div>)}
            </dl>
          )}
          <dl className="lh-id-rows">
            {rows.filter(([k]) => k !== 'light').map(([k, label]) => (
              <div key={k}><dt>{label}</dt><dd>{lh[k]}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

// Mobile : l'essentiel de la carte d'identité en haut de fiche (pays, commune, type, distinctions en clair,
// sans info-bulle) ; la carte d'identité complète reste plus bas
export function IdStrip({ place }) {
  const region = regionOf(place.id);
  const type = TAGS.find((t) => t.id === primaryTagOf(place));
  const prots = protectionsOf(place).filter((x) => PROT_TYPES[x.type]);
  return (
    <ul className="idstrip" aria-label="En bref">
      {region && <li><span className="idstrip-flag"><TerritoryFlag region={region} /></span>{region.label}</li>}
      <li><MarkerPin size={14} />{place.commune.split(' · ')[0]}</li>
      {type && <li><TypeIcon name={type.type} size={15} />{type.label}</li>}
      {prots.map((x) => <li key={x.type + (x.detail || '')} className="idstrip-prot"><ProtLogo type={x.type} />{PROT_TYPES[x.type].label}</li>)}
    </ul>
  );
}

// Carte d'identité : une ligne par info (libellé à gauche, valeur à droite), labels, puis carte carrée,
// adresse et itinéraire dans le même bloc
export function IdentityCard({ place, onMap, onGo }) {
  const region = regionOf(place.id);
  const gp = grandPaysOf(region);
  const type = TAGS.find((t) => t.id === primaryTagOf(place));
  const prots = protectionsOf(place).filter((x) => PROT_TYPES[x.type]);
  const commune = place.commune.split(' · ')[0];
  const addr = ADDRESSES[place.id];
  return (
    <div className="aside-card idc">
      <dl className="idc-rows">
        {/* en-tête : nom du site à gauche, drapeau du pays (plus grand) à droite */}
        <div className="idc-head">
          <dt className="idc-name">{place.shortTitle}</dt>
          {region && (
            <dd className="idc-head-flag"><span className="idc-hover idc-bigflag" tabIndex={0} role="img" aria-label={`${region.label}${gp ? `, famille ${gp.label}` : ''}`}>
              <TerritoryFlag region={region} />
              <span className="pop" role="tooltip">
                <span className="pop-row">
                  <span className="pop-flag"><TerritoryFlag region={region} /></span>
                  <span><b>{region.label}</b>{gp && <small>Famille {gp.label}</small>}</span>
                </span>
              </span>
            </span></dd>
          )}
        </div>
        <div className="idc-row-txt"><dt>Commune</dt><dd>{commune}{addr?.cp ? <span className="idc-cp"> </span> : null}</dd></div>
        {type && <div className="idc-row-txt"><dt>Type</dt><dd>{type.label}<span className="idc-ico"><TypeIcon name={type.type} size={18} /></span></dd></div>}
        {prots.length > 0 && (
          <div><dt>{prots.length > 1 ? 'Distinctions' : 'Distinction'}</dt><dd className="idc-labels">
            {/* une seule distinction : son nom (sans « classé / inscrit ») sur une ligne à côté du logo */}
            {prots.length === 1 && <span className={`idc-prot-name ${PROT_TYPES[prots[0].type].label.length > 22 ? 'is-long' : ''}`}>{PROT_TYPES[prots[0].type].label}</span>}
            {prots.map((x) => (
              <span key={x.type + (x.detail || '')} className="idc-label idc-hover" tabIndex={0} role="img" aria-label={tipOf(x)}>
                <ProtLogo type={x.type} />
                <ProtTip x={x} />
              </span>
            ))}
          </dd></div>
        )}
      </dl>
      <div className="idc-map"><MiniMap place={place} overview onMap={onMap} /></div>
      {place.access && <AccessRow access={place.access} />}
      <Address place={place} />
      {/* « Y aller » descend à la section du même nom (adresse, accès, itinéraire) */}
      {onGo
        ? <button className="go-btn" data-track="y-aller" onClick={onGo}><GoIcon name="navigate" size={18} /> Y aller</button>
        : <RouteMenu place={place} />}
    </div>
  );
}

// Tags de visite (couleur selon le cas) : accessibilité, puis ceux de la fiche (visit.tags : { label, tone: 'free' | 'paid' })
const ACCESS_TONE = { oui: 'free', partiel: 'paid', non: 'neutral' };
// pictogramme d'un tag d'après son libellé (entrée, parking, toilettes)
const tagIcon = (label) => (/parking/i.test(label) ? 'parking' : /toilettes|\bwc\b/i.test(label) ? 'wc' : /entrée|gratuit|tarif|billet/i.test(label) ? 'ticket' : null);
export function VisitTags({ place }) {
  const tags = place.visit?.tags || [];
  if (!place.access && !tags.length) return null;
  // les tags jaunes (payant, accès partiel) passent devant, l'ordre est gardé pour le reste
  const items = [
    ...(place.access ? [{ label: place.access.label, tone: ACCESS_TONE[place.access.level], icon: <AccessIcon level={place.access.level} /> }] : []),
    ...tags.map((t) => ({ label: t.label, tone: t.tone || 'neutral', icon: tagIcon(t.label) && <GoIcon name={tagIcon(t.label)} size={14} /> })),
  ].sort((a, b) => (b.tone === 'paid') - (a.tone === 'paid'));
  return (
    <ul className="visit-tags" aria-label="En bref">
      {items.map((t) => <li key={t.label} className={`info-tag info-tag--${t.tone}`}>{t.icon}{t.label}</li>)}
    </ul>
  );
}

// Section « Y aller » : une seule carte encadrée. En tête, l'adresse et ses tags à gauche, le bouton
// d'itinéraire (Google Maps, Waze, Plans) à droite ; dessous, une ligne par info pratique (children).
// Toutes les icônes sur une même colonne. Sur mobile, la mini-carte vient au-dessus de la carte.
export function GoBlock({ place, onMap, children }) {
  return (
    <>
      <div className="go-map idc-map"><MiniMap place={place} overview onMap={onMap} /></div>
      <div className="go-card">
        <div className="go-block">
          <div className="go-block-info">
            <Address place={place} />
            <VisitTags place={place} />
          </div>
          <RouteMenu place={place} label="Lancer l'itinéraire" />
        </div>
        {children}
      </div>
    </>
  );
}
