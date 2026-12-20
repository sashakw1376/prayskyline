// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://sashakw1376.github.io',
  base: '/prayskyline',
  integrations: [react()],
});