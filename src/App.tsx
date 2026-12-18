import { useEffect, useState } from 'react';
import Nav from './sections/Nav';
import Home from './sections/Home';
import ProjectPage from './sections/ProjectPage';
import Footer from './sections/Footer';
import { bySlug } from './data/projects';

/** Tiny hash router: "#/" is home, "#/work/<slug>" is a case study. */
function useRoute() {
  const read = () => window.location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export default function App() {
  const route = useRoute();
  const slug = route.startsWith('/work/') ? route.slice(6) : null;
  const project = slug ? bySlug(slug) : undefined;
  // A section to scroll to after returning home, e.g. "#/?s=projects".
  const section = route.startsWith('/?s=') ? route.slice(4) : null;

  useEffect(() => {
    if (project) {
      window.scrollTo(0, 0);
      document.title = `${project.name} · Zachary Jones`;
    } else {
      document.title = 'Zachary Jones · Data Analyst';
      if (section) requestAnimationFrame(() => document.getElementById(section)?.scrollIntoView());
    }
  }, [project, section]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav onHome={!project} />
      <main id="main">{project ? <ProjectPage project={project} key={project.slug} /> : <Home />}</main>
      <Footer />
    </>
  );
}
