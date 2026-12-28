import type { Metadata } from 'next';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { LocalQuote } from '@/components/local-quote';
import { Masthead } from '@/components/masthead';
import { districts, type District } from '@/lib/districts';
import { siteUrl, withBasePath } from '@/lib/site';

const telephone = '+905415413289';
const phoneLabel = '0541 541 32 89';
const services = [
  ['Evden eve nakliyat', '/evden-eve-nakliyat'],
  ['Parça eşya taşıma', '/antalya-parca-esya-tasima'],
  ['Asansörlü ev taşıma', '/asansorlu-evden-eve-nakliyat'],
];

export function getDistrict(slug: string): District {
  const district = districts.find((item) => item.slug === slug);
  if (!district) throw new Error('İlçe sayfası bulunamadı ' + slug);
  return district;
}

export function districtMetadata(district: District): Metadata {
  const { title, description, slug, image, alt } = district;
  const url = siteUrl + '/' + slug;
  const images = [{ url: siteUrl + image, alt }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'tr_TR',
      url,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

export function DistrictPage({ district }: { district: District }) {
  const {
    name,
    description,
    slug,
    image,
    alt,
    intro,
    caption,
    sections,
    example,
    faq,
  } = district;
  const url = siteUrl + '/' + slug;
  const heading = name + ' Evden Eve Nakliyat';
  const chatUrl =
    'https://wa.me/905415413289?text=' +
    encodeURIComponent(
      'Merhaba Cantalya, Antalya ' +
        name +
        ' bölgesinde şehir içi taşıma için fiyat ve müsaitlik bilgisi alabilir miyim?',
    );
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': url + '#service',
        name: heading,
        serviceType: 'Şehir içi evden eve nakliyat',
        description,
        url,
        image: siteUrl + image,
        areaServed: { '@type': 'AdministrativeArea', name: name + ', Antalya' },
        provider: {
          '@type': 'MovingCompany',
          '@id': siteUrl + '/#business',
          name: 'Cantalya Nakliye & Lojistik',
          telephone,
          url: siteUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Ana sayfa',
            item: siteUrl,
          },
          { '@type': 'ListItem', position: 2, name: heading, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <Masthead />
      <main>
        <section className="lead-section" aria-labelledby="ilce-basligi">
          <div className="site-shell lead-inner">
            <div className="lead-intro">
              <a
                className="kicker w-fit hover:underline"
                href={withBasePath('/#bolgeler')}
              >
                <MapPin size={16} aria-hidden="true" /> Antalya şehir içi
                nakliye
              </a>
              <h1 id="ilce-basligi">
                {name} <em>Evden Eve Nakliyat</em>
              </h1>
              <p className="lead-copy">{intro}</p>
              <div className="lead-actions">
                <a className="filled-link" href="#teklif-formu">
                  Fiyat teklifi al <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a
                  className="chat-link"
                  data-service="ev"
                  href={chatUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} aria-hidden="true" /> WhatsApp’tan
                  yaz
                </a>
              </div>
              <a
                className="map-action"
                href={'tel:' + telephone}
                data-service="ev"
              >
                <Phone size={16} aria-hidden="true" /> {phoneLabel} · 7/24
                arayın
              </a>
            </div>
            <figure className="flex min-w-0 flex-col gap-3 self-stretch">
              <div className="relative aspect-[3/2] grow overflow-hidden rounded-2xl bg-stone-200 min-[900px]:aspect-auto min-[900px]:min-h-[370px]">
                {/* oxlint-disable-next-line next/no-img-element -- Responsive pre-encoded assets for the static site. */}
                <img
                  src={withBasePath(image)}
                  srcSet={
                    withBasePath(image.replace('-large.webp', '-small.webp')) +
                    ' 720w, ' +
                    withBasePath(image) +
                    ' 1440w'
                  }
                  sizes="(min-width: 1240px) 570px, (min-width: 900px) 47vw, 100vw"
                  className="absolute inset-0 h-full w-full object-cover"
                  alt={alt}
                  fetchPriority="high"
                />
              </div>
              <figcaption className="text-sm leading-relaxed text-[#52636a]">
                {caption}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="home-services" aria-labelledby="plan">
          <div className="site-shell">
            <p className="kicker">Taşınma öncesi</p>
            <h2 className="story-heading" id="plan">
              Neleri önceden kontrol edelim?
            </h2>
            <div className="mt-8 grid gap-7 lg:grid-cols-3 lg:gap-10">
              {sections.map(({ heading: label, body }) => (
                <article
                  key={label}
                  className="border-t border-[var(--line)] pt-5"
                >
                  <h3 className="text-xl font-extrabold tracking-tight">
                    {label}
                  </h3>
                  <p className="mt-3 leading-7 text-[#3b5058]">{body}</p>
                </article>
              ))}
            </div>
            <aside className="mt-10 border-l-4 border-[var(--red)] pl-5 sm:pl-7">
              <h3 className="kicker">Örnek taşınma planı</h3>
              <p className="mt-2 max-w-4xl leading-7 sm:text-lg sm:leading-8">
                {example}
              </p>
            </aside>
          </div>
        </section>

        <section
          id="teklif"
          className="quote-area scroll-mt-24"
          aria-labelledby="teklif-basligi"
        >
          <div className="site-shell grid items-start gap-8 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
            <div>
              <p className="kicker">Ücretsiz keşif</p>
              <h2 className="story-heading" id="teklif-basligi">
                Hangi mahalleden nereye taşınıyorsunuz?
              </h2>
              <p className="mt-5 max-w-lg leading-7">
                İki adresin mahallelerini ve katlarını yazın. Paketleme, mobilya
                sökümü ve kurulum gibi ihtiyaçlarınızı ekleyin. Formun sonunda
                hazırlanan mesajı WhatsApp’ta kontrol edip gönderebilirsiniz.
              </p>
              <a
                className="text-action mt-3"
                href={'tel:' + telephone}
                data-service="ev"
              >
                <Phone size={17} aria-hidden="true" /> {phoneLabel}
              </a>
              <nav
                aria-label="Taşıma hizmetleri"
                className="mt-6 grid max-w-lg border-t border-[var(--line)]"
              >
                {services.map(([label, path]) => (
                  <a
                    key={path}
                    className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-4 font-bold hover:text-[var(--red)]"
                    href={withBasePath(path)}
                  >
                    {label}
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                ))}
              </nav>
            </div>
            <LocalQuote initialService="ev" />
          </div>
        </section>

        <section className="home-services" aria-labelledby="sorular">
          <div className="site-shell grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
            <div>
              <p className="kicker">{name}</p>
              <h2 className="story-heading" id="sorular">
                Sık sorulan sorular
              </h2>
            </div>
            <div className="border-t border-[var(--line)]">
              {faq.map(({ question, answer }) => (
                <details
                  key={question}
                  className="group border-b border-[var(--line)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold">
                    {question}
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className="shrink-0 text-[var(--red)] transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="pb-5 leading-7 text-[#3b5058]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-[var(--line)] bg-[var(--paper)] pt-9 pb-28 sm:pb-9">
        <div className="site-shell flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-sm font-semibold">
          <a className="text-base font-extrabold" href={withBasePath('/')}>
            Cantalya Nakliye &amp; Lojistik
          </a>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            <a href={'tel:' + telephone} data-service="ev">
              {phoneLabel}
            </a>
            <a href={withBasePath('/#bolgeler')}>Hizmet bölgeleri</a>
            <a href={withBasePath('/gizlilik')}>Gizlilik</a>
          </div>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-[var(--line)] bg-white/95 px-4 pt-3 pb-[max(.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
        <a
          href={'tel:' + telephone}
          data-service="ev"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--ink)] text-sm font-bold text-white"
        >
          <Phone size={16} aria-hidden="true" /> Hemen ara
        </a>
        <a
          href="#teklif-formu"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--red)] text-sm font-bold text-white"
        >
          <MessageCircle size={16} aria-hidden="true" /> Teklif al
        </a>
      </div>
    </div>
  );
}
