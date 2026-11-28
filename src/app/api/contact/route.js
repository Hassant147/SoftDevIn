import { NextResponse } from 'next/server';
import { leadSchema, SUPPORT_EMAIL } from '../../../lib/contact';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_TO = SUPPORT_EMAIL;
const DEFAULT_FROM = 'SoftDevIn Website <onboarding@resend.dev>';

const SEND_FAILED_MESSAGE = `We could not send your request right now. Please email ${SUPPORT_EMAIL}.`;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success and send nothing.
  if (typeof body?.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', fieldErrors },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set. Lead was not sent.');
    return NextResponse.json(
      { ok: false, error: SEND_FAILED_MESSAGE },
      { status: 503 },
    );
  }

  const lead = parsed.data;
  const valueOrNone = (value) => (value && value.trim() ? value : '(not provided)');

  const text = [
    `New lead from the SoftDevIn website (source: ${lead.source}).`,
    '',
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${valueOrNone(lead.phone)}`,
    `Company: ${valueOrNone(lead.company)}`,
    `Service: ${valueOrNone(lead.service)}`,
    `Project type: ${valueOrNone(lead.projectType)}`,
    `Budget: ${valueOrNone(lead.budget)}`,
    `Timeline: ${valueOrNone(lead.timeline)}`,
    `Source: ${lead.source}`,
    '',
    'Message:',
    valueOrNone(lead.message),
  ].join('\n');

  const subjectName = lead.name.replace(/[\r\n]+/g, ' ').slice(0, 100);

  let res;
  try {
    res = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
        to: [process.env.CONTACT_TO_EMAIL || DEFAULT_TO],
        reply_to: lead.email,
        subject: `New lead: ${subjectName} (${lead.source})`,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
  } catch (error) {
    console.error('[contact] Resend request failed:', error?.name || 'unknown error');
    return NextResponse.json({ ok: false, error: SEND_FAILED_MESSAGE }, { status: 502 });
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    console.error('[contact] Resend responded with status', res.status, detail.slice(0, 300));
    return NextResponse.json({ ok: false, error: SEND_FAILED_MESSAGE }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
