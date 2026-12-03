import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { projectDetails } from '@/lib/project-details';
import { ProjectScreenshot } from './ProjectFolder';
import { GithubIcon } from '@/components/ui/icons';
import type { Project } from '@/types';

function playFlight(image: HTMLImageElement, from: DOMRect, to: DOMRect, source: string, returning: boolean, currentClip?: string) {
  image.src = source;
  Object.assign(image.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
  const inFolder = 'inset(0 0 47% round 5px)';
  const outside = 'inset(0 round 5px)';
  return image.animate([
    { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`, clipPath: currentClip ?? (returning ? outside : inFolder) },
    { transform: 'none', clipPath: returning ? inFolder : outside },
  ], { duration: returning ? 430 : 540, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
}

export default function ProjectWindow({ project, opener, onClose }: { project: Project; opener: HTMLButtonElement; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const flight = useRef<HTMLImageElement>(null);
  const animation = useRef<Animation | null>(null);
  const closePending = useRef(false);
  const [index, setIndex] = useState(0);
  const shots = project.screenshots ?? [];
  const details = projectDetails[project.id];
  const titleId = `detail-${project.id}`;

  useEffect(() => {
    const window = dialog.current;
    const image = flight.current;
    if (!window || !image) return;
    const position = scrollY;
    const source = opener.querySelector<HTMLImageElement>('.folder-sheet img');
    const origin = source?.getBoundingClientRect();
    closePending.current = false;
    window.dataset.phase = 'opening';
    window.showModal();
    window.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    const galleryImage = window.querySelector<HTMLImageElement>('.project-gallery img');
    const target = galleryImage?.getBoundingClientRect();
    if (origin?.width && target?.width && source?.complete && source.naturalWidth && typeof image.animate === 'function' && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      window.dataset.flight = '';
      const move = playFlight(image, origin, target, source.currentSrc, false);
      animation.current = move;
      void move.finished.then(async () => {
        // The flying thumbnail stays painted until its larger counterpart is ready.
        await galleryImage?.decode().catch(() => undefined);
        if (animation.current !== move) return;
        delete window.dataset.flight;
        move.cancel();
        animation.current = null;
      }, () => undefined);
    }
    const frame = requestAnimationFrame(() => {
      if (!closePending.current) window.dataset.phase = 'open';
    });
    return () => {
      cancelAnimationFrame(frame);
      animation.current?.cancel();
      animation.current = null;
      delete window.dataset.flight;
      window.close();
      if (scrollY !== position) scrollTo({ top: position, behavior: 'instant' });
      if (opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [opener]);

  function close() {
    const window = dialog.current;
    const image = flight.current;
    if (!window || !image || closePending.current) return;
    closePending.current = true;
    if (typeof image.animate !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }

    const shown = window.querySelector<HTMLImageElement>('.project-gallery img');
    const target = opener.querySelector<HTMLImageElement>('.folder-sheet img')?.getBoundingClientRect();
    const incoming = animation.current;
    const origin = (incoming ? image : shown)?.getBoundingClientRect();
    const currentClip = incoming ? getComputedStyle(image).clipPath : undefined;
    incoming?.cancel();
    window.dataset.phase = 'closing';
    if (origin?.width && target?.width && shown?.currentSrc) {
      window.dataset.flight = '';
      const move = playFlight(image, origin, target, incoming ? image.currentSrc || shown.currentSrc : shown.currentSrc, true, currentClip);
      animation.current = move;
      void move.finished.then(onClose, () => undefined);
    } else {
      const panel = window.querySelector('.project-window-panel');
      if (!panel) { onClose(); return; }
      const fade = panel.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 190, fill: 'both' });
      animation.current = fade;
      void fade.finished.then(onClose, () => undefined);
    }
  }

  return (
    <dialog ref={dialog} className="project-window" data-folder-project={project.id} aria-labelledby={titleId} data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <div className="project-window-panel">
        <header className="project-window-bar">
          <span className="micro">{project.client ?? project.subtitle}</span>
          <button type="button" className="icon-button" onClick={close} aria-label="Close project"><X size={20} aria-hidden="true" /></button>
        </header>
        <div className="project-window-content">
          <div className="project-window-heading">
            <h2 id={titleId} tabIndex={-1}>{project.title}</h2>
            {project.liveStatus && <p className="project-status">{project.liveStatus}</p>}
            {(project.liveUrl || project.githubUrl) && (
              <div className="action-row">
                {project.liveUrl && <a className="button button-primary live-website" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  {project.category === 'Freelance' ? 'Live Website' : 'Live demo'} <ArrowUpRight size={17} aria-hidden="true" />
                </a>}
                {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={17} aria-hidden="true" /> Source code
                </a>}
              </div>
            )}
          </div>
          {shots.length > 0 && (
            <figure className="project-gallery">
              <ProjectScreenshot key={shots[index]} path={shots[index]} alt={`Screenshot ${shots.length > 1 ? `${index + 1} ` : ''}of ${project.title}`} large />
              {shots.length > 1 && <figcaption>
                <button type="button" className="icon-button" aria-label="Previous screenshot" onClick={() => setIndex((index + shots.length - 1) % shots.length)}><ArrowLeft size={18} aria-hidden="true" /></button>
                <span aria-live="polite">{index + 1} of {shots.length}</span>
                <button type="button" className="icon-button" aria-label="Next screenshot" onClick={() => setIndex((index + 1) % shots.length)}><ArrowRight size={18} aria-hidden="true" /></button>
              </figcaption>}
            </figure>
          )}
          <div className="project-notes">
            {details && <section><h3>Problem</h3><p>{details.brief}</p></section>}
            <section><h3>Implemented solution</h3><p>{project.description}</p></section>
            {details && <section><h3>Key features</h3><ul className="feature-list">{details.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>}
            <section><h3>Technologies</h3><ul className="tags">{project.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul></section>
          </div>
        </div>
      </div>
      <img ref={flight} className="project-flight" alt="" aria-hidden="true" />
    </dialog>
  );
}
