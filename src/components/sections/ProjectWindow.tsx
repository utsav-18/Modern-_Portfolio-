import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, X } from 'lucide-react';
import { projectDetails } from '@/lib/project-details';
import { ProjectScreenshot } from './ProjectFolder';
import { GithubIcon } from '@/components/ui/icons';
import type { Project } from '@/types';

export type FolderOrigin = { rect: DOMRect; src: string; scrollTop: number };

function motionTiming(token: string) {
  const style = getComputedStyle(document.documentElement);
  return { duration: Number.parseFloat(style.getPropertyValue(token)), easing: style.getPropertyValue('--ease').trim() };
}

function playFlight(image: HTMLImageElement, from: DOMRect, to: DOMRect, source: string, returning: boolean, currentClip?: string) {
  image.src = source;
  Object.assign(image.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px` });
  const inFolder = 'inset(0 0 47% round 5px)';
  const outside = 'inset(0 round 5px)';
  return image.animate([
    { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`, clipPath: currentClip ?? (returning ? outside : inFolder) },
    { transform: 'none', clipPath: returning ? inFolder : outside },
  ], { ...motionTiming(returning ? '--motion-flight-close' : '--motion-flight-open'), fill: 'both' });
}

export default function ProjectWindow({ project, opener, origin, onClose }: { project: Project; opener: HTMLButtonElement; origin?: FolderOrigin; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const flight = useRef<HTMLImageElement>(null);
  const animation = useRef<Animation | null>(null);
  const closePending = useRef(false);
  const closeTimer = useRef(0);
  const [index, setIndex] = useState(0);
  const shots = project.screenshots ?? [];
  const details = projectDetails[project.id];
  const titleId = `detail-${project.id}`;

  useEffect(() => {
    const view = dialog.current;
    const image = flight.current;
    if (!view || !image) return;
    const position = scrollY;
    const openerTop = opener.getBoundingClientRect().top;
    const panel = view.querySelector('.project-window-panel');
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    let resized = false;
    const stopFlight = () => {
      animation.current?.cancel();
      animation.current = null;
      delete view.dataset.flight;
    };
    const interrupt = () => {
      if (!animation.current) return;
      stopFlight();
      if (closePending.current) onClose();
    };
    const resize = () => { resized = true; interrupt(); };
    closePending.current = false;
    view.dataset.phase = 'opening';
    view.showModal();
    view.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    const galleryImage = view.querySelector<HTMLImageElement>('.project-gallery img');
    const target = galleryImage?.getBoundingClientRect();
    if (origin?.rect.width && target?.width && typeof image.animate === 'function' && motion.matches) {
      view.dataset.flight = '';
      const from = new DOMRect(origin.rect.x, origin.rect.y + origin.scrollTop - position, origin.rect.width, origin.rect.height);
      const move = playFlight(image, from, target, origin.src, false);
      animation.current = move;
      void move.finished.then(async () => {
        // The flying thumbnail stays painted until its larger counterpart is ready.
        await galleryImage?.decode().catch(() => undefined);
        if (animation.current === move) stopFlight();
      }, () => undefined);
    }
    const frame = requestAnimationFrame(() => {
      if (!closePending.current) view.dataset.phase = 'open';
    });
    panel?.addEventListener('scroll', interrupt, { passive: true });
    window.addEventListener('resize', resize);
    motion.addEventListener('change', interrupt);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(closeTimer.current);
      panel?.removeEventListener('scroll', interrupt);
      window.removeEventListener('resize', resize);
      motion.removeEventListener('change', interrupt);
      stopFlight();
      view.close();
      const restore = resized && opener.isConnected ? scrollY + opener.getBoundingClientRect().top - openerTop : position;
      if (scrollY !== restore) scrollTo({ top: restore, behavior: 'instant' });
      if (opener.isConnected) opener.focus({ preventScroll: true });
    };
  }, [onClose, opener, origin]);

  function close() {
    const view = dialog.current;
    const image = flight.current;
    if (!view || !image || closePending.current) return;
    closePending.current = true;
    if (typeof image.animate !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }

    const shown = view.querySelector<HTMLImageElement>('.project-gallery img');
    const target = opener.querySelector<HTMLImageElement>('.folder-sheet img')?.getBoundingClientRect();
    const incoming = animation.current;
    const origin = (incoming ? image : shown)?.getBoundingClientRect();
    const currentClip = incoming ? getComputedStyle(image).clipPath : undefined;
    incoming?.cancel();
    view.dataset.phase = 'closing';
    if (origin?.width && target?.width && shown?.currentSrc) {
      view.dataset.flight = '';
      const move = playFlight(image, origin, target, incoming ? image.currentSrc || shown.currentSrc : shown.currentSrc, true, currentClip);
      animation.current = move;
      void move.finished.then(onClose, () => undefined);
    } else {
      closeTimer.current = window.setTimeout(onClose, motionTiming('--motion-panel').duration);
    }
  }

  return (
    <dialog ref={dialog} className="project-window" data-folder-project={project.id} aria-labelledby={titleId}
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
            {project.award && <p className="project-award"><Award size={15} aria-hidden="true" /> {project.award}</p>}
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
