import type { ProjectItem } from '@/data/types';

interface ProjectCaseCutProps {
  project: ProjectItem;
}

export function ProjectCaseCut({ project }: ProjectCaseCutProps) {
  return (
    <section className="case__sec case__cut on-ink" aria-labelledby="case-cut">
      <h2 id="case-cut" className="case__h display" data-reveal="lines">
        My <span className="accent">cut</span>
      </h2>
      <p className="case__sub label" data-reveal="up">
        {project.caseStudy.cutSubtitle}
      </p>
      <ol className="case__points">
        {project.caseStudy.highlights.map((point, idx) => (
          <li key={idx} data-reveal="up">
            <span className="label">{String(idx + 1).padStart(2, '0')}</span>
            <p>{point}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
