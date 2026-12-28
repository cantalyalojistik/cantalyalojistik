import assert from 'node:assert/strict';
import { closeSync, existsSync, openSync, readFileSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist/client';
const origin = 'https://cantalyalojistik.com';
const previousRoutes = ['/', '/evden-eve-nakliyat', '/antalya-parca-esya-tasima', '/asansorlu-evden-eve-nakliyat', '/gizlilik'];
const newRoutes = ['/konyaalti-evden-eve-nakliyat', '/muratpasa-evden-eve-nakliyat', '/kepez-evden-eve-nakliyat', '/dosemealti-evden-eve-nakliyat', '/aksu-evden-eve-nakliyat'];
const retiredRoutes = ['/parca-esya-tasima', '/paletli-yuk-tasima', '/parsiyel-nakliye', '/ambar-nakliye', '/sehirler-arasi-nakliye', '/antalya-nakliye', '/ticari-yuk-tasima'];
// With trailingSlash: false, /service maps to service.html; /service/ is not an alias.
const routeFile = (pathname) => join(root, pathname === '/' ? 'index.html' : `${pathname.replace(/^\//, '')}.html`);
const markup = (html) => html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
const visibleText = (html) => html.replace(/<[^>]*>|&nbsp;|&#160;/gi, ' ').replace(/\s+/g, ' ').trim();
const attribute = (tag, name) => tag.match(new RegExp('\\s' + name + '="([^"]*)"', 'i'))?.[1];
const checkedMedia = new Set();
const videos = new Set();

// Read only the container signature, even when many pages reuse a large video.
function checkMedia(src, route) {
  const url = new URL(src.replaceAll('&amp;', '&'), origin + route);
  assert.equal(url.origin, origin, 'Unexpected media origin ' + src);
  const path = url.pathname;
  if (checkedMedia.has(path)) return;
  const file = join(root, path);
  assert(existsSync(file), 'Missing media ' + route + ' -> ' + src);
  if (/\.(webp|mp4)$/i.test(path)) {
    const header = Buffer.alloc(12);
    const fd = openSync(file, 'r');
    try {
      assert.equal(readSync(fd, header), header.length, 'Empty or truncated media ' + src);
    } finally {
      closeSync(fd);
    }
    if (/\.webp$/i.test(path)) {
      assert(header.toString('ascii', 0, 4) === 'RIFF' && header.toString('ascii', 8, 12) === 'WEBP', 'Invalid WebP ' + src);
    } else {
      assert.equal(header.toString('ascii', 4, 8), 'ftyp', 'Invalid MP4 ' + src);
    }
  }
  checkedMedia.add(path);
}

function checkPageMedia(content, route) {
  for (const [tag] of content.matchAll(/<[a-z][\w-]*\b[^>]*\sdata-video(?=[\s=/>])[^>]*>/gi)) {
    const src = attribute(tag, 'data-video');
    assert(/^<button\b/i.test(tag) && /^\/filmler\/[^/?#]+\.mp4(?:\?v=\d+)?$/i.test(src), 'Invalid video button on ' + route + ': ' + src);
    checkMedia(src, route);
    videos.add(src);
  }
  // A data-video attribute is inert. The player must acquire its source on demand.
  for (const [tag] of content.matchAll(/<(?:video|source|iframe|audio|img|link)\b[^>]*>/gi)) {
    const src = attribute(tag, 'src');
    const href = attribute(tag, 'href');
    const initialVideo = (/^<video\b/i.test(tag) && src) || /\.mp4(?:[?#]|$)/i.test(src ?? '');
    assert(!initialVideo, 'Initial video source on ' + route);
    if (/\b(?:preload|prefetch)\b/i.test(attribute(tag, 'rel') ?? '')) {
      assert(attribute(tag, 'as') !== 'video' && !/\.mp4(?:[?#]|$)/i.test(href ?? ''), 'Initial video preload on ' + route);
    }
    if (/^<img\b/i.test(tag)) {
      assert(src, 'Missing image src on ' + route);
      if (!src.startsWith('data:')) checkMedia(src, route);
    }
    const poster = attribute(tag, 'poster');
    if (poster) {
      assert(!/\.mp4(?:[?#]|$)/i.test(poster), 'Invalid video poster on ' + route);
      checkMedia(poster, route);
    }
    const srcSet = attribute(tag, 'srcset') ?? attribute(tag, 'imagesrcset');
    if (srcSet !== undefined) {
      for (const candidate of srcSet.split(',')) {
        const image = candidate.trim().split(/\s+/)[0];
        assert(image && !/\.mp4(?:[?#]|$)/i.test(image), 'Invalid responsive image on ' + route);
        checkMedia(image, route);
      }
    }
  }
}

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
const homeHtml = markup(readFileSync(routeFile('/'), 'utf8'));
for (const anchor of ['hizmetler', 'diger-hizmetler', 'bolgeler', 'iletisim', 'teklif', 'sahadan']) {
  assert(homeHtml.includes(`id="${anchor}"`), `Missing homepage section ${anchor}`);
}
for (const path of retiredRoutes) {
  assert(!existsSync(routeFile(path)) && !existsSync(join(root, path, 'index.html')), `Retired route present ${path}`);
  assert(!sitemapUrls.includes(origin + path), `Retired sitemap entry ${path}`);
}
for (const path of newRoutes) {
  assert(homeHtml.includes(`href="${path}"`), `Missing homepage district link ${path}`);
  const district = markup(readFileSync(routeFile(path), 'utf8'));
  assert(district.includes('href="tel:+905415413289"') && district.includes('https://wa.me/905415413289'), `Contact links missing ${path}`);
}
for (const area of ['Kemer', 'Serik', 'Manavgat']) assert(homeHtml.includes(area), `Missing service area ${area}`);
const localHeadings = new Set();
assert(!/<img\b[^>]*src="\/hero\.jpg"/.test(homeHtml), 'Do not reuse the old commercial-freight banner on the homepage');
const homePreview = origin + '/images/cantalya-tanitim-large.webp';
const lead = homeHtml.split('id="sahadan"')[0];
assert(lead.includes('data-video="/filmler/cantalya-tanitim.mp4?v=2"'), 'Missing updated main film');
assert(lead.includes('src="/images/cantalya-tanitim-large.webp"'), 'Missing main film cover');
assert(!existsSync(join(root, 'altyazi/cantalya-tanitim.vtt')), 'Obsolete top captions still published');
const homeMeta = homeHtml.match(/<meta\b[^>]*>/gi) ?? [];
for (const [key, value] of [['property', 'og:image'], ['name', 'twitter:image']]) {
  const tag = homeMeta.find((tag) => attribute(tag, key) === value);
  assert.equal(attribute(tag ?? '', 'content'), homePreview, 'Wrong homepage ' + value);
}
checkMedia(homePreview, '/');
const gallery = homeHtml.split('id="sahadan"')[1].split('</section>')[0];
assert(/<button\b[^>]*\sdata-video="/i.test(gallery), 'Homepage gallery needs a video button');
assert(gallery.includes('data-video="/filmler/asansorlu-tasima.mp4"'), 'Keep the lift short in the gallery');
assert(!/Şehirler arası ve ticari taşıma da devam ediyor|Türkiye geneli parça eşya, ambar/.test(homeHtml), 'Commercial freight promotion belongs to Canlog, not the Cantalya homepage');
for (const path of ['/ambar-nakliye', '/paletli-yuk-tasima', '/parsiyel-nakliye', '/ticari-yuk-tasima']) {
  assert(!homeHtml.includes(`href="${path}"`), `Do not promote commercial freight from the Cantalya homepage: ${path}`);
}
for (const path of ['/', '/evden-eve-nakliyat', '/antalya-parca-esya-tasima', '/asansorlu-evden-eve-nakliyat']) {
  const html = readFileSync(routeFile(path), 'utf8');
  const content = markup(html);
  assert(visibleText(content).includes('Eşyalarınız Bizimle Güvende'), 'Missing Cantalya slogan on ' + path);
  for (const district of ['Aksu', 'Muratpaşa', 'Kepez', 'Konyaaltı', 'Döşemealtı']) {
    assert(content.includes(district), `Missing district ${district} on ${path}`);
  }
  assert(!/şehirler ?arası|şehir dışı|ticari yük|ambar nakliye/i.test(content), `Non-local promotion ${path}`);
  assert(content.includes('href="tel:+905415413289"'), `Missing call link ${path}`);
  assert(content.includes('query_place_id=ChIJm-pmYLuRwxQRROKa0Tmex7Q'), `Missing Maps listing ${path}`);
  assert(content.includes('id="teklif"') && content.includes('<form'), `Missing local quote form ${path}`);
  const reviews = content.split('id="yorumlar"')[1]?.split('</section>')[0] ?? '';
  assert.equal(visibleText(reviews.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? ''), 'Müşteri Yorumlarımız', 'Wrong customer review heading ' + path);
  assert.equal((reviews.match(/<blockquote>/g) ?? []).length, 3, 'Missing review previews ' + path);
  assert(reviews.includes('https://search.google.com/local/writereview?placeid=ChIJm-pmYLuRwxQRROKa0Tmex7Q'), 'Wrong review link ' + path);
  assert(!content.includes('/images/ambalajli-ev-esyalari-') && !content.includes('/images/asansorlu-ev-tasima-'), 'Unexpected former image on ' + path);
  const heading = visibleText(content.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '');
  if (path === '/') assert.equal(heading, 'Evden Eve Profesyonel Taşıma', 'Unexpected homepage H1');
  assert(heading && !localHeadings.has(heading), `Missing or repeated local heading ${path}`);
  localHeadings.add(heading);
  assert(!/dört ilçede/i.test(html), `Outdated four-district restriction ${path}`);
  assert(html.includes('hero-media'), `Missing moving photo background ${path}`);
  assert(!/yapay zek[âa]|temsili|temsilî|temsilidir|temsil eden/i.test(html), `Unexpected image-origin label ${path}`);
  assert(/<img\b[^>]*\sfetchpriority="high"/i.test(content), `Missing priority hero image ${path}`);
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
  checkPageMedia(markup(html), route);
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
console.log(`PASS: ${previousRoutes.length} existing + ${newRoutes.length} new pages; ${linkCount} internal links; ${checkedMedia.size} media files including ${videos.size} on-demand videos; H1, metadata, JSON-LD and ${sitemapUrls.length} exact sitemap/canonical checks.`);
