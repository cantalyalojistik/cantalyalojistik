'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Preserve the existing Ads contact-click signal during the transition.
// This is never a verified call, sent WhatsApp message or completed move.
const adsContact = 'AW-18420736857/-kbvCIOJu-scENnG2M9E';
const sessionKey = 'cantalya-contact-conversion-reported';
let reportedInDocument = false;

type Service = 'ev' | 'parca' | 'asansor';
const services = new Map<string, Service>([
  ['/evden-eve-nakliyat', 'ev'],
  ['/muratpasa-evden-eve-nakliyat', 'ev'],
  ['/konyaalti-evden-eve-nakliyat', 'ev'],
  ['/kepez-evden-eve-nakliyat', 'ev'],
  ['/dosemealti-evden-eve-nakliyat', 'ev'],
  ['/aksu-evden-eve-nakliyat', 'ev'],
  ['/antalya-parca-esya-tasima', 'parca'],
  ['/asansorlu-evden-eve-nakliyat', 'asansor'],
]);

function serviceChoice(value?: string) {
  if (value === 'ev' || value === 'parca' || value === 'asansor') return value;
}

// A click or opening a draft does not confirm a call or an enquiry.
// Only send fixed categories, never free text, addresses, numbers or query strings.
export function reportContactInteraction(
  method: 'phone' | 'whatsapp',
  source: 'link' | 'quote' = 'link',
  selected?: Service,
) {
  if (typeof window === 'undefined') return;
  const { hostname, pathname } = window.location;
  if (!['cantalyalojistik.com', 'www.cantalyalojistik.com'].includes(hostname)) return;
  const page = services.get(pathname.replace(/\/$/, '')) ?? (pathname === '/' ? 'home' : 'other');
  const name = method === 'phone' ? 'phone_click'
    : source === 'quote' ? 'quote_draft_request' : 'whatsapp_click';
  window.dataLayer ??= [];
  window.gtag ??= function () {
    // Google Tag expects the queued command as an Arguments object.
    // oxlint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag('event', name, {
    event_category: 'contact',
    contact_method: method,
    contact_source: source,
    contact_service: serviceChoice(selected) ?? page,
    landing_service: page,
  });

  if (source !== 'link' || page === 'other' || reportedInDocument) return;
  try {
    if (window.sessionStorage.getItem(sessionKey)) return;
    window.sessionStorage.setItem(sessionKey, method);
  } catch {
    // Still deduplicate within the document if storage is disabled.
  }
  reportedInDocument = true;
  window.gtag('event', 'conversion', { send_to: adsContact });
}

export function GoogleAdsConversionTracker() {
  useEffect(() => {
    function handleContactClick(event: MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return;
      const link = event.target.closest('a');
      if (!link) return;
      const href = link.getAttribute('href') ?? '';
      const selected = serviceChoice(link.dataset.service);
      if (href === 'tel:+905415413289') {
        reportContactInteraction('phone', 'link', selected);
      } else if (/^https:\/\/wa\.me\/905415413289(?:\?|$)/.test(href)) {
        reportContactInteraction('whatsapp', 'link', selected);
      }
    }

    document.addEventListener('click', handleContactClick);
    return () => document.removeEventListener('click', handleContactClick);
  }, []);

  return null;
}
