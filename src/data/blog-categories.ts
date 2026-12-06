// Blog topics, in the order the filters show them. Add a topic here to use it in a post.
export const BLOG_CATEGORIES = ['Safety & scams', 'Computers', 'Wi-Fi & internet', 'Phones & tablets', 'TV & streaming', 'Tips'] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];
