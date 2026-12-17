/**
 * Can the enquiry form still save leads? Answers 200 when every channel that can be checked without sending a lead
 * works, 503 when one does not (or none is set up). Checked:
 *   - ARA CRM: the intake key is accepted. The check fills in the CRM's hidden bot field, so the CRM answers
 *     without saving anything (no test lead)
 *   - email (Resend): the API key is still accepted
 * A scheduled GitHub workflow (.github/workflows/enquiry-check.yml) calls this on the live site every few hours and
 * emails the site owner when it fails. The answer names failed channels and status codes only, never settings.
 * A good result is reused for 5 minutes and a failed one for 30 seconds, so calling it often costs nothing.
 */

export const dynamic = 'force-dynamic';

type Report = { ok: boolean; checks: Record<string, string> };
let last: { at: number; report: Report } | undefined;

async function check(): Promise<Report> {
  const checks: Record<string, string> = {};

  const { CRM_INTAKE_URL, CRM_INTAKE_KEY } = process.env;
  if (CRM_INTAKE_URL && CRM_INTAKE_KEY) {
    try {
      const response = await fetch(CRM_INTAKE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Intake-Key': CRM_INTAKE_KEY },
        body: JSON.stringify({ name: 'Connection check', company: 'health-check' }),
        signal: AbortSignal.timeout(10_000),
      });
      checks.crm = response.ok ? 'ok' : `failed: ${response.status}`;
    } catch (error) {
      checks.crm = `failed: ${(error as Error)?.message}`;
    }
  }

  const { RESEND_API_KEY, LEAD_EMAIL_TO } = process.env;
  if (RESEND_API_KEY && LEAD_EMAIL_TO) {
    try {
      const response = await fetch('https://api.resend.com/domains', {
        headers: { Authorization: `Bearer ${RESEND_API_KEY}` },
        signal: AbortSignal.timeout(10_000),
      });
      // 401/403 mean the key no longer works; anything else means the service accepted it.
      checks.email = response.status === 401 || response.status === 403 ? `failed: ${response.status}` : 'ok';
    } catch (error) {
      checks.email = `failed: ${(error as Error)?.message}`;
    }
  }

  if (process.env.LEAD_WEBHOOK_URL) checks.webhook = 'set up (not checked)';
  if (process.env.SALESFORCE_WEB_TO_LEAD_OID) checks.salesforce = 'set up (not checked)';

  const values = Object.values(checks);
  const ok = values.length > 0 && values.every((value) => !value.startsWith('failed'));
  if (!values.length) checks.setup = 'failed: no channel is set up';
  return { ok, checks };
}

export async function GET() {
  const ttl = last?.report.ok ? 5 * 60_000 : 30_000;
  if (!last || Date.now() - last.at > ttl) last = { at: Date.now(), report: await check() };
  const { report } = last;
  if (!report.ok) console.error('[enquiry] health check failed:', JSON.stringify(report.checks));
  return Response.json(report, { status: report.ok ? 200 : 503, headers: { 'Cache-Control': 'no-store' } });
}
