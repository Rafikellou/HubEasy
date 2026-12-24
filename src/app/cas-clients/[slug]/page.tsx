import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HubDiagram } from '@/components/HubDiagram';
import { Container, CtaBand, Eyebrow, H2, JsonLd, Section } from '@/components/ui';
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
      <section className="pt-14 pb-12 sm:pt-[72px] sm:pb-14">
        <Container className="flex flex-wrap items-center gap-12">
          <div className="min-w-0 flex-[1_1_480px]">
            <p className="mb-4 text-sm">
              <Link href="/cas-clients" className="font-semibold">← Tous les cas clients</Link>
            </p>
            {getClient(c.slug) && (
              <div className="mb-6">
                <ClientLogo client={getClient(c.slug)!} scale={1.25} />
              </div>
            )}
            <Eyebrow>
              {c.sector}
              {c.partner ? ` · avec l’agence ${c.partner.name}` : ''}
              {c.period ? ` · ${c.period}` : ''}
            </Eyebrow>
            <h1 className="mb-5 text-[36px] font-bold leading-[1.08] sm:text-[52px]">
              {c.client}{"\u00a0"}: {c.title.charAt(0).toLowerCase() + c.title.slice(1)}
            </h1>
            <p className="max-w-[620px] text-[19px] text-muted">{c.context}</p>
          </div>
          <div className="flex min-w-0 flex-[1_1_380px] justify-center">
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
        <Section tone="stone" className="py-10 sm:py-12">
          <dl className="grid gap-3.5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))' }}>
            {c.facts.map((f) => (
              <div key={f.label} className="rounded-2xl bg-white p-5">
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-display text-[34px] font-bold leading-none text-orange-text">{f.value}</span>
                  <span className="mt-1.5 block text-[15px]">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      <Section>
        <div className="max-w-[820px]">
          <H2 className="mb-6">Ce que nous avons fait</H2>
          <ul className="mb-12 space-y-4">
            {c.done.map((d) => (
              <li key={d} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-2 w-2 flex-none rounded-full bg-orange" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          {c.result && (
            <>
              <H2 className="mb-4">Le résultat</H2>
              <p className="mb-12">{c.result}</p>
            </>
          )}
          {c.quote && (
            <blockquote className="mb-12 border-l-4 border-orange pl-6">
              <p className="mb-3 font-display text-2xl leading-snug">« {c.quote.text} »</p>
              <footer className="text-muted">{c.quote.author}</footer>
            </blockquote>
          )}
          <p className="text-[15px] text-muted">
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
        </div>
      </Section>

      {others.length > 0 && (
        <Section tone="stone">
          <H2 className="mb-8 text-2xl sm:text-3xl">D’autres cas clients</H2>
          <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))' }}>
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/cas-clients/${o.slug}`}
                className="rounded-2xl bg-white p-5 text-ink no-underline hover:text-ink hover:shadow-md"
              >
                <p className="font-display text-lg font-bold">{o.client}</p>
                <p className="mt-1 text-[15px] text-muted">{o.title}</p>
              </Link>
            ))}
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
