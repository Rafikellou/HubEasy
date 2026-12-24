'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { BOOKING_URL, CONTACT_EMAIL } from '@/content/site';
import { cn } from '@/lib/utils';

const NEEDS = ['Agent IA', 'App ou site', 'CRM', 'Je ne sais pas'] as const;
const TOOLS = ['HubSpot', 'Salesforce', 'Pennylane', 'Autre'] as const;
const STEP_TITLES = ['Votre besoin', 'Vos outils', 'Vous', 'Rendez-vous'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,25}$/;

function Choice({
  checked,
  onChange,
  type,
  name,
  children,
}: {
  checked: boolean;
  onChange: () => void;
  type: 'radio' | 'checkbox';
  name: string;
  children: ReactNode;
}) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-center gap-3 rounded-2xl border px-5 py-4 font-semibold transition-colors',
        checked ? 'border-ink bg-ink text-white' : 'border-line-strong bg-white hover:border-ink',
      )}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden
        className={cn(
          'flex h-5 w-5 flex-none items-center justify-center border-2',
          type === 'radio' ? 'rounded-full' : 'rounded-md',
          checked ? 'border-white bg-orange' : 'border-line-strong',
        )}
      />
      {children}
    </label>
  );
}

function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-sm text-muted">{hint}</span>}
    </label>
  );
}

const inputClass = 'w-full rounded-xl border border-line-strong bg-white px-4 py-3 outline-none focus:border-ink';

