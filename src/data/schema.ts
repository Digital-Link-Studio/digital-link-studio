// Structured data (schema.org JSON-LD) for search engines and AI answer engines.
//
// Every page gets one linked graph: the Organization, the WebSite and the
// WebPage, plus a BreadcrumbList on inner pages. The homepage adds its FAQs,
// the priced offers and the team. Entities point at each other by "@id", so
// crawlers read them as one connected description of the business.
//
// Test changes with https://validator.schema.org and Google's Rich Results Test.
//
// Deliberately left out: Review and AggregateRating. Google does not allow a
// business to mark up testimonials about itself.

import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  CONTACT_EMAIL,
  BOOKING_URL,
  pages,
  absoluteUrl,
  type PageKey,
} from './site';
import { faqs, partnershipPlans, capabilities, SNAPSHOT_PRICE } from './home';
import { team } from './team';

type JsonLd = Record<string, unknown>;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const personId = (name: string) => `${SITE_URL}/#person-${name.toLowerCase().replace(/[^a-z]+/g, '-')}`;

/* -------------------------------------------------------------------------- */
/* Shared entities                                                            */
/* -------------------------------------------------------------------------- */

const founder = team.find((member) => member.lead)!;

function organization(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: absoluteUrl('assets/brand/logo.png'),
    slogan: SITE_TAGLINE,
    description:
      'A growth strategy and execution studio for ecommerce and subscription brands. One team owns the strategy, the roadmap and the execution.',
    email: CONTACT_EMAIL,
    founder: { '@id': personId(founder.name) },
    knowsAbout: capabilities.map((capability) => capability.title),
  };
}

function website(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'en',
    publisher: { '@id': ORGANIZATION_ID },
  };
}

function webPage(key: PageKey, title: string, description: string, extraTypes: string[] = []): JsonLd {
  const url = absoluteUrl(pages[key].href);
  return {
    '@type': ['WebPage', ...extraTypes],
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORGANIZATION_ID },
    ...(key === 'home' ? {} : { breadcrumb: { '@id': `${url}#breadcrumb` } }),
  };
}

function breadcrumb(key: PageKey): JsonLd {
  const url = absoluteUrl(pages[key].href);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: pages.home.navLabel, item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: pages[key].navLabel, item: url },
    ],
  };
}

/* -------------------------------------------------------------------------- */
/* Homepage entities                                                          */
/* -------------------------------------------------------------------------- */

function people(): JsonLd[] {
  return team.map((member) => ({
    '@type': 'Person',
    '@id': personId(member.name),
    name: member.name,
    jobTitle: member.role,
    worksFor: { '@id': ORGANIZATION_ID },
    ...(member.lead ? { image: absoluteUrl('assets/images/founder.jpg') } : {}),
  }));
}

function offerCatalog(): JsonLd {
  const monthly = (price: number) => ({
    '@type': 'UnitPriceSpecification',
    price,
    priceCurrency: 'USD',
    unitText: 'MONTH',
  });

  return {
    '@type': 'OfferCatalog',
    '@id': `${SITE_URL}/#services`,
    name: 'Ways to work with Digital Link Studio',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Live Growth Snapshot',
        description: 'A 60 minute live session that finds two or three specific growth opportunities. Credited in full toward the Growth Audit.',
        price: SNAPSHOT_PRICE,
        priceCurrency: 'USD',
        url: BOOKING_URL,
        seller: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'Offer',
        name: 'Growth Audit & Roadmap',
        price: 5000,
        priceCurrency: 'USD',
        url: absoluteUrl(pages['growth-audit'].href),
        seller: { '@id': ORGANIZATION_ID },
      },
      ...partnershipPlans.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        description: `${plan.style}. ${plan.hours}. ${plan.text}`,
        price: plan.monthlyPrice,
        priceCurrency: 'USD',
        priceSpecification: monthly(plan.monthlyPrice),
        url: absoluteUrl(pages['growth-partnership'].href),
        seller: { '@id': ORGANIZATION_ID },
      })),
    ],
  };
}

function faqEntities(): JsonLd {
  return {
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

/* -------------------------------------------------------------------------- */
/* Public API                                                                 */
/* -------------------------------------------------------------------------- */

/** The JSON-LD graph for a page, ready to place in a script tag */
export function structuredData(key: PageKey, title: string, description: string): string {
  const graph: JsonLd[] = [organization(), website()];

  if (key === 'home') {
    graph[0] = { ...graph[0], hasOfferCatalog: { '@id': `${SITE_URL}/#services` } };
    graph.push({ ...webPage(key, title, description, ['FAQPage']), ...faqEntities() }, offerCatalog(), ...people());
  } else {
    graph.push(webPage(key, title, description), breadcrumb(key));
    // Every page names the founder, so her Person entry is always present
    graph.push(people().find((person) => person['@id'] === personId(founder.name))!);
  }

  // Escape "<" so the JSON can never close the surrounding script tag
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
