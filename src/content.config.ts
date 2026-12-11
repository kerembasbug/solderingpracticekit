import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    /** Optional SEO <title>. Falls back to `title`; set it when you want the
     *  SERP title to differ from the on-page H1 (avoids duplicate H1/title). */
    seoTitle: z.string().optional(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('Guide'),
    /** Optional ordered list of product slugs to surface in the article. */
    relatedProducts: z.array(z.string()).default([]),
    /** Optional FAQ block — also emitted as FAQPage structured data. */
    faqs: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
    heroImage: z.string().optional(),
    /** Optional buying-list key (src/data/guideLists.ts) linked under the product box. */
    relatedList: z.string().optional(),
    /** Heading of the product box when the default ("Tools from this guide") does not fit. */
    boxTitle: z.string().optional(),
    /** Optional shopping set id (src/data/sets.ts) rendered after the article. */
    set: z.string().optional(),
    /** 2–3 sentence direct answer shown above the article and emitted as the Article abstract. */
    quickAnswer: z.string().optional(),
    /** Up to three one-line takeaways shown with the quick answer. */
    takeaways: z.array(z.string()).max(4).default([]),
    /** Optional single product shown under the quick answer (GuidePick). */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guides };
