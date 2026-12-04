import type { Project } from '@/types';

export function ProjectScreenshot({ path, alt = '', large = false }: { path: string; alt?: string; large?: boolean }) {
  const srcSet = `${path.replace('.webp', '-320.webp')} 320w, ${path.replace('.webp', '-480.webp')} 480w, ${path.replace('.webp', '-640.webp')} 640w, ${path} 960w`;
  return (
    <img src={large ? path : undefined} srcSet={large ? srcSet : undefined} data-preview-src={large ? undefined : path} data-preview-srcset={large ? undefined : srcSet}
      sizes={large ? '(max-width: 760px) 90vw, 800px' : '(max-width: 560px) calc(39vw - 1.25rem), (max-width: 980px) 23vw, 212px'}
      width="960" height="540" alt={alt} decoding="async" loading={large ? 'eager' : 'lazy'} fetchPriority={large ? 'auto' : 'low'} />
  );
}

export function FolderArt({ project, transfer = false }: { project: Project; transfer?: boolean }) {
  const screenshot = project.screenshots?.[0];
  return (
    <span className="folder-art" aria-hidden="true">
      <span className="folder-back" />
      <span className="folder-paper" />
      {transfer && <span className="folder-transfer" />}
      <span className="folder-sheet">
        {screenshot ? <ProjectScreenshot path={screenshot} /> : <span className="folder-document">{project.subtitle}</span>}
      </span>
      <span className="folder-cover">{!transfer && <span className="folder-edge" />}</span>
    </span>
  );
}
