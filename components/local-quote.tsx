'use client';

import { useEffect, useId, useRef, useState, type SubmitEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  House,
  MessageCircle,
  MoveVertical,
  Phone,
  Sofa,
} from 'lucide-react';
import { reportContactInteraction } from '@/components/google-ads-conversion-tracker';
import { withBasePath } from '@/lib/site';

const services = {
  ev: { label: 'Evden eve', name: 'Evden eve nakliyat', icon: House },
  parca: { label: 'Parça eşya', name: 'Parça eşya taşıma', icon: Sofa },
  asansor: {
    label: 'Asansörlü',
    name: 'Asansörlü ev taşıma',
    icon: MoveVertical,
  },
};
type Service = keyof typeof services;
const phone = '905415413289';
const field =
  'mt-1.5 block h-12 min-w-0 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-normal text-slate-950 placeholder:text-slate-500 focus:border-orange-600 focus:outline-2 focus:outline-offset-1 focus:outline-orange-600';
const label = 'block min-w-0 text-sm font-semibold text-slate-800';

function Access({ side }: { side: 'origin' | 'destination' }) {
  const title = side === 'origin' ? 'Çıkış' : 'Varış';
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">{title} binası</legend>
      <div className="grid grid-cols-[2fr_3fr] gap-3">
        <label className={label}>
          {title} katı
          <input
            name={side + 'Floor'}
            className={field}
            maxLength={25}
            placeholder="Zemin, 3…"
          />
        </label>
        <label className={label}>
          <span className="sr-only">{title} </span>Bina asansörü
          <select name={side + 'Lift'} className={field}>
            <option>Bilmiyorum</option>
            <option>Kullanılabilir</option>
            <option>Kullanılamaz</option>
            <option>Yok</option>
          </select>
        </label>
      </div>
    </fieldset>
  );
}

