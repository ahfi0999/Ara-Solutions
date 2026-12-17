import { getProgram } from '@/content/programs';
import {
  ADVISOR_OPENING,
  DISCLOSURE_VERSION,
  validateAdvisorRequest,
  type TeamMessage,
} from '@/lib/advisor-chat';
import { crmPhone, crmSettings, pageUrl, withRetry } from '@/lib/crm';

/**
 * Ask ARA's "Talk to an Advisor" (the website chat in the ARA CRM, as Edify's websites do it). Three actions:
 *
 *   { action: "request", name, phone, email?, replyChannels, updatesByEmail, updatesByWhatsapp, question, answer,
 *     page }   -> { ok, token, expiresAt }
 *       A CRM lead (source "Website chat") and a website chat in the CRM Inbox, opened with the visitor's latest
 *       question; Ask ARA's answer goes with it for the team only. The token lets this browser read and write that
 *       chat for 7 days.
 *   { action: "poll", token }        -> { ok, messages: [{ id, from: "visitor" | "team", body, sentAt }] }
 *   { action: "send", token, body }  -> { ok }
 *
 * The CRM key stays on this server (lib/crm). An expired or unknown chat answers 410, so the browser can start again.
 */

export const dynamic = 'force-dynamic';

const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 }; // advisor requests per visitor IP
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

const TOKEN = /^[A-Za-z0-9_-]{40,60}$/;
const fail = (status: number, message: string) => Response.json({ ok: false, message }, { status });

type Crm = NonNullable<ReturnType<typeof crmSettings>>;

async function requestAdvisor(crm: Crm, body: Record<string, unknown>, ip: string) {
  if (rateLimited(ip))
    return fail(429, 'Too Many Requests. Please Try Again in a Few Minutes, or WhatsApp Our Team.');
  const { data, errors } = validateAdvisorRequest(body);
  if (!data) return Response.json({ ok: false, errors }, { status: 422 });
  // Honeypot filled in: almost certainly a bot. Answer like a success without a chat.
  if (data.company) return Response.json({ ok: true, token: null });

  const programSlug = data.page.match(/^\/training-placement\/([^/]+)/)?.[1];
  const marketing = { email: data.updatesByEmail, whatsapp: data.updatesByWhatsapp };
  const submissionId = crypto.randomUUID();
  const payload = {
    submissionId,
    name: data.name,
    email: data.email || undefined,
    ...crmPhone(data.phone),
    source: 'web',
    sourceLabel: 'Website chat',
    leadType: 'ai_advisor',
    pageUrl: pageUrl(data.page),
    programName: programSlug ? getProgram(programSlug)?.name : undefined,
    notes: data.question ? `Asked Ask ARA: ${data.question}` : undefined,
    metadata: {
      receivedAt: new Date().toISOString(),
      contactRequested: true,
      advisorQuestion: data.question || ADVISOR_OPENING,
      advisorRecommendation: data.answer || undefined,
    },
    communicationPreferences: {
      version: 1,
      responseChannels: data.replyChannels,
      marketing,
      disclosureVersion: DISCLOSURE_VERSION,
    },
    consentChannels: (['email', 'whatsapp'] as const).filter((channel) => marketing[channel]),
  };

  try {
    // The same submission ID on every try: a retry after a timeout never makes a second lead.
    const chat = await withRetry('advisor crm', async () => {
      const response = await fetch(crm.intakeUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Intake-Key': crm.key },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`crm responded ${response.status}`);
      const result = await response.json();
      if (!result?.webChat?.token) throw new Error('crm returned no chat');
      return result.webChat as { token: string; expiresAt: string };
    });
    return Response.json({ ok: true, token: chat.token, expiresAt: chat.expiresAt });
  } catch {
    console.error(
      '[advisor] REQUEST NOT DELIVERED:',
      JSON.stringify({ name: data.name, phone: data.phone, page: data.page }),
    );
    return fail(502, 'We Could Not Reach Our Team Right Now.');
  }
}

/** One call to the CRM's website chat (poll or send) with this visitor's chat token. */
async function chatCall(crm: Crm, path: 'poll' | 'send', token: string, body?: unknown) {
  return fetch(`${crm.base}/website-chat/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Intake-Key': crm.key, 'X-Chat-Token': token },
    body: JSON.stringify(body ?? {}),
    signal: AbortSignal.timeout(10_000),
    cache: 'no-store',
  });
}

async function poll(crm: Crm, token: string) {
  const response = await chatCall(crm, 'poll', token);
  if (response.status === 401) return fail(410, 'This Chat Has Ended.');
  if (!response.ok) return fail(502, 'Could Not Load New Messages.');
  const result = await response.json();
  const messages: TeamMessage[] = (Array.isArray(result?.messages) ? result.messages : []).map(
    (message: { id: string; direction: string; body: string; sentAt: string }) => ({
      id: String(message.id),
      from: message.direction === 'outbound' ? 'team' : 'visitor',
      body: String(message.body ?? ''),
      sentAt: String(message.sentAt ?? ''),
    }),
  );
  return Response.json({ ok: true, messages }, { headers: { 'Cache-Control': 'no-store' } });
}

async function send(crm: Crm, token: string, raw: unknown) {
  const body = typeof raw === 'string' ? raw.trim().slice(0, 2000) : '';
  if (!body) return fail(400, 'Please Type a Message.');
  const response = await chatCall(crm, 'send', token, { body });
  if (response.status === 401) return fail(410, 'This Chat Has Ended.');
  if (response.status === 429) return fail(429, 'Please Wait a Moment Before Sending Another Message.');
  if (!response.ok) return fail(502, 'Your Message Was Not Sent. Please Try Again.');
  return Response.json({ ok: true });
}

export async function POST(request: Request) {
  const crm = crmSettings();
  if (!crm) return fail(503, 'Our Team Chat Is Not Connected Yet. Please WhatsApp or Call Us.');
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail(400, 'Invalid Request.');
  }
  const ip = (request.headers.get('x-forwarded-for') ?? 'local').split(',')[0].trim();
  if (body.action === 'request') return requestAdvisor(crm, body, ip);
  const token = typeof body.token === 'string' && TOKEN.test(body.token) ? body.token : '';
  if (!token) return fail(410, 'This Chat Has Ended.');
  try {
    if (body.action === 'poll') return await poll(crm, token);
    if (body.action === 'send') return await send(crm, token, body.body);
  } catch (error) {
    console.error(`[advisor] ${String(body.action)} failed:`, (error as Error).message);
    return fail(502, 'Could Not Reach Our Team Right Now.');
  }
  return fail(400, 'Invalid Request.');
}
