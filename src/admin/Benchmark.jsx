// Studio › Benchmark : les sites intéressants repérés, pour y puiser des idées plus tard.
// Données : src/admin/data/benchmark.js (captures dans public/admin-bench/).
import SITES from './data/benchmark.js';

const BASE = import.meta.env.BASE_URL;
const date = (d) => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

function Site({ s }) {
  return (
    <article className="st-card bm-site">
      <div className="bm-shots">
        {s.images.map((im, i) => (
          <figure key={im.src} className={i === 0 ? 'is-main' : ''}>
            <a href={BASE + im.src} target="_blank" rel="noreferrer"><img src={BASE + im.src} alt={im.caption} loading="lazy" /></a>
            <figcaption>{im.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="bm-body">
        <header className="bm-head">
          <h2>{s.name}</h2>
          <span className="st-tag st-tag--y">{s.kind}</span>
          <a className="st-link" href={s.url} target="_blank" rel="noreferrer">{s.url.replace(/^https?:\/\//, '')}</a>
        </header>
        <p className="st-muted">{s.zone} · vu le {date(s.seen)}</p>
        <p>{s.summary}</p>
        {s.figures?.length > 0 && (
          <div className="bm-figures">{s.figures.map((f) => <span key={f.label}><b>{f.value}</b>{f.label}</span>)}</div>
        )}
        <div className="bm-cols">
          <section><h3>Ses points forts</h3><ul>{s.strengths.map((x) => <li key={x}>{x}</li>)}</ul></section>
          <section><h3>Idées à reprendre</h3><ul>{s.ideas.map((x) => <li key={x}>{x}</li>)}</ul></section>
        </div>
        <p><b>Modèle économique : </b>{s.model}</p>
        <p><b>Face à GuideMe : </b>{s.vsUs}</p>
      </div>
    </article>
  );
}

export default function Benchmark() {
  return (
    <div className="st-page">
      <div className="st-page-head">
        <div>
          <h1>Benchmark</h1>
          <p>Les sites et projets intéressants repérés, pour trouver des idées. {SITES.length} site{SITES.length > 1 ? 's' : ''} suivi{SITES.length > 1 ? 's' : ''}.</p>
        </div>
      </div>
      <div className="bm-list">{SITES.map((s) => <Site key={s.id} s={s} />)}</div>
    </div>
  );
}
