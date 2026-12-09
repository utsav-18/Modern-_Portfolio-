import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowDown } from 'lucide-react';
import { projects } from '@/lib/data';
import { focusSection } from '@/lib/navigation';
import type { Project } from '@/types';
import SectionHeading from '@/components/ui/SectionHeading';
import { FolderArt } from './ProjectFolder';
import ProjectWindow, { type FolderOrigin } from './ProjectWindow';

const archiveHash = '#project-archive';
const pictured = projects.filter((project) => project.screenshots?.length);
const compactPreviews = new Set(pictured.slice(0, 6).map((project) => project.id));

export default function Projects() {
  const world = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<{ project: Project; opener: HTMLButtonElement; origin?: FolderOrigin } | null>(null);
  const closeProject = useCallback(() => setSelected(null), []);

  useEffect(() => {
    const container = world.current;
    if (!container) return;
    const loadPreviews = () => {
      for (const image of container.querySelectorAll<HTMLImageElement>('[data-preview-src]')) {
        image.loading = 'eager';
        image.fetchPriority = 'high';
        image.srcset = image.getAttribute('data-preview-srcset') ?? '';
        image.src = image.getAttribute('data-preview-src') ?? '';
        if (image.closest('.spiral-slide')) void image.decode?.().catch(() => undefined);
      }
    };
    if (!('IntersectionObserver' in window)) {
      loadPreviews();
      return;
    }
    const preference = matchMedia('(prefers-reduced-motion: no-preference)');
    let requested = false;
    let inRange = false;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    function load() {
      if (!inRange || requested || !preference.matches || !('ResizeObserver' in window)) return;
      requested = true;
      void import('@/lib/project-spiral').then(({ startProjectSpiral }) => {
        if (!disposed) cleanup = startProjectSpiral(container!);
      }).catch(() => {
        delete container!.dataset.helix;
      });
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      inRange = true;
      observer.disconnect();
      loadPreviews();
      load();
    }, { rootMargin: '1500px 0px' });
    observer.observe(container);
    preference.addEventListener('change', load);
    return () => {
      disposed = true;
      observer.disconnect();
      preference.removeEventListener('change', load);
      cleanup?.();
    };
  }, []);

  function skip(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== archiveHash) history.pushState(null, '', archiveHash);
    grid.current?.scrollIntoView({ behavior: 'instant' });
    focusSection(archiveHash);
  }

  function open(project: Project, opener: HTMLButtonElement) {
    if (world.current?.dataset.helix === 'active') grid.current?.scrollIntoView({ behavior: 'instant' });
    const image = opener.querySelector<HTMLImageElement>('.folder-sheet img');
    const origin = image?.complete && image.naturalWidth ? { rect: image.getBoundingClientRect(), src: image.currentSrc, scrollTop: scrollY } : undefined;
    setSelected((current) => current ?? { project, opener, origin });
  }

  return (
    <section id="projects" className="section archive-section" aria-labelledby="work-title">
      <div className="shell archive-intro">
        <SectionHeading id="work-title" label="Portfolio" description="Client websites, applications, and technical projects. Open a folder to explore the work inside.">
          Project <em>archive.</em>
        </SectionHeading>
        <a className="text-button archive-skip" href={archiveHash} onClick={skip}><ArrowDown size={17} aria-hidden="true" /> Skip to project folders</a>
      </div>
      <div className="archive-world" ref={world}>
        <div className="archive-helix" aria-hidden="true">
          <div className="archive-stage">
            <span className="archive-stage-light" />
            <canvas className="spiral-trail" aria-hidden="true" />
            <span className="spiral-trail-pulse" />
            {pictured.map((project) => (
              <div key={project.id} className="spiral-slide" data-spiral-project={project.id} data-folder-project={project.id}
                data-compact-preview={compactPreviews.has(project.id) ? '' : undefined}><FolderArt project={project} transfer /></div>
            ))}
          </div>
        </div>
        <div className="archive-runway" aria-hidden="true" />
        <div id="project-archive" className="shell archive-folders" ref={grid}>
          <h3 className="sr-only">Project folders</h3>
          <ul className="folder-grid">
            {projects.map((project) => (
              <li key={project.id}>
                <button type="button" className="folder-button" data-folder-project={project.id} aria-haspopup="dialog" aria-expanded={selected?.project.id === project.id}
                  onClick={(event) => open(project, event.currentTarget)}>
                  <span className="folder-slot" data-folder-slot={project.id} data-pictured={Boolean(project.screenshots?.length)}
                    data-compact-preview={compactPreviews.has(project.id) ? '' : undefined}><FolderArt project={project} /></span>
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
