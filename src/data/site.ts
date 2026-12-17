// Shared site details used by the header, footer and layout.

export type PageKey =
  | 'home'
  | 'growth-snapshot'
  | 'growth-audit'
  | 'growth-programs'
  | 'growth-partnership'
  | 'contact';

export const CTA_LABEL = 'Book a Live Growth Snapshot';
export const BOOKING_URL = 'https://calendly.com/shanda-digitallink/live-growth-snapshot';

interface NavPage {
  key: PageKey;
  href: string;
  navLabel: string;
}

// Pages listed under "How we help", in menu order
export const servicePages: NavPage[] = [
  { key: 'growth-snapshot', href: 'growth-snapshot.html', navLabel: 'Live Growth Snapshot' },
  { key: 'growth-audit', href: 'growth-audit.html', navLabel: 'Growth Audit & Roadmap' },
  { key: 'growth-programs', href: 'growth-programs.html', navLabel: 'Projects & Growth Programs' },
  { key: 'growth-partnership', href: 'growth-partnership.html', navLabel: 'Ongoing Growth Partnership' },
];

export const footerPages: NavPage[] = [
  { key: 'home', href: 'index.html', navLabel: 'Home' },
  ...servicePages,
  { key: 'contact', href: 'contact.html', navLabel: 'Contact' },
];
