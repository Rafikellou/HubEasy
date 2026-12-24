import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container, CtaBand, Eyebrow, JsonLd } from '@/components/ui';
import { articles, getArticle } from '@/content/articles';
import { SITE_URL } from '@/content/site';
import { formatDate } from '@/lib/utils';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { type: 'article', publishedTime: a.date, title: a.title, description: a.excerpt },
  };
}

export default async function ArticlePage({ params }: Props) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  return (
    <>
      <article className="pb-20 sm:pb-28">
        <div className="relative -mt-[76px] mb-14 overflow-hidden bg-paper pt-[124px] pb-14 sm:pt-[150px]">
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]" />
          <Container className="relative">
          <p className="mb-6 text-sm">
            <Link href="/blog" className="font-semibold">← Tous les articles</Link>
          </p>
          <Eyebrow>{a.category}</Eyebrow>
          <h1 className="mb-5 max-w-[900px] text-[36px] leading-[1.02] font-bold sm:text-[54px]">{a.title}</h1>
          <p className="text-[15px] text-muted">
            <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readTime} de lecture
          </p>
          </Container>
        </div>
        <Container>
          {/* Static content written by HubEasy, not user input. */}
          <div className="prose-hub" dangerouslySetInnerHTML={{ __html: a.content }} />
        </Container>
      </article>
      <CtaBand />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: a.title,
          description: a.excerpt,
          datePublished: a.date,
          url: `${SITE_URL}/blog/${a.slug}`,
          inLanguage: 'fr-FR',
          author: { '@id': `${SITE_URL}/#organisation` },
          publisher: { '@id': `${SITE_URL}/#organisation` },
        }}
      />
    </>
  );
}
