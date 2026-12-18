// Fiche : photos, vidéos et film d'archives.
import { useState } from 'react';
import { sized } from '../../lib/img.js';
import { mediaInfo } from '../../lib/mediaInfo.js';
import { hostOf } from '../../lib/videoLink.js';
import Icon from '../Icon.jsx';
import { withAi } from '../../lib/mediaInfo.js';
import SafeImg from '../SafeImg.jsx';

function Gallery({ items, onOpen, variant }) {
  return (
    <div className={`gallery gallery--${variant}`}>
      {items.map((it, i) => (
        <figure key={it.src} className="gallery-item">
          <button className="gallery-btn" onClick={() => onOpen(i)} aria-label={`Agrandir : ${it.caption}`}>
            <SafeImg src={sized(it.src, 500)} alt={it.caption} loading="lazy" decoding="async" />
            {it.year && <span className="year-badge year-badge--on-img">{it.year}</span>}
          </button>
          {(() => { const m = mediaInfo(it); return (
            <figcaption>
              {m.caption && <span>{m.caption}</span>}
              {m.description && <span className="gallery-desc">{m.description}</span>}
              <small>{m.line}</small>
            </figcaption>
          ); })()}
        </figure>
      ))}
    </div>
  );
}

// Film d'archives : fiche technique et résumé au-dessus du lecteur intégré (lecteur officiel de l'hébergeur)
// Vidéo hébergée ailleurs (lecteur officiel Facebook…) : rien n'est chargé avant le clic (perfs, traceurs)
function EmbedVideo({ v }) {
  const [on, setOn] = useState(false);
  if (on) return <iframe className="video-embed" src={v.embed} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />;
  return (
    <button type="button" className="video-embed video-facade" style={v.poster ? { backgroundImage: `linear-gradient(rgba(0,0,0,.25), rgba(0,0,0,.35)), url(${v.poster})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined} onClick={() => setOn(true)} aria-label={`Lire la vidéo : ${v.title}`}>
      <span className="video-facade-play"><Icon name="play" size={22} /></span>
      <span className="video-facade-note">Lecteur {hostOf(v.embed)}, chargé au clic</span>
    </button>
  );
}

export function FilmBlock({ film }) {
  return (
    <section id="sec-film" data-nav="film" className="section film">
      <div className="section-head"><h2>Film d'archives</h2></div>
      <div className="film-card">
        <div className="film-head">
          <span className="year-badge">{film.year}</span>
          <h3>« {film.title} »</h3>
        </div>
        <dl className="film-details">
          {film.details.map((d) => (
            <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>
          ))}
        </dl>
        {film.summary.map((t, i) => <p key={i} className="film-summary">{t}</p>)}
        <div className="film-player">
          <iframe
            src={film.embed}
            title={`${film.title} (${film.year})`}
            loading="lazy"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
        <a className="credit-link" href={film.page} target="_blank" rel="noreferrer">Voir le film sur Vimeo <Icon name="external" size={12} /></a>
      </div>
    </section>
  );
}

export function SectionFigure({ img, onOpen }) {
  return (
    <figure className="sec-figure">
      <button onClick={onOpen} aria-label={`Agrandir : ${img.caption}`}><img src={sized(img.src, 960)} alt={img.caption} loading="lazy" decoding="async" /></button>
      <figcaption>{img.caption} <small>{withAi(img.credit, img)}</small></figcaption>
    </figure>
  );
}

// Vignette vidéo de la grille « Tout » : affiche (poster) si elle existe, sinon l'image à 2 s de la vidéo
function VideoThumb({ v }) {
  if (v.poster) return <SafeImg src={v.poster} alt="" loading="lazy" decoding="async" />;
  if (v.sources?.length) return <video muted playsInline preload="metadata" aria-hidden="true">{v.sources.map((x) => <source key={x.src} src={`${x.src}#t=2`} type={x.type} />)}</video>;
  return <span className="mix-blank" />;
}

// Archives, vidéos et photos mélangées (archive, vidéo, photo, archive, photo, vidéo…), sans doublon
function mixMedia(archives, videos, photos) {
  const q = { a: archives.map((it, i) => ({ k: 'archive', it, i })), v: videos.map((it, i) => ({ k: 'video', it, i })), p: photos.map((it, i) => ({ k: 'photo', it, i })) };
  const order = ['a', 'v', 'p', 'a', 'p', 'v'];
  const out = [];
  for (let n = 0; q.a.length + q.v.length + q.p.length; n++) {
    const k = order[n % order.length];
    if (q[k].length) out.push(q[k].shift());
  }
  return out;
}

// En images : onglet « Tout » (archives, vidéos et photos mélangées) puis Archives / Photos / Vidéos
export function MediaTabs({ place, onOpen }) {
  // Tout ce que montre la fiche se retrouve ici : couverture, photos des parties du récit, archives,
  // plan du phare, film et vidéos (sans doublon)
  const uniq = (l) => l.filter((x, i) => x && x.src && l.findIndex((y) => y && y.src === x.src) === i);
  const plan = place.lighthouse?.plan;
  const archives = uniq([...(place.archives || []), ...(plan ? [{ ...plan, src: /^(https?:|\/)/.test(plan.src) ? plan.src : `${import.meta.env.BASE_URL}${plan.src}` }] : [])]);
  const photos = uniq([...(place.hero ? [{ src: place.hero.src, caption: place.hero.alt, credit: place.hero.credit, page: place.hero.page, ai: place.hero.ai }] : []), ...(place.photos || [])])
    .filter((x) => !archives.some((a) => a.src === x.src));
  const videos = [...(place.film ? [{ title: `« ${place.film.title} » (${place.film.year})`, caption: place.film.details?.map((d) => `${d.label} : ${d.value}`).join(' · ') || '', embed: place.film.embed, page: place.film.page, credit: 'Voir le film sur Vimeo' }] : []), ...(place.videos || [])];
  const cats = [
    ...(archives.length ? [{ id: 'archives', label: 'Archives', items: archives }] : []),
    ...(photos.length ? [{ id: 'photos', label: 'Photos', items: photos }] : []),
    ...(videos.length ? [{ id: 'videos', label: 'Vidéos', items: videos }] : []),
  ];
  const total = archives.length + photos.length + videos.length;
  const tabs = cats.length > 1 ? [{ id: 'tout', label: 'Tout', items: { length: total } }, ...cats] : cats;
  const [tab, setTab] = useState(tabs[0]?.id);
  const [all, setAll] = useState(false);
  const cur = tabs.find((t) => t.id === tab) || tabs[0];
  if (!cur) return null;
  const N = 4;
  const go = (id) => { setTab(id); setAll(false); };
  const mix = cur.id === 'tout' ? mixMedia(archives, videos, photos) : [];
  const list = cur.id === 'archives' || cur.id === 'photos' ? (all ? cur.items : cur.items.slice(0, N)) : [];
  return (
    <section id="sec-images" data-nav="images" className="section media" data-chap="En images">
      <div className="section-head"><h2>En images</h2></div>
      {tabs.length > 1 && (
        <div className="media-tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={t.id === cur.id} className={t.id === cur.id ? 'is-on' : ''} onClick={() => go(t.id)}>
              {t.label} <em>{t.items.length}</em>
            </button>
          ))}
        </div>
      )}
      {cur.id === 'tout' && (
        <>
          <div className={`media-mix${all ? ' is-all' : ''}`}>
            {(all ? mix : mix.slice(0, 6)).map(({ k, it, i }) => {
              const label = k === 'video' ? it.title : mediaInfo(it).caption;
              const open = k === 'video' ? () => go('videos') : () => onOpen(k === 'archive' ? archives : photos, i);
              return (
                <figure key={`${k}-${i}`} className={`mix-item mix-item--${k}`}>
                  <button type="button" className="mix-btn" onClick={open} aria-label={k === 'video' ? `Voir la vidéo : ${label}` : `Agrandir : ${label}`}>
                    {k === 'video' ? <VideoThumb v={it} /> : <SafeImg src={sized(it.src, 500)} alt={label} loading="lazy" decoding="async" />}
                    {k === 'video' && <span className="mix-play"><Icon name="play" size={18} /></span>}
                    <span className={`mix-badge${k === 'photo' ? ' mix-badge--light' : ''}`}>{k === 'video' ? 'Vidéo' : k === 'photo' ? 'Photo' : (it.year || 'Archive')}</span>
                  </button>
                  {label && <figcaption>{label}</figcaption>}
                </figure>
              );
            })}
          </div>
          {total > 4 && <button className="more-btn mix-more" onClick={() => setAll((v) => !v)}>{all ? 'Voir moins' : `Voir les ${total} images et vidéos`} <Icon name="chevron" size={14} dir={all ? 'up' : 'down'} /></button>}
        </>
      )}
      {/* vidéos : lecteurs, titres, légendes et crédits */}
      {cur.id === 'videos' && (
        <div className="videos media-grid media-videos">
          {videos.map((v) => (
            <figure key={v.title} className={`video${v.vertical ? ' video--vertical' : ''}`}>
              {v.embed ? <EmbedVideo v={v} /> : <video controls preload="none" poster={v.poster} playsInline>{v.sources.map((x) => <source key={x.src} src={x.src} type={x.type} />)}</video>}
              <figcaption><strong>{v.title}</strong>{v.caption && <span>{v.caption}</span>}
                {v.embed && v.credit && !/^Voir /.test(v.credit) && <small className="video-credit">{v.credit}</small>}
                {v.page && <a href={v.page} target="_blank" rel="noreferrer" className="credit-link">{v.embed ? (/^Voir /.test(v.credit || '') ? v.credit : `Voir sur ${hostOf(v.embed)}`) : v.credit} <Icon name="external" size={12} /></a>}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {cur.id === 'archives' && <p className="section-sub">{place.archivesIntro || 'Peintures, gravures et cartes postales anciennes, du domaine public.'}</p>}
      {list.length > 0 && <div className="media-grid"><Gallery items={list} variant={cur.id === 'archives' ? 'archive' : 'photo'} onOpen={(i) => onOpen(cur.items, i)} /></div>}
      {list.length > 0 && cur.items.length > N && <button className="more-btn" onClick={() => setAll((v) => !v)}>{all ? 'Voir moins' : `Voir les ${cur.items.length} ${cur.label.toLowerCase()}`} <Icon name="chevron" size={14} dir={all ? 'up' : 'down'} /></button>}
    </section>
  );
}
