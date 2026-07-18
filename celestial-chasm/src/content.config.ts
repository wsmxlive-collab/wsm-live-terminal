import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Define the core blog collection tracking terminal financial categories
const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    category: z.enum([
      'usa-top-gainers',
      'nse-top-gainers',
      'usa-stock-news',
      'nse-stock-news',
      'usa-earnings-reviews',
      'ind-earnings-reviews',
      'usa-ipos',
      'india-ipos'
    ]),
    author: z.string().default('WSM Terminal Admin'),
    currentPrice: z.string().optional(),
    seoKeywords: z.array(z.string()).optional(),
  }),
});

export const collections = { blog };
