import { defineConfig } from 'astro/config';

// Deploy target: GitHub Pages (project site) -> https://<user>.github.io/<repo>/
const SITE = process.env.PUBLIC_SITE_URL ?? 'https://axelost2005.github.io';
const BASE = process.env.PUBLIC_BASE_PATH ?? '/meiser-automatismo-demo';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto', assets: '_astro' },
  compressHTML: true,
  image: { responsiveStyles: true },
  devToolbar: { enabled: false },
});
