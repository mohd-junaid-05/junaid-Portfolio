import Image from 'next/image';
import type { ProjectItem } from '@/data/types';

interface ProjectCaseCoverProps {
  project: ProjectItem;
}

export function ProjectCaseCover({ project }: ProjectCaseCoverProps) {
  return (
    <div className="case__cover on-paper" data-screen="true">
      <figure className="case__frame">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.coverAlt ?? `${project.name} application preview`}
            fill
            priority
            sizes="(max-width: 899px) 100vw, 92vw"
          />
        ) : (
          <div className="case__placeholder">
            <div className="case__placeholder-inner">
              <span className="tag tag--accent">Placeholder Media</span>
              <span className="display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95 }}>
                {project.name}
              </span>
              <span className="label" style={{ color: 'var(--mute)' }}>
                {project.demoUrl.note ?? 'Authentic application screenshot pending owner capture'}
              </span>
            </div>
          </div>
        )}
      </figure>
    </div>
  );
}
