'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import reviews from '@/lib/reviews.json';

const groups = ['Tümü', 'Evden eve', 'Parça eşya'];
const pageSize = 3;
const writeReview =
  'https://search.google.com/local/writereview?placeid=ChIJm-pmYLuRwxQRROKa0Tmex7Q';

export function CustomerReviews({
  initialGroup = 0,
}: {
  initialGroup?: number;
}) {
  const [group, setGroup] = useState(initialGroup);
  const [start, setStart] = useState(0);
  const selected = reviews.filter(
    ({ service }) =>
      group === 0 || (service.startsWith('Ev') ? 1 : 2) === group,
  );
  const end = Math.min(start + pageSize, selected.length);
  const step = (by: number) => {
    const last = Math.floor((selected.length - 1) / pageSize) * pageSize;
    const next = start + by * pageSize;
    setStart(next < 0 ? last : next > last ? 0 : next);
  };
  return (
    <section
      id="yorumlar"
      aria-labelledby="yorum-baslik"
      className="customer-reviews scroll-mt-20"
    >
      <div className="site-shell">
        <div className="section-row">
          <h2 className="story-heading" id="yorum-baslik">
            Müşteri Yorumlarımız
          </h2>
          <a
            className="text-action"
            href={writeReview}
            target="_blank"
            rel="noreferrer"
          >
            Google’da yorum yaz <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="review-bar">
          <fieldset
            aria-label="Hizmete göre yorumları süz"
            className="review-filters"
          >
            {groups.map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={i === group}
                onClick={() => {
                  setStart(0);
                  setGroup(i);
                }}
              >
                {label}
              </button>
            ))}
          </fieldset>
          <div className="review-paging">
            <output>
              {start + 1}–{end} / {selected.length}
            </output>
            <div className="round-pair">
              <button
                type="button"
                aria-label="Önceki yorumlar"
                onClick={() => step(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Sonraki yorumlar"
                onClick={() => step(1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
        <div className="quotes">
          {selected
            .slice(start, end)
            .map(({ name, text, service, date, excerpt }) => (
              <figure key={name + date}>
                <div>
                  <span className="stars">
                    <span className="sr-only">5 yıldız</span>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={16} fill="currentColor" aria-hidden />
                    ))}
                  </span>
                  <span>{service}</span>
                </div>
                <blockquote>“{text}”</blockquote>
                <figcaption>
                  <strong>{name}</strong>
                  <span>
                    {date}
                    {excerpt && ' · Alıntı'}
                  </span>
                </figcaption>
              </figure>
            ))}
        </div>
        <p className="selection-note">
          Taşıma hizmetlerimiz için gelen yorumlardan derledik. Uzun yorumlardan
          kısa bölümler seçtik.
        </p>
      </div>
    </section>
  );
}
