import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Your final, deployed production domain URL (Critical for generating your sitemap metadata assets)
  site: 'https://wsmlive.com', 
  
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});
