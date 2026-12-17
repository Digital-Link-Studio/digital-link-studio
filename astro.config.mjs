// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Canonical address of the live site (keep in step with SITE_URL in src/data/site.ts)
  site: 'https://www.digitallink.studio',

  // Build each page as a file (growth-audit.html) so existing links and URLs keep working
  build: {
    format: 'file',
  },
});
