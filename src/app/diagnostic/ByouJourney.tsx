'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Byou booking journey (questions, then a slot or a callback), embedded with Byou's own script.
 * The script builds the iframe in the [data-byou-journey] box and sizes it from the journey's messages.
 * It is added on mount rather than with next/script, so it runs again after a client-side navigation
 * back to this page (next/script would load it only once per visit).
 * If the journey never reports a height (blocked iframe, network), a direct booking link is shown.
 */
const SLUG = 'diagnostic';
const ORIGIN = 'https://app.byoucrm.com';
const SCRIPT_SRC = `${ORIGIN}/api/public/journeys/${SLUG}/embed.js`;

export function ByouJourney({ fallbackUrl }: { fallbackUrl: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const box = document.createElement('div');
    box.setAttribute('data-byou-journey', SLUG);
    box.setAttribute('data-accent', 'ff5b14');
    box.setAttribute('data-font', 'Inter');
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    el.append(box, script);

    const onMessage = (e: MessageEvent) => {
      if (e.origin === ORIGIN && e.data?.slug === SLUG && e.data?.type === 'byou-journey-height') setReady(true);
    };
    window.addEventListener('message', onMessage);
    const timer = window.setTimeout(() => setFailed(true), 10000);
    return () => {
      window.removeEventListener('message', onMessage);
      window.clearTimeout(timer);
      box.remove();
      script.remove();
    };
  }, []);

  return (
    <div>
      {!ready && !failed && (
        <div aria-hidden className="h-[420px] animate-pulse rounded-[28px] border border-line bg-white/60" />
      )}
      <div ref={host} className={ready ? undefined : 'h-0 overflow-hidden'} />
      {failed && !ready && (
        <div className="rounded-[28px] border border-line bg-white p-8 text-center shadow-sm">
          <p className="mb-4 text-[17px]">Le module de prise de rendez-vous ne s’affiche pas.</p>
          <a
            href={fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-ink px-6 py-3 font-semibold text-white"
          >
            Choisir un créneau
          </a>
        </div>
      )}
    </div>
  );
}
