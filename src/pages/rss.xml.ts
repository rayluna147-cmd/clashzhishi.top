import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '@data/site-config';

export const GET: APIRoute = async (context) => {
  const [clash, config, articles, guides, reviews] = await Promise.all([
    getCollection('clash', ({ data }) => !data.draft),
    getCollection('config', ({ data }) => !data.draft),
    getCollection('articles', ({ data }) => !data.draft),
    getCollection('guides', ({ data }) => !data.draft),
    getCollection('reviews', ({ data }) => !data.draft),
  ]);

  const items = [
    ...clash.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: new Date(p.data.pubDate),
      link: `/clash/${p.slug}/`,
    })),
    ...config.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: new Date(p.data.pubDate),
      link: `/config/${p.slug}/`,
    })),
    ...guides.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: new Date(p.data.pubDate),
      link: `/guides/${p.slug}/`,
    })),
    ...reviews.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: new Date(p.data.pubDate),
      link: `/airports/reviews/${p.slug}/`,
    })),
    ...articles.map((p) => {
      let prefix = '/clash/';
      let slug = p.slug;
      if (p.data.category === '规则系统') {
        prefix = '/rules/';
        slug = p.slug.replace(/^rules-/, '');
      } else if (p.data.category === 'DNS 技术') {
        prefix = '/dns/';
        slug = p.slug.replace(/^dns-/, '');
      } else if (p.data.category === 'TUN 网络') {
        prefix = '/tun/';
        slug = p.slug.replace(/^tun-/, '');
      } else if (p.data.category === '客户端') {
        prefix = '/clients/';
        slug = p.slug.replace(/^clients-/, '');
      }
      return {
        title: p.data.title,
        description: p.data.description,
        pubDate: new Date(p.data.pubDate),
        link: `${prefix}${slug}/`,
      };
    }),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: `${SITE_CONFIG.name} (${SITE_CONFIG.brand})`,
    description: SITE_CONFIG.description,
    site: context.site ?? SITE_CONFIG.domain,
    items,
    customData: '<language>zh-cn</language>',
  });
};
