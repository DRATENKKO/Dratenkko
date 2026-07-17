import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  vite: { plugins: [tailwindcss()] },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'pt', 'it', 'ar', 'zh', 'fr', 'de'],
    routing: { prefixDefaultLocale: true },
  },
});
