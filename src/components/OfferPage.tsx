import type { ReactNode } from 'react';
import { SITE_URL } from '@/content/site';
import type { Case } from '@/content/cases';
import { HubDiagram, type HubNode } from './HubDiagram';
import { ArrowLink, CtaBand, Eyebrow, Faq, H2, JsonLd, PageHero, Section, Steps, type FaqItem } from './ui';

function lastTone(example: boolean, steps: boolean): 'white' | 'stone' {
  if (steps) return example ? 'stone' : 'white';
  return example ? 'white' : 'stone';
}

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
  example,
  stepsTitle,
  steps,
  faq,
}: {
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  serviceName: string;
  itemsTitle: string;
  items: { title: string; text: ReactNode; caseSlug?: string }[];
  hub?: { center?: string; nodes: HubNode[]; label: string };
  example?: { case: Case; text: string };
  stepsTitle?: string;
  steps?: { title: string; text: ReactNode }[];
  faq: FaqItem[];
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />

      <Section tone="stone">
        <div className="flex flex-wrap items-start gap-12">
          <div className="min-w-0 flex-[3_1_520px]">
            <H2 className="mb-8">{itemsTitle}</H2>
            <ul className="grid gap-3">
              {items.map((item) => (
                <li key={item.title} className="rounded-2xl bg-white p-[22px]">
                  <h3 className="mb-1.5 text-[19px] font-bold">{item.title}</h3>
                  <div className="text-[15px] text-muted">{item.text}</div>
                  {item.caseSlug && (
                    <p className="mt-2 text-[15px]">
                      <ArrowLink href={`/cas-clients/${item.caseSlug}`}>Voir le cas</ArrowLink>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
          {hub && (
            <div className="flex min-w-0 flex-[2_1_340px] justify-center lg:sticky lg:top-28">
              <HubDiagram center={hub.center} nodes={hub.nodes} label={hub.label} />
            </div>
          )}
        </div>
      </Section>

      {example && (
        <Section>
          <div className="max-w-[820px]">
            <Eyebrow>
              Cas client{example.case.partner ? ` · avec l’agence ${example.case.partner.name}` : ''}
            </Eyebrow>
            <H2>L’exemple de {example.case.client}</H2>
            <p className="mb-6 text-muted">{example.text}</p>
            <ArrowLink href={`/cas-clients/${example.case.slug}`}>Lire le cas complet</ArrowLink>
          </div>
        </Section>
      )}

      {steps && (
        <Section tone={example ? 'stone' : 'white'}>
          <H2 className="mb-9">{stepsTitle}</H2>
          <Steps items={steps} />
        </Section>
      )}

      {/* Sections alternate white and stone: the FAQ takes the opposite of the one before it. */}
      <Faq items={faq} tone={lastTone(!!example, !!steps) === 'stone' ? 'white' : 'stone'} />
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
