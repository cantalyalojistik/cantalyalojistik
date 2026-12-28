import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource/lora/latin-500-italic.css';
import '@fontsource/lora/latin-ext-500-italic.css';
import Script from 'next/script';
import { GoogleAdsConversionTracker } from '@/components/google-ads-conversion-tracker';
import { siteUrl } from '@/lib/site';
import './globals.css';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: '/favicon.svg' },
  title: 'Antalya Evden Eve Profesyonel Taşıma | Cantalya',
  description:
    'Antalya’da uygun fiyatlı evden eve nakliyat. Paketleme, asansörlü taşıma ve mobilya kurulumu için ücretsiz keşif isteyin. Parça eşya için de 7/24 arayın.',
  openGraph: {
    title: 'Antalya Evden Eve Profesyonel Taşıma | Cantalya',
    description:
      'Antalya’da uygun fiyatlı evden eve nakliyat. Paketleme, asansörlü taşıma ve mobilya kurulumu için ücretsiz keşif isteyin. Parça eşya için de 7/24 arayın.',
    type: 'website',
    locale: 'tr_TR',
    url: siteUrl,
    images: [
      {
        url: `${siteUrl}/images/cantalya-tanitim-large.webp`,
        width: 1440,
        height: 960,
        alt: 'Cantalya tanıtım filmi kapağında asansörle taşınan paketli mobilyalar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antalya Evden Eve Profesyonel Taşıma | Cantalya',
    description:
      'Antalya’da uygun fiyatlı evden eve nakliyat. Paketleme, asansörlü taşıma ve mobilya kurulumu için ücretsiz keşif isteyin. Parça eşya için de 7/24 arayın.',
    images: [`${siteUrl}/images/cantalya-tanitim-large.webp`],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">
        {process.env.NODE_ENV === 'production' && (
          <Script id="google-ads-tag" strategy="afterInteractive">
            {`
            if (['cantalyalojistik.com', 'www.cantalyalojistik.com'].includes(location.hostname)) {
              window.dataLayer = window.dataLayer || [];
              window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', 'AW-18420736857');
              const tag = document.createElement('script');
              tag.async = true;
              tag.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18420736857';
              document.head.appendChild(tag);
            }
          `}
          </Script>
        )}
        <GoogleAdsConversionTracker />
        {children}
      </body>
    </html>
  );
}
