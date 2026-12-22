import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

export default defineConfig({
  site: 'https://santidele22.github.io',
  base: '/archivo-peronismo',
  integrations: [svelte()],
});
