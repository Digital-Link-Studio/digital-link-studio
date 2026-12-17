# Digital Link Studio

Marketing website for Digital Link Studio, built with [Astro](https://astro.build) as a static site. Astro turns the pages into plain HTML at build time, so visitors get the same lightweight HTML, CSS and JavaScript as before.

## Structure

The homepage uses the new design. The other pages keep the previous design until they are moved over, so for now there are two sets of layouts and styles.

```
src/pages/                 One file per page (index.astro becomes index.html),
                           plus sitemap.xml.ts and robots.txt.ts
src/layouts/
  SiteLayout.astro         New design: <head>, skip link, SiteHeader, SiteFooter
  BaseLayout.astro         Previous design, used by the other pages
src/components/
  SeoHead.astro            Title, description, canonical, social cards, JSON-LD (both layouts)
  RouteSection.astro       A homepage section: one stop on "the route" (see site.css)
  BrandMark.astro          The two-link logo mark, as inline SVG
  ViewToggle.astro         The floating Human / Machine toggle (both designs)
  site/                    New header and footer
  home/                    One component per homepage section, in page order
  Header.astro, Footer.astro   Previous design
src/data/
  site.ts                  Site name, URL, contact, booking link, page list: edit once
  home.ts                  Homepage copy: logos, results, testimonials, plans, FAQs
  team.ts                  Team names, roles, bios and photos
  schema.ts                Structured data (schema.org JSON-LD) for every page
src/styles/
  site.css                 New design, with a table of contents at the top
  styles.css               Previous design
src/scripts/
  site-header.js           New header: chooses the menu layout, runs "How we help"
  main.js                  Previous design: menu and contact form
src/assets/images/         Images optimised at build time (AVIF and WebP, sized)
public/                    Files copied as they are: favicon, fonts, share image, _headers
scripts/build-agent-files.mjs  Writes the Markdown pages and llms.txt after the build
```

## Human and Machine views

A small toggle floats at the bottom of every page, like the one on cloudflare.com/connect:

- **Human**: the page itself.
- **Machine**: the same page shown as the Markdown AI assistants read (`growth-audit.html` → `growth-audit.md`). The address does not change, and the choice is remembered on later pages.

The toggle needs JavaScript (`src/scripts/view-toggle.js`); without it the toggle stays hidden and the footer links to the Markdown file instead.

`npm run build` creates the Markdown files from the built pages, so they never drift from what people see. It also writes `llms.txt` (an index of the site for AI agents, see [llmstxt.org](https://llmstxt.org)) and `llms-full.txt` (every page in one file). Each page's `<head>` links its Markdown version with `<link rel="alternate" type="text/markdown">`.

When adding a page, add it to `pages` and `footerPages` in `src/data/site.ts`. The sitemap, `llms.txt` and the Markdown files follow from that list.

## Search and structured data

Each page has a canonical URL, description, Open Graph and Twitter card tags, and a JSON-LD graph (`src/data/schema.ts`): Organization, WebSite and WebPage everywhere, BreadcrumbList on inner pages, and on the homepage the FAQ, the services with prices, and the team. Testimonials are not marked up as reviews, because Google does not allow businesses to review themselves. `robots.txt` welcomes all crawlers, including AI assistants, and points to `sitemap.xml`.

## Editing a page

Each page in `src/pages/` starts with its title and descriptions, followed by the page content as ordinary HTML:

```astro
<BaseLayout
  current="growth-audit"
  title={"Growth Audit & Roadmap | Digital Link Studio"}
  description={"..."}
  ogTitle={"..."}
  ogDescription={"..."}
>
  <main id="main">
    ...page content...
  </main>
</BaseLayout>
```

`current` marks the page in the navigation. Navigation links and the "Book a Live Growth Snapshot" link live in `src/data/site.ts`.

In page content, `{` and `}` start Astro expressions. To show a literal brace, write `{'{'}` and `{'}'}`.

## Run locally

Requires Node.js 22.23.4 or newer (see `.nvmrc`).

```
npm install
npm run dev        # live preview at http://localhost:4321
npm run build      # builds the site into dist/, then the Markdown and llms.txt files
npm run preview    # serves the built dist/ folder
```

## Hosting

The site runs on a Cloudflare Worker named `digital-link-studio` that serves the built `dist/` folder as static files (`wrangler.jsonc`). It is connected to this GitHub repo through Workers Builds:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- A merge into the default branch deploys the live version. Other branches get a preview address.

Preview address: https://digital-link-studio.digital-link-studio.workers.dev. The `digitallink.studio` domain is added to the Worker when the site goes live.

Page addresses keep their `.html` ending (`/growth-audit.html`). `public/_redirects` serves `/` from `index.html`.

`public/_headers` sets the Markdown content type and long caching for hashed files; the Worker reads it automatically.
