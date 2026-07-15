import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  output: 'static',
  site: 'https://nanaimoai.com',
  integrations: [tailwind(), sitemap()],
  vite: {
    ssr: {
      external: ['svgo']
    }
  }
});
