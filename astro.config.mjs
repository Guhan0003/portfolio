// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: set SITE_URL (or edit the fallback) to your real domain once it is bought.
const site = process.env.SITE_URL ?? 'https://guhan.dev';

export default defineConfig({
  site,
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    build: { chunkSizeWarningLimit: 900 }, // three.js is large; it only loads on the hero
  },
});
