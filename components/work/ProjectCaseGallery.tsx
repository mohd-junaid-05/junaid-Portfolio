import Image from 'next/image';
import type { ProjectItem } from '@/data/types';

interface ProjectCaseGalleryProps {
  project: ProjectItem;
}

export function ProjectCaseGallery({ project }: ProjectCaseGalleryProps) {
  if (project.caseStudy.gallery.length === 0) return null;

  return (
    <section className="case__sec case__gallery on-paper" aria-label="Screens from the product">
      {project.caseStudy.gallery.map((shot) => (
        <figure
          key={shot.id}
          className={`case__shot${shot.variant === 'phone' ? ' case__shot--phone' : ''}`}
          data-reveal="clip"
        >
          <div className="case__frame">
            {shot.image ? (
              <Image
                src={shot.image}
                alt={shot.alt}
                fill
                sizes="(max-width: 899px) 100vw, 46vw"
              />
            ) : (
              <div className="case__placeholder">
                <div className="case__placeholder-inner">
                  <span className="tag tag--accent">Placeholder Media</span>
                  <span className="label">{shot.caption}</span>
                </div>
              </div>
            )}
          </div>
          <figcaption className="label">{shot.caption}</figcaption>
        </figure>
      ))}
    </section>
  );
}
