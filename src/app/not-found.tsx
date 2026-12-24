import { ButtonLink, Container } from '@/components/ui';

export default function NotFound() {
  return (
    <section className="py-24">
      <Container>
        <p className="mb-4 font-display text-[96px] leading-none font-bold tracking-[-0.05em] text-line-strong sm:text-[140px]">404</p>
        <h1 className="mb-5 text-[42px] leading-[1] font-bold sm:text-[64px]">Page <span className="hl">introuvable</span>.</h1>
        <p className="mb-8 max-w-[600px] text-[19px] text-muted">
          Le site a été refait fin 2026 : certaines pages ont été regroupées. Vous trouverez sans doute ce que vous cherchiez
          depuis l’accueil.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/" variant="dark">Retour à l’accueil</ButtonLink>
          <ButtonLink href="/diagnostic" variant="outline">Réserver un diagnostic</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
