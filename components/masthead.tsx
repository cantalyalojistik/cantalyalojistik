'use client';

import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { withBasePath } from '@/lib/site';

const links = [
  ['hizmetler', 'Hizmetler'],
  ['sahadan', 'İşlerimiz'],
  ['yorumlar', 'Yorumlar'],
  ['bolgeler', 'Bölgeler'],
  ['iletisim', 'İletişim'],
];

export function Masthead({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const base = home ? '' : withBasePath('/');
  useEffect(() => {
    if (!open) return;
    function dismiss(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        document.getElementById('menu-trigger')?.focus();
      }
    }
    function outside(event: Event) {
      if (event.target instanceof Element && !event.target.closest('.masthead'))
        setOpen(false);
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);
  return (
    <header className="masthead">
      <div className="site-shell mast-row">
        <a
          href={home ? '#top' : base}
          className="wordmark"
          aria-label="Cantalya Nakliye ve Lojistik ana sayfa"
          onClick={() => setOpen(false)}
        >
          {/* Static vector, served directly by GitHub Pages. */}
          {/* oxlint-disable-next-line next/no-img-element */}
          <img
            width="65"
            height="58"
            src={withBasePath('/favicon.svg')}
            alt=""
          />
          <span>
            <b>CANTALYA</b>
            <span>Eşyalarınız Bizimle Güvende</span>
          </span>
        </a>
        <nav
          id="ana-menu"
          className={open ? 'is-open' : ''}
          aria-label="Ana menü"
        >
          {links.map(([id, label]) => (
            <a key={id} href={base + '#' + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="mast-call"
          href="tel:+905415413289"
          aria-label="0541 541 32 89 numarasını ara"
        >
          <Phone size={17} strokeWidth={2.3} aria-hidden />{' '}
          <span>0541 541 32 89</span>
        </a>
        <button
          id="menu-trigger"
          type="button"
          aria-expanded={open}
          aria-controls="ana-menu"
          aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
