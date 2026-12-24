import { NextResponse } from 'next/server';
import { cleanString, guard } from '@/lib/api-guard';
import { deliverLead, EMAIL_RE, PHONE_RE } from '@/lib/leads';

/**
 * Receives the diagnostic form, step by step, and saves it in Byou (and Slack):
 *  - step "contact" (end of step 3): the need, the tools and who the visitor is. The contact is
 *    created in Byou here, so a visitor who stops at step 4 is not lost.
 *  - step "rdv" (step 4): booking a slot or asking to be called back, with the phone number.
 * Steps 1 and 2 are sent with step 3: before the email, Byou has no contact to attach them to.
 */

const NEEDS = ['Agent IA', 'App ou site', 'CRM', 'Je ne sais pas'];
const TOOLS = ['HubSpot', 'Salesforce', 'Pennylane', 'Autre'];

function pick(values: unknown, allowed: string[]): string[] {
  return Array.isArray(values) ? allowed.filter((a) => values.includes(a)) : [];
}

export async function POST(req: Request) {
  const blocked = guard(req, { name: 'diagnostic', limit: 8, windowMs: 10 * 60_000, maxBodyBytes: 10_000 });
  if (blocked) return blocked;

  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'INVALID_DATA' }, { status: 400 });
  }

  const email = cleanString(body?.email, 200)?.toLowerCase() ?? null;
  // Random id made by the browser for this form: the same step sent twice is recorded once.
  const session = cleanString(body?.session, 64)?.replace(/[^\w-]/g, '') ?? null;
  if (!email || !EMAIL_RE.test(email) || !session) {
    return NextResponse.json({ ok: false, error: 'INVALID_DATA' }, { status: 400 });
  }

  if (body?.step === 'contact') {
    const firstName = cleanString(body?.firstName, 80);
    const lastName = cleanString(body?.lastName, 80);
    const company = cleanString(body?.company, 120);
    const needs = pick(body?.needs, NEEDS);
    const tools = pick(body?.tools, TOOLS);
    const details = cleanString(body?.details, 1500) ?? '';
    const otherTools = cleanString(body?.otherTools, 200) ?? '';
    if (!firstName || !lastName || !company || !needs.length) {
      return NextResponse.json({ ok: false, error: 'INVALID_DATA' }, { status: 400 });
    }
    const saved = await deliverLead({
      email,
      firstName,
      lastName,
      company,
      event: 'Demande de diagnostic',
      messageId: `diag-${session}-contact`,
      properties: {
        canal: 'Formulaire de diagnostic du site hubeasy.fr',
        besoin: needs.join(', '),
        outils: [...tools, otherTools].filter(Boolean).join(', '),
        details,
        entreprise: company,
      },
    });
    return NextResponse.json({ ok: saved }, { status: saved ? 200 : 502 });
  }

  if (body?.step === 'rdv') {
    const choice = body?.choice === 'rappel' ? 'rappel' : body?.choice === 'creneau' ? 'creneau' : null;
    const phone = cleanString(body?.phone, 25);
    if (!choice || (choice === 'rappel' && (!phone || !PHONE_RE.test(phone)))) {
      return NextResponse.json({ ok: false, error: 'INVALID_DATA' }, { status: 400 });
    }
    const saved = await deliverLead({
      email,
      phone: phone ?? undefined,
      event: choice === 'rappel' ? 'Diagnostic : rappel demandé' : 'Diagnostic : prise de rendez-vous',
      messageId: `diag-${session}-rdv-${choice}`,
      properties: {
        canal: 'Formulaire de diagnostic du site hubeasy.fr',
        choix: choice === 'rappel' ? 'Être rappelé' : 'Choisir un créneau',
        ...(phone ? { telephone: phone } : {}),
      },
    });
    return NextResponse.json({ ok: saved }, { status: saved ? 200 : 502 });
  }

  return NextResponse.json({ ok: false, error: 'INVALID_DATA' }, { status: 400 });
}
