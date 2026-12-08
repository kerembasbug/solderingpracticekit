// Real "last changed" dates for the sitemap, read from the same fields the pages show:
// guide frontmatter, product `updatedAt`, set `updatedAt`, and each page's `modifiedTime`.
// Pages that carry no date get no <lastmod> — an honest blank beats a made-up one.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const DATE = /(\d{4}-\d{2}-\d{2})/;

/** @returns {Map<string, string>} path ("/guides/x") -> ISO date */
export function buildLastmodMap() {
  const map = new Map();

  for (const f of readdirSync(join(ROOT, 'src/content/guides'))) {
    if (!f.endsWith('.md')) continue;
    const head = read(`src/content/guides/${f}`).split('\n---')[0];
    const d = head.match(/^updatedDate:\s*(\S+)/m)?.[1] ?? head.match(/^pubDate:\s*(\S+)/m)?.[1];
    if (d && DATE.test(d)) map.set(`/guides/${f.replace(/\.md$/, '')}`, d.match(DATE)[1]);
  }

  // Top-level product / set entries sit at a 4-space indent.
  const pairs = (src, keyRe, prefix) => {
    const fallback = src.match(/^const UPDATED = '(\d{4}-\d{2}-\d{2})'/m)?.[1];
    let key = null;
    for (const line of src.split('\n')) {
      const k = line.match(keyRe);
      if (k) key = k[1];
      const u = line.match(/^ {4}updatedAt:\s*(?:'(\d{4}-\d{2}-\d{2})'|UPDATED)/);
      if (u && key) {
        const d = u[1] ?? fallback;
        if (d) map.set(`${prefix}${key}`, d);
        key = null;
      }
    }
  };
  pairs(read('src/data/products.ts'), /^ {4}slug:\s*'([^']+)'/, '/reviews/');
  pairs(read('src/data/sets.ts'), /^ {4}id:\s*'([^']+)'/, '/sets/');

  for (const f of readdirSync(join(ROOT, 'src/pages'))) {
    if (!f.endsWith('.astro')) continue;
    const d = read(`src/pages/${f}`).match(/modifiedTime=\{?["'](\d{4}-\d{2}-\d{2})["']\}?/)?.[1];
    if (d) map.set(`/${f.replace(/\.astro$/, '')}`, d);
  }
  return map;
}
