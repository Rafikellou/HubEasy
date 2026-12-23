import type { Metadata } from 'next';
import { Container, Eyebrow } from '@/components/ui';
import { BOOKING_URL } from '@/content/site';
import { DiagnosticForm } from './DiagnosticForm';

export const metadata: Metadata = {
  title: 'Réserver un diagnostic',
  description:
    'Un premier échange de 30 minutes avec Rafik Kellou pour comprendre votre besoin et vous dire par où commencer. Quatre questions, puis un créneau ou un rappel.',
};

export default function DiagnosticPage() {
  return (
    <section className="bg-stone pt-14 pb-20 sm:pt-[72px]">
      <Container className="flex flex-wrap items-start gap-12">
        <div className="min-w-0 flex-[1_1_340px]">
          <Eyebrow>Diagnostic</Eyebrow>
          <h1 className="mb-5 text-[38px] font-bold leading-[1.05] sm:text-[52px]">Parlons de votre projet.</h1>
          <p className="mb-6 text-[19px] text-muted">
            Un premier échange de 30 minutes pour comprendre votre besoin et vous dire par où commencer. Quatre questions,
            puis vous choisissez un créneau ou vous demandez à être rappelé.
          </p>
          <ul className="mb-6 space-y-2 text-[15px]">
            <li>✓ Vous parlez directement à Rafik, qui conçoit et livre.</li>
            <li>✓ Aucun engagement : la feuille de route issue du diagnostic vous appartient.</li>
            <li>✓ Vous pouvez aussi poser vos questions à Luke, en bas à droite de l’écran.</li>
          </ul>
          <p className="text-[15px] text-muted">
            Vous savez déjà ce que vous voulez ?{' '}
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold">
              Réserver directement un créneau
            </a>
          </p>
        </div>
        <div className="min-w-0 flex-[2_1_520px]">
          <DiagnosticForm />
        </div>
      </Container>
    </section>
  );
}
