import type { Project } from '../data/projects';
import { shotSrc } from '../data/projects';

/** Square app icon for a project; the Bitcoin study has no logo, so it gets a glyph. */
export default function ProjectIcon({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <span className={`picon ${large ? 'picon--lg' : ''}`} style={{ ['--accent' as string]: project.accent }} aria-hidden="true">
      {project.slug === 'btc' ? <b>₿</b> : <img src={shotSrc(project, project.logo, true)} alt="" />}
    </span>
  );
}
