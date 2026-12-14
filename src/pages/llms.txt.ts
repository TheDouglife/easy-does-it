// /llms.txt: a plain-text summary of the site for AI assistants (llmstxt.org).
// Built from the same data as the pages, so prices, phone and services stay in sync.
import type { APIRoute } from 'astro';
import { site, plans } from '../data/site';
import { services, whereLabel } from '../data/services';
import { servicePath } from '../data/service-pages';
import { faqs } from '../data/faqs';
import { getPosts, postUrl } from '../data/blog';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = astroSite ?? new URL('https://easydoesitfast.com');
  const url = (path: string) => new URL(path, base).href;
  const { home, remote } = plans;
  const posts = (await getPosts()).filter((p) => !p.data.draft);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} provides in-home and phone-and-internet computer repair and tech help for residents of ${site.area}. ` +
      `In-home help is $${home.first} for the first hour and $${home.extra} for each additional hour, with no trip charge in The Villages. ` +
      `Phone and internet help is $${remote.first} for the first hour and $${remote.extra} for each additional hour. ` +
      `Owned and run by ${site.ownerName}, a software engineer of about 25 years, based in ${site.baseTown}, Florida.`,
    '',
    `${site.name} is part of ${site.parent.replace(/\.$/, '')}. It is an independent local business and is not affiliated with The Villages.`,
    '',
    '## Contact and booking',
    '',
    ...(site.phone ? [`- Phone: ${site.phone}`] : []),
    `- Email: ${site.email}`,
    `- Book online: ${url('/contact/')} (appointment request form; the time is confirmed by email)`,
    `- Hours: ${site.hoursLong}`,
    `- Service area: residents of ${site.area}, in their homes and by phone and internet`,
    '',
    '## Prices and policies',
    '',
    `- ${home.title}: $${home.first} first hour, $${home.extra} each additional hour. No trip charge in The Villages. Someone needs to be home.`,
    `- ${remote.title}: $${remote.first} first hour, $${remote.extra} each additional hour. The customer starts the session, watches, and can end it at any time.`,
    '- The first hour is the minimum. Time after that is billed in full hours.',
    '- Diagnosis time is charged at the normal rate, even if the problem cannot be fixed.',
    '- If a part is needed, the price is given before ordering it.',
    `- Payment is due when the work is complete. Accepted: ${site.payment}.`,
    '- Appointments can be cancelled or rescheduled at no charge with at least 24 hours’ notice.',
    '- No screen repairs.',
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.title}](${url(servicePath(s.id))}): ${s.summary} (${[...s.where].sort((a, b) => (a === 'home' ? -1 : b === 'home' ? 1 : 0)).map((w) => whereLabel[w]).join('; ')})`),
    '',
    '## Pages',
    '',
    `- [Home](${url('/')}): overview, prices and how it works`,
    `- [Services and prices](${url('/services/')}): every service in detail, price comparison and how a visit works`,
    `- [Full text for AI assistants](${url('/llms-full.txt')}): every service page in detail: common problems and causes, what we check, checklists and questions`,
    `- [Service area](${url('/service-area/')}): every village across Sumter, Lake and Marion counties, ZIP codes, how a house call works`,
    `- [About](${url('/about/')}): who ${site.ownerName} is and what to expect`,
    `- [FAQs](${url('/faq/')}): common questions about prices, visits, remote help and safety`,
    `- [Contact](${url('/contact/')}): booking form, phone, email and hours`,
    `- [Blog](${url('/blog/')}): plain-English tech tips`,
    '',
    ...(posts.length
      ? ['## Blog articles', '', ...posts.map((p) => `- [${p.data.title}](${url(postUrl(p))}): ${p.data.description}`), '']
      : []),
    '## Frequently asked questions',
    '',
    ...faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Optional',
    '',
    `- [Privacy policy](${url('/privacy/')})`,
    `- [Terms of service](${url('/terms/')})`,
    `- [Sitemap](${url('/sitemap.xml')})`,
    ...(site.sameAs.map((s) => `- ${s.includes('facebook') ? 'Facebook page' : s.includes('nextdoor') ? 'Nextdoor page' : 'Google Business Profile'}: ${s}`)),
    ''
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
