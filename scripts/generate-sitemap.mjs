// Generates public/sitemap.xml and public/robots.txt. Runs automatically before `npm run build`.
// Product URLs are read from src/data so new products appear without editing this file.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = (process.env.SITE_URL || 'https://lac-stones.onrender.com').replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);

const read = (p) => readFileSync(join(ROOT, p), 'utf8');

// Stone products: "id": "slug"  |  CNC products: item('slug', 'image-file', ...)
const stoneIds = [...read('src/data/products.js').matchAll(/"id":\s*"([^"]+)"/g)].map((m) => m[1]);
const cncIds = [...read('src/data/cnc.js').matchAll(/item\(\s*'([^']+)'/g)].map((m) => m[1]);
const productIds = [...new Set([...cncIds, ...stoneIds])];

const pages = [
  { path: '/', priority: '1.0', freq: 'weekly' },
  { path: '/trade', priority: '0.9', freq: 'monthly' },
  { path: '/products', priority: '0.9', freq: 'weekly' },
  { path: '/projects', priority: '0.7', freq: 'monthly' },
  { path: '/about', priority: '0.6', freq: 'yearly' },
  { path: '/contact', priority: '0.7', freq: 'yearly' },
  ...productIds.map((id) => ({
    path: `/product/${id}`,
    priority: id.startsWith('cnc-') ? '0.8' : '0.6',
    freq: 'monthly',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${SITE}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.freq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const robots = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${SITE}/sitemap.xml
`;

writeFileSync(join(ROOT, 'public', 'sitemap.xml'), xml);
writeFileSync(join(ROOT, 'public', 'robots.txt'), robots);
console.log(`sitemap.xml: ${pages.length} URLs (${productIds.length} products) for ${SITE}`);
