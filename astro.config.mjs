// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in DigitalOcean (or a local .env) once the domain is final.
const site = process.env.SITE_URL || 'https://easydoesitfast.com';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  image: {
    // Responsive widths generated for every <Picture> / <Image>.
    breakpoints: [640, 960, 1280, 1600]
  }
});
