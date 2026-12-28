import type { Metadata } from 'next';
import HomePage from '@/components/home-page';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Antalya Şehir İçi Nakliye ve Parça Eşya Taşıma | Cantalya',
  description:
    'Antalya’da evden eve nakliyat, asansörlü ev taşıma ve tek parça eşya için fiyat alın. Ücretsiz ev keşfi veya müsaitlik için 7/24 arayın.',
  alternates: { canonical: siteUrl },
};

export default function Page() {
  return <HomePage />;
}
