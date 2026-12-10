// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio de producción: se puede sobreescribir con la variable SITE (p. ej. en Vercel)
const site = process.env.SITE || 'https://sacramentosoftware.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  // CSS inline en el HTML: evita la petición que bloquea el render (el total ronda 30 KB)
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
    }),
  ],
  vite: {
    // Las fuentes nunca se incrustan en base64: se sirven como archivos cacheables
    build: { assetsInlineLimit: 0 },
  },
});
