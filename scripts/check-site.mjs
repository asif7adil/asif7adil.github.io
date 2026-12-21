// Checks the built site: internal links and #anchors, page metadata,
// duplicate ids, image alt text, and accidental private information.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const files = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(files.map((f) => [f, readFileSync(join('dist', f), 'utf8')]));
const problems = [];
for (const [f, h] of Object.entries(html)) {
  const bad = (m) => problems.push(`${f}: ${m}`);
  for (const [, href] of h.matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)) {
    const [path, hash] = href.split('#');
    const target = !path ? f : path.split('?')[0].endsWith('/') ? join(path.slice(1), 'index.html') : path.slice(1);
    if (!existsSync(join('dist', target))) bad(`broken link ${href}`);
    else if (hash && !html[target]?.includes(`id="${hash}"`)) bad(`missing anchor ${href}`);
  }
  if ((h.match(/<h1[ >]/g) ?? []).length !== 1) bad('should have exactly one h1');
  for (const need of ['<title>', 'name="description"', 'rel="canonical"', 'property="og:image"', 'application/ld+json']) if (!h.includes(need)) bad(`missing ${need}`);
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i); if (dup.length) bad(`duplicate id ${dup}`);
  if (/<img(?![^>]*\salt=)/.test(h)) bad('image without alt text');
  const visible = h.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  if (/(?<![\w-])(\+1[\s(.-]*)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}(?![\w-])/.test(visible)) bad('looks like a phone number');
  if (/\b(Apt|Apartment|Unit)\.? ?\w{1,4}\b/i.test(visible)) bad('looks like a home address');
}
for (const f of ['robots.txt', 'sitemap-index.xml', 'favicon.svg', 'images/social-card.png', 'files/Asif-Adil-CV.pdf']) if (!existsSync(join('dist', f))) problems.push(`missing file ${f}`);
if (problems.length) { console.error(`✖ ${problems.length} problem(s):\n${problems.join('\n')}`); process.exit(1); }
console.log(`✓ ${files.length} pages checked: links, anchors, metadata, ids, alt text, privacy.`);
