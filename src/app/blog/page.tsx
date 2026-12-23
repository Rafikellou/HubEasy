import Link from 'next/link';
import type { Metadata } from 'next';
import { CtaBand, PageHero, Section } from '@/components/ui';
import { articles } from '@/content/articles';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Blog : CRM, intégrations et agents IA',
  description: 'Nos articles sur HubSpot, Salesforce, les migrations de CRM, les intégrations (Odoo, Shopify, Zendesk, Dolibarr) et les agents IA.',
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="CRM, intégrations et agents IA, expliqués simplement."
        intro="Des articles tirés de nos projets : ce qui marche, ce qui coince, et comment l’éviter."
      >
        <></>
      </PageHero>
      <Section tone="stone" className="pt-12 sm:pt-16">
        <ul className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))' }}>
          {articles.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/blog/${a.slug}`}
                className="flex h-full flex-col rounded-[18px] bg-white p-7 text-ink no-underline hover:text-ink hover:shadow-md"
              >
                <p className="mb-2 text-sm font-semibold text-orange-text">{a.category}</p>
                <h2 className="mb-3 text-xl font-bold leading-snug">{a.title}</h2>
                <p className="mb-5 flex-1 text-[15px] text-muted">{a.excerpt}</p>
                <p className="text-sm text-muted">
                  <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readTime} de lecture
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
