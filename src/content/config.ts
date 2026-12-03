import { defineCollection, z } from 'astro:content';

const faqItemSchema = z.object({
  q: z.string(),
  a: z.string(),
});

const referenceItemSchema = z.object({
  title: z.string(),
  url: z.string(),
  note: z.string().optional(),
});

const baseArticleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  tags: z.array(z.string()).default([]),
  author: z.string().default('Clash 知识库编辑部'),
  pubDate: z.string(),
  updatedDate: z.string(),
  coverImage: z.string().optional(),
  keywords: z.array(z.string()).default([]),
  directAnswer: z.string().optional(),
  relatedPosts: z.array(z.string()).default([]),
  relatedBrands: z.array(z.string()).default([]),
  references: z.array(referenceItemSchema).default([]),
  faq: z.array(faqItemSchema).default([]),
  draft: z.boolean().default(false),
  featured: z.boolean().default(false),
  applicableVersion: z.string().optional(),
  readingTimeMinutes: z.number().optional(),
});

export const collections = {
  articles: defineCollection({ type: 'content', schema: baseArticleSchema }),
  guides: defineCollection({ type: 'content', schema: baseArticleSchema }),
  clash: defineCollection({ type: 'content', schema: baseArticleSchema }),
  config: defineCollection({ type: 'content', schema: baseArticleSchema }),
  airports: defineCollection({ type: 'content', schema: baseArticleSchema }),
  reviews: defineCollection({
    type: 'content',
    schema: baseArticleSchema.extend({
      brandSlug: z.string(),
      verificationStatus: z.enum(['verified', 'partial', 'pending']).default('pending'),
      disclosureNote: z.string().optional(),
    }),
  }),
  comparisons: defineCollection({ type: 'content', schema: baseArticleSchema }),
};
