import { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { projects, socials } from '@/lib/data';
import { projectDetails } from '@/lib/project-details';
import type { Project } from '@/types';
import SectionHeading, { SectionLabel } from '@/components/ui/SectionHeading';
import Modal from '@/components/ui/Modal';
import { GithubIcon } from '@/components/ui/icons';

const github = socials.find(({ icon }) => icon === 'github');
const isLiveClient = (project: Project) => project.category === 'Freelance' && Boolean(project.liveUrl);
const clients = projects.filter(isLiveClient);
const archive = projects.filter((project) => !isLiveClient(project));

function ProjectImage({ project, expanded = false }: { project: Project; expanded?: boolean }) {
  if (!project.image) return null;
  return (
    <img className="project-image" alt={`Screenshot of ${project.title}`}
      src={project.image} srcSet={`${project.image.replace('.webp', '-480.webp')} 480w, ${project.image.replace('.webp', '-640.webp')} 640w, ${project.image} 960w`}
      sizes={expanded ? '(max-width: 760px) 94vw, 750px' : '(max-width: 760px) 88vw, (max-width: 1300px) 44vw, 590px'}
      width="960" height="540" loading="lazy" decoding="async" fetchPriority="low" />
  );
}

function Stack({ project }: { project: Project }) {
  return <ul className="tags" aria-label="Technology stack">{project.techStack.map((tech) => <li key={tech}>{tech}</li>)}</ul>;
}

function LiveWebsite({ project }: { project: Project }) {
  if (!project.liveUrl) return null;
  return (
    <a className="button button-primary live-website" href={project.liveUrl} target="_blank" rel="noopener noreferrer"
      aria-label={`${project.category === 'Freelance' ? 'Live Website' : 'Live demo'} for ${project.title}`}>
      {project.category === 'Freelance' ? 'Live Website' : 'Live demo'}
      <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

function CaseStudy({ project, onClose }: { project: Project; onClose: () => void }) {
  const details = projectDetails[project.id];
  return (
    <Modal label={project.title} className="case-study" onClose={onClose}>
      <header className="case-header">
        <SectionLabel>{project.category === 'Freelance' ? 'Client work' : project.category}</SectionLabel>
        <h2 tabIndex={-1} data-dialog-focus>{project.title}</h2>
        <p>{project.subtitle}</p>
      </header>
      <ProjectImage project={project} expanded />
      <div className="case-body">
        <p className="case-status">
          {project.liveStatus ?? (project.liveUrl ? 'Published' : project.githubUrl ? 'Source available' : 'Technical project')}
        </p>
        {details && <div><h3>Project brief</h3><p>{details.brief}</p></div>}
        <div><h3>Implementation</h3><p>{project.description}</p></div>
        {details && <div><h3>Key features</h3><ul className="feature-list">{details.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>}
        <Stack project={project} />
        <div className="action-row">
          <LiveWebsite project={project} />
          {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer"><GithubIcon size={17} aria-hidden="true" /> Source code</a>}
        </div>
      </div>
    </Modal>
  );
}

function ClientCard({ project, onSelect }: { project: Project; onSelect: () => void }) {
  const details = projectDetails[project.id];
  return (
    <article className="work-feature">
      {project.image && (
        <button className="work-preview" type="button" aria-label={`Open ${project.title} case study`} onClick={onSelect} data-reveal="project">
          <span className="preview-window" aria-hidden="true"><i /><i /><i /></span>
          <span className="preview-viewport"><ProjectImage project={project} /></span>
        </button>
      )}
      <div className="work-copy" data-reveal="project">
        <div className="work-meta">
          <p className="micro">{project.subtitle}</p>
          <span className="work-status">{project.liveStatus ?? 'Live website'}</span>
        </div>
        <h3>{project.title}</h3>
        {project.client && !project.title.includes(project.client) && <p className="work-client">{project.client}</p>}
        <p>{project.description}</p>
        <Stack project={project} />
        {details && <ul className="feature-list work-highlights" aria-label="Key features">
          {details.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>}
        <div className="action-row work-actions">
          <LiveWebsite project={project} />
          <button type="button" className="text-button" onClick={onSelect}>
            <FileText size={16} aria-hidden="true" /> Read case study<span className="sr-only"> for {project.title}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [project, setProject] = useState<Project | null>(null);

  return (
    <section className="section work-section" id="projects" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeading id="work-title" label="Portfolio" description="Real businesses. Real solutions. Real impact.">
          Selected <em>Client Work</em>
        </SectionHeading>
        {clients.length > 0 && (
          <div className="work-list" role="group" data-featured={clients.length > 2} aria-label="Live client websites">
            {clients.map((item) => <ClientCard key={item.id} project={item} onSelect={() => setProject(item)} />)}
          </div>
        )}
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
