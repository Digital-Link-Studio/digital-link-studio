# Digital Link Studio

Marketing website for Digital Link Studio, built with [Astro](https://astro.build) as a static site. Astro turns the pages into plain HTML at build time, so visitors get the same lightweight HTML, CSS and JavaScript as before.

## Structure

```
src/pages/           One file per page (index.astro becomes index.html)
src/layouts/         BaseLayout.astro: the <head>, skip link, header and footer shared by every page
src/components/      Header.astro and Footer.astro
src/data/site.ts     Navigation links, booking link and button label, edited in one place
src/styles/          styles.css: all styles, starting with design tokens (colors, fonts, spacing)
src/scripts/         main.js: mobile menu, "How we help" menu, contact form
public/assets/       Photos, logos, icons and fonts, copied to the site as they are
astro.config.mjs     Astro settings
```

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
npm run build      # builds the site into dist/
npm run preview    # serves the built dist/ folder
```

## Hosting

The site runs on a Cloudflare Worker named `digital-link-studio` that serves the built `dist/` folder as static files (`wrangler.jsonc`). It is connected to this GitHub repo through Workers Builds:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- A merge into the default branch deploys the live version. Other branches get a preview address.

Preview address: https://digital-link-studio.digital-link-studio.workers.dev. The `digitallink.studio` domain is added to the Worker when the site goes live.

Page addresses keep their `.html` ending (`/growth-audit.html`). `public/_redirects` serves `/` from `index.html`.
