import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://infinit10.pages.dev',
  output: 'static',
  integrations: [
    tailwind(),
    mdx()
  ]
});