export function LocalQuote({
  initialService = 'ev',
}: {
  initialService?: Service;
}) {
  const headingId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const [service, setService] = useState(initialService);
  const [second, setSecond] = useState(false);
  const dateInput = useRef<HTMLInputElement>(null);
  const small = service === 'parca';

  useEffect(() => {
    function choose(value: unknown) {
      if (value === 'parca' || value === 'ev' || value === 'asansor') {
        setService(value);
        setSecond(false);
      }
    }
    function onService(event: Event) {
      choose((event as CustomEvent<unknown>).detail);
    }
    choose(
      new URLSearchParams(window.location.search).get('hizmet') ||
        initialService,
    );
    if (dateInput.current) {
      dateInput.current.min = new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'Europe/Istanbul',
      }).format(new Date());
    }
    window.addEventListener('cantalya-service', onService);
    return () => window.removeEventListener('cantalya-service', onService);
  }, [initialService]);

  function changeStep(next: boolean) {
    setSecond(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start' });
    });
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!second) {
      changeStep(true);
      return;
    }
    const data = new FormData(event.currentTarget);
    const read = (key: string) => {
      const value = data.get(key);
      return typeof value === 'string' ? value.trim() : '';
    };
    const address = (side: string) =>
      `${read(side)} · Kat ${read(side + 'Floor') || 'belirsiz'} · Bina asansörü ${read(side + 'Lift').toLocaleLowerCase('tr-TR')}`;
    const date = read('date').split('-').reverse().join('.');
    const extras = data
      .getAll('extras')
      .filter((value) => typeof value === 'string')
      .join(', ');
    const message = [
      'Merhaba, Antalya içinde taşıma için fiyat ve müsaitlik bilgisi alabilir miyim?',
      services[service].name,
      `Çıkış — ${address('origin')}`,
      `Varış — ${address('destination')}`,
      `${small ? 'Eşyalar' : 'Ev'} — ${read('items')}`,
      `Tarih — ${date || 'Esnek'}`,
      extras && `İhtiyaçlar — ${extras}`,
      read('details') && `Not — ${read('details')}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    );
    reportContactInteraction('whatsapp', 'quote', service);
  }

  return (
    <form
      id="teklif-formu"
      aria-labelledby={headingId}
      className="mx-auto w-full min-w-0 max-w-[650px] scroll-mt-21 sm:scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-4 text-slate-950 shadow-[0_12px_40px_rgb(7_24_38/7%)] sm:p-7"
      onSubmit={submit}
      method="post"
      data-service={service}
    >
      <div className="flex items-center justify-between gap-2">
        <h3
          ref={heading}
          id={headingId}
          tabIndex={-1}
          className="scroll-mt-32 text-xl font-semibold tracking-tight outline-none sm:text-2xl"
        >
          {second ? 'Bina ve ekip bilgileri' : 'Neyi, nereye taşıyalım?'}
        </h3>
        <span
          aria-live="polite"
          className="shrink-0 text-sm font-semibold tabular-nums text-slate-600"
        >
          <span className="sr-only">Adım </span>
          {second ? '2' : '1'} / 2
        </span>
      </div>
      <div className="mt-3 mb-5 flex h-1 gap-1.5" aria-hidden="true">
        <span className="flex-1 rounded-full bg-orange-500" />
        <span
          className={
            second
              ? 'flex-1 rounded-full bg-orange-500'
              : 'flex-1 rounded-full bg-slate-200'
          }
        />
      </div>

      <fieldset hidden={second} className="min-w-0">
        <legend className="sr-only">Taşıma türü</legend>
        <div className="grid grid-cols-3 gap-1.5">
          {(Object.keys(services) as Service[]).map((key) => {
            const { icon: Icon, label: text } = services[key];
            return (
              <label key={key} className="flex cursor-pointer">
                <input
                  type="radio"
                  className="peer sr-only"
                  name="service"
                  value={key}
                  checked={service === key}
                  onChange={() => setService(key)}
                />
                <span className="flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-3 text-center text-xs font-semibold text-slate-700 peer-checked:border-orange-600 peer-checked:bg-orange-50 peer-checked:text-orange-900 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-slate-900 sm:text-sm">
                  <Icon aria-hidden="true" className="size-5" />
                  {text}
                </span>
              </label>
            );
          })}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className={label}>
            Çıkış ilçesi veya mahallesi
            <input
              className={field}
              required
              pattern=".*\S.*"
              name="origin"
              maxLength={70}
              placeholder="Konyaaltı, Hurma"
            />
          </label>
          <label className={label}>
            Varış ilçesi veya mahallesi
            <input
              className={field}
              required
              pattern=".*\S.*"
              name="destination"
              maxLength={70}
              placeholder="Muratpaşa, Fener"
            />
          </label>
          <label className={label + ' sm:col-span-2'}>
            {small ? 'Hangi eşyadan kaç tane?' : 'Oda sayısı ve eşya miktarı'}
            <input
              key={small ? 'items' : 'rooms'}
              className={field}
              required
              pattern=".*\S.*"
              name="items"
              maxLength={200}
              placeholder={
                small ? '1 koltuk, 1 buzdolabı, 3 koli' : '2+1, tüm ev eşyası'
              }
            />
          </label>
          <label className={label + ' sm:col-span-2'}>
            Taşıma tarihi{' '}
            <span className="font-normal text-slate-600">
              (esnekse boş bırakın)
            </span>
            <input
              name="date"
              type="date"
              ref={dateInput}
              className={field + ' [color-scheme:light]'}
            />
          </label>
        </div>
      </fieldset>

      <fieldset hidden={!second} className="min-w-0">
        <legend className="sr-only">Bina erişimi ve ek hizmetler</legend>
        <div className="grid gap-4">
          <Access side="origin" />
          <Access side="destination" />
          <fieldset>
            <legend className={label}>
              Hangilerine ihtiyacınız var?{' '}
              <span className="font-normal text-slate-600">(isteğe bağlı)</span>
            </legend>
            <div className="mt-1 grid sm:grid-cols-2">
              {[
                'Yükleme ve indirme ekibi',
                'Kata teslim',
                'Paketleme',
                'Mobilya sökme ve kurma',
              ].map((item) => (
                <label
                  key={item}
                  className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-slate-800"
                >
                  <input
                    name="extras"
                    type="checkbox"
                    className="size-5 shrink-0 accent-orange-700"
                    value={item}
                  />
                  {item}
                </label>
              ))}
            </div>
          </fieldset>
          <label className={label}>
            Ek not{' '}
            <span className="font-normal text-slate-600">(isteğe bağlı)</span>
            <input
              className={field}
              name="details"
              maxLength={180}
              placeholder={
                small
                  ? 'Alım saati, eşya ölçüsü…'
                  : service === 'asansor'
                    ? 'Cephe, balkon, sokağın genişliği…'
                    : 'Saat, araç yanaşma durumu…'
              }
            />
          </label>
          <p className="text-sm leading-5 text-slate-600">
            WhatsApp’ta bir taslak açılır. Fotoğraflarınızı orada
            ekleyebilirsiniz. Mesajı siz gönderirsiniz.
          </p>
        </div>
      </fieldset>

      <div className="mt-5 flex flex-wrap gap-2">
        {second && (
          <button
            type="button"
            onClick={() => changeStep(false)}
            className="flex min-h-12 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-4 text-sm font-semibold hover:bg-slate-50"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Geri
          </button>
        )}
        <button
          type="submit"
          className="flex min-h-12 flex-1 basis-48 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0b2336] px-3 py-3 text-sm font-semibold text-white hover:bg-[#153e59] sm:text-base"
        >
          {second ? (
            <>
              <MessageCircle aria-hidden="true" className="size-5 shrink-0" />
              WhatsApp’ta taslağı aç
            </>
          ) : (
            <>
              Devam et
              <ArrowRight aria-hidden="true" className="size-5" />
            </>
          )}
        </button>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3">
        <a
          href={`tel:+${phone}`}
          data-service={service}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-900"
        >
          <Phone aria-hidden="true" className="size-4 text-orange-700" />
          0541 541 32 89
        </a>
        <a
          className="inline-flex min-h-11 items-center text-xs text-slate-600 underline underline-offset-4"
          href={withBasePath('/gizlilik')}
        >
          Gizlilik bilgisi
        </a>
      </div>
    </form>
  );
}
