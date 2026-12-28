'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  House,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Masthead } from '@/components/masthead';
import { FieldStories, MainFilm } from '@/components/field-stories';
import { CustomerReviews } from '@/components/customer-reviews';
import { buttonVariants } from '@/components/ui/button';
import { LocalQuote } from '@/components/local-quote';
import { MovingPhoto, type MovingPhotoKind } from '@/components/moving-photo';
import { siteUrl, withBasePath } from '@/lib/site';
import { cn } from '@/lib/utils';

const phoneDisplay = '0541 541 32 89';
const phoneInternational = '905415413289';
const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Cantalya%20Nakliye%20%26%20Lojistik&query_place_id=ChIJm-pmYLuRwxQRROKa0Tmex7Q';
const whatsappUrl = `https://wa.me/${phoneInternational}?text=${encodeURIComponent(
  'Merhaba Cantalya, Antalya içinde taşıma için fiyat ve müsaitlik bilgisi almak istiyorum.',
)}`;

const localServices = [
  {
    id: 'ev',
    action: 'Evimi taşıtacağım',
    photo: 'ev' as MovingPhotoKind,
    href: '/evden-eve-nakliyat',
    title: 'Evden eve nakliyat',
    description:
      'Evinizde ücretsiz keşif yapalım. Paketlemeyi, mobilyaların sökülmesini ve yeni evinizde kurulmasını birlikte planlayalım.',
  },
  {
    id: 'parca',
    action: 'Parça eşya taşıtacağım',
    photo: 'parca' as MovingPhotoKind,
    href: '/antalya-parca-esya-tasima',
    title: 'Parça eşya taşıma',
    description:
      'Tek koltuk, buzdolabı veya birkaç parça mobilya için iki semti ve katları söyleyin. İsterseniz WhatsApp’tan fotoğraf gönderin.',
  },
  {
    id: 'asansor',
    action: 'Asansörlü ev taşıma istiyorum',
    photo: 'platform' as MovingPhotoKind,
    href: '/asansorlu-evden-eve-nakliyat',
    title: 'Asansörlü ev taşıma',
    description:
      'Yüksek kat veya dar merdivenler mi? Bina cephesini ve araç girişini kontrol edip dış asansörün uygunluğunu değerlendirelim.',
  },
];

const districts = [
  {
    id: 'konyaalti',
    name: 'Konyaaltı',
    description:
      'Apartman veya site taşınmalarında araç girişini, katları ve asansör kurulabilecek alanı keşifte birlikte değerlendiriyoruz.',
  },
  {
    id: 'muratpasa',
    name: 'Muratpaşa',
    description:
      'Evden eve taşımada ve tek parça teslimatlarda sokak erişimi, yükleme noktası ve bina girişine göre taşıma planı hazırlıyoruz.',
  },
  {
    id: 'kepez',
    name: 'Kepez',
    description:
      'Evinizin tamamı, yeni aldığınız mobilya veya birkaç beyaz eşya için eşya listesine uygun araç ve ekip planlıyoruz.',
  },
  {
    id: 'dosemealti',
    name: 'Döşemealtı',
    description:
      'Daire, müstakil ev ve site taşınmalarında iki adres arasındaki mesafeyi, araç yaklaşımını ve taşınacak eşya hacmini birlikte hesaplıyoruz.',
  },
  {
    id: 'aksu',
    name: 'Aksu',
    description:
      'Evden eve taşınma veya birkaç parça eşyanın teslimatı için alım ve varış adreslerini, katları ve gereken taşıma ekibini birlikte planlıyoruz.',
  },
];

