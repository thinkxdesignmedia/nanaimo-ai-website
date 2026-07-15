import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  site: 'https://nanaimoai.com',
  vite: {
    ssr: {
      external: ['svgo']
    }
  }
});
