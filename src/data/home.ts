// Homepage content that repeats in a pattern (lists, results, quotes, plans, FAQs).
// Edit the words here. The page sections render from this file, and the FAQ and
// partnership plans also feed the structured data (JSON-LD) search engines read.
//
// All text is approved copy unless a comment says DRAFT.

import type { ImageMetadata } from 'astro';

import logoInsteadOfFlowers from '../assets/images/logos/instead-of-flowers.png';
import logoHarryAndDavid from '../assets/images/logos/harry-and-david.png';
import logoKineon from '../assets/images/logos/kineon.png';
import logoRockyMountain from '../assets/images/logos/rocky-mountain-atv-mc.png';
import logoHomeOfKandake from '../assets/images/logos/home-of-kandake.png';
import logoMotorcycleSuperstore from '../assets/images/logos/motorcycle-superstore.png';
import logoOrganifi from '../assets/images/logos/organifi.png';

import photoForrestSmith from '../assets/images/testimonials/forrest-smith.jpg';
import photoJodieCarlisle from '../assets/images/testimonials/jodie-carlisle.jpg';
import photoBrianKennedy from '../assets/images/testimonials/brian-kennedy.jpg';
import photoMichelleJames from '../assets/images/testimonials/michelle-james.jpg';
import photoMatthewDeJong from '../assets/images/testimonials/matthew-de-jong.jpg';

/* -------------------------------------------------------------------------- */
/* Client logos                                                               */
/* -------------------------------------------------------------------------- */

export interface ClientLogo {
  name: string;
  image: ImageMetadata;
}

export const clientLogos: ClientLogo[] = [
  { name: 'Instead of Flowers', image: logoInsteadOfFlowers },
  { name: 'Harry & David', image: logoHarryAndDavid },
  { name: 'Kineon', image: logoKineon },
  { name: 'Rocky Mountain ATV MC', image: logoRockyMountain },
  { name: 'Home of Kandaké', image: logoHomeOfKandake },
  { name: 'Motorcycle Superstore', image: logoMotorcycleSuperstore },
  { name: 'Organifi', image: logoOrganifi },
];

/* -------------------------------------------------------------------------- */
/* The challenge                                                              */
/* -------------------------------------------------------------------------- */

export const challenges = [
  {
    title: "You're coordinating chaos. Everyone is overwhelmed.",
    text: "Your team is busy and the plan you agreed to six months ago still isn't done. New ideas keep getting added on top of it. Nobody can tell you which one actually matters.",
  },
  {
    title: "Traffic is fine. Conversion isn't.",
    text: "The top of the funnel works. People land, look, and leave, and the ones who buy don't come back. More traffic doesn't fix it, and it's getting expensive to keep buying.",
  },
  {
    title: 'One brand, five different stories.',
    text: 'Ads, site, email, social, and partners are each working from their own version of why someone should buy. No shared customer insight, no agreed differentiators, so every channel writes its own.',
  },
  {
    title: 'Every launch creates rework.',
    text: 'Somebody catches the problem after it ships. The fix costs more than the build did, and the launch window is already gone.',
  },
];

/* -------------------------------------------------------------------------- */
/* The process (a real sequence, so it is numbered)                           */
/* -------------------------------------------------------------------------- */

export const processSteps = [
  {
    title: 'Measure and prioritize',
    text: 'We start with the whole business, not a list of tactics. P&L, product economics, customer journey, channel and site performance, retention. Then we turn it into a prioritized roadmap with OKRs and success metrics.',
    output: 'What to solve, in what order, and what it can achieve.',
  },
  {
    title: 'Architect and translate',
    text: 'This is the step most engagements skip. The roadmap becomes requirements, briefs, and system guides your team can actually build from. What gets built, what has to be true for it to work, who needs to weigh in, what could block it, and what it depends on.',
    output: "Exactly what we're building, and what has to be true for it to work.",
  },
  {
    title: 'Execute',
    text: 'We build against the roadmap, not against whatever is trendy this quarter. Positioning, offers, site experience, funnels, lifecycle, campaigns, integrations, all connected to the priorities we set.',
    output: 'The idea gets into market.',
  },
  {
    title: 'Measure, learn, and reprioritize',
    text: 'Did it work? Results are measured against the OKRs we set at the start and reviewed monthly. What we learn determines what gets tested, optimized, or reprioritized next. Then the cycle runs again.',
    output: 'Evidence, and the next highest leverage priority.',
  },
];

