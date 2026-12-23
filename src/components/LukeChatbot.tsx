'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Message = { id: string; role: 'user' | 'assistant'; content: string };

const GREETING =
  "Bonjour, je suis Luke, l'agent IA de HubEasy. Je réponds à vos questions sur les agents IA, le CRM et vos données.\n\nVous pouvez me décrire votre projet, ou me demander ce que nous avons fait pour d'autres clients.";

/**
 * Minimal Markdown for Luke's replies: paragraphs, "- " lists, **bold** and [links](url).
 * Built as React elements (no innerHTML), and only relative or https links are kept.
 */
function inline(text: string, key: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      if (href.startsWith('/')) {
        parts.push(<Link key={`${key}-${i++}`} href={href} className="font-semibold underline">{m[1]}</Link>);
      } else if (href.startsWith('https://')) {
        parts.push(
          <a key={`${key}-${i++}`} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            {m[1]}
          </a>,
        );
      } else {
        parts.push(m[1]);
      }
    } else {
      parts.push(<strong key={`${key}-${i++}`}>{m[3]}</strong>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function Markdown({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, b) => {
        const lines = block.split('\n');
        if (lines.every((l) => /^\s*([-*]|\d+\.)\s+/.test(l))) {
          return (
            <ul key={b} className="mb-2 list-disc pl-5 last:mb-0">
              {lines.map((l, i) => (
                <li key={i}>{inline(l.replace(/^\s*([-*]|\d+\.)\s+/, ''), `${b}-${i}`)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={b} className="mb-2 last:mb-0">
            {lines.map((l, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {inline(l, `${b}-${i}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}

export function LukeChatbot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 'greeting', role: 'assistant', content: GREETING }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const add = (role: Message['role'], content: string) =>
    setMessages((prev) => [...prev, { id: `${Date.now()}-${prev.length}`, role, content }]);

  async function send(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { id: `${Date.now()}`, role: 'user' as const, content: text }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })), page: pathname }),
      });
      const data = await res.json().catch(() => ({}));
      add('assistant', data.content || "Désolé, je n'ai pas pu répondre. Réessayez dans un instant.");
    } catch {
      add('assistant', "Je n'arrive pas à me connecter. Vérifiez votre connexion et réessayez dans un instant.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Poser une question à Luke, l'agent IA de HubEasy"
        className={cn(
          'fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full bg-ink py-3 pr-5 pl-3 font-semibold text-white shadow-lg transition-opacity hover:bg-black sm:right-8 sm:bottom-8',
          open && 'pointer-events-none opacity-0',
        )}
      >
        <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full bg-agent font-display">L</span>
        Une question ?
      </button>

      <div
        role="dialog"
        aria-modal="false"
        aria-label="Discussion avec Luke"
        hidden={!open}
        className="fixed inset-0 z-50 flex flex-col bg-white sm:inset-auto sm:right-8 sm:bottom-8 sm:h-[min(640px,calc(100vh-64px))] sm:w-[400px] sm:rounded-[20px] sm:border sm:border-line sm:shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-agent font-display text-lg font-bold text-white">
            L
          </span>
          <div className="flex-1">
            <p className="font-display font-bold leading-tight">Luke</p>
            <p className="text-sm text-muted">Agent IA de HubEasy</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold"
          >
            Fermer
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4 text-[15px]" aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
              <div
                className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-2.5',
                  m.role === 'user' ? 'rounded-br-md bg-ink text-white' : 'rounded-bl-md bg-stone text-ink',
                )}
              >
                {m.role === 'assistant' ? <Markdown text={m.content} /> : m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-stone px-4 py-2.5 text-muted">Luke écrit…</div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form onSubmit={send} className="flex gap-2 border-t border-line p-4">
          <label htmlFor="luke-input" className="sr-only">Votre message</label>
          <input
            id="luke-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={2000}
            placeholder="Posez votre question…"
            className="min-w-0 flex-1 rounded-full border border-line-strong px-4 py-2.5 text-[15px] outline-none focus:border-ink"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-full bg-orange px-4 py-2.5 font-semibold text-ink disabled:opacity-50"
          >
            Envoyer
          </button>
        </form>
        <p className="px-5 pb-3 text-xs text-muted">
          Luke est un agent IA : il peut se tromper. Vos messages servent à répondre à votre demande.{' '}
          <Link href="/confidentialite">En savoir plus</Link>
        </p>
      </div>
    </>
  );
}
