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
  pbvf: { label: 'Plus Beaux Villages de France' },
  vah: { label: "Ville d'art et d'histoire" },
  'musee-france': { label: 'Musée de France' },
  jardin: { label: 'Jardin remarquable' },
  ramsar: { label: 'Site Ramsar' },
};

// Couleur de chaque distinction (celle des dessins GuideMe ; logo en couleur dans la fiche)
export const PROT_COLORS = { mh: '#C31C39', 'grand-site': '#007077', conservatoire: '#2465FF', pci: '#2A51FF', pcc: '#7A3A05', natura2000: '#034EA2', 'site-classe': '#15803d', liberation: '#14532d', pbvf: '#7E8F6B', vah: '#243F99', 'musee-france': '#1a1a1a', jardin: '#499328', ramsar: '#0D9E97' };
// Variantes vives, lisibles sur fond noir (info-bulles)
export const PROT_COLORS_DARK = { mh: '#E81D40', 'grand-site': '#00A7B2', conservatoire: '#3A75FF', pci: '#6984FF', pcc: '#F09000', natura2000: '#00C9AA', 'site-classe': '#4ade80', liberation: '#34d399', pbvf: '#A4B096', vah: '#ffffff', 'musee-france': '#ffffff', jardin: '#62B23E', ramsar: '#30B5AF' };
const iconKey = (type) => (type.startsWith('mh') ? 'mh' : type);

// Dessins fournis (199 × 199, src/data/protIcons.js) quand ils existent, sinon les anciens pictogrammes (site classé, Libération)
const OLD = {
  'site-classe': '<rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor"/><path d="M5 16l4-6 3 4 2-3 5 5z" fill="#fff"/>',
  liberation: '<rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor"/><path d="M12 4.5v15M8.5 8h7M7 11.5h10" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
};
// variant : 'mono' (une couleur, currentColor : gris dans la popover de la carte), 'light' (couleur, fond clair),
// 'dark' (couleur vive, fond noir)
export function logoSvg(type, variant = 'mono') {
  const k = iconKey(type);
  const icon = PROT_ICONS[k];
  if (icon) return `<svg viewBox="0 0 199 199" fill="none" aria-hidden="true">${icon[variant] || icon.mono}</svg>`;
  const color = variant === 'dark' ? PROT_COLORS_DARK[k] : variant === 'light' ? PROT_COLORS[k] : '';
  if (OLD[k]) return `<svg viewBox="0 0 24 24"${color ? ` style="color:${color}"` : ''} aria-hidden="true">${OLD[k]}</svg>`;
  return '';
}

// Logo en couleur (fiche, menus) ; dark : version vive pour fond noir
export function Logo({ type, dark = false }) {
  const html = logoSvg(type, dark ? 'dark' : 'light');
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

// Filtre « Distinction » (menu « + ») : une entrée par logo (MH classé et inscrit regroupés).
export const PROT_GROUPS = [
  { key: 'mh', label: 'Monument historique' }, { key: 'grand-site', label: 'Grand Site de France' }, { key: 'site-classe', label: 'Site classé' },
  { key: 'conservatoire', label: 'Conservatoire du littoral' }, { key: 'natura2000', label: 'Natura 2000' }, { key: 'pcc', label: 'Petite Cité de Caractère' },
  { key: 'pci', label: 'Patrimoine culturel immatériel' }, { key: 'liberation', label: 'Compagnon de la Libération' },
];
// Mobile : liste volontairement courte ; les autres distinctions s'affichent seulement dans les fiches
const MOBILE_KEYS = ['mh', 'grand-site', 'site-classe', 'conservatoire', 'natura2000'];
export const PROT_GROUPS_MOBILE = PROT_GROUPS.filter((g) => MOBILE_KEYS.includes(g.key));
export const protKeysOf = (place) => [...new Set(protectionsOf(place).filter((x) => TYPES[x.type]).map((x) => iconKey(x.type)))];

export function ProtectionBadges({ place }) {
  const list = protectionsOf(place);
  if (!list.length) return null;
  return (
    <ul className="prot-badges" aria-label="Distinctions">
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
// Info-bulle d'une distinction : même apparence sur la carte et sur la fiche (logo en couleur vive sur noir,
// nom, date discrète). Sur la fiche (rich), on ajoute l'ancienneté, l'objet protégé et ce que signifie la distinction.
const VERB = { 'mh-classe': 'Classé', 'mh-inscrit': 'Inscrit', 'grand-site': 'Labellisé', 'site-classe': 'Classé', conservatoire: 'Protégé', pci: 'Inscrit', pcc: 'Labellisée', natura2000: 'Désigné', liberation: 'Décorée', pbvf: 'Labellisé', vah: 'Labellisée', 'musee-france': 'Appellation', jardin: 'Labellisé', ramsar: 'Désigné' };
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
  pbvf: 'Label des villages ruraux au patrimoine de qualité exceptionnelle.',
  vah: "Label de l'État pour les villes qui valorisent leur patrimoine et leur architecture.",
  'musee-france': "Appellation de l'État pour les musées aux collections d'intérêt public.",
  jardin: "Label de l'État pour les jardins ouverts au public d'intérêt culturel et botanique.",
  ramsar: "Zone humide d'importance internationale (convention de Ramsar).",
};
export function protTipInner(x, rich = false) {
  const t = TYPES[x.type];
  const name = [t.label, t.sub].filter(Boolean).join(' ');
  const parts = String(x.detail || '').replace(/^depuis\s+/i, '').split(' · ');
  const year = (parts.find((p) => /\d{4}/.test(p)) || '').match(/\d{4}/)?.[0];
  const what = parts.filter((p) => p && !/\d{4}/.test(p)).join(', ');
  const ago = year ? new Date().getFullYear() - Number(year) : 0;
  const when = year ? `${VERB[x.type] || 'Depuis'} en ${year}${rich && ago > 1 ? ` · il y a ${ago} ans` : ''}` : '';
  return `<i class="ptip-logo">${logoSvg(x.type, 'dark')}</i><span class="ptip-body"><b>${escAttr(name)}</b>`
    + (when ? `<em>${escAttr(when)}</em>` : '')
    + (rich && what ? `<small class="ptip-what">${escAttr(what)}</small>` : '')
    + (rich && MEANS[x.type] ? `<small class="ptip-means">${escAttr(MEANS[x.type])}</small>` : '') + '</span>';
}
export function protectionBadgesHtml(place) {
  return protectionsOf(place).filter((x) => TYPES[x.type]).map((x) => {
    const svg = logoSvg(x.type);
    return svg ? `<span class="gm-pop-badge gm-has-pop" tabindex="0" aria-label="${escAttr(tipOf(x))}">${svg}<span class="gm-tip gm-tip--prot ptip" role="tooltip">${protTipInner(x)}</span></span>` : '';
  }).join('');
}
// Même info-bulle sur la fiche, avec plus d'informations
export function ProtTip({ x }) {
  return <span className="pop pop--prot ptip" role="tooltip" dangerouslySetInnerHTML={{ __html: protTipInner(x, true) }} />;
}
export { TYPES as PROT_TYPES };
