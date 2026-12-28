import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist/client';
const origin = 'https://cantalyalojistik.com';
const previousRoutes = ['/', '/ambar-nakliye', '/antalya-nakliye', '/evden-eve-nakliyat', '/gizlilik', '/paletli-yuk-tasima', '/parca-esya-tasima', '/parsiyel-nakliye', '/sehirler-arasi-nakliye', '/ticari-yuk-tasima'];
const newRoutes = ['/antalya-parca-esya-tasima', '/asansorlu-evden-eve-nakliyat'];
// With trailingSlash: false, /service maps to service.html; /service/ is not an alias.
const routeFile = (pathname) => join(root, pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '')}.html`);
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) => match[1]);
assert(sitemapUrls.length > 0, 'Sitemap has no URLs');
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Duplicate sitemap URLs');
for (const loc of sitemapUrls) {
  const url = new URL(loc);
  assert.equal(url.origin, origin, `Wrong sitemap origin ${loc}`);
  assert(!url.search && !url.hash, `Sitemap URL must not have query or fragment ${loc}`);
  assert(url.pathname === '/' || !url.pathname.endsWith('/'), `Noncanonical trailing slash in sitemap ${loc}`);
  const destination = routeFile(url.pathname);
  assert(existsSync(destination), `Missing sitemap destination ${loc}`);
  const html = readFileSync(destination, 'utf8');
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/);
  assert(canonical, `Missing canonical for sitemap URL ${loc}`);
  assert.equal(new URL(canonical[1]).href, url.href, `Sitemap/canonical mismatch ${loc}`);
}
for (const path of [...previousRoutes, ...newRoutes]) {
  assert(existsSync(routeFile(path)), `Missing route ${path}`);
  assert(sitemapUrls.includes(`${origin}${path}`), `Missing exact sitemap entry ${path}`);
}
let linkCount = 0;
const homeHtml = readFileSync(routeFile('/'), 'utf8');
for (const anchor of ['hizmetler', 'diger-hizmetler', 'bolgeler', 'iletisim', 'teklif']) {
  assert(homeHtml.includes(`id="${anchor}"`), `Missing homepage section ${anchor}`);
}
const localHeadings = new Set();
assert(!/<img\b[^>]*src="\/hero\.jpg"/.test(homeHtml), 'Do not reuse the old commercial-freight banner on the homepage');
assert(homeHtml.includes(`property="og:image" content="${origin}/images/ambalajli-ev-esyalari-large.webp"`), 'Homepage share preview must use the household-moving image');
assert(!/Şehirler arası ve ticari taşıma da devam ediyor|Türkiye geneli parça eşya, ambar/.test(homeHtml), 'Commercial freight promotion belongs to Canlog, not the Cantalya homepage');
for (const path of ['/ambar-nakliye', '/paletli-yuk-tasima', '/parsiyel-nakliye', '/ticari-yuk-tasima']) {
  assert(!homeHtml.includes(`href="${path}"`), `Do not promote commercial freight from the Cantalya homepage: ${path}`);
}
for (const path of ['/', '/evden-eve-nakliyat', '/antalya-parca-esya-tasima', '/asansorlu-evden-eve-nakliyat']) {
  const html = readFileSync(routeFile(path), 'utf8');
  const content = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const district of ['Aksu', 'Muratpaşa', 'Kepez', 'Konyaaltı', 'Döşemealtı']) {
    assert(content.includes(district), `Missing district ${district} on ${path}`);
  }
  assert(!/Serik|şehirler ?arası|şehir dışı|ticari yük|ambar nakliye/i.test(content), `Non-local promotion ${path}`);
  assert(content.includes('href="tel:+905415413289"'), `Missing call link ${path}`);
  assert(content.includes('query_place_id=ChIJm-pmYLuRwxQRROKa0Tmex7Q'), `Missing Maps listing ${path}`);
  assert(content.includes('id="teklif"') && content.includes('<form'), `Missing local quote form ${path}`);
  const heading = content.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  assert(heading && !localHeadings.has(heading), `Missing or repeated local heading ${path}`);
  localHeadings.add(heading);
  assert(!/dört ilçede/i.test(html), `Outdated four-district restriction ${path}`);
  assert(html.includes('hero-media'), `Missing moving photo background ${path}`);
  assert(!/yapay zek[âa]|temsili|temsilî|temsilidir|temsil eden/i.test(html), `Unexpected image-origin label ${path}`);
  assert(html.includes('fetchPriority="high"') || html.includes('fetchpriority="high"'), `Missing priority hero image ${path}`);
}
for (const file of readdirSync(root).filter((file) => file.endsWith('.html') && file !== '404.html')) {
  const html = readFileSync(join(root, file), 'utf8');
  const route = file === 'index.html' ? '/' : `/${file.slice(0, -5)}`;
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `H1 count ${route}`);
  assert(html.includes('name="description"'), `Missing description ${route}`);
  assert(html.includes(`rel="canonical" href="${origin}${route === '/' ? '/' : route}"`) || html.includes(`rel="canonical" href="${origin}${route === '/' ? '' : route}"`), `Wrong canonical ${route}`);
  assert(!html.includes('instagram.com/cantalyanakliyat'), `Wrong brand association ${route}`);
  assert(!/cantalya-nakliyat\.pastel-globe-4596\.chatgpt\.site|canloglojistik\.com/i.test(html), `Cross-brand or retired-site URL ${route}`);
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
  for (const [, src] of html.matchAll(/<img\b[^>]*src="([^"]+)"/g)) {
    if (src.startsWith('/')) assert(existsSync(join(root, src.slice(1))), `Missing image ${route} -> ${src}`);
  }
  for (const [, srcSet] of html.matchAll(/<img\b[^>]*src[Ss]et="([^"]+)"/g)) {
    for (const candidate of srcSet.split(',')) {
      const src = candidate.trim().split(/\s+/)[0];
      if (src.startsWith('/')) assert(existsSync(join(root, src.slice(1))), `Missing responsive image ${route} -> ${src}`);
    }
  }
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'), `${origin}${route}`);
    if (url.origin !== origin) continue;
    const destination = routeFile(url.pathname);
    assert(existsSync(destination), `Broken link ${route} -> ${url.pathname}`);
    if (url.hash) {
      const target = readFileSync(destination, 'utf8');
      assert(target.includes(`id="${url.hash.slice(1)}"`), `Missing anchor ${href}`);
    }
    linkCount++;
  }
}
console.log(`PASS: ${previousRoutes.length} existing + ${newRoutes.length} new pages; ${linkCount} internal links; H1, metadata, JSON-LD and ${sitemapUrls.length} exact sitemap/canonical checks.`);
