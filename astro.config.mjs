// @ts-check
import { defineConfig } from 'astro/config';

// If your GitHub repo is NOT named "kekensya.github.io", also set
// base: '/<repo-name>' below, e.g. base: '/kensya-website'.
export default defineConfig({
  site: 'https://kekensya.github.io',
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: {
      theme: 'vitesse-dark',
      wrap: false,
    },
  },
});
