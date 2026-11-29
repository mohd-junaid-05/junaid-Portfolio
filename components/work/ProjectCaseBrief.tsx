import type { ProjectItem } from '@/data/types';

interface ProjectCaseBriefProps {
  project: ProjectItem;
}

export function ProjectCaseBrief({ project }: ProjectCaseBriefProps) {
  return (
    <section className="case__sec case__brief on-paper" aria-labelledby="case-problem">
      <div>
        <h2 id="case-problem" className="case__label label">
          <span>01</span> The problem
        </h2>
        <p className="case__big serif" data-reveal="up">
          {project.caseStudy.problem}
        </p>
      </div>
      <div>
        <h2 className="case__label label">
          <span>02</span> The answer
        </h2>
        <p className="case__body" data-reveal="up">
          {project.caseStudy.solution}
        </p>
      </div>
    </section>
  );
}
