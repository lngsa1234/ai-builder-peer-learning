// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Vercel serves the site from the domain root.
// GitHub Pages serves project sites under https://<user>.github.io/<repo>/.
const onVercel = !!process.env.VERCEL;
const base = onVercel ? '/' : '/ai-builder-peer-learning';

export default defineConfig({
  site: onVercel ? 'https://ai-builder-peer-learning.vercel.app' : 'https://lngsa1234.github.io',
  base,
  // The Personal Agent course became Mini Muse; keep old links working.
  redirects: { '/courses/personal-agent': `${base.replace(/\/$/, '')}/courses/mini-muse/` },
  integrations: [sitemap()],
});
