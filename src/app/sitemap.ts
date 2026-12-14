import type { MetadataRoute } from 'next';
import publicPaths from '@/data/public-paths.json';
import { getPortfolioWorks, getWorkHref } from '@/data/portfolio';
import { SITE_ORIGIN } from '@/lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = publicPaths.map(path => ({
    url: new URL(path, SITE_ORIGIN).href,
  }));

  const studies: MetadataRoute.Sitemap = getPortfolioWorks().map(work => {
    const updated = Date.parse(work.updatedAt);
    return {
      url: new URL(getWorkHref(work), SITE_ORIGIN).href,
      ...(Number.isNaN(updated) ? {} : { lastModified: new Date(updated) }),
    };
  });

  return [...pages, ...studies];
}
