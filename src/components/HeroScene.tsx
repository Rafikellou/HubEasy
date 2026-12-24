'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Homepage hero illustration: an AI agent handling an inbound request inside a CRM, step by step.
 * Fictional data. Decorative (aria-hidden): the hero text says the same thing in words.
 */

const MESSAGE =
  'Bonjour Claire, merci pour votre demande. Vos 3 sites et votre ERP Sage sont bien notés : je vous propose un échange jeudi à 10 h.';

const STEPS = 7; // 0 lead in, 1 dedup, 2 enrich, 3 score, 4 typing, 5 meeting, 6 sync
const STEP_MS = 1700;

const LEADS = [
  { name: 'Claire Martin', company: 'Atelier Lumen', source: 'Formulaire du site', fresh: true },
  { name: 'Hugo Bertin', company: 'Nova Logistique', source: 'Salon B2B' },
  { name: 'Marion Chevalier', company: 'Orée Hôtels', source: 'LinkedIn' },
  { name: 'Damien Faure', company: 'Campus Kerlan', source: 'Recommandation' },
];

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn('h-3.5 w-3.5', className)} aria-hidden>
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Task({ done, active, children }: { done: boolean; active: boolean; children: React.ReactNode }) {
  return (
    <li className={cn('flex items-center gap-2.5 transition-opacity duration-500', done || active ? 'opacity-100' : 'opacity-35')}>
      <span
        className={cn(
          'grid h-5 w-5 flex-none place-items-center rounded-full border transition-colors duration-300',
          done ? 'border-agent bg-agent text-white' : active ? 'pulse border-agent' : 'border-line-strong',
        )}
      >
        {done && <Check />}
      </span>
      <span className={cn(done && 'text-ink', !done && 'text-muted')}>{children}</span>
    </li>
  );
}

export function HeroScene() {
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(STEPS - 1);
      setChars(MESSAGE.length);
      return;
    }
    const id = window.setInterval(() => setStep((s) => (s + 1) % (STEPS + 2)), STEP_MS);
    return () => window.clearInterval(id);
  }, []);

  // Typing effect during step 4, full text afterwards, empty before.
  useEffect(() => {
    if (step < 4) {
      setChars(0);
      return;
    }
    if (step > 4) {
      setChars(MESSAGE.length);
      return;
    }
    let n = 0;
    const id = window.setInterval(() => {
      n += 3;
      setChars(Math.min(n, MESSAGE.length));
      if (n >= MESSAGE.length) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [step]);

  const s = Math.min(step, STEPS - 1);

  return (
    <div aria-hidden className="relative select-none">
      {/* Window */}
      <div className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_30px_80px_-30px_rgb(27_25_22/0.35),0_2px_6px_rgb(27_25_22/0.05)]">
        <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="mx-auto rounded-md border border-line bg-white px-3 py-0.5 text-[11px] text-muted">
            votre CRM · Demandes entrantes
          </span>
        </div>

        <div className="grid grid-cols-1 text-[13px] md:grid-cols-[1fr_1.15fr]">
          {/* Lead list */}
          <div className="hidden border-r border-line p-4 md:block">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-display text-[15px] font-semibold">Demandes</p>
              <span className="rounded-full bg-stone px-2 py-0.5 text-[11px] text-muted">4 nouvelles</span>
            </div>
            <ul className="space-y-2">
              {LEADS.map((l) => (
                <li
                  key={l.name}
                  className={cn(
                    'rounded-xl border p-3 transition-all duration-500',
                    l.fresh ? 'border-agent/40 bg-agent/[0.04] shadow-sm' : 'border-line',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">{l.name}</p>
                    {l.fresh && (
                      <span
                        className={cn(
                          'rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors duration-500',
                          s >= 3 ? 'bg-agent text-white' : 'bg-orange-wash text-orange-deep',
                        )}
                      >
                        {s >= 3 ? 'Score A' : 'Nouveau'}
                      </span>
                    )}
                  </div>
                  <p className="text-muted">
                    {l.company} · {l.source}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Agent panel */}
          <div className="flex min-h-[340px] flex-col p-4 sm:p-5">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-agent font-display text-[13px] font-bold text-white">
                IA
              </span>
              <div className="leading-tight">
                <p className="font-semibold">Agent commercial</p>
                <p className="text-[11px] text-muted">traite la demande de Claire Martin</p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-[11px] text-agent">
                <span className="pulse h-1.5 w-1.5 rounded-full bg-agent" />
                en cours
              </span>
            </div>

            <ul className="mb-4 space-y-2.5">
              <Task done={s > 1} active={s === 1}>
                Doublon trouvé : 2 fiches fusionnées
              </Task>
              <Task done={s > 2} active={s === 2}>
                Fiche enrichie : secteur, effectif, SIREN
              </Task>
              <Task done={s > 3} active={s === 3}>
                Qualifiée selon vos critères : score A
              </Task>
            </ul>

            <div
              className={cn(
                'rounded-xl border border-line bg-paper p-3 transition-opacity duration-500',
                s >= 4 ? 'opacity-100' : 'opacity-0',
              )}
            >
              <p className="mb-1 text-[11px] font-semibold text-muted">Réponse préparée · à valider</p>
              <p className={cn('min-h-[60px] leading-snug', s === 4 && chars < MESSAGE.length && 'caret')}>
                {MESSAGE.slice(0, chars)}
              </p>
            </div>

            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              {s >= 5 && (
                <span className="pop-in inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[12px] font-semibold text-white">
                  <Check className="text-orange-soft" /> Rendez-vous proposé · jeu. 10 h
                </span>
              )}
              {s >= 6 && (
                <span className="pop-in inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[12px] font-semibold">
                  <Check className="text-agent" /> Synchronisé avec l’ERP
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating cards around the window */}
      <div className="float absolute -top-5 -left-3 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-lg sm:block lg:-left-8">
        <p className="text-[11px] text-muted">Données du CRM</p>
        <p className="font-display text-[15px] font-semibold">
          <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#22a06b]" />
          Propres et à jour
        </p>
      </div>
      <div
        className="float absolute -right-3 -bottom-6 hidden rounded-2xl bg-ink px-4 py-3 text-white shadow-xl sm:block lg:-right-8"
        style={{ animationDelay: '-3s' }}
      >
        <p className="text-[11px] text-line-strong">Relié à</p>
        <p className="font-display text-[15px] font-semibold">CRM · ERP · facturation · site</p>
      </div>
    </div>
  );
}
