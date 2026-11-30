// Labels et protections officielles d'un lieu, avec un logo par type.
import { PROT_ICONS } from '../data/protIcons.js';
// Données : place.protections (fiches du Cap Sizun) ou, pour les phares, la ligne « Protection ».
const TYPES = {
  'mh-classe': { label: 'Monument historique', sub: 'classé' },
  'mh-inscrit': { label: 'Monument historique', sub: 'inscrit' },
  'grand-site': { label: 'Grand Site de France' },
  'site-classe': { label: 'Site classé' },
  conservatoire: { label: 'Conservatoire du littoral' },
  pci: { label: 'Patrimoine culturel immatériel' },
  pcc: { label: 'Petite Cité de Caractère' },
  natura2000: { label: 'Natura 2000' },
  liberation: { label: 'Compagnon de la Libération' },
};

// Couleur de chaque distinction (logo en couleur dans la carte d'identité)
export const PROT_COLORS = { mh: '#c8102e', 'grand-site': '#0f766e', conservatoire: '#1d4ed8', pci: '#7c3aed', pcc: '#7a3a05', natura2000: '#0053b0', 'site-classe': '#15803d', liberation: '#14532d' };
const iconKey = (type) => (type.startsWith('mh') ? 'mh' : type);

// Dessins fournis (400 × 400) quand ils existent, sinon les anciens pictogrammes (site classé, Libération)
const OLD = {
  'site-classe': '<rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor"/><path d="M5 16l4-6 3 4 2-3 5 5z" fill="#fff"/>',
  liberation: '<rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor"/><path d="M12 4.5v15M8.5 8h7M7 11.5h10" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
};
export function logoSvg(type, color) {
  const k = iconKey(type);
  const style = color ? ` style="color:${color}"` : '';
  if (PROT_ICONS[k]) return `<svg viewBox="0 0 400 400" fill="none"${style} aria-hidden="true">${PROT_ICONS[k]}</svg>`;
  if (OLD[k]) return `<svg viewBox="0 0 24 24"${style} aria-hidden="true">${OLD[k]}</svg>`;
  return '';
}

// Logo en couleur (carte d'identité, bulles)
export function Logo({ type }) {
  const html = logoSvg(type, PROT_COLORS[iconKey(type)]);
  return html ? <span className="prot-logo" dangerouslySetInnerHTML={{ __html: html }} /> : null;
}

// Phares : déduit de la ligne « Protection » de la carte d'identité
function fromLighthouse(p) {
  const t = p.lighthouse?.protection || '';
  const m = t.match(/(Classé|Inscrit) monument historique \((\d{4})\)/);
  return m ? [{ type: m[1] === 'Classé' ? 'mh-classe' : 'mh-inscrit', detail: m[2] }] : [];
}

export function protectionsOf(place) {
  return place.protections || fromLighthouse(place);
}

export function ProtectionBadges({ place }) {
  const list = protectionsOf(place);
  if (!list.length) return null;
  return (
    <ul className="prot-badges" aria-label="Labels et protections">
      {list.map((x) => {
        const t = TYPES[x.type];
        if (!t) return null;
        return (
          <li key={x.type + (x.detail || '')} className={`prot prot--${x.type}`}>
            <Logo type={x.type} />
            <span><b>{t.label}</b>{(t.sub || x.detail) && <small>{[t.sub, x.detail].filter(Boolean).join(' · ')}</small>}</span>
          </li>
        );
      })}
    </ul>
  );
}

// Texte de la bulle : « Monument historique classé depuis 2011 »
export function tipOf(x) {
  const t = TYPES[x.type];
  const parts = String(x.detail || '').split(' · ');
  const year = (parts.find((p) => /\d{4}/.test(p)) || '').match(/\d{4}/)?.[0];
  const what = parts.filter((p) => p && !/\d{4}/.test(p)).join(', ');
  let txt = [t.label, t.sub].filter(Boolean).join(' ');
  if (year) txt += ` depuis ${year}`;
  if (what) txt += ` (${what})`;
  return txt;
}

// Pastilles à côté des boutons de la fiche (logo seul, bulle noire au survol)
export function ProtectionChips({ place }) {
  const list = protectionsOf(place).filter((x) => TYPES[x.type]);
  if (!list.length) return null;
  return list.map((x) => (
    <span key={x.type + (x.detail || '')} className={`prot-chip prot--${x.type}`} tabIndex={0} aria-label={tipOf(x)}>
      <Logo type={x.type} />
      <span className="prot-tip" role="tooltip">{tipOf(x)}</span>
    </span>
  ));
}

// Logo d'une seule couleur (currentColor) : gris dans l'info-bulle de la carte, blanc sur fond noir
export function LogoMono({ type }) {
  const html = logoSvg(type);
  return html ? <span className="prot-mono" aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} /> : null;
}
const escAttr = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
// Info-bulle d'une distinction (popover de la carte) : logo en couleur, date de la distinction, ce qu'elle signifie
const VERB = { 'mh-classe': 'Classé', 'mh-inscrit': 'Inscrit', 'grand-site': 'Labellisé', 'site-classe': 'Classé', conservatoire: 'Protégé', pci: 'Inscrit', pcc: 'Labellisée', natura2000: 'Désigné', liberation: 'Décorée' };
const MEANS = {
  'mh-classe': "Le plus haut niveau de protection de l'État pour un monument.",
  'mh-inscrit': "Protection de l'État pour un monument d'intérêt patrimonial.",
  'grand-site': "Label de l'État pour les grands paysages préservés et bien accueillis.",
  'site-classe': "Paysage protégé par l'État au titre de la loi de 1930.",
  conservatoire: 'Terrain du Conservatoire du littoral, protégé pour toujours.',
  pci: "Inscrit à l'inventaire du patrimoine culturel immatériel en France.",
  pcc: 'Label des petites communes au patrimoine bâti remarquable.',
  natura2000: 'Réseau européen des sites naturels à protéger.',
  liberation: "L'une des cinq communes Compagnons de la Libération.",
};
export function protectionBadgesHtml(place) {
  return protectionsOf(place).filter((x) => TYPES[x.type]).map((x) => {
    const svg = logoSvg(x.type);
    const t = TYPES[x.type];
    const name = [t.label, t.sub].filter(Boolean).join(' ');
    const parts = String(x.detail || '').replace(/^depuis\s+/i, '').split(' · ');
    const year = (parts.find((p) => /\d{4}/.test(p)) || '').match(/\d{4}/)?.[0];
    const what = parts.filter((p) => p && !/\d{4}/.test(p)).join(', ');
    const when = year ? `${VERB[x.type] || 'Depuis'} en ${year}` : '';
    const ago = year ? new Date().getFullYear() - Number(year) : 0;
    const color = PROT_COLORS[iconKey(x.type)] || '#111';
    const tip = `<span class="gm-tip gm-tip--prot" role="tooltip" style="--prot:${color}"><i class="gm-tip-logo">${logoSvg(x.type, color)}</i><span class="gm-tip-body"><b>${escAttr(name)}</b>`
      + (when ? `<em>${escAttr(when)}${ago > 1 ? ` <span>· il y a ${ago} ans</span>` : ''}</em>` : '')
      + (what ? `<small class="gm-tip-what">${escAttr(what)}</small>` : '')
      + (MEANS[x.type] ? `<small>${escAttr(MEANS[x.type])}</small>` : '') + '</span></span>';
    return svg ? `<span class="gm-pop-badge gm-has-pop" tabindex="0" aria-label="${escAttr(tipOf(x))}">${svg}${tip}</span>` : '';
  }).join('');
}
export { TYPES as PROT_TYPES };
