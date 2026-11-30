// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rdcn93.github.io',
  // Inglés en "/", español en "/es/", portugués en "/pt/".
  i18n: {
    locales: ['en', 'es', 'pt'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', es: 'es', pt: 'pt-BR' },
      },
    }),
  ],
  // Puerto propio para no chocar con daje-web (4321) al levantar ambos.
  server: { port: 4400 },
});
