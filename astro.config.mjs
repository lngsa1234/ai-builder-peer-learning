// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages serves project sites at https://<user>.github.io/<repo>/
// If you later use a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://lngsa1234.github.io',
  base: '/ai-builder-peer-learning',
  integrations: [sitemap()],
});
