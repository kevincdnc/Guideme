// Labels et protections officielles d'un lieu, avec un logo par type.
import { PROT_ICONS } from '../data/protIcons.js';
import { escapeHtml } from '../lib/html.js';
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
// Toutes les distinctions connues, une entrée par logo (MH classé et inscrit regroupés) ; les filtres n'affichent
// que celles portées par au moins une fiche
export const PROT_GROUPS = [...new Map(Object.entries(TYPES).map(([type, t]) => [iconKey(type), { key: iconKey(type), label: t.label }])).values()];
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
  const list = protGroupsOf(place);
  if (!list.length) return null;
  return list.map((x) => (
    <span key={x.key} className={`prot-chip prot--${x.type}`} role="img" tabIndex={0} aria-label={groupTip(x)}>
      <Logo type={x.type} />
      <span className="prot-tip" role="tooltip">{groupTip(x)}</span>
    </span>
  ));
}

// Logo d'une seule couleur (currentColor) : gris dans l'info-bulle de la carte, blanc sur fond noir
export function LogoMono({ type }) {
  const html = logoSvg(type);
  return html ? <span className="prot-mono" aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} /> : null;
}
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
// Une ligne « Classé en 1894 » (+ ancienneté et objet protégé sur la fiche) pour une protection
function protWhen(x, rich) {
  const parts = String(x.detail || '').replace(/^depuis\s+/i, '').split(' · ');
  const year = (parts.find((p) => /\d{4}/.test(p)) || '').match(/\d{4}/)?.[0];
  const what = parts.filter((p) => p && !/\d{4}/.test(p)).join(', ');
  const ago = year ? new Date().getFullYear() - Number(year) : 0;
  const when = year ? `${VERB[x.type] || 'Depuis'} en ${year}${rich && ago > 1 ? ` · il y a ${ago} ans` : ''}` : '';
  return { when, what };
}
// x : une protection, ou un groupe { type, items } (plusieurs protections du même logo : une ligne par protection)
export function protTipInner(x, rich = false) {
  const items = x.items || [x];
  const t = TYPES[items[0].type];
  const same = items.every((i) => i.type === items[0].type);
  const name = [t.label, same ? t.sub : ''].filter(Boolean).join(' ');
  let body = '';
  if (items.length === 1) {
    const { when, what } = protWhen(items[0], rich);
    body = (when ? `<em>${escapeHtml(when)}</em>` : '') + (rich && what ? `<small class="ptip-what">${escapeHtml(what)}</small>` : '');
  } else {
    // plusieurs protections : « Classé en 1894 (calvaire) », une par ligne
    body = items.map((i) => {
      const { when, what } = protWhen(i, rich);
      const line = [when || [TYPES[i.type].sub].filter(Boolean).join(''), what ? `(${what})` : ''].filter(Boolean).join(' ');
      return line ? `<em>${escapeHtml(line)}</em>` : '';
    }).join('');
  }
  return `<i class="ptip-logo">${logoSvg(items[0].type, 'dark')}</i><span class="ptip-body"><b>${escapeHtml(name)}</b>`
    + body
    + (rich && same && MEANS[items[0].type] ? `<small class="ptip-means">${escapeHtml(MEANS[items[0].type])}</small>` : '') + '</span>';
}
// Texte accessible d'un groupe : « Monument historique classé depuis 1894 (calvaire) ; … »
export const groupTip = (g) => g.items.map(tipOf).join(' ; ');
// Une entrée par logo : un lieu protégé deux fois au même titre (calvaire et chapelle classés) n'affiche qu'un logo
export function protGroupsOf(place) {
  const m = new Map();
  for (const x of protectionsOf(place).filter((y) => TYPES[y.type])) {
    const k = iconKey(x.type);
    if (!m.has(k)) m.set(k, { key: k, type: x.type, items: [] });
    m.get(k).items.push(x);
  }
  return [...m.values()];
}
export function protectionBadgesHtml(place) {
  return protGroupsOf(place).map((x) => {
    const svg = logoSvg(x.type);
    return svg ? `<span class="gm-pop-badge gm-has-pop" tabindex="0" aria-label="${escapeHtml(groupTip(x))}">${svg}<span class="gm-tip gm-tip--prot ptip" role="tooltip">${protTipInner(x)}</span></span>` : '';
  }).join('');
}
// Même info-bulle sur la fiche, avec plus d'informations
export function ProtTip({ x }) {
  return <span className="pop pop--prot ptip" role="tooltip" dangerouslySetInnerHTML={{ __html: protTipInner(x, true) }} />;
}
export { TYPES as PROT_TYPES };
