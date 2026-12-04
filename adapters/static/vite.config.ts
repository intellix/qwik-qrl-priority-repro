import { staticAdapter } from '@qwik.dev/router/adapters/static/vite';
import { extendConfig } from '@qwik.dev/router/vite';

import baseConfig from '../../vite.config';

// Pre-renders the page to static HTML for GitHub Pages.
export default extendConfig(baseConfig, () => ({
  build: { ssr: true, rollupOptions: { input: ['@qwik-router-config'] } },
  plugins: [staticAdapter({ origin: 'https://intellix.github.io' })],
}));
