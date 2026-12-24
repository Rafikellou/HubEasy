import Image from 'next/image';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Photos of people at work, from Unsplash (free Unsplash License: commercial use, no attribution required).
 * They show client teams in general, never HubEasy's team or a named client: captions must not suggest otherwise.
 * position: focal point for object-position, when the default centre crop would cut heads.
 * Sources:
 *   equipe-autour-ordinateur  unsplash.com/photos/Of_m3hMsoAA
 *   explication-ecran         unsplash.com/photos/46bom4lObsA
 *   atelier-tableau           unsplash.com/photos/QiUWAuFleVg
 *   duo-ordinateur-crm        unsplash.com/photos/-f0SlS5MYnI
 *   equipe-reunie             unsplash.com/photos/yd_RKGH_RH4
 *   equipe-ecran-crm          unsplash.com/photos/Y32qbykD69g
 *   atelier-documents         unsplash.com/photos/PSksbOVDhWk
 */
export const PHOTOS = {
  equipeAutourOrdinateur: { src: '/images/photos/equipe-autour-ordinateur.jpg', alt: 'Quatre collègues souriants autour d’un ordinateur portable' },
  explicationEcran: { src: '/images/photos/explication-ecran.jpg', alt: 'Une femme explique quelque chose à une collègue devant un écran' },
  atelierTableau: { src: '/images/photos/atelier-tableau.jpg', alt: 'Un homme présente des idées sur un tableau blanc à ses collègues' },
  duoOrdinateur: { src: '/images/photos/duo-ordinateur-crm.jpg', alt: 'Une femme et un homme échangent devant un ordinateur portable ouvert sur un logiciel', position: '50% 6%' },
  equipeReunie: { src: '/images/photos/equipe-reunie.jpg', alt: 'Une équipe réunie autour d’un ordinateur portable au bureau' },
  equipeEcran: { src: '/images/photos/equipe-ecran-crm.jpg', alt: 'Quatre collègues regardent ensemble un écran au bureau', position: '50% 12%' },
  atelierDocuments: { src: '/images/photos/atelier-documents.jpg', alt: 'Une équipe travaille sur des documents lors d’un atelier' },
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
  const p: { src: string; alt: string; position?: string } = PHOTOS[photo];
  return (
    <div className={cn('relative', className)}>
      <div className="relative h-full w-full overflow-hidden rounded-[28px]">
        <Image src={p.src} alt={p.alt} fill sizes={sizes} priority={priority} className="object-cover" style={p.position ? { objectPosition: p.position } : undefined} />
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
