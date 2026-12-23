/**
 * Delivers a lead from the site (Luke or the diagnostic form) to:
 *  - Byou CRM, if BYOU_API_KEY is set (key with the "events" right): the contact is created or
 *    updated by email (/identify), then what the visitor told us goes on its activity as an event
 *    (the API has no notes). API doc: app.byoucrm.com/api.
 *  - Slack, if SLACK_WEBHOOK_URL is set.
 * Server-side only: the Byou key must never reach the browser.
 */

const BYOU_API = 'https://app.byoucrm.com/api/v1';
// Byou keeps at most 8 KB of event properties and 50 keys.
const PROPERTY_MAX_BYTES = 7000;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^[+()\d\s.-]{6,25}$/;

export type Lead = {
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  company?: string;
  /** Event name shown on the contact's activity in Byou, e.g. "Demande via Luke". */
  event: string;
  /** Stable id for the event, so a retried step is not recorded twice. */
  messageId: string;
  /** Short key/value pairs; long text is trimmed to fit Byou's limit. */
  properties: Record<string, string | number | boolean>;
};

/** Keeps the end of a long text (where a visitor states what they need), within `max` bytes. */
export function lastBytes(text: string, max = PROPERTY_MAX_BYTES): string {
  const buf = Buffer.from(text, 'utf8');
  if (buf.length <= max) return text;
  // Cutting bytes may split a character: drop the broken one at the start.
  return '… ' + buf.subarray(buf.length - (max - 4)).toString('utf8').replace(/^\uFFFD+/, '');
}

async function byouPost(path: string, key: string, body: unknown): Promise<any> {
  const res = await fetch(`${BYOU_API}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) throw new Error(`Byou ${path} ${res.status}: ${String(data?.error ?? '').slice(0, 300)}`);
  return data;
}

async function sendToByou(lead: Lead, key: string): Promise<void> {
  const traits: Record<string, string> = {};
  if (lead.firstName) traits.firstName = lead.firstName;
  if (lead.lastName) traits.lastName = lead.lastName;
  if (lead.phone) traits.phone = lead.phone;
  if (lead.company) traits.company = lead.company;

  // identify creates the contact when the email is unknown, updates it otherwise.
  const who = await byouPost('/identify', key, { email: lead.email, traits });
  if (who.ignored?.length) console.error('[leads] Byou ignored traits:', JSON.stringify(who.ignored));

  // The contact is already saved if this part fails: log it, do not fail the lead.
  try {
    const properties = Object.fromEntries(
      Object.entries(lead.properties)
        .slice(0, 50)
        .map(([k, v]) => [k, typeof v === 'string' ? lastBytes(v) : v]),
    );
    await byouPost('/events', key, { event: lead.event, email: lead.email, messageId: lead.messageId, properties });
  } catch (e) {
    console.error('[leads]', e instanceof Error ? e.message : e);
  }
}

async function sendToSlack(lead: Lead, webhookUrl: string): Promise<void> {
  const date = new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'long', timeStyle: 'short' });
  const who = [lead.firstName, lead.lastName].filter(Boolean).join(' ') || '—';
  const details = Object.entries(lead.properties)
    .map(([k, v]) => `*${k} :* ${String(v)}`)
    .join('\n')
    .slice(0, 2900);
  const blocks: any[] = [
    { type: 'header', text: { type: 'plain_text', text: `🎯 ${lead.event}`, emoji: true } },
    {
      type: 'section',
      fields: [
        { type: 'mrkdwn', text: `*Nom :*\n${who}` },
        { type: 'mrkdwn', text: `*Email :*\n${lead.email}` },
        { type: 'mrkdwn', text: `*Téléphone :*\n${lead.phone ?? '—'}` },
        { type: 'mrkdwn', text: `*Entreprise :*\n${lead.company ?? '—'}` },
        { type: 'mrkdwn', text: `*Date :*\n${date}` },
      ],
    },
  ];
  if (details) blocks.push({ type: 'divider' }, { type: 'section', text: { type: 'mrkdwn', text: details } });
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ blocks }),
  });
  if (!res.ok) throw new Error(`Slack ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

/**
 * Returns true if at least one destination accepted the lead. The caller must tell the
 * visitor when it returns false, rather than losing the lead in silence.
 */
export async function deliverLead(lead: Lead, opts: { slack?: boolean } = {}): Promise<boolean> {
  const destinations: [string, () => Promise<void>][] = [];
  const byouKey = process.env.BYOU_API_KEY;
  const slackUrl = process.env.SLACK_WEBHOOK_URL;
  if (byouKey) destinations.push(['byou', () => sendToByou(lead, byouKey)]);
  if (slackUrl && opts.slack !== false) destinations.push(['slack', () => sendToSlack(lead, slackUrl)]);

  if (!destinations.length) {
    console.error('[leads] no destination configured (BYOU_API_KEY, SLACK_WEBHOOK_URL): lead not saved');
    return false;
  }
  const results = await Promise.allSettled(destinations.map(([, send]) => send()));
  results.forEach((r, i) => {
    if (r.status === 'rejected') {
      console.error(`[leads] ${destinations[i][0]} failed:`, r.reason instanceof Error ? r.reason.message : r.reason);
    }
  });
  return results.some((r) => r.status === 'fulfilled');
}
