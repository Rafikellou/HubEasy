'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { isQuietPage, LUKE_EVENT, startersFor } from '@/lib/luke';
import { cn } from '@/lib/utils';

type Message = { role: 'user' | 'assistant'; content: string };

const GREETING =
  "Bonjour, je suis Luke, l'agent IA de HubEasy.\n\nAgents IA, CRM, données : que voulez-vous savoir ?";

/** The API reads the last 20 messages only. */
const HISTORY = 20;

const TEASER_DELAY = 5000;
const TEASER_DURATION = 14000;
/** Times the teaser may show by itself in one visit. */
const TEASER_MAX = 3;

const CHAT_KEY = 'luke-chat';
const TEASER_KEY = 'luke-teaser';

type Saved = { messages: Message[]; suggestions: string[] };

/** sessionStorage (this tab only, cleared when it closes). */
function load<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(sessionStorage.getItem(key) ?? 'null') as T) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked or full: the chat works, it is just not restored after a reload.
  }
}

/** Below Tailwind's `sm`, the chat fills the screen. */
const isPhone = () => window.matchMedia('(max-width: 639px)').matches;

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

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn('h-5 w-5', className)}
    >
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  close: 'M6 6l12 12M18 6L6 18',
  expand: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',
  shrink: 'M20 10h-6V4M14 10l6-6M4 14h6v6M10 14l-6 6',
  restart: 'M4 12a8 8 0 1 0 2.6-5.9L4 8.5M4 4v4.5h4.5',
  send: 'M12 19V5M6 11l6-6 6 6',
};

function Avatar({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('relative flex flex-none items-center justify-center rounded-full bg-agent font-display font-bold text-white', className)}>
      L
      <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#1fa463]" />
    </span>
  );
}

function IconButton({ label, icon, onClick, className }: { label: string; icon: string; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn('grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-stone hover:text-ink sm:h-10 sm:w-10', className)}
    >
      <Icon d={icon} />
    </button>
  );
}

const chip =
  'cursor-pointer rounded-full border border-line-strong bg-white px-4 py-2.5 text-left text-[15px] leading-tight font-semibold text-ink transition-colors hover:border-agent hover:text-agent sm:py-2';

