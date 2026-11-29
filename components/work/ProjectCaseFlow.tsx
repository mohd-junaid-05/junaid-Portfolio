import type { ProjectItem } from '@/data/types';

interface ProjectCaseFlowProps {
  project: ProjectItem;
}

export function ProjectCaseFlow({ project }: ProjectCaseFlowProps) {
  const isSix = project.caseStudy.flowSteps.length >= 6;

  return (
    <section className="case__sec case__flow on-paper-2" aria-labelledby="case-flow">
      <h2 id="case-flow" className="case__h display" data-reveal="lines">
        {project.caseStudy.flowTitle}
      </h2>
      <ol className={`flow${isSix ? ' flow--six' : ''}`}>
        {project.caseStudy.flowSteps.map((step) => (
          <li key={step.number} className="flow__step" data-reveal="clip">
            <span className="flow__no label">{step.number}</span>
            <h3 className="flow__label display">{step.label}</h3>
            <p className="flow__detail">{step.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
