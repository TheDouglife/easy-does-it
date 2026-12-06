// /blog/rss.xml: RSS feed of published blog posts (newest 20).
import type { APIRoute } from 'astro';
import { site } from '../../data/site';
import { getPosts, postUrl } from '../../data/blog';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = astroSite ?? new URL('https://easydoesitfast.com');
  const posts = (await getPosts()).filter((p) => !p.data.draft).slice(0, 20);
  const items = posts
    .map((p) => {
      const url = new URL(postUrl(p), base).href;
      return `    <item>
      <title>${esc(p.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.data.description)}</description>
      <category>${esc(p.data.category)}</category>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)} blog</title>
    <link>${new URL('/blog/', base).href}</link>
    <atom:link href="${new URL('/blog/rss.xml', base).href}" rel="self" type="application/rss+xml" />
    <description>Plain-English tech tips for residents of ${esc(site.area)}.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
