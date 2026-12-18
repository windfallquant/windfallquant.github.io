import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'ai', label: 'AI workflow' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav({ onHome }: { onHome: boolean }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (onHome) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    else window.location.hash = `/?s=${id}`;
  };

  return (
    <header className={`nav ${solid || !onHome ? 'nav--solid' : ''}`}>
      <div className="nav__inner">
        <a
          className="nav__brand"
          href="#/"
          onClick={e => {
            if (onHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <span className="nav__chip" aria-hidden="true">ZJ</span>
          <span className="nav__name">Zachary Jones</span>
        </a>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(o => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav-links" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {links.map(l => (
            <a key={l.id} href={`#/?s=${l.id}`} onClick={go(l.id)}>
              {l.label}
            </a>
          ))}
          <a className="btn btn--primary btn--sm" href={profile.resume} target="_blank" rel="noopener">
            Résumé
          </a>
        </nav>
      </div>
    </header>
  );
}
