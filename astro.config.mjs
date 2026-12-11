// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel serves the site from the domain root.
// GitHub Pages serves project sites under https://<user>.github.io/<repo>/.
const onVercel = !!process.env.VERCEL;

export default defineConfig({
  site: onVercel ? 'https://ai-builder-peer-learning.vercel.app' : 'https://lngsa1234.github.io',
  base: onVercel ? '/' : '/ai-builder-peer-learning',
  integrations: [sitemap()],
});
