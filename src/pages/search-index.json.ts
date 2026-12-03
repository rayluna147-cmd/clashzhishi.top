import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CLASH_TERMS } from '@data/clash/terms';
import { CONFIG_FIELDS } from '@data/clash/config-fields';
import { AIRPORT_BRANDS } from '@data/airports/brands';
import { AIRPORT_PLANS } from '@data/airports/plans';

export interface SearchDocument {
  type: 'article' | 'term' | 'config' | 'brand' | 'plan';
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
}

export const GET: APIRoute = async () => {
  const [clash, config, articles, guides, reviews] = await Promise.all([
    getCollection('clash', ({ data }) => !data.draft),
    getCollection('config', ({ data }) => !data.draft),
    getCollection('articles', ({ data }) => !data.draft),
    getCollection('guides', ({ data }) => !data.draft),
    getCollection('reviews', ({ data }) => !data.draft),
  ]);

  const docs: SearchDocument[] = [];

  for (const p of clash) {
    docs.push({
      type: 'article',
      title: p.data.title,
      subtitle: `${p.data.category} · ${p.data.description}`,
      href: `/clash/${p.slug}/`,
      keywords: [p.data.title, p.data.description, ...p.data.tags, ...p.data.keywords].join(' '),
    });
  }

  for (const p of config) {
    docs.push({
      type: 'article',
      title: p.data.title,
      subtitle: `${p.data.category} · ${p.data.description}`,
      href: `/config/${p.slug}/`,
      keywords: [p.data.title, p.data.description, ...p.data.tags, ...p.data.keywords].join(' '),
    });
  }

  for (const p of articles) {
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
    docs.push({
      type: 'article',
      title: p.data.title,
      subtitle: `${p.data.category} · ${p.data.description}`,
      href: `${prefix}${slug}/`,
      keywords: [p.data.title, p.data.description, ...p.data.tags, ...p.data.keywords].join(' '),
    });
  }

  for (const p of guides) {
    docs.push({
      type: 'article',
      title: p.data.title,
      subtitle: `使用指南 · ${p.data.description}`,
      href: `/guides/${p.slug}/`,
      keywords: [p.data.title, p.data.description, ...p.data.tags, ...p.data.keywords].join(' '),
    });
  }

  for (const p of reviews) {
    docs.push({
      type: 'article',
      title: p.data.title,
      subtitle: `深度评测 · ${p.data.description}`,
      href: `/airports/reviews/${p.slug}/`,
      keywords: [p.data.title, p.data.description, ...p.data.tags, ...p.data.keywords].join(' '),
    });
  }

  for (const t of CLASH_TERMS) {
    docs.push({
      type: 'term',
      title: `${t.term} (${t.english})`,
      subtitle: `${t.category} · ${t.shortDef}`,
      href: `/clash/terminology/#${t.slug}`,
      keywords: `${t.term} ${t.english} ${t.shortDef} ${t.detail}`,
    });
  }

  for (const f of CONFIG_FIELDS) {
    docs.push({
      type: 'config',
      title: `${f.englishName} — ${f.fieldName}`,
      subtitle: `${f.module} · ${f.description}`,
      href: `/config/#${f.id}`,
      keywords: `${f.englishName} ${f.fieldName} ${f.module} ${f.description}`,
    });
  }

  for (const b of AIRPORT_BRANDS) {
    docs.push({
      type: 'brand',
      title: `${b.name} (${b.englishName})`,
      subtitle: `${b.brandId} · ${b.brandPositioning}`,
      href: `/airports/brands/${b.slug}/`,
      keywords: `${b.brandId} ${b.name} ${b.englishName} ${b.slug} ${b.introduction}`,
    });
  }

  for (const pl of AIRPORT_PLANS) {
    docs.push({
      type: 'plan',
      title: pl.planName,
      subtitle: `¥${pl.price} · ${pl.billingCycle}`,
      href: `/airports/compare/`,
      keywords: `${pl.planName} ${pl.billingCycle} ${pl.originalDescription}`,
    });
  }

  return new Response(JSON.stringify(docs), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
