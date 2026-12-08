// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: replace with your production domain (or set SITE_URL in your build environment).
const site = process.env.SITE_URL || 'https://allproepc.co.id';

// Placeholder pages currently marked noindex are excluded from the sitemap until populated.
const noindexPaths = new Set([
  '/about/',
  '/projects/',
  '/career/',
  '/news/',
  '/id/about/',
  '/id/projects/',
  '/id/career/',
  '/id/news/',
]);

// https://astro.build/config
export default defineConfig({
  site,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en-US',
          id: 'id-ID',
        },
      },
      filter: (page) => !noindexPaths.has(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
