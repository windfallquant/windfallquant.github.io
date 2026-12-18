import { useState } from 'react';
import AnimatedContent from '../components/reactbits/AnimatedContent/AnimatedContent';
import Lightbox from '../components/Lightbox';
import ProjectIcon from '../components/ProjectIcon';
import { projects, shotSrc, type Project } from '../data/projects';

export default function ProjectPage({ project: p }: { project: Project }) {
  const [open, setOpen] = useState<number | null>(null);
  const idx = projects.findIndex(x => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const items = p.shots.map(s => ({ src: shotSrc(p, s.file), caption: s.caption }));

  return (
    <article className="case wrap" style={{ ['--accent' as string]: p.accent }}>
      <a className="back" href="#/?s=projects">
        ← All projects
      </a>

      <header className="case__head">
        <div className="case__title">
          <ProjectIcon project={p} large />
          <div>
            <span className="kicker" style={{ color: p.accent }}>
              {p.kind} · {p.year}
            </span>
            <h1>{p.name}</h1>
          </div>
        </div>
        <p className="case__tag">{p.tagline}</p>
        <div className="case__cta">
          {p.links.map(l => (
            <a
              key={l.href}
              className={`btn ${l.kind === 'live' ? 'btn--primary' : ''}`}
              href={l.href}
              target="_blank"
              rel="noopener"
            >
              {l.label} ↗
            </a>
          ))}
          <span className="chip">{p.status}</span>
        </div>
      </header>

      <button className="case__hero panel" onClick={() => setOpen(0)} aria-label="Open screenshot viewer">
        <img src={shotSrc(p, p.shots[0].file)} alt={p.shots[0].caption} />
      </button>

      <ul className="statgrid">
        {p.stats.map((s, i) => (
          <li key={s.label} className="panel statcell">
            <b>{s.value}</b>
            <span>{s.label}</span>
            {s.note && <small>{s.note}</small>}
          </li>
        ))}
      </ul>

      <div className="case__cols">
        <section className="panel block">
          <span className="kicker">The problem</span>
          <p className="block__lead">{p.problem}</p>
          <p>{p.summary}</p>
        </section>
        <section className="panel block">
          <span className="kicker">What I built</span>
          <ul className="ticks">
            {p.built.map(b => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="case__sec">
        <h2>Analysis and methods</h2>
        <div className="methods">
          {p.analytics.map((a, i) => (
            <AnimatedContent key={a.title} distance={24} duration={0.5} delay={i * 0.04} threshold={0.1}>
              <div className="panel method">
                <span className="method__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </section>

      <section className="case__sec">
        <h2>
          Screenshots <span className="count">{p.shots.length}</span>
        </h2>
        <div className="gallery">
          {p.shots.map((s, i) => (
            <button
              key={s.file}
              className={`shot ${s.tall ? 'shot--tall' : ''}`}
              onClick={() => setOpen(i)}
              aria-label={`Enlarge: ${s.caption}`}
            >
              <img src={shotSrc(p, s.file, true)} alt="" loading="lazy" />
              <span className="shot__cap">{s.caption}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="case__cols">
        <section className="panel block">
          <span className="kicker">Engineering highlights</span>
          <ul className="ticks">
            {p.engineering.map(b => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
        <section className="panel block">
          <span className="kicker">Built with</span>
          <ul className="tags tags--lg">
            {p.stack.map(t => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.notes && (
            <>
              <span className="kicker kicker--gap">Honest notes</span>
              <ul className="notes">
                {p.notes.map(n => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </>
          )}
        </section>
      </div>

      <a className="panel nextup" href={`#/work/${next.slug}`} style={{ ['--accent' as string]: next.accent }}>
        <span className="kicker">Next project</span>
        <b>
          {next.name}
        </b>
        <span>{next.tagline}</span>
      </a>

      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </article>
  );
}