export function LukeChatbot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const lastQuestionRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const teaserHeld = useRef(false);
  /** Changes when the visitor starts over, so a late reply to the old conversation is dropped. */
  const conversation = useRef(0);

  const quiet = isQuietPage(pathname);
  const started = messages.length > 0;
  const starters = startersFor(pathname);
  const chips = started ? suggestions : starters;

  // Bring back the conversation after a page reload.
  useEffect(() => {
    const saved = load<Saved>(CHAT_KEY, { messages: [], suggestions: [] });
    if (!saved.messages.length) return;
    setMessages(saved.messages);
    setSuggestions(saved.suggestions);
    if (saved.messages[saved.messages.length - 1].role === 'user') setError('Ma réponse a été interrompue.');
  }, []);

  // Teaser: after a few seconds or some scrolling, unless the visitor closed it or already chatted.
  useEffect(() => {
    setTeaser(false);
    if (open || quiet || started) return;
    const show = () => {
      stop();
      const shown = load(TEASER_KEY, 0);
      if (shown >= TEASER_MAX) return;
      save(TEASER_KEY, shown + 1);
      setTeaser(true);
    };
    const onScroll = () => window.scrollY > 600 && show();
    const timer = setTimeout(show, TEASER_DELAY);
    const stop = () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return stop;
  }, [pathname, open, quiet, started]);

  // It then folds away by itself, except while the visitor is on it.
  useEffect(() => {
    if (!teaser) return;
    const timer = setInterval(() => !teaserHeld.current && setTeaser(false), TEASER_DURATION);
    return () => clearInterval(timer);
  }, [teaser]);

  function dismissTeaser() {
    save(TEASER_KEY, TEASER_MAX);
    teaserHeld.current = false;
    setTeaser(false);
    launcherRef.current?.focus({ preventScroll: true });
  }

  function close() {
    setOpen(false);
    // The launcher is only focusable again once the panel is gone.
    requestAnimationFrame(() => launcherRef.current?.focus({ preventScroll: true }));
  }

  useEffect(() => {
    if (!open) return;
    // On touch screens, focusing the field would open the keyboard over the suggestions.
    const target = window.matchMedia('(pointer: fine)').matches ? inputRef.current : panelRef.current;
    target?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Phones: the page behind stays still, and the panel follows the space left by the keyboard.
  useEffect(() => {
    const vv = window.visualViewport;
    const panel = panelRef.current;
    if (!open || !panel || !isPhone()) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const fit = () => {
      if (!vv) return;
      const list = listRef.current;
      const before = list?.clientHeight ?? 0;
      panel.style.setProperty('--luke-top', `${vv.offsetTop}px`);
      panel.style.setProperty('--luke-height', `${vv.height}px`);
      // Keep the last lines in view when the keyboard takes space.
      if (list) list.scrollTop += Math.max(0, before - list.clientHeight);
    };
    fit();
    vv?.addEventListener('resize', fit);
    vv?.addEventListener('scroll', fit);
    return () => {
      root.style.overflow = '';
      panel.style.removeProperty('--luke-top');
      panel.style.removeProperty('--luke-height');
      vv?.removeEventListener('resize', fit);
      vv?.removeEventListener('scroll', fit);
    };
  }, [open]);

  // Bring the last question to the top, so a long reply is read from its first line.
  useEffect(() => {
    const list = listRef.current;
    if (!open || !list || !lastQuestionRef.current) return;
    list.scrollTo({ top: lastQuestionRef.current.offsetTop - 16, behavior: 'smooth' });
  }, [messages, loading, error, open]);

  // The field grows with the text, up to its max height.
  useEffect(() => {
    const field = inputRef.current;
    if (!field) return;
    field.style.height = 'auto';
    if (input) field.style.height = `${field.scrollHeight + 2}px`;
  }, [input, open, expanded]);

  async function ask(history: Message[]) {
    const id = conversation.current;
    setMessages(history);
    setSuggestions([]);
    setError(null);
    setLoading(true);
    save(CHAT_KEY, { messages: history, suggestions: [] });

    let reply: { content?: string; suggestions?: string[] } = {};
    let failure: string | null = null;
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-HISTORY), page: pathname }),
      });
      reply = await res.json().catch(() => ({}));
      if (!res.ok || !reply.content) {
        failure = reply.content || "Désolé, je n'ai pas pu répondre. Réessayez dans un instant.";
      }
    } catch {
      failure = "Je n'arrive pas à me connecter. Vérifiez votre connexion et réessayez.";
    }
    if (id !== conversation.current) return;

    setLoading(false);
    if (failure) {
      setError(failure);
      return;
    }
    const next: Message[] = [...history, { role: 'assistant', content: reply.content! }];
    const nextSuggestions = reply.suggestions ?? [];
    setMessages(next);
    setSuggestions(nextSuggestions);
    save(CHAT_KEY, { messages: next, suggestions: nextSuggestions });
  }

  function send(raw: string) {
    const text = raw.trim();
    if (!text || loading) return;
    void ask([...messages, { role: 'user', content: text }]);
  }

  function sendInput() {
    if (!input.trim() || loading) return;
    send(input);
    setInput('');
  }

  function openWith(question?: string) {
    teaserHeld.current = false;
    setTeaser(false);
    setOpen(true);
    if (question) send(question);
  }

  function restart() {
    conversation.current += 1;
    setMessages([]);
    setSuggestions([]);
    setError(null);
    setLoading(false);
    setInput('');
    save(CHAT_KEY, { messages: [], suggestions: [] });
    listRef.current?.scrollTo({ top: 0 });
  }

  // "Ask Luke" buttons in the pages. No dependency list: the listener always sees the current conversation.
  useEffect(() => {
    const onOpen = (e: Event) => openWith((e as CustomEvent<{ question?: string }>).detail?.question);
    window.addEventListener(LUKE_EVENT, onOpen);
    return () => window.removeEventListener(LUKE_EVENT, onOpen);
  });

  // Following a link to the site: uncover the page.
  function onListClick(e: MouseEvent) {
    if (!(e.target as Element).closest('a[href^="/"]')) return;
    if (isPhone()) setOpen(false);
    else setExpanded(false);
  }

  const lastQuestion = messages.map((m) => m.role).lastIndexOf('user');

  return (
    <>
      <div
        className={cn('pointer-events-none fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3 sm:right-8 sm:bottom-8', open && 'invisible')}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return;
          teaserHeld.current = true;
          if (!quiet && !started) setTeaser(true);
        }}
        onPointerLeave={() => (teaserHeld.current = false)}
        onFocus={() => (teaserHeld.current = true)}
        onBlur={() => (teaserHeld.current = false)}
      >
        {teaser && (
          <div role="group" aria-label="Questions à poser à Luke" className="pointer-events-auto flex max-w-[calc(100vw-32px)] flex-col items-end gap-2">
            <div className="pop-in flex items-center gap-1 rounded-2xl border border-line bg-white py-1 pr-1 pl-4 text-[15px] shadow-lg">
              <p>
                <strong className="font-semibold">Moi, c’est Luke.</strong> Je vous aide ?
              </p>
              <button
                type="button"
                onClick={dismissTeaser}
                aria-label="Masquer les suggestions"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-muted hover:bg-stone hover:text-ink"
              >
                <Icon d={ICONS.close} className="h-4 w-4" />
              </button>
            </div>
            {/* Two questions are enough here, to leave the page readable: the chat shows them all. */}
            {starters.slice(0, 2).map((q, i) => (
              <button
                key={q}
                type="button"
                onClick={() => openWith(q)}
                style={{ animationDelay: `${(i + 1) * 110}ms` }}
                className={cn('pop-in shadow-md', chip)}
              >
                {q}
              </button>
            ))}
          </div>
        )}
        <button
          ref={launcherRef}
          type="button"
          onClick={() => openWith()}
          aria-haspopup="dialog"
          className={cn(
            'pointer-events-auto flex cursor-pointer items-center gap-2.5 rounded-full bg-ink py-2.5 pr-5 pl-2.5 font-semibold text-white shadow-lg ring-1 ring-white/25 transition-colors hover:bg-black',
            !quiet && !started && !teaser && 'luke-hop',
          )}
        >
          <Avatar className="h-9 w-9" />
          {started ? 'Reprendre' : 'Une question ?'}
          <span className="sr-only"> Discuter avec Luke, l’agent IA de HubEasy</span>
        </button>
      </div>

      <div
        ref={panelRef}
        role="dialog"
        aria-label="Discussion avec Luke"
        tabIndex={-1}
        hidden={!open}
        className={cn(
          'luke-panel fixed inset-x-0 top-[var(--luke-top,0px)] z-50 flex h-[var(--luke-height,100dvh)] flex-col overflow-hidden bg-white outline-none',
          'sm:inset-x-auto sm:top-auto sm:right-6 sm:bottom-6 sm:rounded-[24px] sm:border sm:border-line sm:shadow-2xl sm:transition-[width,height] sm:duration-300 sm:ease-out',
          expanded
            ? 'sm:h-[calc(100dvh-48px)] sm:w-[min(880px,calc(100vw-48px))]'
            : 'sm:h-[min(680px,calc(100dvh-48px))] sm:w-[420px]',
        )}
      >
        <div className="flex items-center gap-3 border-b border-line py-3 pr-2 pl-4 sm:pr-3 sm:pl-5">
          <Avatar className="h-10 w-10 text-lg" />
          <div className="min-w-0 flex-1">
            <p className="font-display leading-tight font-bold">Luke</p>
            <p className="truncate text-sm text-muted">Agent IA de HubEasy</p>
          </div>
          <div className="flex">
            {started && <IconButton label="Nouvelle discussion" icon={ICONS.restart} onClick={restart} />}
            <IconButton
              label={expanded ? 'Réduire la fenêtre' : 'Agrandir la fenêtre'}
              icon={expanded ? ICONS.shrink : ICONS.expand}
              onClick={() => setExpanded((v) => !v)}
              className="max-sm:hidden"
            />
            <IconButton label="Fermer" icon={ICONS.close} onClick={close} />
          </div>
        </div>

        <div ref={listRef} onClick={onListClick} className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-5 text-base sm:px-5">
          <div className={cn('mx-auto', expanded && 'sm:max-w-[700px]')}>
            <div role="log" aria-live="polite" className="space-y-3">
              {[{ role: 'assistant' as const, content: GREETING }, ...messages].map((m, i) => (
                <div
                  key={i}
                  ref={i - 1 === lastQuestion && lastQuestion >= 0 ? lastQuestionRef : undefined}
                  className={cn('pop-in flex', m.role === 'user' ? 'justify-end' : 'justify-start')}
                >
                  <div
                    className={cn(
                      'max-w-[88%] rounded-2xl px-4 py-2.5 [overflow-wrap:anywhere]',
                      m.role === 'user' ? 'rounded-br-md bg-ink whitespace-pre-wrap text-white' : 'rounded-bl-md bg-stone text-ink',
                    )}
                  >
                    {m.role === 'assistant' ? <Markdown text={m.content} /> : m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="pop-in flex w-fit items-center gap-1.5 rounded-2xl rounded-bl-md bg-stone px-4 py-4">
                  <span className="sr-only">Luke écrit…</span>
                  {[0, 1, 2].map((i) => (
                    <span key={i} aria-hidden className="luke-dot h-2 w-2 rounded-full bg-agent" style={{ animationDelay: `${i * 150}ms` }} />
                  ))}
                </div>
              )}
              {error && (
                <div className="pop-in max-w-[88%] rounded-2xl rounded-bl-md border border-line-strong px-4 py-3">
                  <Markdown text={error} />
                  <button type="button" onClick={() => ask(messages)} className={cn(chip, 'mt-3')}>
                    Réessayer
                  </button>
                </div>
              )}
            </div>

            {!loading && !error && chips.length > 0 && (
              <div role="group" aria-label="Questions suggérées" className="mt-4 flex flex-wrap gap-2">
                {chips.map((q, i) => (
                  <button key={q} type="button" onClick={() => send(q)} style={{ animationDelay: `${150 + i * 80}ms` }} className={cn('pop-in', chip)}>
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-line px-3 pt-3 pb-3 sm:px-4">
          <div className={cn('mx-auto', expanded && 'sm:max-w-[700px]')}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendInput();
              }}
              className="flex items-end gap-2 rounded-[26px] border border-line-strong py-1 pr-1 pl-4 focus-within:border-ink"
            >
              <label htmlFor="luke-input" className="sr-only">Votre message</label>
              {/* 16px text: below that, iOS zooms the page on focus. */}
              <textarea
                id="luke-input"
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
                  e.preventDefault();
                  sendInput();
                }}
                enterKeyHint="send"
                maxLength={2000}
                placeholder="Posez votre question…"
                className="max-h-[132px] min-w-0 flex-1 resize-none bg-transparent py-2.5 text-base leading-6 outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Envoyer"
                className="grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full bg-orange text-ink transition-colors hover:bg-orange-soft disabled:cursor-default disabled:bg-stone disabled:text-muted"
              >
                <Icon d={ICONS.send} />
              </button>
            </form>
            <p className="mt-2 text-center text-xs text-muted">
              Luke est une IA, il peut se tromper.{' '}
              <Link href="/confidentialite" onClick={() => (isPhone() ? setOpen(false) : setExpanded(false))}>
                Vos données
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
