import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kodezary.github.io',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});