const faqs = [
  {
    question: 'Antalya evden eve nakliyat fiyatı nasıl belirlenir?',
    answer:
      'Oda ve eşya miktarı, iki konum arasındaki mesafe, katlar, asansör ihtiyacı, ambalajlama ve sökme-kurma kapsamı birlikte değerlendirilir. Fotoğraf veya ücretsiz yerinde keşif sonrasında hizmet kapsamı belirtilen teklif hazırlanır.',
  },
  {
    question: 'Sadece iki parça eşya, koltuk veya buzdolabı taşıyor musunuz?',
    answer:
      'Evet. Antalya şehir içinde bir koltuk, buzdolabı, çamaşır makinesi ya da birkaç parça ev eşyası için de taşıma hizmeti sunuyoruz. Eşya fotoğraflarını, çıkış-varış ilçelerini ve kat bilgilerini paylaşarak teklif alabilirsiniz.',
  },
  {
    question: 'Ücretsiz keşif için ne yapmalıyım?',
    answer:
      'Telefon veya WhatsApp üzerinden bize ulaşabilirsiniz. Fotoğraf ve görüntüyle ön değerlendirme yapabilir, ev taşımanız için uygun bir zamanda ücretsiz yerinde keşif planlayabiliriz.',
  },
  {
    question: 'Her binada asansörlü taşıma yapılabilir mi?',
    answer:
      'Dış cephe asansörü için bina cephesi, pencere veya balkon erişimi, kat ve araç kurulacak alanın uygun olması gerekir. Uygunluğu keşifte değerlendirir, mümkün değilse diğer taşıma seçeneklerini konuşuruz.',
  },
  {
    question: 'Ambalajlama ve mobilya sökme-kurma yapıyor musunuz?',
    answer:
      'Evet. Ambalajlama ve mobilya sökme-kurma hizmetleri sunuyoruz. Hangi eşyalar için bu işlemlerin gerektiğini teklif öncesinde belirleyip taşıma kapsamına yazıyoruz.',
  },
  {
    question: 'Sigortalı taşımanın kapsamı nedir?',
    answer:
      'Sigortalı taşıma hizmeti sunuyoruz. Poliçedeki teminatları, limitleri ve kapsam dışında kalan durumları taşıma öncesinde birlikte gözden geçiriyoruz.',
  },
  {
    question: 'Antalya’da hangi bölgelerde hizmet veriyorsunuz?',
    answer:
      'Konyaaltı, Muratpaşa, Kepez, Döşemealtı ve Aksu’nun yanı sıra Kemer, Serik ve Manavgat’a da taşıma yapıyoruz. Alım ve teslim mahallelerini paylaşın, güzergâhı ve müsaitliği kontrol edelim.',
  },
  {
    question: 'Bugün eşya taşıtabilir miyim?',
    answer:
      'Bizi 7/24 arayabilirsiniz. Aynı gün taşıma için araç ve ekip uygunluğunu kontrol edip alım saatini birlikte belirliyoruz.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'MovingCompany',
  '@id': `${siteUrl}/#business`,
  name: 'Cantalya Nakliye & Lojistik',
  url: siteUrl,
  slogan: 'Eşyalarınız Bizimle Güvende',
  image: [
    siteUrl + '/images/cantalya-tanitim-large.webp',
    siteUrl + '/images/cantalya-ev-large.webp',
  ],
  description:
    'Antalya içinde evden eve nakliyat, asansörlü ev taşıma ve tek parça eşya taşıma hizmetleri.',
  telephone: '+90 541 541 32 89',
  hasMap: mapsUrl,
  areaServed: [...districts.map(({ name }) => name), 'Kemer', 'Serik', 'Manavgat'].map((name) => ({
    '@type': 'AdministrativeArea',
    name: `${name}, Antalya`,
  })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Antalya şehir içi taşıma hizmetleri',
    itemListElement: localServices.map(({ title, href }) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: title,
        url: `${siteUrl}${href}`,
      },
    })),
  },
};

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function Home() {
  return (
    <main className="home-local min-h-screen overflow-x-clip bg-white pb-24 text-foreground sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <Masthead home />
      <section id="top" className="lead-section scroll-mt-24">
        <div className="site-shell lead-inner">
          <div className="lead-intro">
            <p className="kicker">
              <MapPin size={17} strokeWidth={2.4} /> Antalya şehir içi nakliyat
            </p>
            <h1>
              Evden Eve <em>Profesyonel Taşıma</em>
            </h1>
            <p className="lead-copy">
              Eşyalarınızı tek tek paketliyor, yeni evinizde mobilyalarınızı
              kuruyoruz.{' '}
              <strong>Uygun fiyatlı, asansörlü ve paketlemeli taşıma</strong>{' '}
              için ücretsiz keşif isteyin.
            </p>
            <div className="lead-actions">
              <a href="#teklif" className="filled-link">
                Fiyat teklifi al <ArrowRight size={19} />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="chat-link"
              >
                <MessageCircle size={19} /> WhatsApp’tan yaz
              </a>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="map-action"
            >
              <MapPin size={16} /> Google Haritalar’da Cantalya{' '}
              <ArrowUpRight size={15} />
            </a>
          </div>
          <MainFilm />
        </div>
      </section>
      <section aria-label="Taşıma hizmetlerimiz" className="advantages">
        <div className="site-shell">
          <div>
            <House /> Ücretsiz yerinde keşif
          </div>
          <div>
            <PackageCheck /> Mobilya söküm ve kurulum
          </div>
          <div>
            <ShieldCheck /> Poliçe kapsamında sigorta
          </div>
          <div>
            <Clock3 /> 7/24 telefon desteği
          </div>
        </div>
      </section>
      <section id="hizmetler" className="home-services scroll-mt-24">
        <div id="diger-hizmetler" className="site-shell scroll-mt-24">
          <p className="kicker">Hizmetlerimiz</p>
          <h2 className="story-heading">Neyi taşıyalım?</h2>
          <div className="service-list">
            {localServices.map((item) => (
              <article key={item.id}>
                <a href={withBasePath(item.href)}>
                  <div>
                    <MovingPhoto
                      kind={item.photo}
                      sizes="(min-width: 1280px) 380px, (min-width: 768px) 33vw, 100vw"
                    />
                  </div>
                  <h3>
                    {item.title} <ArrowUpRight size={22} />
                  </h3>
                </a>
                <p>{item.description}</p>
                <a
                  className="text-action"
                  href="#teklif"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent('cantalya-service', { detail: item.id }),
                    )
                  }
                >
                  {item.action}
                  <ArrowRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CustomerReviews />
      <FieldStories />
      <section id="nasil-calisir" className="quote-area scroll-mt-20">
        <div className="site-shell grid gap-9 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="kicker">Ücretsiz keşif</p>
            <h2 className="story-heading">Taşıma fiyatına neler dahil?</h2>
            <p className="mt-5 max-w-lg leading-7">
              Eşya miktarına, mesafeye ve iki binanın katlarına göre fiyat
              veriyoruz. Yalnızca ihtiyacınız olan hizmetleri birlikte seçelim.
            </p>
            <ol className="price-steps">
              <li>
                Semtleri ve katları söyleyin. İsterseniz WhatsApp’tan eşya
                fotoğrafı da gönderin.
              </li>
              <li>
                Evinizi ücretsiz görelim. Paketleme, söküm, kurulum ve dış
                asansör ihtiyacını netleştirelim.
              </li>
              <li>
                Taşıma gününden önce fiyatı, hizmet kapsamını ve sigorta
                koşullarını birlikte gözden geçirelim.
              </li>
            </ol>
            <a href={`tel:+${phoneInternational}`} className="text-action">
              <Phone size={17} />
              {phoneDisplay}
            </a>
          </div>
          <div id="teklif" className="min-w-0 scroll-mt-20 sm:scroll-mt-24">
            <LocalQuote />
          </div>
        </div>
      </section>
      <section id="bolgeler" className="scroll-mt-24 py-16 sm:py-24">
        <div className="site-shell">
          <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow">Hizmet bölgelerimiz</p>
              <h2 className="section-title">Antalya’da nereden nereye?</h2>
              <p className="section-copy">
                Alım ve teslim mahallelerini söyleyin. Mesafeyi, araç girişini
                ve iki binanın katlarını birlikte değerlendirelim. Kemer, Serik ve Manavgat’a da taşıma yapıyoruz.
              </p>
              <a
                href="#teklif"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-orange-700 underline underline-offset-4"
              >
                Taşıma için teklif alın
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {districts.map(({ id, name, description }) => (
                <a
                  key={id}
                  id={id}
                  href={withBasePath(`/${id}-evden-eve-nakliyat`)}
                  className="group flex scroll-mt-24 items-start gap-3 py-4 text-slate-950 hover:text-orange-700 focus-visible:outline-2 focus-visible:outline-orange-500"
                >
                  <MapPin className="mt-1 size-5 shrink-0 text-orange-600" aria-hidden="true" />
                  <span>
                    <span className="text-lg font-semibold">{name} evden eve nakliyat</span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">{description}</span>
                  </span>
                  <ArrowRight className="ml-auto mt-1.5 size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-slate-200 bg-white py-16 sm:py-24">
        <div className="site-shell grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <h2 className="section-title">Sık sorulan sorular</h2>
            <p className="section-copy">
              Fiyat ve hizmet kapsamı eşyanıza ve taşıma koşullarına göre
              belirlenir. Kendi taşınmanız için bizi arayabilirsiniz.
            </p>
          </div>
          <div className="grid gap-3">
            {faqs.map(({ question, answer }) => (
              <details
                key={question}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <summary className="cursor-pointer font-semibold leading-6 text-slate-950 focus-visible:outline-2 focus-visible:outline-orange-500">
                  {question}
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="iletisim" className="scroll-mt-24 py-12 sm:py-20">
        <div className="site-shell">
          <div className="contact-panel">
            <div>
              <p className="eyebrow text-orange-100">7/24 telefon desteği</p>
              <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.035em] text-white sm:text-4xl">
                Neyi, nereden nereye taşıtmak istiyorsunuz?
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-orange-50">
                Antalya içindeki taşımanız için bizi arayın veya eşyanızın
                fotoğrafını WhatsApp’tan gönderin. Tarihi ve fiyatı birlikte
                netleştirelim.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-13 rounded-xl bg-white px-6 text-base font-semibold text-slate-950 hover:bg-orange-50',
                )}
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                WhatsApp’tan yazın
              </a>
              <a
                href={`tel:+${phoneInternational}`}
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-13 rounded-xl border-white/30 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white',
                )}
              >
                <Phone className="size-5" aria-hidden="true" />
                {phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-white py-9">
        <div className="site-shell flex flex-col justify-between gap-5 text-sm text-slate-500 lg:flex-row lg:items-center">
          <div>
            <strong className="block text-base text-slate-900">
              Cantalya Nakliye &amp; Lojistik
            </strong>
            <p className="mt-1">Eşyalarınız Bizimle Güvende</p>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            <a
              className="hover:text-orange-700"
              href={`tel:+${phoneInternational}`}
            >
              {phoneDisplay}
            </a>
            <a
              className="hover:text-orange-700"
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Google Haritalar
            </a>
            <a className="hover:text-orange-700" href="#diger-hizmetler">
              Taşıma hizmetleri
            </a>
            <a
              className="hover:text-orange-700"
              href={withBasePath('/gizlilik')}
            >
              Gizlilik
            </a>
          </div>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgb(0_0_0/8%)] backdrop-blur sm:hidden">
        <a
          href={`tel:+${phoneInternational}`}
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-12 rounded-xl bg-slate-950 text-white hover:bg-slate-800',
          )}
        >
          <Phone className="size-4" aria-hidden="true" /> Hemen ara
        </a>
        <a
          href="#teklif"
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-12 rounded-xl bg-[#b73b27] font-bold text-white hover:bg-[#9a301d]',
          )}
        >
          <MessageCircle className="size-4" aria-hidden="true" /> Teklif al
        </a>
      </div>
    </main>
  );
}
