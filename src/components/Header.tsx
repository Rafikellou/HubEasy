'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV } from '@/content/site';
import { cn } from '@/lib/utils';
import { Container } from './ui';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('font-display text-2xl font-bold text-ink', className)}>
      Hub<span className="text-orange">Easy</span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3">
      <div
        className={cn(
          'mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-full border py-2.5 pr-2.5 pl-6 transition-all duration-300',
          scrolled || open
            ? 'border-line bg-white/85 shadow-[0_8px_30px_-12px_rgb(27_25_22/0.25)] backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <Link href="/" aria-label="HubEasy, accueil" className="no-underline">
          <Logo />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 text-[15px] lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'rounded-full px-3.5 py-2 text-ink no-underline transition-colors hover:bg-stone hover:text-ink',
                isActive(item.href) && 'bg-stone font-semibold',
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/diagnostic"
            className="ml-3 rounded-full bg-ink px-[18px] py-2.5 font-semibold text-white no-underline transition-colors hover:bg-black hover:text-white"
          >
            Réserver un diagnostic
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-full border border-line px-4 py-2 text-sm font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Fermer' : 'Menu'}
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation principale" className="mx-auto mt-2 max-w-[1240px] rounded-3xl border border-line bg-white shadow-lg lg:hidden">
          <Container className="flex flex-col py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? 'page' : undefined}
                className="border-b border-line py-3 text-lg text-ink no-underline last:border-b-0"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/diagnostic"
              className="mt-3 mb-2 rounded-full bg-ink px-5 py-3 text-center font-semibold text-white no-underline hover:text-white"
            >
              Réserver un diagnostic
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
