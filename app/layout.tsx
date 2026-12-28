import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import { GoogleAdsConversionTracker } from '@/components/google-ads-conversion-tracker';
import { siteUrl } from '@/lib/site';
import './globals.css';

export const dynamic = 'force-static';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Antalya Şehir İçi Nakliye ve Parça Eşya Taşıma | Cantalya',
  description:
    'Antalya içinde evden eve nakliyat, asansörlü taşıma ve tek eşya nakliyesi. Ücretsiz ev keşfi veya fotoğrafla fiyat için Cantalya’yı 7/24 arayın.',
  openGraph: {
    title: 'Antalya Şehir İçi Nakliye ve Parça Eşya Taşıma | Cantalya',
    description:
      'Antalya içinde evden eve nakliyat, asansörlü ev taşıma ve parça eşya için Cantalya’dan teklif alın.',
    type: 'website',
    locale: 'tr_TR',
    url: siteUrl,
    images: [
      {
        url: `${siteUrl}/images/ambalajli-ev-esyalari-large.webp`,
        width: 1440,
        height: 960,
        alt: 'Cantalya Nakliye & Lojistik — ambalajlı ev eşyası taşıma',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Antalya Şehir İçi Nakliye ve Parça Eşya Taşıma | Cantalya',
    description:
      'Antalya içinde tek eşyadan evinizin tamamına kadar taşıma, ücretsiz keşif ve fotoğrafla teklif.',
    images: [`${siteUrl}/images/ambalajli-ev-esyalari-large.webp`],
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
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {process.env.NODE_ENV === 'production' && <Script id="google-ads-tag" strategy="afterInteractive">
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
        </Script>}
        <GoogleAdsConversionTracker />
        {children}
      </body>
    </html>
  );
}
