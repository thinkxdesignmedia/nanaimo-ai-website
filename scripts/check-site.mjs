// Post-build checks on dist/: internal links and anchors, one H1, title/meta/canonical,
// banned copy words, and leftover template markers. Exit 1 on any hard failure.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const BANNED = /\b(unlock|supercharge|seamless|revolutioni[sz]e|game-changer|elevate|harness|leverage|robust|cutting-edge|innovative|best-in-class|delve)\b/i;
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk(DIST);

const fails = [];
const ids = new Map();
const pageOf = (url) => {
  let p = url.split('?')[0].split('#')[0];
  if (!p.startsWith('/')) return null;
  const direct = join(DIST, p);
  if (p.endsWith('/') && existsSync(join(direct, 'index.html'))) return join(direct, 'index.html');
  if (existsSync(direct) && statSync(direct).isFile()) return direct;
  if (existsSync(direct + '.html')) return direct + '.html';
  if (existsSync(join(direct, 'index.html'))) return join(direct, 'index.html');
  return 'MISSING';
};
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}
const rel = (f) => relative(DIST, f);
const externals = new Set();
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fails.push(`${rel(f)}: ${h1} h1 tags`);
  for (const need of ['<title>', 'name="description"', 'rel="canonical"']) if (!html.includes(need)) fails.push(`${rel(f)}: missing ${need}`);
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  const bad = text.match(BANNED); if (bad) fails.push(`${rel(f)}: banned word "${bad[0]}"`);
  if (/lorem ipsum|TODO|\{\{/i.test(text)) fails.push(`${rel(f)}: template marker (lorem/TODO/{{)`);
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(mailto:|tel:|data:|javascript:)/.test(url)) continue;
    const own = url.replace(/^https:\/\/nanaimoai\.com/, "");
    if (/^https?:/.test(url) && own === url) { externals.add(url); continue; }
    const [pathPart, hash] = own.split('#');
    const target = pathPart === '' ? f : pageOf(pathPart);
    if (target === 'MISSING') { fails.push(`${rel(f)}: broken link ${url}`); continue; }
    if (hash && target && ids.has(target) && !ids.get(target).has(hash)) fails.push(`${rel(f)}: missing anchor ${url}`);
  }
}
console.log(`pages: ${files.length}`);
console.log(`external links (review manually): ${[...externals].join('\n  ')}`);
if (fails.length) { console.log('FAILURES:\n  ' + fails.join('\n  ')); process.exit(1); }
console.log('all checks passed');
