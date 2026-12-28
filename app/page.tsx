import type { Metadata } from 'next';
import HomePage from '@/components/home-page';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Antalya Evden Eve Profesyonel Taşıma | Cantalya',
  description:
    'Antalya’da uygun fiyatlı evden eve nakliyat. Paketleme, asansörlü taşıma ve mobilya kurulumu için ücretsiz keşif isteyin. Parça eşya için de 7/24 arayın.',
  alternates: { canonical: siteUrl },
};

export default function Page() {
  return <HomePage />;
}
