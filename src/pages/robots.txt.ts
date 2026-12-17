// /robots.txt: every crawler may read the whole site, AI assistants included.
// AI agents will also find a guide to the site at /llms.txt.
import type { APIRoute } from 'astro';
import { absoluteUrl } from '../data/site';

export const GET: APIRoute = () => {
  const body = `# Search engines and AI assistants are welcome to read this site.
# A guide for AI agents, with Markdown versions of every page: ${absoluteUrl('llms.txt')}
User-agent: *
Allow: /

Sitemap: ${absoluteUrl('sitemap.xml')}
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
