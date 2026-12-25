import Image from 'next/image';
import type { Metadata } from 'next';
import { Container, Eyebrow } from '@/components/ui';
import { BOOKING_URL, FOUNDER } from '@/content/site';
import { ByouJourney } from './ByouJourney';

export const metadata: Metadata = {
  title: 'Réserver un diagnostic',
  description:
    'Un premier échange de 30 minutes avec Rafik Kellou pour comprendre votre besoin et vous dire par où commencer. Trois questions, puis un créneau ou un rappel.',
};

export default function DiagnosticPage() {
  return (
    <section className="relative -mt-[76px] overflow-hidden bg-paper pt-[124px] pb-24 sm:pt-[150px]">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
      <div aria-hidden className="pointer-events-none absolute top-40 -left-40 h-[420px] w-[620px] rounded-full bg-orange/12 blur-[110px]" />
      <Container className="relative flex flex-wrap items-start gap-12">
        <div className="min-w-0 flex-[1_1_340px]">
          <Eyebrow>Diagnostic</Eyebrow>
          <h1 className="mb-6 text-[46px] leading-[0.98] font-bold sm:text-[68px]">Parlons <span className="hl">projet</span>.</h1>
          <p className="mb-6 text-[19px] text-muted">
            Un premier échange de 30 minutes pour comprendre votre besoin et vous dire par où commencer. Trois questions,
            puis vous choisissez un créneau ou vous demandez à être rappelé.
          </p>
          <div className="mb-8 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm">
            <Image src={FOUNDER.photo} alt="Rafik Kellou" width={64} height={64} className="h-16 w-16 rounded-full object-cover" />
            <div className="leading-tight">
              <p className="font-display text-[17px] font-bold">Rafik Kellou</p>
              <p className="text-[14px] text-muted">Fondateur · c’est lui que vous rencontrez</p>
            </div>
          </div>
          <ul className="mb-8 space-y-3 text-[15px]">
            {[
              'Vous parlez directement à Rafik, qui conçoit et livre.',
              'Aucun engagement : la feuille de route issue du diagnostic vous appartient.',
              'Vous pouvez aussi poser vos questions à Luke, en bas à droite de l’écran.',
            ].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-ink text-[11px] text-white">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <p className="text-[15px] text-muted">
            Vous savez déjà ce que vous voulez ?{' '}
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold">
              Réserver directement un créneau
            </a>
          </p>
        </div>
        <div className="min-w-0 flex-[2_1_520px]">
          <ByouJourney fallbackUrl={BOOKING_URL} />
        </div>
      </Container>
    </section>
  );
}
