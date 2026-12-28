import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const source = readFileSync('components/google-ads-conversion-tracker.tsx', 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
});
const calls = [];
const storage = new Map();
const mockWindow = {
  sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) },
  location: { hostname: '127.0.0.1', pathname: '/evden-eve-nakliyat', search: '?address=SECRET' },
  gtag: (...args) => calls.push(args),
};
const tracking = {};
let listener;
const mockDocument = {
  addEventListener: (_name, handler) => { listener = handler; },
  removeEventListener: () => { listener = null; },
};
class Link {
  constructor(href, service) {
    this.href = href;
    this.dataset = { service };
  }
  closest() { return this; }
  getAttribute() { return this.href; }
}
let cleanup;
function mountTracker() {
  runInNewContext(outputText, {
    window: mockWindow, document: mockDocument, Element: Link, exports: tracking,
    require(name) {
      assert.equal(name, 'react');
      return { useEffect: (init) => { cleanup = init(); } };
    },
  });
  tracking.GoogleAdsConversionTracker();
}
mountTracker();
const click = (href, service, defaultPrevented = false) => listener({
  target: new Link(href, service), defaultPrevented,
});
const phone = 'tel:+905415413289';
const wa = 'https://wa.me/905415413289?text=SECRET';
click(phone);
tracking.reportContactInteraction('whatsapp', 'quote', 'parca');
assert.equal(calls.length, 0);
mockWindow.location.hostname = 'cantalyalojistik.com';
click('tel:+908500000000');
click('https://other.example/wa.me/905415413289?text=SECRET');
click('https://www.google.com/maps/search/');
click(phone, 'parca', true);
assert.equal(calls.length, 0);
tracking.reportContactInteraction('whatsapp', 'quote', 'ev');
assert.equal(calls.length, 1);
assert.equal(calls[0][1], 'quote_draft_request');
assert.equal(calls[0][2].contact_source, 'quote');
assert.equal(storage.size, 0);
mockWindow.location.pathname = '/gizlilik';
click(phone);
assert.equal(storage.size, 0);
mockWindow.location.pathname = '/evden-eve-nakliyat';
click(phone);
assert.equal(calls[2][2].contact_service, 'ev');
assert.equal(calls[3][1], 'conversion');
assert.equal(calls[3][2].send_to, 'AW-18420736857/-kbvCIOJu-scENnG2M9E');
assert.equal(storage.get('cantalya-contact-conversion-reported'), 'phone');
mockWindow.location.pathname = '/antalya-parca-esya-tasima';
click(wa);
assert.equal(calls[4][2].contact_service, 'parca');
mockWindow.location.pathname = '/asansorlu-evden-eve-nakliyat';
tracking.reportContactInteraction('whatsapp', 'quote', 'ev');
assert.equal(calls[5][2].landing_service, 'asansor');
assert.equal(calls[5][2].contact_service, 'ev');
mockWindow.location.pathname = '/SECRET/';
click(phone, 'SECRET');
assert.equal(calls[6][2].contact_service, 'other');
assert.deepEqual(calls.map(([, event]) => event),
  ['quote_draft_request', 'phone_click', 'phone_click', 'conversion', 'whatsapp_click', 'quote_draft_request', 'phone_click']);
assert(!/SECRET|currency|value|905415413289/.test(JSON.stringify(calls)));
cleanup();
assert.equal(listener, null);

const districtPages = [
  '/muratpasa-evden-eve-nakliyat',
  '/konyaalti-evden-eve-nakliyat',
  '/kepez-evden-eve-nakliyat',
  '/dosemealti-evden-eve-nakliyat',
  '/aksu-evden-eve-nakliyat',
];
for (const pathname of districtPages) {
  for (const first of [phone, wa]) {
    calls.length = 0;
    storage.clear();
    mockWindow.location.pathname = pathname;
    mountTracker();
    tracking.reportContactInteraction('whatsapp', 'quote', 'ev');
    click(first);
    click(first === phone ? wa : phone);
    cleanup();

    // A new document in the same tab must reuse the original session flag.
    mockWindow.location.pathname = '/evden-eve-nakliyat';
    mountTracker();
    click(phone);
    cleanup();
    assert.deepEqual(calls.map(([, event]) => event), [
      'quote_draft_request', first === phone ? 'phone_click' : 'whatsapp_click',
      'conversion', first === phone ? 'whatsapp_click' : 'phone_click', 'phone_click',
    ], pathname);
    assert.equal(calls[2][2].send_to, 'AW-18420736857/-kbvCIOJu-scENnG2M9E');
    for (const index of [0, 1, 3]) {
      assert.equal(calls[index][2].landing_service, 'ev', pathname);
      assert.equal(calls[index][2].contact_service, 'ev', pathname);
    }
  }
}
calls.length = 0;
storage.clear();
mockWindow.location.pathname = '/unknown-evden-eve-nakliyat';
mountTracker();
click(phone);
assert.deepEqual(calls.map(([, event]) => event), ['phone_click']);
assert.equal(calls[0][2].landing_service, 'other');
cleanup();
console.log('PASS: five district pages, separate contact intents, one existing Ads contact signal per session, no ad conversion on draft, no PII or local reporting.');
