import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllProjects, getNextProject, getProjectBySlug } from '@/lib/projects';
import { portfolioContent } from '@/data/portfolio';
import { ProjectCaseStudy } from '@/components/work/ProjectCaseStudy';

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project Not Found — ${portfolioContent.identity.fullName}`,
      robots: { index: false, follow: false },
    };
  }

  const isApproved = project.caseStudyStatus === 'approved';
  const title = `${project.caseStudy.seoTitle} — ${portfolioContent.identity.fullName}`;
  const description = project.caseStudy.seoDescription;
  const ogImage = project.coverImage ?? '/opengraph-image';

  return {
    title,
    description,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    robots: isApproved ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: `/work/${project.slug}`,
      type: 'article',
      images: [
        {
          url: ogImage,
          alt: project.coverAlt ?? `${project.name} preview`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

async function WorkProjectContent({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return <ProjectCaseStudy project={project} nextProject={nextProject} />;
}

export default function WorkProjectPage({ params }: WorkPageProps) {
  return (
    <Suspense fallback={<div className="case__head on-paper" style={{ minHeight: '100svh' }} />}>
      <WorkProjectContent params={params} />
    </Suspense>
  );
}
