import { NextResponse } from 'next/server';
import { guard, cleanString } from '@/lib/api-guard';

/**
 * Receives the contact details Luke collected and delivers them to:
 *  - HubSpot (contact upserted by email, conversation attached as a note),
 *    if HUBSPOT_PRIVATE_APP_TOKEN is set (private app with crm.objects.contacts.write);
 *  - Slack, if SLACK_WEBHOOK_URL is set.
 * The visitor is only told "sent" if at least one destination accepted the lead:
 * before, a missing Slack config returned success and the lead was lost.
 * Byou will replace HubSpot here once its API is documented.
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

async function sendToHubSpot(lead: Lead, token: string): Promise<void> {
    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };
    const upsert = await fetch('https://api.hubapi.com/crm/v3/objects/contacts/batch/upsert', {
        method: 'POST',
        headers,
        body: JSON.stringify({
            inputs: [{
                idProperty: 'email',
                id: lead.email,
                properties: { email: lead.email, firstname: lead.firstName, phone: lead.phone },
            }],
        }),
    });
    if (!upsert.ok) throw new Error(`HubSpot upsert ${upsert.status}: ${(await upsert.text()).slice(0, 300)}`);
    const contactId = (await upsert.json())?.results?.[0]?.id;

    // The note is a bonus: the lead is already saved if this part fails.
    if (contactId && lead.conversation.length) {
        const note = await fetch('https://api.hubapi.com/crm/v3/objects/notes', {
            method: 'POST',
            headers,
            body: JSON.stringify({
                properties: {
                    hs_timestamp: new Date().toISOString(),
                    hs_note_body: `Conversation avec Luke (chatbot du site)\n\n${transcript(lead)}`.slice(0, 60000),
                },
                associations: [{
                    to: { id: contactId },
                    types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }],
                }],
            }),
        });
        if (!note.ok) console.error(`[luke-contact] HubSpot note ${note.status}: ${(await note.text()).slice(0, 300)}`);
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
    const hubspotToken = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
    const slackUrl = process.env.SLACK_WEBHOOK_URL;
    if (hubspotToken) destinations.push(['hubspot', () => sendToHubSpot(lead!, hubspotToken)]);
    if (slackUrl) destinations.push(['slack', () => sendToSlack(lead!, slackUrl)]);

    if (!destinations.length) {
        console.error('[luke-contact] no destination configured (HUBSPOT_PRIVATE_APP_TOKEN, SLACK_WEBHOOK_URL): lead not saved');
        return NextResponse.json({ success: false, error: 'NOT_CONFIGURED' }, { status: 503 });
    }

    const results = await Promise.allSettled(destinations.map(([, send]) => send()));
    results.forEach((r, i) => {
        if (r.status === 'rejected') console.error(`[luke-contact] ${destinations[i][0]} failed:`, r.reason instanceof Error ? r.reason.message : r.reason);
    });
    const delivered = results.some((r) => r.status === 'fulfilled');
    return NextResponse.json({ success: delivered }, { status: delivered ? 200 : 502 });
}
