import { NextResponse } from 'next/server';
import { guard, cleanString } from '@/lib/api-guard';

/**
 * Receives the contact details Luke collected and delivers them to:
 *  - Byou CRM, if BYOU_API_KEY is set (key with the "events" right): contact created or
 *    updated by email, conversation added to its activity as an event (API doc: byoucrm.com/api);
 *  - Slack, if SLACK_WEBHOOK_URL is set.
 * The visitor is only told "sent" if at least one destination accepted the lead:
 * before, a missing Slack config returned success and the lead was lost.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,25}$/;

type Turn = { role: 'user' | 'assistant'; content: string };
type Lead = { firstName: string; email: string; phone: string; conversation: Turn[] };

function cleanLead(body: any): Lead | null {
    const firstName = cleanString(body?.firstName, 80);
    const email = cleanString(body?.email, 200)?.toLowerCase() ?? null;
    const phone = cleanString(body?.phone, 25);
    if (!firstName || !email || !EMAIL_RE.test(email) || !phone || !PHONE_RE.test(phone)) return null;
    const conversation: Turn[] = Array.isArray(body?.conversationHistory)
        ? body.conversationHistory
              .filter((m: any) => (m?.role === 'user' || m?.role === 'assistant') && typeof m?.content === 'string')
              .slice(-30)
              .map((m: any) => ({ role: m.role, content: m.content.slice(0, 2000) }))
        : [];
    return { firstName, email, phone, conversation };
}

function transcript(lead: Lead): string {
    return lead.conversation.map((m) => `${m.role === 'user' ? 'Prospect' : 'Luke'} : ${m.content}`).join('\n\n');
}

const BYOU_API = 'https://app.byoucrm.com/api/v1';
// Byou keeps at most 8 KB of event properties: keep the end of the conversation,
// where the visitor states what they need.
const TRANSCRIPT_MAX_BYTES = 7000;

function lastBytes(text: string, max: number): string {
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
    // identify creates the contact when the email is unknown, updates it otherwise.
    const who = await byouPost('/identify', key, {
        email: lead.email,
        traits: { firstName: lead.firstName, phone: lead.phone },
    });
    if (who.ignored?.length) console.error('[luke-contact] Byou ignored traits:', JSON.stringify(who.ignored));

    // The API has no notes: the conversation goes on the contact's activity as an event.
    // The contact is already saved if this part fails.
    try {
        await byouPost('/events', key, {
            event: 'Demande via Luke',
            email: lead.email,
            messageId: `luke-${crypto.randomUUID()}`,
            properties: {
                canal: 'Chatbot Luke (site hubeasy.fr)',
                messages: lead.conversation.length,
                conversation: lastBytes(transcript(lead), TRANSCRIPT_MAX_BYTES),
            },
        });
    } catch (e) {
        console.error('[luke-contact]', e instanceof Error ? e.message : e);
    }
}

async function sendToSlack(lead: Lead, webhookUrl: string): Promise<void> {
    const date = new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'long', timeStyle: 'short' });
    const blocks: any[] = [
        { type: 'header', text: { type: 'plain_text', text: '🎯 Nouveau prospect - Luke', emoji: true } },
        {
            type: 'section',
            fields: [
                { type: 'mrkdwn', text: `*Prénom :*\n${lead.firstName}` },
                { type: 'mrkdwn', text: `*Email :*\n${lead.email}` },
                { type: 'mrkdwn', text: `*Téléphone :*\n${lead.phone}` },
                { type: 'mrkdwn', text: `*Date :*\n${date}` },
            ],
        },
    ];
    if (lead.conversation.length) {
        blocks.push({ type: 'divider' }, {
            type: 'section',
            text: { type: 'mrkdwn', text: `*Conversation :*\n\n${transcript(lead).slice(0, 2900)}` },
        });
    }
    const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blocks }),
    });
    if (!res.ok) throw new Error(`Slack ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

export async function POST(req: Request) {
    // A real visitor submits once: a few attempts per 10 minutes is plenty.
    const blocked = guard(req, { name: 'luke-contact', limit: 3, windowMs: 10 * 60_000, maxBodyBytes: 80_000 });
    if (blocked) return blocked;

    let lead: Lead | null;
    try {
        lead = cleanLead(await req.json());
    } catch {
        lead = null;
    }
    if (!lead) {
        return NextResponse.json({ success: false, error: 'INVALID_DATA' }, { status: 400 });
    }

    const destinations: [string, () => Promise<void>][] = [];
    const byouKey = process.env.BYOU_API_KEY;
    const slackUrl = process.env.SLACK_WEBHOOK_URL;
    if (byouKey) destinations.push(['byou', () => sendToByou(lead!, byouKey)]);
    if (slackUrl) destinations.push(['slack', () => sendToSlack(lead!, slackUrl)]);

    if (!destinations.length) {
        console.error('[luke-contact] no destination configured (BYOU_API_KEY, SLACK_WEBHOOK_URL): lead not saved');
        return NextResponse.json({ success: false, error: 'NOT_CONFIGURED' }, { status: 503 });
    }

    const results = await Promise.allSettled(destinations.map(([, send]) => send()));
    results.forEach((r, i) => {
        if (r.status === 'rejected') console.error(`[luke-contact] ${destinations[i][0]} failed:`, r.reason instanceof Error ? r.reason.message : r.reason);
    });
    const delivered = results.some((r) => r.status === 'fulfilled');
    return NextResponse.json({ success: delivered }, { status: delivered ? 200 : 502 });
}
