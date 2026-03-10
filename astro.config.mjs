import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// TODO: Replace with the real production URL before deployment.
const SITE_URL = 'https://yamini-portfolio.example.com';

export default defineConfig({
  site: SITE_URL,
  integrations: [
    tailwind({
      config: {
        applyBaseStyles: false
      }
    }),
    sitemap()
  ]
});

