import { useCallback, useState, type CSSProperties, type PointerEvent } from 'react';
import { ArrowUpRight, Award } from 'lucide-react';
import { projects } from '@/lib/data';
import type { Project } from '@/types';
import { GithubIcon } from '@/components/ui/icons';
import SectionHeading from '@/components/ui/SectionHeading';
import { FolderArt } from './ProjectFolder';
import ProjectWindow, { type FolderOrigin } from './ProjectWindow';

const webProjects = projects.filter((project) => project.category === 'Freelance' || project.category === 'Full Stack');
const labProjects = projects.filter((project) => project.category === 'AI/ML' || project.category === 'Cloud');

type Filter = 'all' | 'web' | 'lab';

const filters: { id: Filter; label: string; count: number }[] = [
  { id: 'all', label: 'All Folders', count: projects.length },
  { id: 'web', label: 'Web & Client', count: webProjects.length },
  { id: 'lab', label: 'AI & Cloud', count: labProjects.length },
];

function trackPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  card.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<{ project: Project; opener: HTMLButtonElement; origin?: FolderOrigin } | null>(null);
  const closeProject = useCallback(() => setSelected(null), []);

  function open(project: Project, opener: HTMLButtonElement) {
    const image = opener.querySelector<HTMLImageElement>('.folder-sheet img');
    const origin = image?.complete && image.naturalWidth ? { rect: image.getBoundingClientRect(), src: image.currentSrc, scrollTop: scrollY } : undefined;
    setSelected((current) => current ?? { project, opener, origin });
  }

  const visibleProjects = filter === 'web' ? webProjects : filter === 'lab' ? labProjects : projects;

  return (
    <section id="projects" className="section archive-section" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading id="work-title" label="Portfolio" description="Client websites, full-stack platforms, and technical builds. Open any folder to inspect the full case study.">
          Project <em>archive.</em>
        </SectionHeading>

        <div className="archive-toolbar" role="group" aria-label="Filter project folders">
          {filters.map(({ id, label, count }) => (
            <button
              key={id}
              type="button"
              className="archive-filter-tab"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label} <span className="archive-filter-count">{count}</span>
            </button>
          ))}
        </div>

        <div id="project-archive" className="archive-folders" data-reveal>
          <h3 className="sr-only">Project folders</h3>
          <ul className="folder-grid">
            {visibleProjects.map((project, index) => {
              const isExpanded = selected?.project.id === project.id;
              const topTags = project.techStack.slice(0, 3);
              return (
                <li key={`${filter}-${project.id}`} style={{ '--card-index': index } as CSSProperties}>
                  <article
                    className="folder-tile"
                    data-folder-project={project.id}
                    onPointerMove={trackPointer}
                  >
                    <button
                      type="button"
                      className="folder-button"
                      aria-haspopup="dialog"
                      aria-expanded={isExpanded}
                      onClick={(event) => open(project, event.currentTarget)}
                    >
                      <span className="folder-slot">
                        <FolderArt project={project} index={projects.indexOf(project)} />
                      </span>
                      <span className="folder-caption">
                        <span className="folder-name">{project.title}</span>
                        <span className="folder-subtitle">{project.subtitle}</span>
                        {project.award && (
                          <span className="folder-award"><Award size={12} aria-hidden="true" /> {project.award}</span>
                        )}
                        <span className="folder-mini-tags">
                          {topTags.map((tag) => <span key={tag}>{tag}</span>)}
                        </span>
                      </span>
                    </button>

                    {(project.liveUrl || project.githubUrl) && (
                      <div className="folder-tile-actions">
                        {project.liveUrl && (
                          <a
                            className="folder-action-link folder-action-primary"
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Visit live website for ${project.title}`}
                          >
                            Live <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            className="folder-action-link"
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View source code for ${project.title} on GitHub`}
                          >
                            <GithubIcon size={13} aria-hidden="true" /> Code
                          </a>
                        )}
                      </div>
                    )}
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {selected && <ProjectWindow project={selected.project} opener={selected.opener} origin={selected.origin} onClose={closeProject} />}
    </section>
  );
}
