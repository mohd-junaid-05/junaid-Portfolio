import type { ProjectItem } from '@/data/types';

interface ProjectCaseResultProps {
  project: ProjectItem;
}

export function ProjectCaseResult({ project }: ProjectCaseResultProps) {
  return (
    <section className="case__sec case__result on-accent" aria-labelledby="case-result">
      <h2 id="case-result" className="case__label label">
        <span>Result</span>
      </h2>
      <p className="case__outcome display" data-reveal="lines">
        {project.caseStudy.outcome}
      </p>

      <div className="case__foot">
        <div>
          <p className="label">Built with</p>
          <ul className="case__stack">
            {project.stack.map((tech) => (
              <li key={tech} className="tag">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="case__actions">
          {project.demoUrl.value && (
            <a
              className="btn"
              href={project.demoUrl.value}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic="true"
              data-cursor="OPEN"
            >
              Open the live site <span className="arrow" aria-hidden="true">&#8599;</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {project.repoUrl.value && (
            <a
              className="btn btn--ghost"
              href={project.repoUrl.value}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic="true"
              data-cursor="OPEN"
            >
              Read the code <span className="arrow" aria-hidden="true">&#8599;</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      {project.caseStudy.note && <p className="case__note">{project.caseStudy.note}</p>}
    </section>
  );
}
