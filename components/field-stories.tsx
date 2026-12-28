'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Play, X } from 'lucide-react';
import { withBasePath } from '@/lib/site';
import { MovingPhoto, type MovingPhotoKind } from './moving-photo';

type Story = { title: string; caption: string } & (
  | { film: string; time: string; image?: never }
  | { image: MovingPhotoKind; film?: never; time?: never }
);
const introduction = {
  film: 'cantalya-tanitim',
  time: '0:43',
  title: 'Cantalya ile evden eve taşıma',
  caption: 'Mobilya sökümü, paketleme, asansörlü taşıma ve yeni evde kurulum.',
} satisfies Story;
const stories: Story[] = [
  {
    film: 'paketleme',
    time: '0:12',
    title: 'Mobilya paketleme',
    caption:
      'Ekibimiz mobilya parçalarını balonlu ambalaja sarıp bantla sabitliyor.',
  },
  {
    film: 'asansorlu-tasima',
    time: '0:06',
    title: 'Asansörlü taşıma',
    caption: 'Paketli eşyalar dış cephe asansörüyle üst katlara çıkıyor.',
  },
  {
    film: 'tasinma-gunu',
    time: '0:09',
    title: 'Evden araca',
    caption:
      'Koltuklardan küçük parçalara kadar eşyaların evde ve araçtaki yerleşimi.',
  },
  {
    film: 'kat-kat-koruma',
    time: '0:16',
    title: 'Ambalajı açarken',
    caption:
      'Yeni adreste koruyucu ambalajı, kartonu ve streç filmi sırayla çıkarıyoruz.',
  },
  {
    film: 'mobilya-kurulumu',
    time: '0:15',
    title: 'Mobilya kurulumu',
    caption: 'Yatak odasının kurulum öncesi ve sonrasındaki hali.',
  },
  {
    image: 'ev',
    title: 'Salondan bir kare',
    caption: 'Büyük mobilyaları ve küçük parçaları ayrı ayrı sardık.',
  },
  {
    image: 'koltuk',
    title: 'Taşınmaya hazır',
    caption:
      'Sallanan sandalyeyi ve koltukları evden çıkarmadan önce paketledik.',
  },
  {
    image: 'arac',
    title: 'Araç içi yerleşim',
    caption: 'Paketli eşyaları yol boyunca kaymamaları için sabitledik.',
  },
  {
    image: 'guvende',
    title: 'Eşyalarınız Bizimle Güvende',
    caption: 'Yükleme tamamlandığında aracımızın içinden bir kare.',
  },
];
const featuredStories = [introduction, ...stories];
const filmUrl = (name: string) =>
  withBasePath(
    `/filmler/${name}.mp4${name === introduction.film ? '?v=2' : ''}`,
  );
const poster = (name: string) => {
  if (name === introduction.film)
    return withBasePath('/images/cantalya-tanitim-small.webp');
  if (name === 'asansorlu-tasima')
    return withBasePath('/images/cantalya-platform-small.webp');
  return withBasePath('/images/kapak-' + name + '.webp');
};

function FilmPlayer({ film, title }: { film: string; title: string }) {
  return (
    // oxlint-disable-next-line jsx-a11y/media-has-caption -- No speech. The linked description covers the visuals and instrumental soundtrack.
    <video
      src={filmUrl(film)}
      poster={poster(film)}
      controls
      playsInline
      autoPlay
      muted={film !== introduction.film}
      aria-label={title}
      aria-describedby="story-caption"
    />
  );
}

