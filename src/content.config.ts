// Content collections. Blog posts are Markdown files in src/content/blog/.
// The file name becomes the address: how-to-spot-a-tech-support-scam.md → /blog/how-to-spot-a-tech-support-scam/
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { BLOG_CATEGORIES } from './data/blog-categories';

const blog = defineCollection({
  // Files starting with _ (like _TEMPLATE.md) are ignored.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      /** Headline (H1). Aim for under 60 characters. */
      title: z.string(),
      /** One or two sentences: shown on the blog page, in Google and when shared. 120–155 characters. */
      description: z.string(),
      /** Publish date, e.g. 2027-01-05 */
      date: z.coerce.date(),
      /** Set when you make a meaningful change to the post. */
      updated: z.coerce.date().optional(),
      category: z.enum(BLOG_CATEGORIES),
      /** Optional picture at the top of the post, from src/assets/images (path relative to this post). */
      image: image().optional(),
      /** Describe the picture for people who can't see it. Required when there is an image. */
      imageAlt: z.string().optional(),
      /** Optional browser-tab/Google title if it should differ from the headline. */
      seoTitle: z.string().optional(),
      /** Service pages this post is about, by id (e.g. ['virus-removal', 'email-accounts']). Linked at the end of the post. */
      services: z.array(z.string()).default([]),
      /** Drafts are only visible while running `npm run dev`. */
      draft: z.boolean().default(false)
    })
});

export const collections = { blog };
