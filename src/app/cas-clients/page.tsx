import Link from 'next/link';
import type { Metadata } from 'next';
import { ClientLogo } from '@/components/ClientLogo';
import { Reveal } from '@/components/Reveal';
import { CtaBand, PageHero, Section } from '@/components/ui';
import { visibleCases } from '@/content/cases';
import { getClient } from '@/content/site';

export const metadata: Metadata = {
  title: 'Cas clients',
  description:
    'Télécom Paris, Egerie, Qlower, Alma, AMF, Septeo, La Tribune, ICN, Ouidou : ce que nous avons construit pour chacun, avec les faits et les chiffres réels.',
};

export default function CasClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Cas clients"
        title={<>Des faits, <span className="hl">pas des promesses</span>.</>}
        intro="Pour chaque projet : le contexte, ce que nous avons fait et le résultat. Uniquement des faits et des chiffres réels, publiés avec l’accord de nos clients."
      >
        <></>
      </PageHero>
      <Section className="pt-14 sm:pt-20">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCases.map((c, i) => {
            const client = getClient(c.slug);
            return (
              <Reveal as="li" key={c.slug} delay={(i % 3) * 80}>
                <Link
                  href={`/cas-clients/${c.slug}`}
                  className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-7 text-ink no-underline transition-all duration-300 hover:-translate-y-1 hover:text-ink hover:shadow-[0_24px_50px_-26px_rgb(27_25_22/0.35)]"
                >
                  <div className="mb-8 flex h-14 items-center justify-between gap-4">
                    {client ? <ClientLogo client={client} /> : <span className="font-display text-xl font-bold">{c.client}</span>}
                    <span className="rounded-full border border-line px-3 py-1 text-[12px] font-semibold whitespace-nowrap text-muted">
                      {c.offer}
                    </span>
                  </div>
                  <h2 className="mb-1 text-[22px] leading-[1.15] font-bold">{c.client}</h2>
                  <p className="mb-4 text-[14px] text-muted">
                    {c.sector}
                    {c.partner ? ` · avec ${c.partner.name}` : ''}
                  </p>
                  <p className="mb-6 flex-1">{c.title}</p>
                  <span className="font-semibold text-orange-text">
                    Lire le cas <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </span>
                  {!c.published && (
                    <span className="mt-3 text-xs text-muted">Visible en préproduction seulement, en attente d’accord.</span>
                  )}
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
