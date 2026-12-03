import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Unverified candidate brand slugs — excluded from XML Sitemap until official verification completes.
// Once a brand's verificationStatus becomes 'verified', remove its slug from this list.
const UNVERIFIED_BRAND_SLUGS = new Set([
  'guangsuyun',
  'yuzhouyun',
  'feimaoyun',
  'muguang',
  'weifeng',
  'dalaoyun',
  'ermaoyun',
  'xingdaomeng',
  'sogoyun',
  'dengta',
  'wuyou',
  'tiziyun',
  'suwangyun',
  'feiv',
  'lingdongyun',
  'langwang',
  'firefly',
  'yinxingren',
]);

const EXCLUDED_SITEMAP_PATTERNS = [/\/404\/?$/, /\/search\/?$/];

export default defineConfig({
  site: 'https://clashzhishi.top',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => {
        if (EXCLUDED_SITEMAP_PATTERNS.some((re) => re.test(page))) {
          return false;
        }
        const brandMatch = page.match(/\/airports\/brands\/([^/]+)\/?$/);
        if (brandMatch && UNVERIFIED_BRAND_SLUGS.has(brandMatch[1])) {
          return false;
        }
        return true;
      },
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
});
