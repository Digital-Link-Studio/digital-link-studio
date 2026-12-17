// Team shown on the homepage (and later the About page).
// Bios for everyone except Shanda are DRAFTS awaiting Shanda's approval.
// Keep bios to what each person does. Do not add credentials, years or results
// until they are confirmed.

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Path under public/. Leave out to show a placeholder until a photo is provided. */
  photo?: string;
  lead?: boolean;
}

export const team: TeamMember[] = [
  {
    name: 'Shanda Hurst',
    role: 'Founder and Principal Strategist',
    bio: "Owns your roadmap, priorities and every build critical decision, and directs and reviews the team's work.",
    photo: 'assets/images/founder.jpg',
    lead: true,
  },
  {
    name: 'Amandeep Singh',
    role: 'Head of Technology',
    bio: 'Leads the technical side of every engagement, from store builds and integrations to data and reporting. Makes sure what the roadmap calls for can be built, and built to last.',
  },
  {
    name: 'Xevran Ivarra',
    role: 'Marketing Lead',
    bio: 'Leads marketing execution across search, content and campaigns, keeping every channel tied to the roadmap and the success metrics agreed at the start.',
  },
  {
    name: 'Karan Singh',
    role: 'Developer Lead',
    bio: 'Leads the development team. Plans technical work, reviews code and keeps every build on schedule and to standard.',
  },
  {
    name: 'Sneha Nagpal',
    role: 'Shopify Developer',
    bio: 'Builds and refines Shopify themes, templates and store features, from collection pages to product templates, and previews every change before it goes live.',
  },
];

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
