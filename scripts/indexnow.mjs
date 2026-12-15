// Tell Bing (and the other IndexNow search engines) that pages changed, so they
// re-crawl them within hours instead of weeks. Bing also feeds Copilot and ChatGPT search.
// Run AFTER a deploy is live, listing only the pages that changed:
//   npm run indexnow -- /services/wifi/ /service-area/
// First time only, or after a big site-wide change, send every page:  npm run indexnow -- --all
// (Bing asks for changed URLs only; resending unchanged pages wastes the signal.)
const host = 'easydoesitfast.com';
const key = '119a561e37ed8132bfc21ac5aa2b3101'; // must match public/119a561e37ed8132bfc21ac5aa2b3101.txt

const args = process.argv.slice(2);
const all = args.includes('--all');
const paths = args.filter((a) => a !== '--all');
if (!all && !paths.length) {
  console.log('List the changed pages, e.g. npm run indexnow -- /services/wifi/   (or --all for every page)');
  process.exit(1);
}
let urls;
if (paths.length) {
  urls = paths.map((p) => new URL(p, `https://${host}`).href);
} else {
  const xml = await (await fetch(`https://${host}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls })
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
if (res.status >= 300) console.log(await res.text());
