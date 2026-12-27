import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aadi-jain-portfolio.netlify.app',
  integrations: [sitemap()],
});
