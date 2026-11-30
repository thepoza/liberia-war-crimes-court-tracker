// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Liberia War Crimes Court Tracker — Poza Digital / Liberia Decoded
// Static output: plain HTML/CSS for low-bandwidth readers, deployable to any static host.
export default defineConfig({
  // Live production domain. Canonical, Open Graph and sitemap URLs are built from this.
  site: 'https://liberiawarcourt.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  prefetch: false,
  vite: {
    plugins: [tailwindcss()],
  },
});
