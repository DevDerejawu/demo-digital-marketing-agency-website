import { siteContent } from '../contents/siteContents'; 
import { getLinkMetadata } from '../utils/linkResolver';

interface SitemapEntry {
  url: string;
  priority: number;
  changefreq: string;
}


export function generateSitemap(): SitemapEntry[] {
  const content = siteContent();
  const entries: SitemapEntry[] = [];

  // 1. Homepage
  entries.push({
    url: '/',
    priority: 1.0,
    changefreq: 'weekly',
  });

  // 2. Get all sections
  const { hero, siteSettings, formDestination, ...sections } = content;

  // 3. Process each section for subpages
  for (const section of Object.values(sections)) {
    if (!section || section.enabled === false) continue;

    const link = getLinkMetadata(section);
    if (!link) continue;

    // Add section itself ONLY if it's a subpage (not anchor)
    if (!link.isAnchor) {
      entries.push({
        url: link.href,
        priority: section.seo?.priority ?? 0.5,
        changefreq: section.seo?.changeFrequency ?? 'weekly',
      });
    }
  }

  // 4. Blog detail pages (ALWAYS included, regardless of displayMode)
  const blogSection = content.blogSection;
  if (blogSection?.enabled !== false && blogSection?.cards) {
    const blogLink = getLinkMetadata(blogSection);
    const blogBase = blogLink?.href || '/blog';

    for (const post of blogSection.cards) {
      if (!post.slug?.current) continue;
      entries.push({
        url: `${blogBase}/${post.slug.current}`,
        priority: 0.6,
        changefreq: 'monthly',
      });
    }
  }

  // 5. Policy detail pages (ALWAYS included, regardless of displayMode)
  const policySection = content.policySection;
  if (policySection?.enabled !== false && policySection?.cards) {
    const policyLink = getLinkMetadata(policySection);
    const policyBase = policyLink?.href || '/policies';

    for (const policy of policySection.cards) {
      if (!policy.slug?.current) continue;
      entries.push({
        url: `${policyBase}/${policy.slug.current}`,
        priority: 0.4,
        changefreq: 'yearly',


      });
    }
  }

  return entries;
}

export function generateSitemapXML(entries: SitemapEntry[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${entries.map(entry => `
  <url>
    <loc>${entry.url}</loc>
    <priority>${entry.priority}</priority>
    <changefreq>${entry.changefreq}</changefreq>
  </url>
  `).join('')}
</urlset>`;
}