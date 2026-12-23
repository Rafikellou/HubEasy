import type { MetadataRoute } from 'next';
import { articles } from '@/content/articles';
import { publishedCases } from '@/content/cases';
import { SITE_URL } from '@/content/site';

// No lastModified on fixed pages: stamping every URL with the build date tells search engines
// that every page changed on each deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ['', 1],
    ['/agents-ia', 0.9],
    ['/apps-et-sites', 0.9],
    ['/crm-et-integrations', 0.9],
    ['/methode', 0.8],
    ['/cas-clients', 0.8],
    ['/a-propos', 0.7],
    ['/diagnostic', 0.7],
    ['/blog', 0.6],
    ['/confidentialite', 0.2],
  ];
  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE_URL}${path}`, priority })),
    // Only published cases: a case awaiting the client's agreement stays out of search engines.
    ...publishedCases.map((c) => ({ url: `${SITE_URL}/cas-clients/${c.slug}`, priority: 0.8 })),
    ...articles.map((a) => ({ url: `${SITE_URL}/blog/${a.slug}`, lastModified: a.date, priority: 0.5 })),
  ];
}
