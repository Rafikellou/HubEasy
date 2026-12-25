import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HubDiagram } from '@/components/HubDiagram';
import { Reveal } from '@/components/Reveal';
import { Container, CtaBand, Eyebrow, H2, JsonLd, Section } from '@/components/ui';
import { cn } from '@/lib/utils';
import { visibleCases } from '@/content/cases';
import { ClientLogo } from '@/components/ClientLogo';
import { SITE_URL, getClient } from '@/content/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleCases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = visibleCases.find((x) => x.slug === slug);
  if (!c) return {};
  return {
    title: `${c.client} : ${c.title.replace(/\.$/, '')}`,
    description: `${c.context} ${c.done[0]}`.slice(0, 300),
    robots: c.published ? undefined : { index: false, follow: false },
  };
}

const offerHref: Record<string, string> = {
  'Agents IA': '/agents-ia',
  'Apps et sites': '/apps-et-sites',
  'CRM et intégrations': '/crm-et-integrations',
  Accompagnement: '/methode#accompagnement',
};

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const c = visibleCases.find((x) => x.slug === slug);
  if (!c) notFound();
  const others = visibleCases.filter((x) => x.slug !== c.slug).slice(0, 3);

  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden bg-paper pt-[124px] pb-16 sm:pt-[150px] sm:pb-24">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
        <Container className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-8 text-sm">
              <Link href="/cas-clients" className="group inline-flex items-center gap-1.5 font-semibold">
                <span className="transition-transform group-hover:-translate-x-1">←</span> Tous les cas clients
              </Link>
            </p>
            {getClient(c.slug) && (
              <div className="mb-8">
                <ClientLogo client={getClient(c.slug)!} scale={1.4} />
              </div>
            )}
            <Eyebrow>
              {c.sector}
              {c.partner ? ` · avec l’agence ${c.partner.name}` : ''}
            </Eyebrow>
            <h1 className="mb-5 text-[42px] leading-[0.98] font-bold sm:text-[68px]">{c.client}</h1>
            <p className="mb-6 max-w-[620px] font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-muted sm:text-[26px]">
              {c.title}
            </p>
            <p className="max-w-[620px] text-[18px] text-muted">{c.context}</p>
            {c.period && <p className="mt-6 inline-flex rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] text-muted">{c.period}</p>}
          </div>
          <div className="flex justify-center">
            <HubDiagram
              center={c.hub.center}
              centerSub={c.hub.centerSub}
              nodes={c.hub.nodes}
              label={`Le hub de ${c.client} : ${c.hub.center} au centre, relié à ${c.hub.nodes.map((n) => n.label).join(', ')}`}
            />
          </div>
        </Container>
      </section>

      {c.facts.length > 0 && (
        <section className="border-y border-line bg-white">
          <Container>
            <dl className="grid grid-cols-1 sm:grid-cols-[repeat(var(--cols),minmax(0,1fr))]" style={{ ['--cols' as string]: c.facts.length }}>
              {c.facts.map((f) => (
                <div key={f.label} className="border-b border-line py-9 last:border-b-0 sm:border-r sm:border-b-0 sm:px-8 sm:first:pl-0 sm:last:border-r-0">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span
                      className={cn(
                        'block font-display leading-none font-bold tracking-[-0.04em]',
                        f.value.length > 7 ? 'text-[34px] sm:text-[40px]' : 'text-[44px] sm:text-[56px]',
                      )}
                    >
                      {f.value}
                    </span>
                    <span className="mt-3 block text-muted">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      )}

      <Section>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <Eyebrow>Ce que nous avons fait</Eyebrow>
            <H2>Le projet</H2>
          </Reveal>
          <ol className="space-y-4">
            {c.done.map((d, i) => (
              <Reveal as="li" key={d} delay={i * 60}>
                <div className="flex gap-5 rounded-[22px] border border-line bg-white p-6">
                  <span className="font-display text-[15px] font-bold text-orange-text tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span>{d}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {(c.result || c.quote) && (
          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
            <Reveal>
              <Eyebrow>Et après</Eyebrow>
              <H2>{c.result ? 'Le résultat' : 'Leur avis'}</H2>
            </Reveal>
            <Reveal>
              {c.result && (
                <p className="rounded-[22px] bg-ink p-7 text-[18px] text-white sm:p-8">
                  <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-orange" />
                  {c.result}
                </p>
              )}
              {c.quote && (
                <blockquote className="mt-6 border-l-4 border-orange pl-6">
                  <p className="mb-3 font-display text-2xl leading-snug">« {c.quote.text} »</p>
                  <footer className="text-muted">{c.quote.author}</footer>
                </blockquote>
              )}
            </Reveal>
          </div>
        )}

        <p className="mt-14 text-[15px] text-muted">
          Offre concernée : <Link href={offerHref[c.offer]} className="font-semibold">{c.offer}</Link>
          {c.partner && (
            <>
              {' '}· Projet mené avec l’agence{' '}
              <a href={c.partner.url} target="_blank" rel="noopener noreferrer" className="font-semibold">
                {c.partner.name}
              </a>
            </>
          )}
        </p>
      </Section>

      {others.length > 0 && (
        <Section tone="stone">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Cas clients</Eyebrow>
              <H2 className="mb-0">Autres projets</H2>
            </div>
            <Link href="/cas-clients" className="font-semibold">Tous les cas →</Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {others.map((o, i) => {
              const client = getClient(o.slug);
              return (
                <Reveal key={o.slug} delay={i * 70}>
                  <Link
                    href={`/cas-clients/${o.slug}`}
                    className="group flex h-full flex-col rounded-[22px] border border-line bg-white p-6 text-ink no-underline transition-all duration-300 hover:-translate-y-1 hover:text-ink hover:shadow-[0_20px_40px_-24px_rgb(27_25_22/0.35)]"
                  >
                    <div className="mb-6 flex h-10 items-center">
                      {client ? <ClientLogo client={client} scale={0.9} /> : <p className="font-display text-lg font-bold">{o.client}</p>}
                    </div>
                    <p className="mb-4 text-[15px] text-muted">{o.title}</p>
                    <span className="mt-auto text-[14px] font-semibold text-orange-text">
                      Lire le cas <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Section>
      )}

      <CtaBand />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${c.client} : ${c.title}`,
          url: `${SITE_URL}/cas-clients/${c.slug}`,
          about: { '@type': 'Organization', name: c.client },
          author: { '@id': `${SITE_URL}/#organisation` },
          publisher: { '@id': `${SITE_URL}/#organisation` },
          inLanguage: 'fr-FR',
        }}
      />
    </>
  );
}
