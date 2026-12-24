import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Photos of people at work (CC0 stock from StockSnap, a single coherent shoot), to bring faces into the site.
 * They show client teams in general, never HubEasy's team or a named client: captions must not suggest otherwise.
 */
export const PHOTOS = {
  equipeAutourOrdinateur: { src: '/images/photos/equipe-autour-ordinateur.jpg', alt: 'Trois collègues échangent en souriant autour d’un ordinateur portable' },
  deuxCollegues: { src: '/images/photos/deux-collegues-ecran.jpg', alt: 'Deux collègues souriants travaillent devant un écran' },
  reunionEchange: { src: '/images/photos/reunion-echange.jpg', alt: 'Une équipe échange en réunion devant un tableau de notes' },
  presentationTablette: { src: '/images/photos/presentation-tablette.jpg', alt: 'Une femme présente un écran sur sa tablette à ses collègues' },
  troisCollegues: { src: '/images/photos/trois-collegues-ecran.jpg', alt: 'Trois collègues regardent ensemble un écran d’ordinateur' },
  atelierTableau: { src: '/images/photos/atelier-tableau.jpg', alt: 'Une formatrice anime un atelier devant un tableau de notes' },
  equipeReunie: { src: '/images/photos/equipe-reunie.jpg', alt: 'Une équipe de tous âges penchée sur un ordinateur portable' },
} as const;

export type PhotoKey = keyof typeof PHOTOS;

export function Photo({
  photo,
  className,
  sizes = '(min-width: 1024px) 1100px, 100vw',
  chip,
  chipPosition = 'bottom-left',
  priority,
}: {
  photo: PhotoKey;
  className?: string;
  sizes?: string;
  /** Small floating card over the photo, in the site's interface style. Decorative. */
  chip?: ReactNode;
  chipPosition?: 'bottom-left' | 'top-right' | 'bottom-right';
  priority?: boolean;
}) {
  const p = PHOTOS[photo];
  return (
    <div className={cn('relative', className)}>
      <div className="relative h-full w-full overflow-hidden rounded-[28px]">
        <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      {chip && (
        <div
          aria-hidden
          className={cn(
            'float absolute hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_20px_40px_-20px_rgb(27_25_22/0.45)] backdrop-blur sm:block',
            chipPosition === 'bottom-left' && '-bottom-5 left-6',
            chipPosition === 'bottom-right' && '-right-4 -bottom-5',
            chipPosition === 'top-right' && '-top-5 right-6',
          )}
        >
          {chip}
        </div>
      )}
    </div>
  );
}

/** Content of a floating chip: a status dot, a small label and a line of text. */
export function Chip({ label, text, tone = 'agent' }: { label: string; text: string; tone?: 'agent' | 'ok' | 'orange' }) {
  return (
    <>
      <p className="text-[11px] text-muted">{label}</p>
      <p className="font-display text-[15px] font-semibold">
        <span
          className={cn(
            'mr-1.5 inline-block h-2 w-2 rounded-full',
            tone === 'agent' && 'bg-agent',
            tone === 'ok' && 'bg-[#22a06b]',
            tone === 'orange' && 'bg-orange',
          )}
        />
        {text}
      </p>
    </>
  );
}
