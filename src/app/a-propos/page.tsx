import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowLink, ButtonLink, Container, CtaBand, Eyebrow, H2, Section } from '@/components/ui';
import { BYOU_URL, FOUNDER, INDEXEL_URL } from '@/content/site';

export const metadata: Metadata = {
  title: 'À propos : HubEasy, l’agence IA connectée au CRM',
  description:
    'HubEasy a été fondée par Rafik Kellou : huit ans de marketing dans des multinationales, plus de six ans d’expertise CRM et data, certifié HubSpot Implementation for Partners.',
};

export default function AProposPage() {
  return (
    <>
      <section className="pt-14 pb-14 sm:pt-[72px]">
        <Container className="flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[3_1_480px]">
            <Eyebrow>À propos</Eyebrow>
            <h1 className="mb-6 text-[38px] font-bold leading-[1.05] sm:text-[56px]">HubEasy, l’agence IA connectée au CRM.</h1>
            <p className="mb-4 max-w-[680px] text-[19px] text-muted">
              HubEasy a été fondée par Rafik Kellou. Avant de se consacrer au CRM et à la data, Rafik a passé huit ans dans
              le marketing et le marketing digital pour des multinationales : il connaît les équipes qui utilisent les
              outils, pas seulement les outils.
            </p>
            <p className="max-w-[680px] text-[19px] text-muted">
              Depuis plus de six ans, il conçoit et intègre des CRM, et il est certifié {FOUNDER.certification}.
            </p>
          </div>
          <figure className="flex-[2_1_280px]">
            <Image
              src={FOUNDER.photo}
              alt="Rafik Kellou, fondateur de HubEasy, avec le badge HubSpot Solutions Partner"
              width={400}
              height={400}
              priority
              className="w-full max-w-[360px] rounded-3xl"
            />
            <figcaption className="mt-3 text-[15px] text-muted">Rafik Kellou, fondateur</figcaption>
          </figure>
        </Container>
      </section>

      <Section tone="stone">
        <div className="max-w-[820px]">
          <H2>Notre conviction</H2>
          <p className="mb-4 text-lg">
            L’IA ne tient ses promesses que sur des processus clairs et des données justes. C’est pourquoi nous prenons en
            charge toute la boucle, du diagnostic jusqu’à la mesure des résultats.
          </p>
          <p className="text-lg">
            Et c’est pourquoi chaque client parle directement à Rafik, du premier appel à la livraison : pas de chef de
            projet relais, pas de junior.
          </p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))' }}>
          <div className="rounded-[18px] border border-line p-7">
            <h2 className="mb-3 text-2xl font-bold">Byou, notre CRM</h2>
            <p className="mb-5 text-muted">
              Nous lançons Byou, un CRM qui vous appartient, avec des assistants IA intégrés. Concevoir notre propre
              logiciel nous impose la même exigence sur vos projets.
            </p>
            <ButtonLink href={BYOU_URL} variant="outline">Découvrir Byou</ButtonLink>
          </div>
          <div className="rounded-[18px] border border-line p-7">
            <h2 className="mb-3 text-2xl font-bold">Nos partenaires</h2>
            <ul className="space-y-3 text-muted">
              <li>
                <strong className="text-ink">HubSpot</strong> : partenaire HubSpot (Solutions Partner Program), et Rafik est
                certifié {FOUNDER.certification}.
              </li>
              <li>
                <strong className="text-ink">Indexel</strong> : l’agence avec laquelle nous avons mené le projet Télécom
                Paris Executive Education.{' '}
                <a href={INDEXEL_URL} target="_blank" rel="noopener noreferrer">indexel.com</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-8"><ArrowLink href="/cas-clients">Voir nos cas clients</ArrowLink></p>
      </Section>

      <CtaBand />
    </>
  );
}
