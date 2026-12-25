import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { AskLuke } from './AskLuke';

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-5 sm:px-8', className)}>{children}</div>;
}

type ButtonVariant = 'orange' | 'dark' | 'outline';

const buttonStyles: Record<ButtonVariant, string> = {
  // Orange fill carries dark text: white on #FF5B14 does not reach a readable contrast.
  orange: 'bg-orange text-ink shadow-[inset_0_-2px_0_rgb(0_0_0/0.12)] hover:bg-orange-soft hover:text-ink',
  dark: 'bg-ink text-white shadow-[inset_0_-2px_0_rgb(255_255_255/0.08),0_8px_20px_-8px_rgb(27_25_22/0.5)] hover:bg-black hover:text-white',
  outline: 'border border-line-strong bg-white text-ink hover:border-ink hover:text-ink',
};

export function ButtonLink({
  href,
  variant = 'orange',
  className,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}) {
  const external = /^https?:\/\//.test(href);
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold no-underline transition-all duration-200 hover:-translate-y-px active:translate-y-0',
    buttonStyles[variant],
    className,
  );
  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('mb-5 flex items-center gap-3 text-[12.5px] font-semibold tracking-[0.12em] text-muted uppercase', className)}>
      <span aria-hidden className="h-px w-6 bg-orange" />
      {children}
    </p>
  );
}

export function Section({
  tone = 'white',
  className,
  id,
  children,
}: {
  tone?: 'white' | 'stone';
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cn('py-20 sm:py-28', tone === 'stone' && 'bg-paper', className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn('mb-5 text-[34px] font-bold leading-[1.02] sm:text-[52px]', className)}>{children}</h2>;
}

export function Lede({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('max-w-[720px] text-muted', className)}>{children}</p>;
}

/** Hero for inner pages: eyebrow, title, intro and the two standard actions. */
export function PageHero({
  eyebrow,
  title,
  intro,
  aside,
  children,
}: {
  eyebrow: string;
  /** Short and sharp: two to five words. Wrap the key word in <span className="hl">. */
  title: ReactNode;
  intro: ReactNode;
  /** Optional illustration on the right (large screens) or below (small screens). */
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative -mt-[76px] overflow-hidden bg-paper pt-[124px] pb-16 sm:pt-[150px] sm:pb-24">
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
      <div aria-hidden className="pointer-events-none absolute -top-20 right-[-10%] h-[420px] w-[620px] rounded-full bg-orange/12 blur-[110px]" />
      <Container className={cn('relative', aside && 'grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_1fr]')}>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mb-6 max-w-[900px] text-[46px] leading-[0.98] font-bold sm:text-[76px]">{title}</h1>
          <div className="mb-8 max-w-[620px] text-[18px] text-muted sm:text-[19px]">{intro}</div>
          {children ?? (
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/diagnostic" variant="dark">
                Réserver un diagnostic
              </ButtonLink>
              <ButtonLink href="/cas-clients" variant="outline">
                Voir les cas clients
              </ButtonLink>
            </div>
          )}
        </div>
        {aside && <div className="flex justify-center">{aside}</div>}
      </Container>
    </section>
  );
}

/** Numbered or titled items on white cards, for paper sections. */
export function CardGrid({
  items,
  min = 240,
}: {
  items: { title: string; text: ReactNode; highlight?: boolean; index?: string }[];
  min?: number;
}) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))` }}>
      {items.map((item, i) => (
        <div
          key={item.title}
          className={cn(
            'group rounded-[24px] border p-7 transition-all duration-300 hover:-translate-y-1',
            item.highlight
              ? 'border-agent bg-agent text-white'
              : 'border-line bg-white hover:shadow-[0_20px_50px_-25px_rgb(27_25_22/0.3)]',
          )}
        >
          <p
            className={cn(
              'mb-6 font-display text-[15px] font-bold tabular-nums',
              item.highlight ? 'text-white/70' : 'text-orange-text',
            )}
          >
            {item.index ?? String(i + 1).padStart(2, '0')}
          </p>
          <h3 className="mb-2 text-[22px] leading-[1.1] font-bold">{item.title}</h3>
          <div className={cn('text-[15px]', !item.highlight && 'text-muted')}>{item.text}</div>
        </div>
      ))}
    </div>
  );
}

/** Numbered steps on a shared timeline, as in the "Comment nous travaillons" section. */
export function Steps({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-10" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))' }}>
      {items.map((step, i) => (
        <li key={step.title} className="group relative border-t border-line-strong pt-6">
          <span aria-hidden className="absolute -top-px left-0 h-[2px] w-10 bg-orange transition-all duration-500 group-hover:w-full" />
          <p className="mb-3 font-display text-[44px] leading-none font-bold tracking-[-0.04em] text-line-strong tabular-nums">
            {String(i + 1).padStart(2, '0')}
          </p>
          <p className="mb-2 font-display text-xl font-bold">{step.title}</p>
          <div className="text-[15px] text-muted">{step.text}</div>
        </li>
      ))}
    </ol>
  );
}

export type FaqItem = { q: string; a: string };

/** Visible FAQ plus its FAQPage structured data, so the two never drift apart. */
export function Faq({ items, title = 'Vos questions', tone = 'stone' }: { items: FaqItem[]; title?: string; tone?: 'white' | 'stone' }) {
  return (
    <Section tone={tone}>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.8fr]">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="text-[34px] leading-[1.02] font-bold sm:text-[52px]">{title}</h2>
        </div>
        <div className="divide-y divide-line-strong border-y border-line-strong">
          {items.map((item, i) => (
            <details key={item.q} className="group py-1" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[19px] font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="grid h-8 w-8 flex-none place-items-center rounded-full border border-line-strong text-lg transition-transform duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[680px] pb-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }}
      />
    </Section>
  );
}

/** The single orange band of a page. */
export function CtaBand({
  title = 'Parlons de votre projet.',
  text = 'Un premier échange de 30 minutes pour comprendre votre besoin et vous dire par où commencer.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="grain overflow-hidden bg-orange">
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-[#ffb08a] opacity-60 blur-3xl" />
      <Container className="relative flex flex-wrap items-center justify-between gap-8 py-20 sm:py-24">
        <div className="min-w-0 flex-[1_1_480px]">
          <div className="mb-6 flex items-center gap-3">
            <Image
              src="/images/equipe/rafik-kellou.jpg"
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover ring-4 ring-white/60"
            />
            <p className="text-[15px] leading-tight">
              <span className="block font-semibold">Rafik Kellou, fondateur</span>
              <span className="block opacity-80">vous répond directement</span>
            </p>
          </div>
          <h2 className="mb-3 text-[38px] font-bold leading-[1] sm:text-[60px]">{title}</h2>
          <p className="max-w-[620px] text-lg">{text}</p>
          <p className="mt-3 text-lg">
            Une question avant ? <AskLuke>Demandez à Luke, notre agent IA</AskLuke>
          </p>
        </div>
        <ButtonLink href="/diagnostic" variant="dark" className="px-7 py-4">
          Réserver un diagnostic
        </ButtonLink>
      </Container>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  // "<" is escaped so a value can never close the script tag.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 font-semibold">
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
    </Link>
  );
}
