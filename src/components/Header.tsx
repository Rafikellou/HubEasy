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

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <Container className="flex items-center justify-between gap-4 py-4">
        <Link href="/" aria-label="HubEasy, accueil" className="no-underline">
          <Logo />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-6 text-[15px] lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={cn(
                'text-ink no-underline hover:text-orange-text',
                isActive(item.href) && 'font-semibold text-orange-text',
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/diagnostic"
            className="rounded-full bg-ink px-[18px] py-2.5 font-semibold text-white no-underline hover:bg-black hover:text-white"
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
      </Container>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation principale" className="border-t border-line bg-white lg:hidden">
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
