import Link from 'next/link';
import type { ProjectItem } from '@/data/types';

interface ProjectCaseNextProps {
  nextProject: ProjectItem;
}

const TOME_VARIANTS = ['', 'tome--2', 'tome--3', 'tome--4'] as const;

export function ProjectCaseNext({ nextProject }: ProjectCaseNextProps) {
  const numIdx = Math.max(0, Number.parseInt(nextProject.index, 10) - 1);
  const variantClass = TOME_VARIANTS[numIdx % TOME_VARIANTS.length];

  return (
    <nav className="case__next on-ink" aria-label="Next project">
      <Link
        className="case__nextlink"
        href={`/work/${nextProject.slug}`}
        data-cursor="NEXT"
      >
        <span className="label">Next chapter &mdash; 02.{nextProject.index}</span>
        <span className="case__nexttitle display">{nextProject.name}</span>
        <span className="case__nextkicker serif">
          <em>{nextProject.caseStudy.category}</em>{' '}
          <span aria-hidden="true">&rarr;</span>
        </span>
        <span className="nextvol" aria-hidden="true">
          <span className="nextvol__turn" data-pull="true">
            <span className={`tome ${variantClass}`} style={{ '--t': 3.5, '--k': 1 } as React.CSSProperties}>
              <span className="tome__box">
                <span className="tome__face tome__spine">
                  <span className="tome__title">{nextProject.name}</span>
                  <span className="tome__no">{nextProject.index}</span>
                </span>
                <span className="tome__face tome__cover">
                  <span className="tome__coverno">{nextProject.index}</span>
                  <span className="tome__covertitle">{nextProject.name}</span>
                  <span className="tome__line">{nextProject.role.value ?? 'Role TBD'}</span>
                  <span className="tome__foot">{nextProject.badge.value ?? 'Volume'}</span>
                </span>
                <span className="tome__face tome__side" />
                <span className="tome__face tome__top" />
              </span>
            </span>
          </span>
        </span>
      </Link>
    </nav>
  );
}
