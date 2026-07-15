import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  site: 'https://nanaimoai.com',
  integrations: [tailwind()],
  vite: {
    ssr: {
      external: ['svgo']
    }
  }
});
