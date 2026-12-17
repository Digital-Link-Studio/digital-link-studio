// Shared site details: used by the layouts, header, footer, structured data,
// sitemap and the agent (Markdown) versions of each page. Change them here once.

export type PageKey =
  | 'home'
  | 'growth-snapshot'
  | 'growth-audit'
  | 'growth-programs'
  | 'growth-partnership'
  | 'contact';

/* -------------------------------------------------------------------------- */
/* The business                                                               */
/* -------------------------------------------------------------------------- */

/** Canonical address of the live site. Change this if the domain changes. */
export const SITE_URL = 'https://www.digitallink.studio';

export const SITE_NAME = 'Digital Link Studio';
export const SITE_TAGLINE = 'Product owner thinking. CMO leadership. Real growth, owned end to end.';
export const CONTACT_EMAIL = 'shanda@digitallink.studio';
export const FOUNDER_NAME = 'Shanda Hurst';

export const CTA_LABEL = 'Book a Live Growth Snapshot';
export const BOOKING_URL = 'https://calendly.com/shanda-digitallink/live-growth-snapshot';

/* -------------------------------------------------------------------------- */
/* Pages                                                                      */
/* -------------------------------------------------------------------------- */

export interface SitePage {
  key: PageKey;
  /** Built file name, relative to the site root */
  href: string;
  /** Short label used in navigation, breadcrumbs and the agent index */
  navLabel: string;
  /** One line summary used in llms.txt */
  summary: string;
}

export const pages: Record<PageKey, SitePage> = {
  home: {
    key: 'home',
    href: 'index.html',
    navLabel: 'Home',
    summary: 'What Digital Link Studio does, who it is for, client results, the team, partnership levels and pricing, and FAQs.',
  },
  'growth-snapshot': {
    key: 'growth-snapshot',
    href: 'growth-snapshot.html',
    navLabel: 'Live Growth Snapshot',
    summary: 'A 60 minute live session ($149) that finds two or three specific growth opportunities.',
  },
  'growth-audit': {
    key: 'growth-audit',
    href: 'growth-audit.html',
    navLabel: 'Growth Audit & Roadmap',
    summary: 'A review of performance, customer experience, marketing and technology, turned into a prioritized roadmap.',
  },
  'growth-programs': {
    key: 'growth-programs',
    href: 'growth-programs.html',
    navLabel: 'Projects & Growth Programs',
    summary: 'Defined projects led from discovery through execution, testing and launch.',
  },
  'growth-partnership': {
    key: 'growth-partnership',
    href: 'growth-partnership.html',
    navLabel: 'Ongoing Growth Partnership',
    summary: 'Ongoing strategy and execution at three levels, from $10,000 a month.',
  },
  contact: {
    key: 'contact',
    href: 'contact.html',
    navLabel: 'Contact',
    summary: 'How to reach Shanda Hurst at Digital Link Studio.',
  },
};

/** Pages listed under "How we help", in menu order */
export const servicePages: SitePage[] = [
  pages['growth-snapshot'],
  pages['growth-audit'],
  pages['growth-programs'],
  pages['growth-partnership'],
];

/** Every page, in footer and sitemap order */
export const footerPages: SitePage[] = [pages.home, ...servicePages, pages.contact];

/* -------------------------------------------------------------------------- */
/* URL helpers                                                                */
/* -------------------------------------------------------------------------- */

/** Absolute URL for a page or file. "index.html" maps to the site root. */
export const absoluteUrl = (path = '') => {
  const clean = path.replace(/^\/+/, '');
  return clean === '' || clean === 'index.html' ? `${SITE_URL}/` : `${SITE_URL}/${clean}`;
};

/** The agent (Markdown) twin of a built page, e.g. growth-audit.html → growth-audit.md */
export const markdownHref = (href: string) => href.replace(/\.html$/, '.md');
