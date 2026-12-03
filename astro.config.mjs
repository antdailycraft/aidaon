import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [sitemap({
    // These pages are public drafts pending policy review.
    filter: (url) => !['/privacy/', '/privacy/dooti/'].includes(new URL(url).pathname),
  })],
  output: 'static',
  site: 'https://aidaon.com',
});
