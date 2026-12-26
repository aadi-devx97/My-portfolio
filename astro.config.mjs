import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // TODO: Replace with your live Netlify or custom domain URL before launch
  site: 'https://aadijain-portfolio.netlify.app',
  integrations: [sitemap()],
});
