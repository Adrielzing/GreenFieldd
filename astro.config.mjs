// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/shared/config/site.ts';

export default defineConfig({
  site: process.env.URL || siteConfig.url,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
