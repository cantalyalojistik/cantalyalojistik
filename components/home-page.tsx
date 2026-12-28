'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  House,
  MapPin,
  MessageCircle,
  MoveVertical,
  PackageCheck,
  Phone,
  ShieldCheck,
  Sofa,
} from 'lucide-react';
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
    icon: House,
    action: 'Evimi taşıtacağım',
    photo: 'packing' as MovingPhotoKind,
    href: '/evden-eve-nakliyat',
    title: 'Evden eve nakliyat',
    description:
      'Evinizde ücretsiz keşif yapalım. Paketlemeyi, mobilyaların sökülmesini ve yeni evinizde kurulmasını birlikte planlayalım.',
  },
  {
    id: 'parca',
    icon: Sofa,
    action: 'Parça eşya taşıtacağım',
    photo: 'packing' as MovingPhotoKind,
    href: '/antalya-parca-esya-tasima',
    title: 'Şehir içi parça eşya taşıma',
    description:
      'Tek koltuk, buzdolabı veya birkaç parça mobilya için iki semti ve katları söyleyin. İsterseniz WhatsApp’tan fotoğraf gönderin.',
  },
  {
    id: 'asansor',
    icon: MoveVertical,
    action: 'Asansörlü ev taşıma istiyorum',
    photo: 'lift' as MovingPhotoKind,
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
      'Konyaaltı, Muratpaşa, Kepez, Döşemealtı ve Aksu’da şehir içi nakliye için bize ulaşabilirsiniz. Alım ve teslim mahallelerini paylaşın, güzergâhı ve müsaitliği kontrol edelim.',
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
  description:
    'Antalya içinde evden eve nakliyat, asansörlü ev taşıma ve tek parça eşya taşıma hizmetleri.',
  telephone: '+90 541 541 32 89',
  hasMap: mapsUrl,
  areaServed: districts.map(({ name }) => ({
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
    <main className="min-h-screen overflow-x-clip bg-background pb-24 text-foreground sm:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071826]/95 text-white backdrop-blur-xl">
        <div className="site-shell flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-4">
          <a
            href="#top"
            className="flex items-center gap-2 sm:gap-3"
            aria-label="Cantalya Nakliye & Lojistik ana sayfa"
          >
            <span className="logo-mark max-[360px]:hidden" aria-hidden="true">
              C
            </span>
            <span>
              <span className="block text-[13px] font-bold tracking-[0.12em] sm:text-[15px]">
                CANTALYA
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.12em] text-orange-300 sm:text-[10px] sm:tracking-[0.18em]">
                NAKLİYE&amp;LOJİSTİK
              </span>
            </span>
          </a>
          <nav
            className="hidden items-center gap-6 text-sm text-slate-300 lg:flex"
            aria-label="Ana menü"
          >
            <a className="nav-link" href="#hizmetler">
              Hizmetler
            </a>
            <a className="nav-link" href="#nasil-calisir">
              Nasıl çalışır?
            </a>
            <a className="nav-link" href="#bolgeler">
              Hizmet bölgeleri
            </a>
            <a className="nav-link" href="#iletisim">
              İletişim
            </a>
          </nav>
          <a
            href={`tel:+${phoneInternational}`}
            className={cn(
              buttonVariants({ size: 'lg' }),
              'h-11 rounded-xl bg-white px-2 text-[13px] font-semibold tabular-nums text-slate-950 hover:bg-orange-50 sm:px-4 sm:text-sm',
            )}
          >
            <Phone className="size-4" aria-hidden="true" />
            <span>{phoneDisplay}</span>
          </a>
        </div>
      </header>
      <section id="top" className="hero-section photo-hero scroll-mt-24">
        <div className="hero-media" aria-hidden="true">
          <MovingPhoto kind="packing" priority decorative />
        </div>
        <div className="hero-photo-shade" aria-hidden="true" />
        <div className="site-shell grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-12 lg:py-16">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-orange-200">
              <Clock3 className="size-4" aria-hidden="true" />
              Bizi 7/24 arayabilirsiniz
            </p>
            <h1 className="mt-4 text-[clamp(2rem,8.4vw,3rem)] leading-[1.08] font-bold tracking-[-0.045em] text-white lg:text-[clamp(2.8rem,4.6vw,3.65rem)]">
              Antalya’da Ev ve{' '}
              <span className="block text-orange-400">Parça Eşya Taşıma</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-6 text-slate-200 sm:text-lg sm:leading-7">
              Eviniz için ücretsiz keşif isteyin. Tek bir eşya içinse iki semti
              ve katları söyleyin, fiyatı ve müsaitliği konuşalım.
            </p>
            <nav
              className="mt-5 grid gap-2 lg:hidden"
              aria-label="Hizmet seçip teklif alın"
            >
              {localServices.map(({ id, icon: Icon, action }) => (
                <a
                  key={id}
                  href="#teklif"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent('cantalya-service', { detail: id }),
                    )
                  }
                  className="flex min-h-13 items-center gap-3 rounded-xl border border-white/25 bg-slate-950/40 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-orange-300 sm:text-base"
                >
                  <Icon
                    className="size-5 shrink-0 text-orange-300"
                    aria-hidden="true"
                  />
                  {action}
                  <ArrowRight
                    className="ml-auto size-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </nav>
            <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
              <a
                href={`tel:+${phoneInternational}`}
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'h-13 rounded-xl bg-orange-400 px-5 text-base font-semibold text-slate-950 hover:bg-orange-300',
                )}
              >
                <Phone className="size-5" aria-hidden="true" />
                Hemen ara
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'h-13 rounded-xl border-white/40 bg-transparent px-5 text-base text-white hover:bg-white/10 hover:text-white',
                )}
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                WhatsApp’tan yazın
              </a>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white underline decoration-white/50 underline-offset-4 hover:text-orange-200 lg:mt-5"
            >
              <MapPin className="size-4 text-orange-300" aria-hidden="true" />
              Google’da müşteri yorumlarını okuyun
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div id="teklif" className="min-w-0 scroll-mt-20 sm:scroll-mt-24">
            <LocalQuote />
          </div>
        </div>
      </section>
      <section
        className="border-b border-slate-200 bg-white"
        aria-label="Taşıma hizmetlerimiz"
      >
        <div className="site-shell grid gap-5 py-7 text-sm font-medium text-slate-600 sm:grid-cols-3">
          <div className="trust-item">
            <House
              className="size-5 shrink-0 text-orange-600"
              aria-hidden="true"
            />
            Ücretsiz yerinde keşif
          </div>
          <div className="trust-item">
            <PackageCheck
              className="size-5 shrink-0 text-orange-600"
              aria-hidden="true"
            />
            Ambalajlama ve sökme-kurma
          </div>
          <div className="trust-item">
            <ShieldCheck
              className="size-5 shrink-0 text-orange-600"
              aria-hidden="true"
            />
            Poliçe kapsamında sigortalı taşıma
          </div>
        </div>
      </section>
      <section id="hizmetler" className="scroll-mt-24 py-16 sm:py-24">
        <div className="site-shell">
          <div id="diger-hizmetler" className="scroll-mt-24">
            <p className="eyebrow">Antalya şehir içi nakliye</p>
            <h2 className="section-title">
              Hangi taşıma hizmetine ihtiyacınız var?
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {localServices.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={withBasePath(item.href)}
                  className="service-photo-card group"
                >
                  <div className="service-photo-media">
                    <MovingPhoto
                      kind={item.photo}
                      sizes="(min-width: 1280px) 380px, (min-width: 768px) 33vw, 100vw"
                      className={
                        item.icon === Sofa ? 'small-move-photo' : undefined
                      }
                    />
                  </div>
                  <div className="service-photo-shade" aria-hidden="true" />
                  <div className="service-photo-content max-md:pt-20">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl border border-white/20 bg-white/10 text-orange-300 backdrop-blur-sm">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <ArrowUpRight
                        className="size-5 text-orange-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mb-5 mt-3 text-sm leading-6 text-slate-200">
                      {item.description}
                    </p>
                    <span className="mt-auto inline-flex text-sm font-semibold text-orange-300">
                      Hizmeti inceleyin
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
      <section
        id="nasil-calisir"
        className="moving-process scroll-mt-24 bg-[#0b2234] py-16 text-white sm:py-24"
      >
        <div className="process-media" aria-hidden="true">
          <MovingPhoto kind="lift" decorative />
        </div>
        <div className="process-photo-shade" aria-hidden="true" />
        <div className="site-shell relative grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="eyebrow text-orange-300">Tekliften teslimata</p>
            <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] sm:text-5xl">
              Taşıma fiyatına neler dahil?
            </h2>
            <p className="mt-5 leading-7 text-slate-300">
              Bina önünde teslim ile kata kadar taşıma farklı ekip ve zaman
              gerektirebilir. Fiyatı hesaplarken iki adresin koşullarını ve
              hangi işleri üstleneceğimizi baştan belirliyoruz.
            </p>
          </div>
          <ol className="grid gap-4">
            {[
              [
                '01',
                'Eşyanızı ve iki konumu paylaşın',
                'İlçe, mahalle, kat ve eşya fotoğraflarıyla başlayalım. Ev taşımanız için ücretsiz yerinde keşif de yapalım.',
              ],
              [
                '02',
                'Hizmet kapsamını ve fiyatı netleştirelim',
                'Ambalajlama, sökme-kurma, asansör ihtiyacı, poliçe koşulları ve taşıma tarihini teklifinizde belirleyelim.',
              ],
              [
                '03',
                'Kararlaştırılan plana göre taşıyalım',
                'Kararlaştırdığımız gün eşyaları alıp yeni adresinize teslim edelim. Anlaştığımız kurulum işlerini tamamlayalım.',
              ],
            ].map(([number, title, description]) => (
              <li key={number} className="process-row">
                <span className="text-sm font-bold text-orange-300">
                  {number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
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
                ve iki binanın katlarını birlikte değerlendirelim.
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
                <details id={id} key={id} className="group scroll-mt-24">
                  <summary className="flex min-h-15 cursor-pointer list-none items-center gap-3 py-4 text-lg font-semibold text-slate-950 focus-visible:outline-2 focus-visible:outline-orange-500 [&::-webkit-details-marker]:hidden">
                    <MapPin
                      className="size-5 text-orange-600"
                      aria-hidden="true"
                    />
                    {name}
                    <ArrowRight
                      className="ml-auto size-4 rotate-90 transition-transform group-open:-rotate-90"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pb-5 pl-8 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-slate-200 bg-white py-16 sm:py-24">
        <div className="site-shell grid gap-10 lg:grid-cols-[.65fr_1.35fr]">
          <div>
            <p className="eyebrow">Sık sorulanlar</p>
            <h2 className="section-title">
              Taşınmadan önce bilmek istedikleriniz.
            </h2>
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
            <p className="mt-1">
              Antalya şehir içi nakliye · Evden eve ve parça eşya taşıma
            </p>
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
            'h-12 rounded-xl bg-orange-400 font-semibold text-slate-950 hover:bg-orange-300',
          )}
        >
          <MessageCircle className="size-4" aria-hidden="true" /> Teklif al
        </a>
      </div>
    </main>
  );
}
