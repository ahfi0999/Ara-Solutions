import { allPrograms } from '@/content/programs';
import { site } from '@/content/site';
import { BACKGROUNDS, INTERESTS, enquirySummary, labelFor, validateEnquiry } from '@/lib/enquiry';

/**
 * Receives enquiry-form submissions and delivers them to every channel that is configured:
 *
 *   CRM_INTAKE_URL + CRM_INTAKE_KEY  ARA CRM (360.arasolutions.in): a new lead, or "enquired again" on an existing
 *                                    one. Sent server to server with the X-Intake-Key header; the key never
 *                                    reaches the browser.
 *   LEAD_WEBHOOK_URL                 JSON POST (Zapier, Make...)
 *   RESEND_API_KEY + LEAD_EMAIL_TO   Email via Resend (LEAD_EMAIL_FROM optional)
 *   SALESFORCE_WEB_TO_LEAD_OID       Salesforce Web-to-Lead (creates a Lead in your org)
 *
 * Enquiries no longer go to the Google Sheet: the CRM replaced it. (Ask ARA chats are still saved to the sheet.)
 * Each delivery is retried before it counts as failed, and the enquiry counts as sent when any one of them
 * succeeds. The CRM link is also checked every few hours (/api/enquiry/health, run by
 * .github/workflows/enquiry-check.yml), which emails the site owner if it fails.
 *
 * If nothing is configured the endpoint answers 503 NOT_CONFIGURED and the form tells the
 * visitor honestly, offering WhatsApp instead. It never pretends a lead was saved.
 */

export const dynamic = 'force-dynamic';

const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

type Lead = NonNullable<ReturnType<typeof validateEnquiry>['data']>;

async function toWebhook(url: string, lead: Lead, receivedAt: string) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      receivedAt,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      interest: labelFor(INTERESTS, lead.interest),
      background: labelFor(BACKGROUNDS, lead.background),
      message: lead.message,
      source: lead.source,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`webhook responded ${response.status}`);
}