/* -------------------------------------------------------------------------- */
/* Client results                                                             */
/* -------------------------------------------------------------------------- */

export const results = [
  {
    figure: '$305,000',
    title: 'Monthly losses reversed',
    text: 'Kineon reached its first profitable month after bleeding six figures a month. Not from more spend. From connected data systems, profitability analysis, and funnels built on real margin.',
    client: 'Kineon',
  },
  {
    figure: '160%',
    title: 'Revenue lift per customer',
    text: 'By adding and optimizing upsells, bundles, and prepaid subscriptions, revenue per customer grew 160%. Same traffic, dramatically more value from every buyer.',
    client: 'Organifi',
  },
  {
    figure: '291%',
    title: 'Lifecycle conversion value, year over year',
    text: 'Core lifecycle flows plus messaging shaped by real customer feedback drove a 291% lift in conversion value year over year.',
    client: 'Home of Kandaké',
  },
];

/* -------------------------------------------------------------------------- */
/* Testimonials (the first one is featured)                                   */
/* -------------------------------------------------------------------------- */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  photo: ImageMetadata;
}

export const testimonials: Testimonial[] = [
  {
    quote: 'The rare talent for translating technical detail into language different teams can act on brought clarity to complex challenges. What stood out most was the ability to connect teams across product, marketing, and development.',
    name: 'Forrest Smith',
    role: 'Co-Founder of Kineon Labs',
    photo: photoForrestSmith,
  },
  {
    quote: 'Digital Link Studio excels at operationalizing complex, cross-functional marketing programs. She builds cohesive systems that connect customer, product, data, and revenue—improving efficiency and effectiveness across launches. She challenges thoughtfully, leads without ego, and brings analytical rigor and strong business judgment to every decision.',
    name: 'Jodie Carlisle',
    role: 'Strategic Readiness & Executive Advisor',
    photo: photoJodieCarlisle,
  },
  {
    quote: 'Shanda is the most strategic and valuable member of my team. She is a demonstrated thought leader in CRO, subscription, promotions, paid media and analytics. Her ability to command the room and truthfully own a project and its output is beyond valuable.',
    name: 'Brian Kennedy',
    role: 'Growth Director',
    photo: photoBrianKennedy,
  },
  {
    quote: 'Digital Link Studio is that rare combo of technical expertise and marketing acumen. She sees how product, data, and growth connect together and is a pleasure to work with.',
    name: 'Michelle James',
    role: 'VP, Omnichannel Growth & eCommerce',
    photo: photoMichelleJames,
  },
  {
    quote: 'Digital Link Studio possesses the technical understanding and the business reasoning to be an asset to any business as both a leader and contributor.',
    name: 'Matthew de Jong',
    role: 'Senior Engineering Leader',
    photo: photoMatthewDeJong,
  },
];

/* -------------------------------------------------------------------------- */
/* Capabilities                                                               */
/* -------------------------------------------------------------------------- */

export const capabilities = [
  { title: 'Shopify & Ecommerce', text: 'Store builds, redesigns, merchandising, PDPs, collections, cart and checkout optimization' },
  { title: 'Lifecycle & Retention', text: 'Email/SMS strategy, automated flows, segmentation, post purchase, winback, loyalty and referral' },
  { title: 'Data & Growth Infrastructure', text: 'Analytics, dashboards, attribution, integrations, automation and tech stack optimization' },
  { title: 'Funnels & Conversion', text: 'Lead capture, landing pages, funnels, CRO, testing and customer journey optimization' },
  { title: 'Brand & Messaging', text: 'Positioning, buyer psychology, differentiators, messaging architecture, offers and content direction' },
  { title: 'Product & Programs', text: 'Launches, bundles, subscriptions, loyalty programs, pricing, promotions and offer development' },
  { title: 'Organic Growth', text: 'SEO/AEO, content strategy, editorial, organic social and discoverability' },
  { title: 'Campaign Architecture', text: 'BFCM, launches, seasonal campaigns and coordinated journeys across web, email/SMS and organic' },
];

