import { withBasePath } from '@/lib/site';
import { cn } from '@/lib/utils';

const photos = {
  tanitim: [
    960,
    'Cantalya tanıtım filmi kapağında dış cephe asansörüyle taşınan paketli mobilyalar',
  ],
  asansor: [
    810,
    'Koruyucu ambalajla sarılmış iki berjer dış cephe asansörünün platformunda',
  ],
  platform: [
    810,
    'Paketli ev eşyaları apartmanın dış cephesindeki taşıma asansöründe',
  ],
  ev: [1080, 'Salonda ayrı ayrı paketlediğimiz koltuklar ve mobilya parçaları'],
  parca: [
    1920,
    'Mavi balonlu ambalaja sarılmış eşyaların kapalı kasaya yerleşimi',
  ],
  arac: [
    1920,
    'Ambalajlı koltukların ve küçük parçaların araç içinde sabitlenmesi',
  ],
  koltuk: [1920, 'Paketlenmiş koltuk ve sallanan sandalye taşınmaya hazır'],
  guvende: [
    1800,
    'Araçtaki paketli eşyalar ve Eşyalarınız Bizimle Güvende yazısı',
  ],
} as const;

export type MovingPhotoKind = keyof typeof photos;

export function MovingPhoto({
  kind,
  className,
  priority = false,
  decorative = false,
  sizes = '100vw',
}: {
  kind: MovingPhotoKind;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
  sizes?: string;
}) {
  const [height, alt] = photos[kind];
  const path = withBasePath('/images/cantalya-' + kind);
  return (
    // oxlint-disable-next-line next/no-img-element -- Static export with pre-encoded WebP srcset.
    <img
      src={path + '-large.webp'}
      srcSet={path + '-small.webp 720w, ' + path + '-large.webp 1440w'}
      sizes={sizes}
      width={1440}
      height={height}
      alt={decorative ? '' : alt}
      aria-hidden={decorative || undefined}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
