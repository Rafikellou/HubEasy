import { NextResponse } from 'next/server';

/**
 * Basic protection for the public API routes.
 *
 * Rate limiting is in memory, per server instance: on Vercel each instance keeps its
 * own counters, so this stops casual abuse and runaway loops, not a distributed attack.
 * A shared store (e.g. Upstash Redis) is the next step if the routes get targeted.
 */

const ALLOWED_HOSTS = ['www.hubeasy.fr', 'hubeasy.fr', 'localhost'];

type Hits = { count: number; resetAt: number };
const buckets = new Map<string, Hits>();

function clientIp(req: Request): string {
  const forwarded = req.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown';
}

function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin') ?? req.headers.get('referer');
  // Server-to-server calls send no Origin; browsers always send one on POST.
  if (!origin) return req.method === 'GET';
  try {
    const host = new URL(origin).hostname;
    return ALLOWED_HOSTS.includes(host) || host.endsWith('.vercel.app');
  } catch {
    return false;
  }
}

function overLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  if (buckets.size > 5000) {
    buckets.forEach((v, k) => { if (v.resetAt < now) buckets.delete(k); });
  }
  const hits = buckets.get(key);
  if (!hits || hits.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  hits.count += 1;
  return hits.count > limit;
}

export type GuardOptions = {
  /** Name of the route, so each route has its own counters. */
  name: string;
  /** Requests allowed per IP within the window. */
  limit: number;
  windowMs?: number;
  /** Largest accepted body, in bytes (checked on Content-Length). */
  maxBodyBytes?: number;
};

/** Returns an error response to send back, or null if the request may proceed. */
export function guard(req: Request, opts: GuardOptions): NextResponse | null {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }
  const length = Number(req.headers.get('content-length') ?? 0);
  if (opts.maxBodyBytes && length > opts.maxBodyBytes) {
    return NextResponse.json({ error: 'PAYLOAD_TOO_LARGE' }, { status: 413 });
  }
  if (overLimit(`${opts.name}:${clientIp(req)}`, opts.limit, opts.windowMs ?? 60_000)) {
    return NextResponse.json(
      { error: 'RATE_LIMITED', content: "Doucement ! Réessayez dans une minute." },
      { status: 429, headers: { 'Retry-After': '60' } },
    );
  }
  return null;
}

/** Trimmed string of at most `max` characters, or null if absent or not a string. */
export function cleanString(value: unknown, max: number): string | null {
  if (typeof value !== 'string') return null;
  const v = value.trim();
  return v ? v.slice(0, max) : null;
}

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
