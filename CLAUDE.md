# Digital Link Studio website

Standing instructions for anyone working on this project, including AI coding assistants.

## Project

- This is the Digital Link Studio marketing website.
- The site is built with Astro as a static site. The owner chose Astro so the site can be edited in one place and hosted on Cloudflare (a Worker serving static files, see `wrangler.jsonc`). See `README.md` for the file structure and how to run and build it.
- The homepage uses the new design (`SiteLayout.astro`, `src/components/site/`, `src/components/home/`, `src/styles/site.css`, `src/scripts/site-header.js`). The other pages still use the previous design (`BaseLayout.astro`, `Header.astro`, `Footer.astro`, `styles.css`, `main.js`) until they are moved over.
- Keep pages as static HTML. Ship no client JavaScript beyond the header script of each design (`site-header.js`, `main.js`) and the toggle script (`view-toggle.js`) unless a feature needs it, and keep core content and navigation working without scripts.
- Every page has a Machine version, shown by the Human / Machine toggle (`src/components/ViewToggle.astro`): `npm run build` runs `scripts/build-agent-files.mjs`, which writes a Markdown copy of each page plus `llms.txt` and `llms-full.txt`. New pages must be added to `src/data/site.ts` so they get one.
- Do not add other frameworks, Astro integrations, dependencies or build tools unless there is a clear need. Explain the need first.

## Guidance

- Consult Modern Web Guidance for relevant web platform work.
  - It is Google Chrome's set of web best practice guides: https://github.com/GoogleChrome/modern-web-guidance
  - With the plugin installed, use its search and retrieve steps. Without it, the same guides can be fetched with `npx -y modern-web-guidance@latest search "<query>"` and `npx -y modern-web-guidance@latest retrieve "<id>"`. Run these outside the project folder so nothing is written into the site.
- Apply guidance appropriate to the actual component. Do not turn a simple dropdown into a modal drawer merely because a drawer guide is available.
- If the guidance is unavailable, disclose that limitation.
- Keep these project instructions understandable to a developer who does not have the plugin installed.

## Accessibility and browser support

- Target WCAG 2.2 AA. Do not claim compliance solely because automated checks pass.
- Prefer semantic HTML, accessible names, keyboard operation, visible focus, sufficient contrast and reduced motion support.
- Write CSS and HTML a person can read: class names that say what a thing is (block__element--modifier), comments on each section and on anything non-obvious, and resets in `:where()` so they never outrank component rules.
- Support the current and previous major versions of Chrome, Edge, Firefox and Safari, including iOS Safari and Android Chrome.
- Use progressive enhancement. Core navigation, content and forms must remain usable when an enhancement is unsupported.

## Brand and content

- Follow the available DLS messaging principles and approved brand materials. If they are unavailable, ask for them rather than inventing brand rules.
- Do not invent testimonials, results, credentials or claims.
- Never mention Cronix on the site.
- Avoid unnecessary dashes in customer facing prose. This does not apply to code, filenames or grammatically necessary hyphens.
- Preserve approved copy unless the task includes editing it.

## Verification

- After relevant changes, run `npm run build`, then check desktop and mobile layouts, keyboard interactions, links and browser console errors on the built site (`npm run preview`).
- Use the existing tools for appropriate checks.
- Explain what was tested and what remains untested.
- Track existing issues outside the requested scope in `SITE_TODO.md`, then continue the requested task unless they prevent it from working. Do not silently expand the task.

## Change management

- The default branch is `main` (it replaced `claude/determined-ptolemy-oigpdw` on 2026-12-17). A merge into `main` deploys the Cloudflare Worker. Do not rename branches or change the default branch without the owner's explicit instruction.
- Direct commits and merges into the default branch are allowed for changes to existing pages. If the environment requires a session branch, work there and merge completed work into the default branch without asking which branch to use. New pages follow the workflow below instead.
- Keep commits focused and preserve existing work.
- Never commit secrets or credentials.
- Production deployment and hosting changes still require the owner's explicit instruction.

## New pages

- Do not build a page's content until the owner provides approved copy. Shared structure such as navigation may be prepared first.
- Start each new page from the latest default branch on its own branch named `page/<page-name>`, for example `page/growth-snapshot`. If the environment requires a session branch instead, use it and first confirm it includes the latest default branch changes.
- Keep all work for the page on that branch until it is ready. Commit and push progress without asking each time.
- When the page is ready, open a pull request into the default branch. Wait for the owner's instruction before merging.
