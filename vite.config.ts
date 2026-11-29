import { defineConfig } from 'vite';

// Relative base so the built app works from any static host path:
// GitHub Pages project site (/hybridnotes/), Firebase Hosting, or localhost.
export default defineConfig({
  base: './',
});
