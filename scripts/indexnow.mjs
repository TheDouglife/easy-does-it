// Tell Bing (and the other IndexNow search engines) that pages changed, so they
// re-crawl them within hours instead of weeks. Bing also feeds Copilot and ChatGPT search.
// Run AFTER a deploy is live:  npm run indexnow
// Optional: pass specific paths:  npm run indexnow -- /services/wifi/ /service-area/
const host = 'easydoesitfast.com';
const key = '119a561e37ed8132bfc21ac5aa2b3101'; // must match public/119a561e37ed8132bfc21ac5aa2b3101.txt

const paths = process.argv.slice(2);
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
