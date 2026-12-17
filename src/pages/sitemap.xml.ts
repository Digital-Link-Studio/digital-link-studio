// /sitemap.xml: every page of the site, generated at build time from src/data/site.ts.
// Listed in robots.txt and linked from every page's <head>.
import type { APIRoute } from 'astro';
import { footerPages, absoluteUrl } from '../data/site';

export const GET: APIRoute = () => {
  const urls = footerPages
    .map((page) => `  <url>\n    <loc>${absoluteUrl(page.href)}</loc>\n  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