export function DiagnosticForm() {
  const [step, setStep] = useState(0);
  const [needs, setNeeds] = useState<string[]>([]);
  const [details, setDetails] = useState('');
  const [tools, setTools] = useState<string[]>([]);
  const [otherTools, setOtherTools] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [choice, setChoice] = useState<'creneau' | 'rappel' | null>(null);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<'creneau' | 'rappel' | null>(null);
  const session = useRef('');
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    session.current = crypto.randomUUID();
  }, []);

  // Move focus to the new step's title, so keyboard and screen reader users follow along.
  useEffect(() => {
    if (step > 0) headingRef.current?.focus();
  }, [step, done]);

  const toggle = (list: string[], set: (v: string[]) => void, value: string) =>
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  async function post(payload: object): Promise<boolean> {
    try {
      const res = await fetch('/api/diagnostic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, email, session: session.current }),
      });
      const data = await res.json().catch(() => ({}));
      return !!data.ok;
    } catch {
      return false;
    }
  }

  async function next(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (step === 0 && !needs.length) return setError('Choisissez au moins une réponse.');
    if (step === 2) {
      if (!firstName.trim() || !lastName.trim() || !company.trim()) {
        return setError('Indiquez votre prénom, votre nom et votre entreprise.');
      }
      if (!EMAIL_RE.test(email.trim())) return setError('Cette adresse email ne semble pas valide.');
      setSending(true);
      const ok = await post({
        step: 'contact',
        needs,
        details,
        tools,
        otherTools,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        company: company.trim(),
      });
      setSending(false);
      if (!ok) {
        return setError(`Votre demande n’a pas pu être enregistrée. Réessayez, ou écrivez-nous à ${CONTACT_EMAIL}.`);
      }
    }
    if (step === 3) {
      if (!choice) return setError('Choisissez une option.');
      if (choice === 'rappel' && !PHONE_RE.test(phone.trim())) return setError('Ce numéro ne semble pas valide.');
      setSending(true);
      const ok = await post({ step: 'rdv', choice, phone: choice === 'rappel' ? phone.trim() : undefined });
      setSending(false);
      // The contact is already saved at step 3: a failure here only loses the choice.
      if (!ok && choice === 'rappel') {
        return setError(`Votre numéro n’a pas pu être enregistré. Réessayez, ou écrivez-nous à ${CONTACT_EMAIL}.`);
      }
      return setDone(choice);
    }
    setStep((s) => s + 1);
  }

  const bookingUrl = `${BOOKING_URL}?${new URLSearchParams({
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    company: company.trim(),
  }).toString()}`;

  if (done) {
    return (
      <div className="rounded-[28px] border border-line bg-white p-6 shadow-[0_30px_80px_-35px_rgb(27_25_22/0.35)] sm:p-10">
        <h2 ref={headingRef} tabIndex={-1} className="mb-3 text-2xl font-bold outline-none sm:text-3xl">
          {done === 'rappel' ? 'Merci, Rafik vous rappelle.' : 'Merci, il ne reste qu’à choisir votre créneau.'}
        </h2>
        {done === 'rappel' ? (
          <p className="text-muted">
            Rafik vous appelle pour un premier échange de 30 minutes. Il aura vos réponses sous les yeux.
          </p>
        ) : (
          <>
            <p className="mb-5 text-muted">
              Choisissez un moment pour l’échange de 30 minutes avec Rafik. Vos réponses sont déjà enregistrées : il les
              aura sous les yeux.
            </p>
            <iframe
              src={bookingUrl}
              title="Choisir un créneau avec Rafik Kellou"
              className="h-[680px] w-full rounded-2xl border border-line"
            />
            <p className="mt-3 text-sm text-muted">
              Le calendrier ne s’affiche pas ?{' '}
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer">Ouvrir la prise de rendez-vous</a>
            </p>
          </>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={next} noValidate className="rounded-[28px] border border-line bg-white p-6 shadow-[0_30px_80px_-35px_rgb(27_25_22/0.35)] sm:p-10">
      <div aria-hidden className="mb-5 h-1 overflow-hidden rounded-full bg-stone">
        <div className="h-full rounded-full bg-orange transition-all duration-500" style={{ width: `${((step + 1) / STEP_TITLES.length) * 100}%` }} />
      </div>
      <ol className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Étapes">
        {STEP_TITLES.map((t, i) => (
          <li
            key={t}
            aria-current={i === step ? 'step' : undefined}
            className={cn('font-semibold transition-colors', i === step ? 'text-ink' : i < step ? 'text-orange-text' : 'text-muted')}
          >
            {i + 1} · {t}
          </li>
        ))}
      </ol>

      <h2 ref={headingRef} tabIndex={-1} className="mb-7 text-[28px] leading-[1.05] font-bold outline-none sm:text-[36px]">
        {['De quoi avez-vous besoin ?', 'Quels outils utilisez-vous ?', 'Qui êtes-vous ?', 'Comment préférez-vous échanger ?'][step]}
      </h2>

      {step === 0 && (
        <fieldset className="space-y-5">
          <legend className="sr-only">Votre besoin, plusieurs réponses possibles</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {NEEDS.map((n) => (
              <Choice key={n} type="checkbox" name="besoin" checked={needs.includes(n)} onChange={() => toggle(needs, setNeeds, n)}>
                {n}
              </Choice>
            ))}
          </div>
          <Field label="En quelques mots (facultatif)">
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              maxLength={1500}
              className={inputClass}
              placeholder="Par exemple : nos commerciaux ressaisissent les devis dans deux outils."
            />
          </Field>
        </fieldset>
      )}

      {step === 1 && (
        <fieldset className="space-y-5">
          <legend className="sr-only">Vos outils, plusieurs réponses possibles</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {TOOLS.map((t) => (
              <Choice key={t} type="checkbox" name="outils" checked={tools.includes(t)} onChange={() => toggle(tools, setTools, t)}>
                {t}
              </Choice>
            ))}
          </div>
          {tools.includes('Autre') && (
            <Field label="Lesquels ?">
              <input value={otherTools} onChange={(e) => setOtherTools(e.target.value)} maxLength={200} className={inputClass} />
            </Field>
          )}
        </fieldset>
      )}

      {step === 2 && (
        <div className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Prénom">
              <input value={firstName} onChange={(e) => setFirstName(e.target.value)} autoComplete="given-name" maxLength={80} className={inputClass} />
            </Field>
            <Field label="Nom">
              <input value={lastName} onChange={(e) => setLastName(e.target.value)} autoComplete="family-name" maxLength={80} className={inputClass} />
            </Field>
          </div>
          <Field label="Email professionnel">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={200} className={inputClass} />
          </Field>
          <Field label="Entreprise">
            <input value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" maxLength={120} className={inputClass} />
          </Field>
          <p className="text-sm text-muted">
            Vos réponses sont enregistrées dans notre CRM pour préparer l’échange, et ne servent qu’à cela.{' '}
            <Link href="/confidentialite">Politique de confidentialité</Link>
          </p>
        </div>
      )}

      {step === 3 && (
        <fieldset className="space-y-5">
          <legend className="sr-only">Comment préférez-vous échanger ?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <Choice type="radio" name="rdv" checked={choice === 'creneau'} onChange={() => setChoice('creneau')}>
              Choisir un créneau
            </Choice>
            <Choice type="radio" name="rdv" checked={choice === 'rappel'} onChange={() => setChoice('rappel')}>
              Être rappelé
            </Choice>
          </div>
          {choice === 'rappel' && (
            <Field label="Votre numéro de téléphone">
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" maxLength={25} className={inputClass} />
            </Field>
          )}
        </fieldset>
      )}

      <p role="alert" className="mt-5 min-h-6 text-[15px] font-semibold text-orange-deep">
        {error}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {step > 0 && (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setStep((s) => s - 1);
            }}
            className="rounded-full border-[1.5px] border-ink px-6 py-3 font-semibold"
          >
            Retour
          </button>
        )}
        <button
          type="submit"
          disabled={sending}
          className="rounded-full bg-orange px-7 py-3.5 font-semibold text-ink hover:bg-orange-soft disabled:opacity-60"
        >
          {sending ? 'Envoi…' : step === 3 ? 'Valider' : 'Continuer'}
        </button>
      </div>
    </form>
  );
}
