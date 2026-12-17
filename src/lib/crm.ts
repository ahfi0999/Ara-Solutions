import { site } from '@/content/site';

/**
 * ARA CRM (360.arasolutions.in), server only: what the enquiry form and the Ask ARA "Talk to an Advisor" step share.
 * CRM_INTAKE_URL is the CRM's intake address (…/api/v1/leads/intake); the website chat endpoints sit next to it
 * (…/api/v1/website-chat/poll and /send). Every call carries CRM_INTAKE_KEY in X-Intake-Key, so the key never reaches
 * the browser.
 */

export function crmSettings() {
  const intakeUrl = process.env.CRM_INTAKE_URL || '';
  const key = process.env.CRM_INTAKE_KEY || '';
  if (!intakeUrl || !key) return null;
  return { intakeUrl, key, base: intakeUrl.replace(/\/leads\/intake\/?$/, '') };
}

/**
 * The phone as the CRM reads it: a 10-digit Indian number gets +91; 91XXXXXXXXXX and 0XXXXXXXXXX are Indian numbers
 * written with a prefix; a number typed with + (or any other length) keeps its own country code.
 */
export function crmPhone(phone: string): { phone: string; phoneCountryCode?: string } {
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

/** The full address of a page on the site, from its path. */
export function pageUrl(path: string) {
  try {
    return new URL(path || '/', site.url).toString();
  } catch {
    return site.url;
  }
}

/**
 * Tries one delivery again after 1 and then 3 seconds if it fails, so a brief outage does not lose the lead. No new
 * try starts once 12 seconds have passed, to answer the visitor in good time.
 */
export async function withRetry<T>(label: string, send: () => Promise<T>): Promise<T> {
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
      console.error(`[${label}] failed:`, (error as Error)?.message);
    }
  }
  throw lastError;
}
