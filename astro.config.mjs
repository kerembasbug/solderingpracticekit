// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { buildLastmodMap } from './scripts/lastmod.mjs';

const SITE_URL = process.env.SITE_URL || 'https://solderingpracticekit.com';
const lastmod = buildLastmodMap();

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  // Clean, slash-free URLs that match our internal links (no redirect hops).
  trailingSlash: 'never',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/go/'),
      // <lastmod> from the page's own "last updated" date; left out where a page has none.
      serialize(item) {
        const date = lastmod.get(new URL(item.url).pathname.replace(/\/$/, ''));
        if (date) item.lastmod = `${date}T00:00:00.000Z`;
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
