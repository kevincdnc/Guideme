import { TAGS, primaryTagOf } from '../../data/meta.js';
import { protectionBadgesHtml } from '../Protections.jsx';
import { TYPE_ICONS } from '../../data/typeIcons.js';
import { MEDAL_SVG, PIN_ICONS, PIN_COLOR, pinType } from './theme.js';
import { PIN_PATH, LOCK, CHECK_SVG, esc, thumbOf, STAR_SVG } from './pins.js';

// Hauteur mesurée de la bulle de chaque repère (pour savoir s'il faut l'ouvrir vers le bas)
const popHeight = new WeakMap();

// Bulle d'un repère (survol / toucher) : contenu HTML, actions visité / to-do, styles recopiés pour l'ouverture par programme.
// Info-bulle : type du lieu, même pictogramme que les tags (pastille noire qui s'ouvre au survol)
export function popTypeHtml(place) {
  const t = TAGS.find((x) => x.id === primaryTagOf(place));
  const icon = t && TYPE_ICONS[t.type];
  if (!t || !icon) return '';
  return `<span class="gm-pop-type"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true">${icon.replace(/__U__/g, `${place.id}-type`)}</svg><em>${esc(t.label)}</em></span>`;
}
// Deux chiffres clés : pour les phares, toujours l'allumage et la portée (ou la hauteur)
export function popFacts(place) {
  const lh = place.lighthouse;
  if (lh) {
    const year = String(lh.lit || lh.built || '').match(/\d{4}/)?.[0];
    const km = String(lh.range || '').match(/environ ([\d,]+) km/)?.[1];
    const h = String(lh.height || '').match(/^[\d,]+ ?m/)?.[0];
    const out = [];
    if (year) out.push({ value: year, label: 'allumage' });
    if (km) out.push({ value: `${km} km`, label: 'de portée' });
    else if (h) out.push({ value: h.replace(' ', ' '), label: 'de hauteur' });
    if (out.length === 2) return out;
  }
  // légende courte (champ « short » de la fiche), sinon la légende jusqu'à la première virgule
  return (place.facts || []).slice(0, 2).map((f) => ({ value: f.value, label: f.short || f.label.split(/[,(«]/)[0].trim() }));
}

// ---------------------------------------------------------------------------------------------
// Pins dessinés par la carte (WebGL) : une image par thème × type × état, une seule couche pour tous les
// lieux (léger et fluide, même avec plus de 100 lieux). Seul le lieu survolé, sélectionné ou mis en avant
// devient un élément de page (markerEl), pour garder l'info-bulle et ses boutons à l'identique.
// ---------------------------------------------------------------------------------------------
export function markerEl(place, onSelect, onToggleVisited, onToggleWanted, onOpenPlace, typeFilter) {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = `gm-marker ${place.available ? 'is-available' : 'is-soon'}`;
  el.dataset.color = place.available ? PIN_COLOR : '#9aa3b2';
  el.style.setProperty('--c', el.dataset.color);
  el.setAttribute('aria-label', `${place.shortTitle}${place.available ? '' : ' (bientôt disponible)'}`);
  const icon = place.available ? PIN_ICONS[place.icon] || PIN_ICONS.lighthouse : LOCK;
  // Pictogramme plein du set validé (mêmes icônes que les tags) ; repli sur l'ancien pictogramme linéaire
  const typeSvg = (cls) => {
    const t = place.available && TYPE_ICONS[pinType(place, typeFilter)];
    if (!t) return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`;
    return `<svg class="${cls} gm-type" viewBox="0 0 48 48" aria-hidden="true" fill="none">${t.replace(/__U__/g, `${place.id}-${cls}`)}</svg>`;
  };
  el.innerHTML = `<span class="gm-marker-body">
    <span class="gm-marker-label">
      ${place.available && thumbOf(place) ? `<span class="gm-pop-img" aria-hidden="true">${popTypeHtml(place)}</span>` : ''}
      <span class="gm-pop-main">
        <span class="gm-pop-head"><span class="gm-pop-name"><i class="gm-label-check" aria-hidden="true">${CHECK_SVG}</i>${esc(place.shortTitle)}</span>${place.available ? `<span class="gm-pop-badges">${protectionBadgesHtml(place)}</span>` : ''}</span>
        ${place.available ? `<span class="gm-pop-commune">${esc(place.commune.split(' · ')[0].split(' & ')[0])}${place.records?.length ? ` · <span class="gm-pop-medals" title="${place.records.length} médaille${place.records.length > 1 ? 's' : ''}">${place.records.length}${MEDAL_SVG}</span>` : ''}</span>` : ''}
        ${place.available ? `<span class="gm-pop-facts">${popFacts(place).map((f) => { return `<span><b>${esc(f.value)}</b><small>${esc(f.label)}</small></span>`; }).join('')}</span>` : ''}
        ${place.available ? `<span class="gm-pop-actions"><span class="gm-pop-open" role="button" tabindex="0">Voir la fiche <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></span><span class="gm-pop-flag gm-pop-flag--want gm-has-pop" role="button" tabindex="0" aria-label="Ajouter à ma to-do list">${STAR_SVG}<span class="gm-tip" role="tooltip"><b class="gm-off">Ajouter à ma to-do list</b><b class="gm-on">Dans ma to-do list</b></span></span><span class="gm-pop-flag gm-pop-flag--done gm-has-pop" role="button" tabindex="0" aria-label="Déjà visité">${CHECK_SVG}<span class="gm-tip" role="tooltip"><b class="gm-off">Déjà visité</b><b class="gm-on">Déjà visité</b></span></span></span>` : ''}
      </span>
    </span>
    <span class="gm-pin">
      <svg class="gm-pin-shape" viewBox="0 0 44 56" aria-hidden="true">
        <path d="${PIN_PATH}" transform="translate(0 2.5)" fill="rgba(0,0,0,.22)"/>
        <path d="${PIN_PATH}" fill="var(--c)" stroke="#fff" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M22 53C22 53 10.5 41.5 6.4 31.5H37.6C33.5 41.5 22 53 22 53Z" fill="rgba(0,0,0,.14)"/>
        <circle cx="22" cy="22" r="12.6" fill="rgba(0,0,0,.16)"/>
        <circle cx="22" cy="22" r="12.6" fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.3"/>
        <path d="M9.6 16.5A13.5 13.5 0 0 1 18 8.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
      ${typeSvg('gm-pin-icon')}
      <span class="gm-want" aria-hidden="true">${STAR_SVG}</span>
      <span class="gm-check" aria-hidden="true">${CHECK_SVG}</span>
    </span>
    <span class="gm-dot" aria-hidden="true">${typeSvg('gm-dot-icon')}<span class="gm-dot-check">${CHECK_SVG}</span></span>
    <span class="gm-tile" aria-hidden="true"><svg class="gm-tile-shape" viewBox="-3 -3 42 42"><rect width="36" height="36" rx="10"/></svg>${typeSvg('gm-tile-icon')}<i class="gm-tile-check">${CHECK_SVG}</i><i class="gm-tile-want">${STAR_SVG}</i></span>
    <span class="gm-ink" aria-hidden="true">${typeSvg('gm-ink-icon')}</span>
    <span class="gm-marker-ground"></span>
  </span>`;
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    onSelect(place.id);
  });
  // Info-bulle : la photo ne se charge qu'au premier survol
  const img = el.querySelector('.gm-pop-img');
  if (img) el.addEventListener('mouseenter', () => { if (!img.style.backgroundImage) img.style.backgroundImage = `url("${thumbOf(place)}")`; });
  // Info-bulle sous le repère quand il n'y a pas la place au-dessus
  el.addEventListener('mouseenter', () => {
    // Bas du repère (point d'ancrage) : ne bouge pas quand l'info-bulle s'ouvre
    // place nécessaire au-dessus = hauteur réelle de l'info-bulle (mesurée une fois) + marge ; sinon dessous
    const map = el.closest('.map')?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const need = (popHeight.get(el) || 500) + 24;
    const above = r.bottom - (map?.top || 0) - 40, below = (map?.bottom || window.innerHeight) - r.bottom;
    // mobile : le lieu est recentré à chaque sélection, la pop-over a toujours la place au-dessus
    // déjà ouverte (sélection) : la pop-over garde sa place, elle ne saute pas au survol
    if (!el.classList.contains('is-pop')) el.classList.toggle('pop-below', window.innerWidth >= 900 && above < need && below > above);
    // Ordinateur : la pop-over ne passe jamais sous la colonne de gauche ni hors de la carte. Elle glisse sur le côté
    // (la carte, elle, ne bouge pas) et garde le même écart que les tags du haut avec le bord de la colonne (--sp-12).
    if (window.innerWidth >= 900) {
      const l = el.querySelector('.gm-marker-label');
      el.style.removeProperty('--pop-dx');
      const lr = l?.getBoundingClientRect();
      if (lr?.width > 200) {
        const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sp-12')) || 12;
        const side = document.querySelector('.sidebar')?.getBoundingClientRect();
        const minL = Math.max(map?.left || 0, side && side.width ? side.right : 0) + gap;
        const maxR = (map?.right || window.innerWidth) - gap;
        const dx = lr.left < minL ? minL - lr.left : lr.right > maxR ? maxR - lr.right : 0;
        if (dx) el.style.setProperty('--pop-dx', `${Math.round(dx)}px`);
      }
    }
    requestAnimationFrame(() => {
      const l = el.querySelector('.gm-marker-label'); const h = l?.getBoundingClientRect().height; if (h > 200) popHeight.set(el, h);
      // titre : toujours sur une ligne (on réduit la taille seulement si le nom est très long)
      const t = el.querySelector('.gm-pop-name');
      if (t) {
        t.style.removeProperty('font-size');
        let fs = parseFloat(getComputedStyle(t).fontSize);
        while (fs > 12 && t.scrollWidth > t.clientWidth + 0.5) { fs -= 0.5; t.style.setProperty('font-size', `${fs}px`, 'important'); }
      }
      // chiffres : la plus grande taille qui tient sur une ligne dans sa case
      el.querySelectorAll('.gm-pop-facts b').forEach((b) => {
        b.style.removeProperty('font-size');
        let fs = parseFloat(getComputedStyle(b).fontSize);
        while (fs > 9 && b.scrollWidth > b.clientWidth + 0.5) { fs -= 0.5; b.style.setProperty('font-size', `${fs}px`, 'important'); }
      });
    });
  });
  const bind = (sel, fn) => {
    const node = el.querySelector(sel);
    if (!node) return;
    const go = (e) => { e.stopPropagation(); e.preventDefault(); fn?.(place.id); };
    node.addEventListener('click', go);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') go(e); });
  };
  bind('.gm-pop-flag--done', onToggleVisited);
  bind('.gm-pop-flag--want', onToggleWanted);
  bind('.gm-pop-open', onOpenPlace);
  return el;
}

// Les styles d'info-bulle sont écrits pour :hover ; on les recopie pour la classe .is-pop (ouverte par programme)
export let popCssDone = false;
export function clonePopCss() {
  if (popCssDone || typeof document === 'undefined') return;
  popCssDone = true;
  const has = /\.gm-marker[\w.-]*:hover/;
  const rep = /(\.gm-marker[\w.-]*):hover/g;
  const walk = (list) => {
    for (let i = list.cssRules.length - 1; i >= 0; i -= 1) {
      const r = list.cssRules[i];
      if (r.cssRules && !r.selectorText) { walk(r); continue; }
      if (!r.selectorText || !has.test(r.selectorText)) continue;
      const sel = r.selectorText.split(',').filter((x) => has.test(x)).map((x) => x.replace(rep, '$1.is-pop')).join(',');
      try { list.insertRule(`${sel}{${r.style.cssText}}`, i + 1); } catch { /* sélecteur non pris en charge */ }
    }
  };
  for (const sh of document.styleSheets) { try { walk(sh); } catch { /* feuille externe */ } }
}
