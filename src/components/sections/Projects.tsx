import { useCallback, useState } from 'react';
import { projects } from '@/lib/data';
import type { Project } from '@/types';
import SectionHeading from '@/components/ui/SectionHeading';
import { FolderArt } from './ProjectFolder';
import ProjectWindow, { type FolderOrigin } from './ProjectWindow';

export default function Projects() {
  const [selected, setSelected] = useState<{ project: Project; opener: HTMLButtonElement; origin?: FolderOrigin } | null>(null);
  const closeProject = useCallback(() => setSelected(null), []);

  function open(project: Project, opener: HTMLButtonElement) {
    const image = opener.querySelector<HTMLImageElement>('.folder-sheet img');
    const origin = image?.complete && image.naturalWidth ? { rect: image.getBoundingClientRect(), src: image.currentSrc, scrollTop: scrollY } : undefined;
    setSelected((current) => current ?? { project, opener, origin });
  }

  return (
    <section id="projects" className="section archive-section" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading id="work-title" label="Portfolio" description="Client websites, applications, and technical projects. Open a folder to explore the work inside.">
          Project <em>archive.</em>
        </SectionHeading>
        <div id="project-archive" className="archive-folders">
          <h3 className="sr-only">Project folders</h3>
          <ul className="folder-grid">
            {projects.map((project) => (
              <li key={project.id}>
                <button type="button" className="folder-button" data-folder-project={project.id} aria-haspopup="dialog" aria-expanded={selected?.project.id === project.id}
                  onClick={(event) => open(project, event.currentTarget)}>
                  <span className="folder-slot"><FolderArt project={project} /></span>
                  <span className="folder-caption">
                    <span className="folder-name">{project.title}</span>
                    <span className="folder-subtitle">{project.subtitle}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {selected && <ProjectWindow project={selected.project} opener={selected.opener} origin={selected.origin} onClose={closeProject} />}
    </section>
  );
}
