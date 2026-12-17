// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Build each page as a file (growth-audit.html) so existing links and URLs keep working
  build: {
    format: 'file',
  },
});
