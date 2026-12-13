import { Cloud, Cpu, Sparkles } from 'lucide-react';
import type { Project } from '@/types';

export function ProjectScreenshot({ path, alt = '', large = false }: { path: string; alt?: string; large?: boolean }) {
  return (
    <img src={path}
      width="960" height="540" alt={alt} decoding="async" loading={large ? 'eager' : 'lazy'} fetchPriority={large ? 'high' : 'auto'} />
  );
}

function DocumentIcon({ category }: { category: Project['category'] }) {
  if (category === 'Cloud') return <Cloud size={15} />;
  if (category === 'AI/ML') return <Sparkles size={15} />;
  return <Cpu size={15} />;
}

export function FolderArt({ project, index }: { project: Project; index?: number }) {
  const screenshot = project.screenshots?.[0];
  const stamp = index !== undefined ? `${String(index + 1).padStart(2, '0')} // ${project.category}` : project.category;

  return (
    <span className="folder-art" aria-hidden="true">
      <span className="folder-back" />
      <span className="folder-paper" />
      <span className="folder-sheet">
        {screenshot ? (
          <ProjectScreenshot path={screenshot} />
        ) : (
          <span className="folder-document">
            <span className="folder-doc-head">
              <DocumentIcon category={project.category} />
              <span>{project.category}</span>
            </span>
            <span className="folder-doc-title">{project.subtitle}</span>
          </span>
        )}
      </span>
      <span className="folder-cover">
        <span className="folder-edge" />
        <span className="folder-cover-stamp">{stamp}</span>
      </span>
    </span>
  );
}
