import { defineConfig } from 'astro/config';

export default defineConfig({
  outDir: './dist',
  base: process.env.SITE_BASE ?? '/',
  trailingSlash: 'always',
  vite: { build: { assetsInlineLimit: 0 } }
});
