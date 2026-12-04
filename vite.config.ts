import { qwikVite } from '@qwik.dev/core/optimizer';
import { qwikRouter } from '@qwik.dev/router/vite';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  // GitHub Pages serves the project under /<repo>/ (set by the Pages workflow).
  base: process.env.BASE_PATH ?? '/',
  plugins: [qwikRouter(), qwikVite(), tsconfigPaths({ root: '.' })],
});
