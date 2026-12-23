import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-5 sm:px-8', className)}>{children}</div>;
}

type ButtonVariant = 'orange' | 'dark' | 'outline';

const buttonStyles: Record<ButtonVariant, string> = {
  // Orange fill carries dark text: white on #FF5B14 does not reach a readable contrast.
  orange: 'bg-orange text-ink hover:bg-orange-soft hover:text-ink',
  dark: 'bg-ink text-white hover:bg-black hover:text-white',
  outline: 'border-[1.5px] border-ink text-ink hover:bg-ink hover:text-white',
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
    'inline-flex items-center justify-center rounded-full px-6 py-3.5 text-base font-semibold no-underline transition-colors',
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
  return <p className={cn('mb-4 text-sm font-semibold text-orange-text', className)}>{children}</p>;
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
    <section id={id} className={cn('py-16 sm:py-[88px]', tone === 'stone' && 'bg-stone', className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn('mb-4 text-3xl font-bold leading-[1.1] sm:text-[42px]', className)}>{children}</h2>;
}

export function Lede({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('max-w-[720px] text-muted', className)}>{children}</p>;
}

/** Hero for inner pages: eyebrow, title, intro and the two standard actions. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="pt-14 pb-12 sm:pt-[72px] sm:pb-14">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mb-5 max-w-[900px] text-[38px] font-bold leading-[1.05] sm:text-[56px]">{title}</h1>
        <div className="mb-7 max-w-[680px] text-[19px] text-muted">{intro}</div>
        {children ?? (
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/diagnostic">Réserver un diagnostic</ButtonLink>
            <ButtonLink href="/cas-clients" variant="outline">
              Voir les cas clients
            </ButtonLink>
          </div>
        )}
      </Container>
    </section>
  );
}

/** Numbered or titled items on white cards, for stone sections. */
export function CardGrid({
  items,
  min = 240,
}: {
  items: { title: string; text: ReactNode; highlight?: boolean; index?: string }[];
  min?: number;
}) {
  return (
    <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${min}px, 100%), 1fr))` }}>
      {items.map((item) => (
        <div
          key={item.title}
          className={cn('rounded-2xl p-[22px]', item.highlight ? 'bg-agent text-white' : 'bg-white')}
        >
          <h3 className="mb-1.5 text-[19px] font-bold">
            {item.index && <span className={cn('mr-1', !item.highlight && 'text-orange-text')}>{item.index}</span>}
            {item.title}
          </h3>
          <div className={cn('text-[15px]', !item.highlight && 'text-muted')}>{item.text}</div>
        </div>
      ))}
    </div>
  );
}

/** Steps inside one bordered block, as in the "Comment nous travaillons" section. */
export function Steps({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol
      className="grid overflow-hidden rounded-[18px] border border-line"
      style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))' }}
    >
      {items.map((step, i) => (
        <li key={step.title} className="border-b border-line p-6 last:border-b-0 sm:border-r sm:last:border-r-0">
          <p className="mb-2 font-display text-xl font-bold">
            <span className="mr-1.5 text-orange-text">{i + 1}</span>
            {step.title}
          </p>
          <div className="text-[15px] text-muted">{step.text}</div>
        </li>
      ))}
    </ol>
  );
}

export type FaqItem = { q: string; a: string };

/** Visible FAQ plus its FAQPage structured data, so the two never drift apart. */
export function Faq({ items, title = 'Questions fréquentes', tone = 'stone' }: { items: FaqItem[]; title?: string; tone?: 'white' | 'stone' }) {
  return (
    <Section tone={tone}>
      <div className="flex flex-wrap items-start gap-10">
        <h2 className="flex-[1_1_280px] text-3xl font-bold leading-[1.12] sm:text-4xl">{title}</h2>
        <dl className="min-w-0 flex-[2_1_520px]">
          {items.map((item) => (
            <div key={item.q} className="border-t border-line-strong py-[18px] last:border-b">
              <dt className="mb-1.5 font-semibold">{item.q}</dt>
              <dd className="text-[15px] text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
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
  text = 'Un premier échange de 30 minutes pour comprendre votre besoin et vous dire par où commencer. Vous pouvez aussi poser vos questions à Luke, notre agent IA, en bas à droite de l’écran.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-orange">
      <Container className="flex flex-wrap items-center justify-between gap-6 py-16">
        <div className="min-w-0 flex-[1_1_480px]">
          <h2 className="mb-2.5 text-3xl font-bold leading-[1.1] sm:text-[42px]">{title}</h2>
          <p className="max-w-[620px] text-lg">{text}</p>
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
    <Link href={href} className="font-semibold">
      {children} →
    </Link>
  );
}
