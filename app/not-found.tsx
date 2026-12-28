import { ArrowRight } from 'lucide-react';
import { Masthead } from '@/components/masthead';
import { withBasePath } from '@/lib/site';

export const metadata = {
  title: 'Sayfa bulunamadı | Cantalya',
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <>
      <Masthead />
      <main className="site-shell py-16 sm:py-24">
        <p className="eyebrow">Cantalya · Antalya</p>
        <h1 className="section-title">Bu sayfayı bulamadık.</h1>
        <p className="section-copy">Adres değişmiş veya sayfa kaldırılmış olabilir. Taşıma ihtiyacınıza uygun hizmeti aşağıdan seçebilirsiniz.</p>
        <nav aria-label="Güncel hizmetler" className="mt-8 max-w-xl divide-y divide-slate-200 border-y border-slate-200">
          {[
            ['/evden-eve-nakliyat', 'Evden eve nakliyat'],
            ['/asansorlu-evden-eve-nakliyat', 'Asansörlü ev taşıma'],
            ['/antalya-parca-esya-tasima', 'Parça eşya taşıma'],
            ['/', 'Ana sayfa'],
          ].map(([path, label]) => (
            <a key={path} href={withBasePath(path)} className="flex items-center justify-between gap-3 py-4 font-semibold text-slate-950 hover:text-orange-700">
              {label}<ArrowRight className="size-5 text-orange-600" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </main>
    </>
  );
}
