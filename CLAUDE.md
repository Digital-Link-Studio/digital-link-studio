# Digital Link Studio website

Standing instructions for anyone working on this project, including AI coding assistants.

## Project

- This is the Digital Link Studio marketing website.
- The site is built with Astro as a static site (`src/pages/`, `src/layouts/BaseLayout.astro`, `src/components/`, `src/data/site.ts`, `src/styles/styles.css`, `src/scripts/main.js`, `public/assets/`). The owner chose Astro so the site can be edited in one place and hosted on Cloudflare Pages. See `README.md` for how to run and build it.
- Keep pages as static HTML. Ship no client JavaScript beyond `src/scripts/main.js` unless a feature needs it, and keep core content and navigation working without scripts.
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
- Support the current and previous major versions of Chrome, Edge, Firefox and Safari, including iOS Safari and Android Chrome.
- Use progressive enhancement. Core navigation, content and forms must remain usable when an enhancement is unsupported.

## Brand and content

- Follow the available DLS messaging principles and approved brand materials. If they are unavailable, ask for them rather than inventing brand rules.
- Do not invent testimonials, results, credentials or claims.
- Avoid unnecessary dashes in customer facing prose. This does not apply to code, filenames or grammatically necessary hyphens.
- Preserve approved copy unless the task includes editing it.

## Verification

- After relevant changes, run `npm run build`, then check desktop and mobile layouts, keyboard interactions, links and browser console errors on the built site (`npm run preview`).
- Use the existing tools for appropriate checks.
- Explain what was tested and what remains untested.
- Track existing issues outside the requested scope in `SITE_TODO.md`, then continue the requested task unless they prevent it from working. Do not silently expand the task.

## Change management

- The default branch is currently `claude/determined-ptolemy-oigpdw`. Do not rename branches or change the default branch without the owner's explicit instruction.
- Direct commits and merges into the default branch are allowed for changes to existing pages. If the environment requires a session branch, work there and merge completed work into the default branch without asking which branch to use. New pages follow the workflow below instead.
- Keep commits focused and preserve existing work.
- Never commit secrets or credentials.
- Production deployment and hosting changes still require the owner's explicit instruction.

## New pages

- Do not build a page's content until the owner provides approved copy. Shared structure such as navigation may be prepared first.
- Start each new page from the latest default branch on its own branch named `page/<page-name>`, for example `page/growth-snapshot`. If the environment requires a session branch instead, use it and first confirm it includes the latest default branch changes.
- Keep all work for the page on that branch until it is ready. Commit and push progress without asking each time.
- When the page is ready, open a pull request into the default branch. Wait for the owner's instruction before merging.
