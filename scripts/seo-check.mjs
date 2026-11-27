import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import http from 'node:http';

// Run against a local production build: npm start -- --port 3100
const base = process.env.SEO_TEST_BASE || 'http://127.0.0.1:3100';
assert.ok(['localhost', '127.0.0.1'].includes(new URL(base).hostname), 'Use a local test server');
const origin = 'https://www.chuanqipower.com';
let assertions = 0;
const check = (ok, message) => { assertions++; assert.ok(ok, message); };
const attrs = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(m => [m[1].toLowerCase(), m[2]]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(m => attrs(m[0]));
async function request(path, headers = {}) {
  // Native fetch may replace the Host header; http.request lets us exercise apex routing.
  return new Promise((resolve, reject) => {
    const req = http.get(new URL(path, base), { headers, timeout: 30000 }, r => {
      let text = '';
      r.setEncoding('utf8');
      r.on('data', chunk => { text += chunk; });
      r.on('error', reject);
      r.on('end', () => resolve({status:r.statusCode, headers:new Headers(r.headers), text}));
    });
    req.on('timeout', () => req.destroy(new Error(`Timeout: ${path}`)));
    req.on('error', reject);
  });
}
async function redirect(path, destination, headers = {}) {
  const r = await request(path, headers);
  check(r.status === 308, `${path}: expected permanent 308, got ${r.status}`);
  check(new URL(r.headers.get('location'), base).href === new URL(destination, base).href, `${path}: incorrect destination ${r.headers.get('location')}`);
}

const xml = await request('/sitemap.xml');
check(xml.status === 200, 'sitemap 200');
const entries = [...xml.text.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => m[1]);
const urls = entries.map(e => e.match(/<loc>([^<]+)<\/loc>/)[1]);
const source = await readFile(new URL('../src/data/products.ts', import.meta.url), 'utf8');
const slugs = [...source.matchAll(/slug: '([^']+)'/g)].map(m => m[1]);
const registry = await readFile(new URL('../src/data/articles.ts', import.meta.url), 'utf8');
const today = new Date().toISOString().slice(0, 10);
const publicArticles = [...registry.matchAll(/"slug": "([^"]+)",[\s\S]*?"publishedAt": (null|"[\d-]+")/g)]
  .filter(m => m[2] !== 'null' && JSON.parse(m[2]) <= today).map(m => `/articles/${m[1]}`);
const articlePaths = publicArticles.length ? ['/articles', ...publicArticles] : [];
const expected = ['en', 'zh'].flatMap(lang => ['', '/products', '/about', '/contact', ...articlePaths, ...slugs.map(s => `/products/${s}`)].map(p => `${origin}/${lang}${p}`));
check(urls.length === new Set(urls).size, 'unique sitemap URLs');
check(JSON.stringify([...urls].sort()) === JSON.stringify(expected.sort()), 'sitemap covers all public product routes and static pages');
check((await request('/sitemap.xml')).text === xml.text, 'lastmod stable across requests');
const dated = entries.filter(e => e.includes('<lastmod>') && e.includes('/products/'));
check(dated.length === 44, 'both languages of the 22 edited products carry an editorial lastmod');
for (const entry of dated) {
  check((/\/(en|zh)\/products\//).test(entry), 'lastmod attached to edited language');
  check(entry.includes('<lastmod>2026-11-27</lastmod>'), 'lastmod is editorial edit date');
}

const metadata = [];
const internalLinks = new Set();
const resources = new Set(['/favicon.ico']);
for (const url of urls) {
  const path = new URL(url).pathname;
  const lang = path.split('/')[1];
  const r = await request(path, { 'user-agent': 'Googlebot' });
  check(r.status === 200, `${path}: 200`);
  const copy = r.text.replace(/mb-(?:400|800|1600|3200)-marathon-motor/g, 'legacy-mb-url');
  check(!/h[äa]gglunds|赫格隆|赫格伦|博世力士乐|rexroth|poclain|staffa|marathon|viking|quantum power|magnum|全球最大|世界第一|world(?:'|&#x27;|&apos;)s largest|原厂品质|OEM quality/i.test(copy), `${path}: no flagged brand or superiority claim outside legacy URLs`);
  check(!/noindex|none/i.test(r.headers.get('x-robots-tag') || ''), `${path}: indexable response`);
  const metas = tags(r.text, 'meta');
  check(!metas.some(m => /^(robots|googlebot)$/.test(m.name) && /noindex|none/i.test(m.content)), `${path}: indexable metadata`);
  const links = tags(r.text, 'link');
  const canonical = links.filter(l => l.rel === 'canonical');
  check(canonical.length === 1 && canonical[0].href === url, `${path}: one absolute self canonical`);
  const alternates = links.filter(l => l.hreflang);
  const suffix = path.replace(/^\/(en|zh)/, '');
  for (const [language, locale] of [['en','en'], ['zh','zh'], ['x-default','en']]) {
    check(alternates.filter(l => l.hreflang === language && l.href === `${origin}/${locale}${suffix}`).length === 1, `${path}: ${language} reciprocal alternate`);
  }
  check(tags(r.text,'html')[0]?.lang === lang, `${path}: correct HTML language`);
  const title = r.text.match(/<title>([^<]+)<\/title>/g) || [];
  const description = metas.filter(m => m.name === 'description');
  check(title.length === 1 && description.length === 1 && description[0].content.length > 0, `${path}: unique title and description tags`);
  check((r.text.match(/<h1\b/g) || []).length === 1, `${path}: one H1`);
  const graph = [...r.text.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    .filter(m => attrs(m[1]).type === 'application/ld+json').flatMap(m => JSON.parse(m[2]));
  check(graph.some(g => g['@type'] === 'Organization' && g.url === origin), `${path}: server-rendered Organization`);
  if (path.includes('/products/')) {
    metadata.push({path,title:title[0],description:description[0].content});
    const product = graph.find(g => g['@type'] === 'Product');
    check(product?.url === url, `${path}: Product URL`);
    if (product.category === 'hydraulic-motor') {
      check(product.name.startsWith('ChuanQi '), `${path}: own-brand product name`);
      check(product.brand?.name === 'ChuanQi' && product.manufacturer?.['@id'] === `${origin}/#organization`, `${path}: confirmed brand and manufacturer`);
    } else {
      check(!product.brand && !product.manufacturer, `${path}: no unsupported origin claims`);
    }
    check(!('sku' in product), `${path}: no slug represented as SKU`);
    check(!product.offers && !product.review && !product.aggregateRating, `${path}: no unsupported commercial claims`);
    check(product.image.every(i => i.startsWith(`${origin}/images/`)), `${path}: absolute product images`);
    check(graph.find(g => g['@type'] === 'BreadcrumbList')?.itemListElement.at(-1).item === url, `${path}: breadcrumb URL`);
    check(r.text.includes('<form') && r.text.includes('name="message"'), `${path}: enquiry form retained`);
  }
  for (const a of tags(r.text,'a')) {
    if (!a.href || /^(mailto:|tel:|#)/.test(a.href)) continue;
    const u = new URL(a.href, url);
    check(u.hostname !== 'chuanqipower.com', `${path}: no apex internal link`);
    if (u.origin === origin) internalLinks.add(u.pathname);
  }
  for (const img of tags(r.text,'img')) {
    check(Boolean(img.alt), `${path}: image alt text`);
    if (img.src?.startsWith('/')) resources.add(img.src.replaceAll("&amp;", "&"));
  }
  for (const link of links) if (link.rel === 'stylesheet' && link.href.startsWith('/')) resources.add(link.href);
  for (const script of tags(r.text,'script')) if (script.src?.startsWith('/')) resources.add(script.src);
}
check(new Set(metadata.map(m=>m.title)).size === metadata.length, 'all product titles distinct');
check(new Set(metadata.map(m=>m.description)).size === metadata.length, 'all product descriptions distinct');
for (const path of internalLinks) {
  if (!urls.includes(origin + path)) check((await request(path)).status === 200, `${path}: extra internal link resolves`);
}
for (const path of resources) check((await request(path)).status === 200, `${path}: resource 200`);
for (const lang of ['en', 'zh']) {
  await redirect(`/${lang}/manufacturing`, `/${lang}/about#manufacturing-capabilities`);
  await redirect(`/${lang}/resources`, `/${lang}/articles`);
  await redirect(`/${lang}/motor-spare-parts`, `/${lang}/products?category=parts`);
  await redirect(`/${lang}/repair-kits`, `/${lang}/products?category=repair-kits`);
  check((await request(`/${lang}/applications`, {'user-agent':'Googlebot'})).status === 404, 'retired applications route is 404');
  for (const [, slug] of registry.matchAll(/"slug": "([^"]+)"/g)) {
    if (!publicArticles.includes(`/articles/${slug}`)) check((await request(`/${lang}/articles/${slug}`, {'user-agent':'Googlebot'})).status === 404, 'production cannot access draft');
  }
}
const robots = await request('/robots.txt');
check(robots.status === 200 && robots.text.includes(`Sitemap: ${origin}/sitemap.xml`), 'robots sitemap domain');
check(robots.text.includes('Disallow: /api/') && !robots.text.includes('Disallow: /_next/'), 'robots permits Next assets and retains API rule');
for (const agent of ['Googlebot', 'Mozilla/5.0']) {
  await redirect('/?utm_source=seo&lang=zh', '/en?utm_source=seo&lang=zh', { 'user-agent': agent, 'accept-language': 'zh-CN' });
}
await redirect('/?q=test', `${origin}/en?q=test`, { host: 'chuanqipower.com' });
for (const path of ['/en', '/zh/products/mb-400-marathon-motor', '/sitemap.xml']) {
  await redirect(`${path}?utm_source=seo&x=a%2Fb`, `${origin}${path}?utm_source=seo&x=a%2Fb`, { host: 'chuanqipower.com' });
}
check((await request('/en', {host:'www.chuanqipower.com'})).status === 200, 'www does not redirect back');
await redirect('/contact-us?from=old', '/en/contact?from=old');
await redirect('/contact-us/', '/contact-us');
await redirect('/products/mb-400-marathon-motor', '/en/products/mb-400-marathon-motor');
for (const path of ['/projects', '/services', '/wp-content/plugins/seo-test.js', '/fr', '/en/products/seo-test-missing', '/zh/seo-test-missing']) {
  check((await request(path, {'user-agent':'Googlebot'})).status === 404, `${path}: genuine 404`);
}
for (const path of ['/projects/', '/services/']) await redirect(path, path.slice(0,-1));
const filtered = await request('/en/products?category=hydraulic-motor&q=MB');
check(tags(filtered.text, 'link').some(l => l.rel === 'canonical' && l.href === `${origin}/en/products`), 'filtered catalogue canonical excludes queries');
console.log(JSON.stringify({ result:'PASS', assertions, sitemapURLs:urls.length, productPages:metadata.length, resources:resources.size, internalPaths:internalLinks.size, notes:'No external form submissions; Vercel edge settings require separate post-deployment verification.' }, null, 2));
