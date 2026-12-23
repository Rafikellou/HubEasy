import Link from 'next/link';
import type { Metadata } from 'next';
import { CtaBand, PageHero, Section } from '@/components/ui';
import { visibleCases } from '@/content/cases';

export const metadata: Metadata = {
  title: 'Cas clients',
  description:
    'Télécom Paris, Egerie, Qlower, Alma, AMF, Septeo : ce que nous avons construit pour chacun, avec les faits et les chiffres réels.',
};

export default function CasClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Cas clients"
        title="Ce que nous avons construit, client par client."
        intro="Pour chaque projet : le contexte, ce que nous avons fait et le résultat. Uniquement des faits et des chiffres réels, publiés avec l’accord de nos clients."
      >
        <></>
      </PageHero>
      <Section tone="stone" className="pt-12 sm:pt-16">
        <ul className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))' }}>
          {visibleCases.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/cas-clients/${c.slug}`}
                className="flex h-full flex-col rounded-[18px] bg-white p-7 text-ink no-underline hover:text-ink hover:shadow-md"
              >
                <p className="mb-2 text-sm font-semibold text-orange-text">
                  {c.offer}
                  {c.partner ? ` · avec ${c.partner.name}` : ''}
                </p>
                <h2 className="mb-1 text-2xl font-bold">{c.client}</h2>
                <p className="mb-3 text-[15px] text-muted">{c.sector}</p>
                <p className="mb-5 flex-1">{c.title}</p>
                <span className="font-semibold text-orange-text">Lire le cas →</span>
                {!c.published && (
                  <span className="mt-3 text-xs text-muted">Visible en préproduction seulement, en attente d’accord.</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
