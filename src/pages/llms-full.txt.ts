// /llms-full.txt: the full text of every service page for AI assistants, in one file.
// /llms.txt is the short summary; this is the detail behind it. Built from the same
// data as the pages, so it never goes out of date.
import type { APIRoute } from 'astro';
import { site, plans } from '../data/site';
import { services, whereLabel } from '../data/services';
import { servicePages, servicePath } from '../data/service-pages';

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

export const GET: APIRoute = ({ site: astroSite }) => {
  const base = astroSite ?? new URL('https://easydoesitfast.com');
  const url = (path: string) => new URL(path, base).href;
  const { home, remote } = plans;

  const out: string[] = [
    `# ${site.name}: services in full`,
    '',
    `> In-home and phone-and-internet computer repair and tech help for residents of ${site.area}. ` +
      `In-home: $${home.first} first hour, $${home.extra} each additional hour, no trip charge in The Villages. ` +
      `Phone and internet: $${remote.first} first hour, $${remote.extra} each additional hour. ` +
      `Time after the first hour is billed in full hours. Parts are priced before ordering. No screen repairs.` +
      (site.phone ? ` Phone: ${site.phone}.` : '') +
      ` Email: ${site.email}. Hours: ${site.hoursLong}`,
    ''
  ];

  for (const s of services) {
    const p = servicePages[s.id];
    out.push(`## ${p.heading}`, '', `URL: ${url(servicePath(s.id))}`, `Available: ${s.where.map((w) => whereLabel[w]).join('; ')}`, '', plain(p.intro), '');
    if (p.causes) {
      out.push('### Common problems and what is usually behind them', '');
      for (const c of p.causes) out.push(`- **${c.problem}:** ${plain(c.text)}`);
      out.push('');
    }
    out.push('### What we do', '', ...p.whatWeDo.map((w) => `- **${w.title}:** ${plain(w.text)}`), '');
    out.push('### Common jobs', '', ...s.jobs.map((j) => `- ${j}`), '');
    if (p.decide) {
      out.push(`### ${p.decide.title ?? 'Repair or replace?'}`, '', plain(p.decide.intro), '', ...p.decide.questions.map((q, i) => `${i + 1}. ${plain(q)}`), '', plain(p.decide.outro), '');
    }
    if (p.prepare) out.push('### Before your visit', '', ...p.prepare.map((x) => `- ${plain(x)}`), '');
    out.push('### Questions', '', ...p.faqs.flatMap((f) => [`**${f.q}**`, plain(f.a), '']));
  }

  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