async function toEmail(apiKey: string, to: string, lead: Lead) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      from: process.env.LEAD_EMAIL_FROM || 'ARA Website <onboarding@resend.dev>',
      to: to.split(',').map((address) => address.trim()),
      reply_to: lead.email || undefined,
      subject: `New enquiry${lead.interest ? `: ${labelFor(INTERESTS, lead.interest)}` : ''} - ${lead.name}`,
      text: `${enquirySummary(lead)}\nPage: ${lead.source}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`email responded ${response.status}`);
}

/**
 * The phone as the CRM reads it: a 10-digit Indian number gets +91; 91XXXXXXXXXX and 0XXXXXXXXXX are Indian numbers
 * written with a prefix; a number typed with + (or any other length) keeps its own country code.
 */
function crmPhone(phone: string): { phone: string; phoneCountryCode?: string } {
  const digits = phone.replace(/\D/g, '');
  if (!phone.trim().startsWith('+')) {
    if (digits.length === 10) return { phone: digits, phoneCountryCode: '+91' };
    if (digits.length === 12 && digits.startsWith('91'))
      return { phone: digits.slice(2), phoneCountryCode: '+91' };
    if (digits.length === 11 && digits.startsWith('0'))
      return { phone: digits.slice(1), phoneCountryCode: '+91' };
  }
  return { phone: `+${digits}` };
}

function pageUrl(source: string) {
  try {
    return new URL(source || '/', site.url).toString();
  } catch {
    return site.url;
  }
}

/**
 * ARA CRM website intake, in the format the CRM takes from Edify's websites. A course picked on the form becomes the
 * lead's program: its full name (not the shorter menu label) is what the CRM catalogue matches; a staffing service
 * or "not sure" goes in the notes. The submission ID is made once per enquiry, so a retry after a timeout never
 * creates a second lead.
 */
async function toCrm(url: string, key: string, lead: Lead, receivedAt: string, submissionId: string) {
  const interest = INTERESTS.find((item) => item.value === lead.interest);
  const course =
    interest?.group === 'Training & Placement'
      ? (allPrograms.find((program) => program.slug === interest.value)?.name ?? interest.label)
      : undefined;
  const background = lead.background ? labelFor(BACKGROUNDS, lead.background) : '';
  const notes = [
    lead.message,
    interest && !course && `Interested in: ${interest.label}`,
    background && `Background: ${background}`,
  ]
    .filter(Boolean)
    .join('\n');
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Intake-Key': key },
    body: JSON.stringify({
      submissionId,
      name: lead.name,
      email: lead.email || undefined,
      ...crmPhone(lead.phone),
      source: 'web',
      sourceLabel: 'Website form',
      pageUrl: pageUrl(lead.source),
      programName: course,
      notes: notes || undefined,
      metadata: {
        receivedAt,
        interest: interest?.label ?? null,
        background: background || null,
        consentToContact: lead.consent,
      },
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`crm responded ${response.status}`);
}

/**
 * Tries one delivery again after 1 and then 3 seconds if it fails, so a brief outage at Google or the email service
 * does not lose the lead. No new try starts once 12 seconds have passed, to answer the visitor in good time.
 */
async function withRetry(label: string, send: () => Promise<void>) {
  const started = Date.now();
  let lastError: unknown;
  for (const pause of [0, 1000, 3000]) {
    if (pause) {
      if (Date.now() - started + pause > 12_000) break;
      await new Promise((resolve) => setTimeout(resolve, pause));
    }
    try {
      return await send();
    } catch (error) {
      lastError = error;
      console.error(`[enquiry] ${label} failed:`, (error as Error)?.message);
    }
  }
  throw lastError;
}

async function toSalesforce(oid: string, lead: Lead) {
  const [first, ...rest] = lead.name.split(' ');
  const form = new URLSearchParams({
    oid,
    first_name: rest.length ? first : '',
    last_name: rest.length ? rest.join(' ') : first,
    phone: lead.phone,
    email: lead.email,
    lead_source: 'Website',
    description: `${enquirySummary(lead)}\nPage: ${lead.source}`,
  });
  const response = await fetch('https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form,
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`salesforce responded ${response.status}`);
}

export async function POST(request: Request) {
  const ip = (request.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim();
  if (rateLimited(ip)) {
    return Response.json(
      {
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too Many Submissions. Please Try Again in a Few Minutes.',
      },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, code: 'BAD_REQUEST', message: 'Invalid Request.' }, { status: 400 });
  }

  const { data, errors } = validateEnquiry(body);
  if (!data) return Response.json({ ok: false, code: 'INVALID', errors }, { status: 422 });

  // Honeypot filled in: almost certainly a bot. Accept silently without delivering.
  if (data.website) return Response.json({ ok: true });

  const receivedAt = new Date().toISOString();
  const deliveries: Promise<void>[] = [];
  const {
    CRM_INTAKE_URL,
    CRM_INTAKE_KEY,
    LEAD_WEBHOOK_URL,
    RESEND_API_KEY,
    LEAD_EMAIL_TO,
    SALESFORCE_WEB_TO_LEAD_OID,
  } = process.env;
  if (CRM_INTAKE_URL && CRM_INTAKE_KEY) {
    const submissionId = crypto.randomUUID();
    deliveries.push(
      withRetry('crm', () => toCrm(CRM_INTAKE_URL, CRM_INTAKE_KEY, data, receivedAt, submissionId)),
    );
  }
  if (LEAD_WEBHOOK_URL)
    deliveries.push(withRetry('webhook', () => toWebhook(LEAD_WEBHOOK_URL, data, receivedAt)));
  if (RESEND_API_KEY && LEAD_EMAIL_TO)
    deliveries.push(withRetry('email', () => toEmail(RESEND_API_KEY, LEAD_EMAIL_TO, data)));
  if (SALESFORCE_WEB_TO_LEAD_OID)
    deliveries.push(withRetry('salesforce', () => toSalesforce(SALESFORCE_WEB_TO_LEAD_OID, data)));

  if (deliveries.length === 0) {
    return Response.json(
      { ok: false, code: 'NOT_CONFIGURED', message: 'Online Enquiries Are Not Connected Yet.' },
      { status: 503 },
    );
  }

  const results = await Promise.allSettled(deliveries);
  const delivered = results.filter((result) => result.status === 'fulfilled').length;
  if (delivered === 0) {
    // Every channel failed even after retrying: log the lead itself, so it can still be recovered from the logs.
    console.error('[enquiry] LEAD NOT DELIVERED:', JSON.stringify({ receivedAt, ...data }));
    return Response.json(
      { ok: false, code: 'DELIVERY_FAILED', message: 'We Could Not Send Your Enquiry Right Now.' },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
