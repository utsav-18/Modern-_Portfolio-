import { useState } from 'react';
import { Box, ExternalLink, FileText } from 'lucide-react';
import { projects, socials } from '@/lib/data';
import { projectDetails } from '@/lib/project-details';
import type { Project } from '@/types';
import SectionHeading, { SectionLabel } from '@/components/ui/SectionHeading';
import Modal from '@/components/ui/Modal';
import { GithubIcon } from '@/components/ui/icons';

const selected = projects.filter((project) => project.featured).slice(0, 3);
const archive = projects.filter((project) => !selected.includes(project));
const github = socials.find(({ icon }) => icon === 'github');

function ProjectImage({ project, expanded = false }: { project: Project; expanded?: boolean }) {
  if (!project.image) return <div className="project-image project-image-placeholder"><Box size={36} aria-hidden="true" /></div>;
  return (
    <img className="project-image" alt={`Screenshot of ${project.title}`}
      src={project.image}
      srcSet={`${project.image.replace('.webp', '-480.webp')} 480w, ${project.image.replace('.webp', '-640.webp')} 640w, ${project.image} 960w`}
      sizes={expanded ? '(max-width: 760px) 94vw, 750px' : '(max-width: 760px) 84vw, (max-width: 1300px) 52vw, 690px'}
      width="960" height="540" loading="lazy" decoding="async" />
  );
}

function Stack({ project }: { project: Project }) {
  return <ul className="tags" aria-label="Technology stack">{project.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul>;
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const details = projectDetails[project.id];
  return (
    <Modal label={project.title} className="case-study" onClose={onClose}>
      <header className="case-header">
        <SectionLabel>{project.category}</SectionLabel>
        <h2 tabIndex={-1} data-dialog-focus>{project.title}</h2>
        <p>{project.subtitle}</p>
      </header>
      {project.image && <ProjectImage project={project} expanded />}
      <div className="case-body">
        <p className="case-status">{project.liveUrl ? 'Published demo' : project.githubUrl ? 'Source available' : 'Résumé project'}</p>
        {details && <div><h3>Project brief</h3><p>{details.brief}</p></div>}
        <div><h3>Implementation</h3><p>{project.description}</p></div>
        {details && <div><h3>Key features</h3><ul className="feature-list">{details.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>}
        <Stack project={project} />
        <div className="action-row">
          {project.liveUrl && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" /> Live demo</a>}
          {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer"><GithubIcon size={17} aria-hidden="true" /> Source code</a>}
        </div>
      </div>
    </Modal>
  );
}

export default function Projects() {
  const [project, setProject] = useState<Project | null>(null);
  return (
    <section className="section work-section" id="projects" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading id="work-title" label="Portfolio" description="Applications and client websites built around real needs, from cab bookings to hydraulic equipment.">
          Selected <em>work.</em>
        </SectionHeading>
        <div className="work-list">
          {selected.map((item) => (
            <article key={item.id} className="work-feature">
              <button className="work-preview" type="button" aria-label={`Open ${item.title} case study`} onClick={() => setProject(item)} data-reveal="image">
                <span className="preview-window" aria-hidden="true"><i /><i /><i /></span>
                <ProjectImage project={item} />
              </button>
              <div className="work-copy" data-reveal>
                <p className="micro">{item.subtitle}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Stack project={item} />
                <button type="button" className="text-button" onClick={() => setProject(item)}><FileText size={16} aria-hidden="true" /> Read case study<span className="sr-only"> for {item.title}</span></button>
              </div>
            </article>
          ))}
        </div>
        <div className="archive" id="project-archive" tabIndex={-1}>
          <div className="archive-heading">
            <h3>Project archive</h3>
            {github && <a className="text-button" href={github.url + '?tab=repositories'} target="_blank" rel="noreferrer"><GithubIcon size={16} aria-hidden="true" /> GitHub repositories</a>}
          </div>
          <ul className="archive-list">
            {archive.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => setProject(item)}>
                  <span>{item.title}<small>{item.subtitle}</small></span>
                  <span className="archive-category">{item.category}</span>
                  <FileText size={18} aria-hidden="true" />
                  <span className="sr-only">Case study</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {project && <CaseStudy project={project} onClose={() => setProject(null)} />}
    </section>
  );
}
