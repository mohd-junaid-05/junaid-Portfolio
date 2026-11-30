import type { MetadataRoute } from 'next';
import { getApprovedProjects } from '@/lib/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://junaid-portfolio-brown.vercel.app';
  const approvedWork = getApprovedProjects().map((project) => ({
    url: `${siteUrl}/work/${project.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...approvedWork,
  ];
}
