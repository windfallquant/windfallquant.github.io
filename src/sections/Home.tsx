import type { ReactNode } from 'react';
import AnimatedContent from '../components/reactbits/AnimatedContent/AnimatedContent';
import CountUp from '../components/reactbits/CountUp/CountUp';
import RotatingText from '../components/reactbits/RotatingText/RotatingText';
import LogoLoop from '../components/reactbits/LogoLoop/LogoLoop';
import SpotlightCard from '../components/reactbits/SpotlightCard/SpotlightCard';
import StarBorder from '../components/reactbits/StarBorder/StarBorder';
import Balatro from '../components/reactbits/Balatro/Balatro';
import ProjectIcon from '../components/ProjectIcon';
import { projects, shotSrc } from '../data/projects';
import { aiWork, education, experience, heroStats, marquee, profile, research, skills } from '../data/profile';

const Reveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => (
  <AnimatedContent distance={36} duration={0.7} delay={delay} threshold={0.12}>
    {children}
  </AnimatedContent>
);

const Heading = ({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) => (
  <Reveal>
    <div className="heading">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  </Reveal>
);

const scrollTo = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

function Hero() {
  const stack = [
    { p: projects[2], file: 'browse', cls: 'hs hs--back' },
    { p: projects[1], file: 'skills', cls: 'hs hs--mid' },
    { p: projects[0], file: 'detail', cls: 'hs hs--front' },
  ];
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <Balatro
          color1="#1f6f8f"
          color2="#14324a"
          color3="#0c1418"
          pixelSize={1.5}
          speed={0.45}
          contrast={2.2}
          mouseStrength={0.25}
          maxDevicePixelRatio={1.5}
        />
      </div>
      <div className="hero__grid wrap">
        <div className="hero__copy">
          <span className="eyebrow">Data analyst · Quantitative finance · AI-assisted engineering</span>
          <h1 className="hero__title">Zachary Jones</h1>
          <p className="hero__line">
            I build{' '}
            <RotatingText
              texts={profile.roles}
              mainClassName="hero__rot"
              rotationInterval={2600}
              staggerDuration={0.012}
              splitBy="characters"
            />
          </p>
          <p className="hero__lede">
            Quantitative finance graduate and cloud cost analyst. In 2026 I designed, built and shipped five data
            products on my own, from a live pricing analytics service to a forecasting study that proved the simple
            model right.
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#/?s=projects" onClick={scrollTo('projects')}>
              See the projects
            </a>
            <a className="btn" href={profile.resume} target="_blank" rel="noopener">
              Résumé (PDF)
            </a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>
        </div>

        <div className="hero__shots">
          {stack.map(s => (
            <a key={s.p.slug} className={s.cls} href={`#/work/${s.p.slug}`} aria-label={`${s.p.name}: open case study`}>
              <img src={shotSrc(s.p, s.file)} alt="" />
              <span>{s.p.name}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="wrap">
        <ul className="statbar">
          {heroStats.map(s => (
            <li key={s.label} className="statbar__item">
              <span className="statbar__num">
                <CountUp to={s.to} decimals={s.decimals ?? 0} separator="," duration={1.6} />
                {s.suffix}
              </span>
              <span className="statbar__label">{s.label}</span>
              <span className="statbar__sub">{s.sub}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <LogoLoop
        logos={marquee.map(m => ({ node: <span className="marquee__item">{m}</span>, title: m }))}
        speed={55}
        gap={18}
        logoHeight={34}
        fadeOut
        fadeOutColor="#0d1417"
        pauseOnHover
      />
    </div>
  );
}

function Projects() {
  return (
    <section className="section wrap" id="projects">
      <Heading
        kicker="Selected work"
        title="Five projects, all built in 2026"
        sub="Each one is a working product with real data behind it. Open any of them for screenshots, methods and the honest caveats."
      />
      <div className="plist">
        {projects.map((p, i) => (
          <Reveal key={p.slug}>
            <article className={`prow panel ${i % 2 ? 'prow--flip' : ''}`} style={{ ['--accent' as string]: p.accent }}>
              <a className="prow__media" href={`#/work/${p.slug}`} aria-label={`${p.name} screenshots`}>
                <img
                  src={shotSrc(p, p.hero)}
                  alt={p.shots[0].caption}
                  loading="lazy"
                />
                <span className="prow__more">{p.shots.length} screenshots →</span>
              </a>
              <div className="prow__body">
                <div className="prow__top">
                  <ProjectIcon project={p} />
                  <div>
                    <span className="kicker" style={{ color: p.accent }}>
                      {p.kind}
                    </span>
                    <h3>{p.name}</h3>
                  </div>
                </div>
                <p className="prow__tag">{p.tagline}</p>
                <ul className="chips">
                  {p.stats.slice(0, 3).map((s, j) => (
                    <li key={s.label} className="stat">
                      <b>{s.value}</b>
                      <span>{s.label}</span>
                    </li>
                  ))}
                </ul>
                <ul className="tags">
                  {p.stack.slice(0, 8).map(t => (
                    <li key={t}>{t}</li>
                  ))}
                  {p.stack.length > 8 && <li className="tags__more">+{p.stack.length - 8}</li>}
                </ul>
                <div className="prow__cta">
                  <a className="btn btn--primary btn--sm" href={`#/work/${p.slug}`}>
                    Case study
                  </a>
                  {p.links.map(l => (
                    <a key={l.href} className="btn btn--ghost btn--sm" href={l.href} target="_blank" rel="noopener">
                      {l.kind === 'live' ? 'Live site ↗' : 'Paper (PDF) ↗'}
                    </a>
                  ))}
                  <span className="prow__status">{p.status}</span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AI() {
  return (
    <section className="section wrap" id="ai">
      <Heading
        kicker="Workflow"
        title="How I work with AI"
        sub="I direct AI coding agents the way a lead directs a team: clear scope, written standards, and tests that decide whether the work is accepted."
      />
      <div className="grid3">
        {aiWork.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.08}>
            <SpotlightCard className="panel aicard" spotlightColor="rgba(0, 157, 255, 0.18)">
              <span className="aicard__stat">
                <b>{a.stat}</b>
                <span>{a.statLabel}</span>
              </span>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section wrap" id="skills">
      <Heading
        kicker="Skills"
        title="Skills, with proof"
        sub="Every skill here was used in a project or a job on this page."
      />
      <div className="skillgrid">
        {skills.map((s, i) => (
          <Reveal key={s.title} delay={(i % 4) * 0.05}>
            <SpotlightCard className="panel skill" spotlightColor={`${s.color}33`}>
              <h3>
                <i style={{ background: s.color }} aria-hidden="true" />
                {s.title}
              </h3>
              <ul className="tags">
                {s.items.map(t => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="skill__proof">Used in: {s.proof}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section wrap" id="experience">
      <Heading kicker="Background" title="Experience and education" />
      <div className="xp">
        {experience.map(x => (
          <Reveal key={x.company}>
            <article className="panel job">
              <div className="job__head">
                <h3>{x.title}</h3>
                <span>{x.dates}</span>
              </div>
              <p className="job__co">
                {x.company} · {x.place}
              </p>
              <ul>
                {x.bullets.map(b => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
        <Reveal>
          <article className="panel job">
            <div className="job__head">
              <h3>{education.degree}</h3>
              <span>2024</span>
            </div>
            <p className="job__co">{education.school} · Hoboken, NJ</p>
            <p className="job__note">{education.detail}</p>
            <ul className="tags">
              {education.courses.map(c => (
                <li key={c}>{c}</li>
              ))}
              <li>{education.cert}</li>
            </ul>
          </article>
        </Reveal>
        <Reveal>
          <article className="panel job job--boss">
            <div className="job__head">
              <h3>What I am looking for</h3>
              <span>Next</span>
            </div>
            <p className="job__note">
              I am looking for an analyst or engineering role where the work is data, pricing or decision-making, ideally
              in finance. I bring the statistics, the code and the habit of finishing.
            </p>
            <a className="btn btn--primary btn--sm" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
          </article>
        </Reveal>
      </div>

      <Reveal>
        <div className="research">
          <h3 className="research__title">Earlier finance research</h3>
          <ul>
            {research.map(r => (
              <li key={r.file}>
                <a className="panel research__item" href={r.file} target="_blank" rel="noopener">
                  <b>{r.title}</b>
                  <span>{r.meta}</span>
                  <i>PDF ↗</i>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section className="section wrap" id="contact">
      <Reveal>
        <div className="panel contact">
          <span className="kicker">Contact</span>
          <h2>Let's talk about what your team needs built.</h2>
          <p>
            I reply to every message. The fastest way to reach me is email; my résumé and LinkedIn are one click away.
          </p>
          <div className="contact__cta">
            <StarBorder as="a" href={`mailto:${profile.email}`} color="#4cc2ff" duration={6} className="contact__star">
              {profile.email}
            </StarBorder>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noopener">
              LinkedIn ↗
            </a>
            <a className="btn btn--ghost" href={profile.resume} target="_blank" rel="noopener">
              Résumé (PDF) ↗
            </a>
          </div>
          <span className="contact__loc">{profile.location}</span>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Projects />
      <AI />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
