import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  // GitHub Pages config — base is set automatically in CI, '/' for local dev
  site: 'https://ladyaudrey.github.io',
  base: process.env.GITHUB_PAGES ? '/Wayfinder' : '/',
  integrations: [tailwind()],
});