/* -------------------------------------------------------------------------- */
/* Growth Partnership levels                                                  */
/* -------------------------------------------------------------------------- */

export interface PartnershipPlan {
  style: string;
  name: string;
  /** Monthly starting price in US dollars, used for display and structured data */
  monthlyPrice: number;
  hours: string;
  text: string;
  featuredLabel?: string;
}

export const partnershipPlans: PartnershipPlan[] = [
  {
    style: 'Advisory',
    name: 'Growth Partnership',
    monthlyPrice: 10000,
    hours: 'From 50 hours a month',
    text: 'Strategic direction and roadmap ownership, with execution included as the hours allow. Shanda leads the work personally, and the team steps in as capacity allows.',
  },
  {
    style: 'Hybrid',
    name: 'Growth Partnership Plus',
    monthlyPrice: 15000,
    hours: 'From 75 hours a month',
    text: 'A real blend of strategy and execution. Shanda directs, and the team executes a meaningful share of the roadmap.',
    featuredLabel: 'The core model',
  },
  {
    style: 'Hands on',
    name: 'Growth Partnership Premium',
    monthlyPrice: 20000,
    hours: 'From 100 hours a month',
    text: 'Full roadmap ownership. Shanda leads, and the team executes the roadmap end to end.',
  },
];

export const includedInEveryPlan = [
  'A growth audit and roadmap tied to agreed success metrics',
  'A planning phase that turns priorities into work the team can execute',
  'Biweekly check ins on progress and what comes next',
  'Monthly reporting tied to your KPIs',
  'Direct access to a pooled team of specialists trained under Shanda',
];

/** The Live Growth Snapshot price in US dollars */
export const SNAPSHOT_PRICE = 149;

/* -------------------------------------------------------------------------- */
/* Frequently asked questions                                                 */
/* -------------------------------------------------------------------------- */

export const faqs = [
  {
    question: 'How is this different from hiring an agency?',
    answer: "An agency owns a channel. We own the whole picture, which means one roadmap, one set of success metrics, and one team accountable when the number doesn't move. We stay small on purpose so that stays true.",
  },
  {
    question: 'Do you do the work, or manage people who do?',
    answer: 'Both. We own strategy, the roadmap, the briefs, and quality. Specialists execute against it by lane, and we stay in the room for every build critical decision. You are not handed off to someone you have not met.',
  },
  {
    question: 'Do you run our paid media?',
    answer: 'Not the media buying itself. That runs through a preferred partner, or your existing one if you already have someone good. What we own is the system the ads depend on. The messaging, the creative direction, the landing pages, and the funnel they land in. We also own how paid gets measured, what budget it earns against the rest of the roadmap, and whether the spend is actually producing profit and not just platform ROAS. One roadmap, one set of objectives, and someone keeping paid aligned to the whole system instead of optimizing in its own lane.',
  },
  {
    question: 'What does an engagement cost?',
    answer: "Most start with a Live Growth Snapshot at $149, which credits toward the Growth Audit at $5,000 flat. Ongoing partnerships start at $10,000 a month, depending on your business needs. If you go straight to a partnership, the Growth Audit is part of the first month's deliverables.",
  },
  {
    question: 'What size business is this built for?',
    answer: 'Founders past their first win, usually with real monthly spend already scattered across vendors and channels. Ecommerce and subscription brands primarily, plus membership and program based businesses with repeat purchase.',
  },
];

/* -------------------------------------------------------------------------- */
/* Formatting                                                                 */
/* -------------------------------------------------------------------------- */

/** 10000 → "$10,000" */
export const formatUsd = (amount: number) => `$${amount.toLocaleString('en-US')}`;
