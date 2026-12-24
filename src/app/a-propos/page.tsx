import Image from 'next/image';
import type { Metadata } from 'next';
import { Reveal } from '@/components/Reveal';
import { ArrowLink, ButtonLink, CtaBand, Eyebrow, H2, PageHero, Section } from '@/components/ui';
import { BYOU_URL, FOUNDER, INDEXEL_URL } from '@/content/site';

export const metadata: Metadata = {
  title: 'À propos : HubEasy, l’agence IA connectée au CRM',
  description:
    'HubEasy a été fondée par Rafik Kellou : huit ans de marketing dans des multinationales, plus de six ans d’expertise CRM et data, certifié HubSpot Implementation for Partners.',
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title={<>Derrière <span className="hl">HubEasy</span>.</>}
        intro={
          <>
            <p className="mb-4">
              HubEasy a été fondée par Rafik Kellou. Avant de se consacrer au CRM et à la data, Rafik a passé huit ans dans le
              marketing et le marketing digital pour des multinationales : il connaît les équipes qui utilisent les outils, pas
              seulement les outils.
            </p>
            <p>Depuis plus de six ans, il conçoit et intègre des CRM, et il est certifié {FOUNDER.certification}.</p>
          </>
        }
        aside={
          <figure className="relative w-fit">
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-orange" />
            <Image
              src={FOUNDER.photo}
              alt="Rafik Kellou, fondateur de HubEasy, avec le badge HubSpot Solutions Partner"
              width={400}
              height={400}
              priority
              className="relative w-full max-w-[380px] rounded-[36px]"
            />
            <figcaption className="absolute -bottom-6 left-6 rounded-2xl border border-line bg-white px-4 py-2.5 shadow-lg">
              <span className="block font-display text-[15px] font-bold">Rafik Kellou</span>
              <span className="block text-[12.5px] text-muted">Fondateur</span>
            </figcaption>
          </figure>
        }
      >
        <></>
      </PageHero>

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Eyebrow>Ce qui nous guide</Eyebrow>
            <H2>Notre conviction</H2>
          </Reveal>
          <Reveal>
            <p className="mb-6 font-display text-[26px] leading-[1.2] font-semibold tracking-[-0.02em] sm:text-[32px]">
              L’IA ne tient ses promesses que sur des processus clairs et des <span className="hl hl-anim">données justes</span>.
            </p>
            <p className="mb-4 text-[18px] text-muted">
              C’est pourquoi nous prenons en charge toute la boucle, du diagnostic jusqu’à la mesure des résultats.
            </p>
            <p className="text-[18px] text-muted">
              Et c’est pourquoi chaque client parle directement à Rafik, du premier appel à la livraison : pas de chef de projet
              relais, pas de junior.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="stone">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Reveal>
            <div className="grain flex h-full flex-col overflow-hidden rounded-[28px] bg-ink p-8 text-white sm:p-10">
              <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-agent/35 blur-3xl" />
              <p className="relative mb-5 text-[12.5px] font-semibold tracking-[0.12em] text-line-strong uppercase">Notre logiciel</p>
              <h2 className="relative mb-4 text-[32px] leading-[1.05] font-bold">Byou, notre CRM</h2>
              <p className="relative mb-8 text-line-strong">
                Nous lançons Byou, un CRM qui vous appartient, avec des assistants IA intégrés. Concevoir notre propre logiciel
                nous impose la même exigence sur vos projets.
              </p>
              <ButtonLink
                href={BYOU_URL}
                variant="outline"
                className="relative mt-auto w-fit border-white/25 bg-white/5 text-white hover:border-white hover:bg-white hover:text-ink"
              >
                Découvrir Byou
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-[28px] border border-line bg-white p-8 sm:p-10">
              <p className="mb-5 text-[12.5px] font-semibold tracking-[0.12em] text-muted uppercase">Avec qui nous travaillons</p>
              <h2 className="mb-6 text-[32px] leading-[1.05] font-bold">Nos partenaires</h2>
              <ul className="space-y-5 text-muted">
                <li className="border-t border-line pt-5">
                  <strong className="mb-1 block font-display text-lg text-ink">HubSpot</strong>
                  Partenaire HubSpot (Solutions Partner Program), et Rafik est certifié {FOUNDER.certification}.
                </li>
                <li className="border-t border-line pt-5">
                  <strong className="mb-1 block font-display text-lg text-ink">Indexel</strong>
                  L’agence avec laquelle nous avons mené le projet Télécom Paris Executive Education.{' '}
                  <a href={INDEXEL_URL} target="_blank" rel="noopener noreferrer">indexel.com</a>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
        <p className="mt-10"><ArrowLink href="/cas-clients">Voir nos cas clients</ArrowLink></p>
      </Section>

      <CtaBand />
    </>
  );
}
