import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { searchIndexPlugin } from './src/integrations/search-index';

export default defineConfig({
  site: 'https://simplificando-latex.example.com',
  integrations: [mdx(), sitemap(), searchIndexPlugin()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      langs: ['latex', 'tex'],
    },
  },
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  },
});
