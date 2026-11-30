import Link from 'next/link';
import type { ProjectItem } from '@/data/types';

interface ProjectCaseHeaderProps {
  project: ProjectItem;
}

export function ProjectCaseHeader({ project }: ProjectCaseHeaderProps) {
  const isLongTitle = project.name.length > 10;

  return (
    <header className="case__head on-paper">
      <span
        className="case__ghost display outline-text"
        aria-hidden="true"
        data-parallax="-10"
      >
        {project.index}
      </span>

      <Link href="/#work" className="case__back label" data-cursor="BACK">
        <span aria-hidden="true">&larr;</span> All work
      </Link>

      <p className="case__kicker label">
        <span className="ur" lang="ur" dir="rtl" aria-hidden="true">
          باب دوم
        </span>
        <span aria-hidden="true">{'//'}</span>
        Chapter 02.{project.index} &mdash; {project.caseStudy.category}
      </p>

      <h1 className={`case__title display${isLongTitle ? ' case__title--long' : ''}`}>
        {project.name}
      </h1>

      <p className="case__lede serif">{project.caseStudy.tagline}</p>

      <dl className="case__meta">
        <div>
          <dt className="label">Role</dt>
          <dd>{project.role.value ?? 'Role TBD'}</dd>
        </div>
        <div>
          <dt className="label">Status</dt>
          <dd>{project.caseStudy.statusLabel}</dd>
        </div>
        {project.caseStudy.recognition && (
          <div>
            <dt className="label">Focus</dt>
            <dd>
              <span className="tag tag--accent">
                {project.caseStudyStatus === 'draft' ? 'Draft' : 'Verified'}
              </span>
              {project.caseStudy.recognition}
            </dd>
          </div>
        )}
        {(project.demoUrl.value || project.repoUrl.value) && (
          <div>
            <dt className="label">Links</dt>
            <dd className="case__links">
              {project.demoUrl.value && (
                <a
                  href={project.demoUrl.value}
                  className="textlink"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                >
                  Live site <span aria-hidden="true">&#8599;</span>
                </a>
              )}
              {project.repoUrl.value && (
                <a
                  href={project.repoUrl.value}
                  className="textlink"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                >
                  Source <span aria-hidden="true">&#8599;</span>
                </a>
              )}
            </dd>
          </div>
        )}
      </dl>
    </header>
  );
}
