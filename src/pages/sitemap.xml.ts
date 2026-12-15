// /sitemap.xml: every page in src/pages (except 404) plus every published blog post, built automatically, so
// new pages are listed as soon as they are added. Referenced from robots.txt
// and submitted in Google Search Console.
import type { APIRoute } from 'astro';
import { getPosts, postUrl } from '../data/blog';
import { services } from '../data/services';
import { servicePath } from '../data/service-pages';

const pageFiles = Object.keys(import.meta.glob('./**/*.astro'));

const paths = pageFiles
  .map((file) => file.replace(/^\.\//, '').replace(/\.astro$/, ''))
  .filter((p) => p !== '404' && !p.includes('['))
  .map((p) => (p === 'index' ? '/' : `/${p.replace(/\/index$/, '')}/`))
  .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://easydoesitfast.com');
  // lastmod only where we know the real date (blog posts). Google and Bing ignore
  // lastmod sitewide if it is just the build date, so pages are listed without one.
  // Blog posts: one entry each, dated by their last update.
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const entries = [
    ...paths.map((p) => ({ path: p, lastmod: undefined as string | undefined })),
    ...services.map((s) => ({ path: servicePath(s.id), lastmod: undefined as string | undefined })),
    ...posts.map((p) => ({ path: postUrl(p), lastmod: (p.data.updated ?? p.data.date).toISOString().slice(0, 10) }))
  ];
  const urls = entries
    .map((e) => `  <url>\n    <loc>${new URL(e.path, base).href}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''}\n  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
