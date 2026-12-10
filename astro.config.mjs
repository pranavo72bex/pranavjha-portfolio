import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://pranavjha.com.np', integrations: [sitemap()], build: { inlineStylesheets: 'always' } });
