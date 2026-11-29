import type { ProjectItem } from '@/data/types';
import { HydrationMarker } from '@/components/motion/HydrationMarker';
import { ProjectCaseHeader } from '@/components/work/ProjectCaseHeader';
import { ProjectCaseCover } from '@/components/work/ProjectCaseCover';
import { ProjectCaseBrief } from '@/components/work/ProjectCaseBrief';
import { ProjectCaseCut } from '@/components/work/ProjectCaseCut';
import { ProjectCaseFlow } from '@/components/work/ProjectCaseFlow';
import { ProjectCaseGallery } from '@/components/work/ProjectCaseGallery';
import { ProjectCaseResult } from '@/components/work/ProjectCaseResult';
import { ProjectCaseNext } from '@/components/work/ProjectCaseNext';

interface ProjectCaseStudyProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectCaseStudy({ project, nextProject }: ProjectCaseStudyProps) {
  return (
    <>
      <article className="case">
        <ProjectCaseHeader project={project} />
        <ProjectCaseCover project={project} />
        <ProjectCaseBrief project={project} />
        <ProjectCaseCut project={project} />
        <ProjectCaseFlow project={project} />
        <ProjectCaseGallery project={project} />
        <ProjectCaseResult project={project} />
        <ProjectCaseNext nextProject={nextProject} />
      </article>
      <HydrationMarker />
    </>
  );
}
