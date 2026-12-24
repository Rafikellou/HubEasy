import Link from 'next/link';
import type { Metadata } from 'next';
import { Reveal } from '@/components/Reveal';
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
        title={<>Retours de <span className="hl">terrain</span>.</>}
        intro="Des articles tirés de nos projets : ce qui marche, ce qui coince, et comment l’éviter."
      >
        <></>
      </PageHero>
      <Section className="pt-14 sm:pt-20">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={(i % 3) * 70}>
              <Link
                href={`/blog/${a.slug}`}
                className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-7 text-ink no-underline transition-all duration-300 hover:-translate-y-1 hover:text-ink hover:shadow-[0_24px_50px_-26px_rgb(27_25_22/0.35)]"
              >
                <span className="mb-5 w-fit rounded-full border border-line px-3 py-1 text-[12px] font-semibold text-muted">{a.category}</span>
                <h2 className="mb-3 text-[21px] leading-[1.2] font-bold transition-colors group-hover:text-orange-text">{a.title}</h2>
                <p className="mb-5 flex-1 text-[15px] text-muted">{a.excerpt}</p>
                <p className="text-sm text-muted">
                  <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readTime} de lecture
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