function Viewer({
  items,
  index,
  change,
  close,
}: {
  items: Story[];
  index: number;
  change: (next: number) => void;
  close: () => void;
}) {
  const item = items[index];
  const isIntroduction = item.film === introduction.film;
  const step = (by: number) =>
    change((index + by + items.length) % items.length);
  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- Backdrop dismissal and native modal navigation.
    <dialog
      ref={(node) => {
        if (node && !node.open) node.showModal();
      }}
      className="story-view"
      aria-labelledby="story-heading"
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
    >
      <div className="viewer-body">
        <div className="viewer-row">
          <h3 id="story-heading" aria-live="polite">
            {item.title}
          </h3>
          <form method="dialog">
            <button aria-label="Kapat">
              <X />
            </button>
          </form>
        </div>
        <div
          className="viewer-stage"
          data-layout={
            isIntroduction
              ? 'feature'
              : item.film === 'asansorlu-tasima'
                ? 'wide'
                : item.image === 'ev'
                  ? 'horizontal'
                  : 'portrait'
          }
        >
          {item.film !== undefined ? (
            <FilmPlayer key={item.film} film={item.film} title={item.title} />
          ) : (
            <MovingPhoto
              kind={item.image}
              sizes="(min-width:900px) 900px,100vw"
            />
          )}
        </div>
        <p id="story-caption">
          {item.caption}
          {isIntroduction && (
            <span className="sr-only">
              {' '}
              Filmde konuşma yok. Görüntülere ıslık melodili, hareketli bir
              müzik eşlik ediyor.
            </span>
          )}
        </p>
        <div className="viewer-row">
          <button
            type="button"
            aria-label="Önceki görüntü"
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          <span>
            {index + 1} / {items.length}
          </span>
          <button
            type="button"
            aria-label="Sonraki görüntü"
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function MainFilm() {
  const [current, select] = useState<number | null>(null);
  return (
    <div className="lead-film">
      <div className="hero-media">
        <MovingPhoto
          kind="tanitim"
          priority
          sizes="(min-width:1250px) 580px,(min-width:900px) 50vw,100vw"
        />
      </div>
      <button
        type="button"
        aria-haspopup="dialog"
        data-video={filmUrl(introduction.film)}
        aria-label="Tanıtım filmini izle, 43 saniye"
        onClick={() => select(0)}
      >
        <span className="play-disc">
          <Play fill="currentColor" size={25} />
        </span>
        <span className="film-label">Tanıtım filmini izle</span>
        <span className="film-time">{introduction.time}</span>
      </button>
      {current !== null && (
        <Viewer
          items={featuredStories}
          index={current}
          change={select}
          close={() => select(null)}
        />
      )}
    </div>
  );
}

export function FieldStories() {
  const [current, select] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  function shift(dir: number) {
    const node = track.current;
    if (!node) return;
    const width =
      node.children[1].getBoundingClientRect().left -
      node.children[0].getBoundingClientRect().left;
    const end = node.scrollWidth - node.clientWidth;
    const left =
      dir === 1 && node.scrollLeft >= end - 2
        ? 0
        : dir === -1 && node.scrollLeft < 2
          ? end
          : node.scrollLeft + dir * width;
    node.scrollTo({
      left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }
  return (
    <section
      id="sahadan"
      className="field-section scroll-mt-20"
      aria-labelledby="field-title"
    >
      <div className="site-shell">
        <div className="section-row">
          <div>
            <p className="kicker">Fotoğraf ve videolar</p>
            <h2 className="story-heading" id="field-title">
              Taşınma gününden kareler
            </h2>
          </div>
          <div className="round-pair">
            <button
              type="button"
              onClick={() => shift(-1)}
              aria-label="Galeride geri git"
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              onClick={() => shift(1)}
              aria-label="Galeride ileri git"
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="field-strip" ref={track}>
          {stories.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-haspopup="dialog"
              aria-label={
                s.title + (s.film ? ' videosunu izle' : ' fotoğrafını aç')
              }
              data-video={s.film ? filmUrl(s.film) : undefined}
              onClick={() => select(i)}
            >
              <span className="field-frame">
                {s.film !== undefined ? (
                  // oxlint-disable-next-line next/no-img-element -- Static WebP video cover.
                  <img
                    src={poster(s.film)}
                    width={s.film === 'asansorlu-tasima' ? 720 : 540}
                    height={s.film === 'asansorlu-tasima' ? 405 : 960}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <MovingPhoto
                    kind={s.image}
                    decorative
                    sizes="(min-width: 1024px) 280px,60vw"
                  />
                )}
                <span className="field-tag">
                  {s.film ? (
                    <>
                      <Play size={14} fill="currentColor" />
                      {s.time}
                    </>
                  ) : (
                    <Expand size={17} />
                  )}
                </span>
              </span>
              {s.title}
            </button>
          ))}
        </div>
      </div>
      {current !== null && (
        <Viewer
          items={stories}
          index={current}
          change={select}
          close={() => select(null)}
        />
      )}
    </section>
  );
}
