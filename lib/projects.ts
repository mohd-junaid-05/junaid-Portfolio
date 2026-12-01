import { portfolioContent } from '@/data/portfolio';
import type { ArchiveProjectItem, ProjectItem } from '@/data/types';

/**
 * Returns all featured projects from the single authoritative registry.
 */
export function getAllProjects(): ProjectItem[] {
  return portfolioContent.projects;
}

/**
 * Returns the additional archive projects (A1-A4) rendered on the shelf and archive rows.
 */
export function getArchiveProjects(): ArchiveProjectItem[] {
  return portfolioContent.archiveProjects;
}

/**
 * Looks up a project by its URL slug.
 */
export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return portfolioContent.projects.find((project) => project.slug === slug);
}

/**
 * Returns the next project in sequence, wrapping around from the final
 * project back to the first (matching the reference's 06 -> 01 wrap-around).
 */
export function getNextProject(currentSlug: string): ProjectItem {
  const projects = portfolioContent.projects;
  const idx = projects.findIndex((project) => project.slug === currentSlug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}

/**
 * Returns only projects whose case study content is owner-approved for public indexing.
 */
export function getApprovedProjects(): ProjectItem[] {
  return portfolioContent.projects.filter((project) => project.caseStudyStatus === 'approved');
}
