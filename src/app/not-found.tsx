import { ButtonLink, Container } from '@/components/ui';

export default function NotFound() {
  return (
    <section className="py-24">
      <Container>
        <p className="mb-4 text-sm font-semibold text-orange-text">Erreur 404</p>
        <h1 className="mb-5 text-[38px] font-bold leading-tight sm:text-5xl">Cette page n’existe pas, ou plus.</h1>
        <p className="mb-8 max-w-[600px] text-[19px] text-muted">
          Le site a été refait fin 2026 : certaines pages ont été regroupées. Vous trouverez sans doute ce que vous cherchiez
          depuis l’accueil.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/">Retour à l’accueil</ButtonLink>
          <ButtonLink href="/diagnostic" variant="outline">Réserver un diagnostic</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
