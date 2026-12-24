import Link from 'next/link';
import type { ReactNode } from 'react';
import { SITE_URL, getClient } from '@/content/site';
import type { Case } from '@/content/cases';
import { ClientLogo } from './ClientLogo';
import { HubDiagram, type HubNode } from './HubDiagram';
import { Chip, Photo, type PhotoKey } from './Photo';
import { Reveal } from './Reveal';
import { ArrowLink, Container, CtaBand, Eyebrow, Faq, H2, JsonLd, PageHero, Section, Steps, type FaqItem } from './ui';

/**
 * Every offer page follows the same plan (validated Dec 2026): what it is, real examples from
 * our projects, how we do it, then a short FAQ that answers what a prospect (or an AI) asks.
 */
export function OfferPage({
  path,
  eyebrow,
  title,
  intro,
  serviceName,
  itemsTitle,
  items,
  hub,
  photo,
  example,
  stepsTitle,
  steps,
  faq,
}: {
  path: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  serviceName: string;
  itemsTitle: string;
  items: { title: string; text: ReactNode; caseSlug?: string }[];
  hub?: { center?: string; nodes: HubNode[]; label: string };
  /** A photo of people at work, shown wide under the hero, with a small interface chip. */
  photo?: { key: PhotoKey; chip: { label: string; text: string; tone?: 'agent' | 'ok' | 'orange' } };
  example?: { case: Case; text: string };
  stepsTitle?: string;
  steps?: { title: string; text: ReactNode }[];
  faq: FaqItem[];
}) {
  const exampleClient = example && getClient(example.case.slug);
  // Backgrounds alternate white / paper after the items section (white).
  const stepsTone = example ? 'white' : 'stone';
  const lastTone = steps ? stepsTone : example ? 'stone' : 'white';

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        intro={intro}
        aside={hub && <HubDiagram center={hub.center} nodes={hub.nodes} label={hub.label} />}
      />

      <Section>
        {photo && (
          <Reveal className="mb-20 sm:mb-24">
            <Photo photo={photo.key} className="h-[clamp(260px,38vw,480px)]" chip={<Chip {...photo.chip} />} />
          </Reveal>
        )}
        <Reveal>
          <Eyebrow>Concrètement</Eyebrow>
          <H2 className="mb-12">{itemsTitle}</H2>
        </Reveal>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 2) * 80}
              className={items.length % 2 === 1 && i === items.length - 1 ? 'md:col-span-2' : undefined}
            >
              <div className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_rgb(27_25_22/0.3)] sm:p-8">
                <p className="mb-6 font-display text-[15px] font-bold text-orange-text tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mb-2 text-[24px] leading-[1.1] font-bold">{item.title}</h3>
                <div className="text-muted">{item.text}</div>
                {item.caseSlug && (
                  <p className="mt-auto pt-5 text-[15px]">
                    <ArrowLink href={`/cas-clients/${item.caseSlug}`}>Voir le cas</ArrowLink>
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {example && (
        <section className="bg-paper py-20 sm:py-28">
          <Container>
            <Reveal>
              <Link
                href={`/cas-clients/${example.case.slug}`}
                className="group grain grid grid-cols-1 gap-10 overflow-hidden rounded-[32px] bg-ink p-8 text-white no-underline hover:text-white sm:p-12 lg:grid-cols-[1.4fr_1fr]"
              >
                <div aria-hidden className="pointer-events-none absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-orange/25 blur-3xl" />
                <div className="relative">
                  <p className="mb-5 flex items-center gap-3 text-[12.5px] font-semibold tracking-[0.12em] text-line-strong uppercase">
                    <span aria-hidden className="h-px w-6 bg-orange" />
                    Cas client{example.case.partner ? ` · avec ${example.case.partner.name}` : ''}
                  </p>
                  {exampleClient && (
                    <div
                      className={
                        exampleClient.mono
                          ? 'mb-6 [&_img]:brightness-0 [&_img]:invert [&_img]:opacity-90'
                          : 'mb-6 w-fit rounded-xl bg-white p-2 [&_img]:opacity-100 [&_img]:grayscale-0'
                      }
                    >
                      <ClientLogo client={exampleClient} scale={1.2} />
                    </div>
                  )}
                  <h2 className="mb-5 text-[32px] leading-[1.02] font-bold sm:text-[44px]">{example.case.client}</h2>
                  <p className="mb-8 max-w-[620px] text-line-strong">{example.text}</p>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-orange-soft">
                    Lire le cas complet <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
                <dl className="relative grid content-center gap-3">
                  {example.case.facts.map((f) => (
                    <div key={f.label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                      <dt className="sr-only">{f.label}</dt>
                      <dd>
                        <span className="block font-display text-[34px] leading-none font-bold tracking-[-0.03em]">{f.value}</span>
                        <span className="mt-2 block text-[14px] text-line-strong">{f.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </Link>
            </Reveal>
          </Container>
        </section>
      )}

      {steps && (
        <Section tone={stepsTone}>
          <Reveal>
            <Eyebrow>Méthode</Eyebrow>
            <H2 className="mb-12">{stepsTitle}</H2>
          </Reveal>
          <Reveal>
            <Steps items={steps} />
          </Reveal>
        </Section>
      )}

      <Faq items={faq} tone={lastTone === 'stone' ? 'white' : 'stone'} />
      <CtaBand />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: serviceName,
          description: intro,
          url: `${SITE_URL}${path}`,
          areaServed: 'FR',
          provider: { '@id': `${SITE_URL}/#organisation` },
        }}
      />
    </>
  );
}
