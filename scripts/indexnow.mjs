// Tells Bing (and the engines that share its index: DuckDuckGo, Yahoo, Ecosia) which pages changed.
// Run after a deploy is live:
//   node scripts/indexnow.mjs --since 2026-12-01     pages whose sitemap <lastmod> is on/after that day
//   node scripts/indexnow.mjs /guides/x /best-y      specific paths
//   node scripts/indexnow.mjs --all                  every sitemap URL (first submission only)
// Add --dry to print the list without sending.
const HOST = 'solderingpracticekit.com';
const KEY = '3a9ae0288b4d0a70fcef649fb333bf95'; // public by design: served at /<KEY>.txt
const ORIGIN = `https://${HOST}`;

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const all = args.includes('--all');
const sinceAt = args.indexOf('--since');
const since = sinceAt >= 0 ? args[sinceAt + 1] : null;
const paths = args.filter((a, i) => a.startsWith('/') && (sinceAt < 0 || i !== sinceAt + 1));

async function sitemapEntries() {
  const index = await (await fetch(`${ORIGIN}/sitemap-index.xml`)).text();
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const out = [];
  for (const url of maps) {
    const xml = await (await fetch(url)).text();
    for (const m of xml.matchAll(/<url>(.*?)<\/url>/gs)) {
      out.push({ loc: m[1].match(/<loc>([^<]+)<\/loc>/)?.[1], lastmod: m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] });
    }
  }
  return out.filter((e) => e.loc);
}

let urlList = paths.map((p) => `${ORIGIN}${p === '/' ? '/' : p.replace(/\/$/, '')}`);
if (all || since) {
  const entries = await sitemapEntries();
  urlList.push(...entries.filter((e) => all || (e.lastmod && e.lastmod.slice(0, 10) >= since)).map((e) => e.loc));
}
urlList = [...new Set(urlList)];

if (urlList.length === 0) {
  console.error('Nothing to submit. Pass paths, --since YYYY-MM-DD or --all.');
  process.exit(1);
}
console.log(urlList.join('\n'));
if (dry) {
  console.log(`\n(dry run) ${urlList.length} URL(s) not sent`);
  process.exit(0);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
});
console.log(`\nIndexNow: HTTP ${res.status} for ${urlList.length} URL(s)`);
process.exit(res.ok ? 0 : 1);
