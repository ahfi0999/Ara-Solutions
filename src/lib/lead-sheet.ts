import { appendRow, ensureTab, setHeader } from '@/lib/sheets';

/**
 * The Google Sheet that enquiries are saved to: the Leads tab, or the tab GOOGLE_SHEETS_TAB names. If the tab is
 * missing it is added with its header row first, so a renamed or deleted tab never stops an enquiry being saved
 * (Dec 2026: the default "Sheet1" tab no longer existed and every enquiry failed).
 */

export const LEAD_HEADER = [
  'Received (IST)',
  'Name',
  'Phone',
  'Email',
  'Interested in',
  'I am a',
  'Message',
  'Page',
];

/** The sheet's settings, or undefined unless all three are set. */
export function leadSheet() {
  const sheetId = process.env.GOOGLE_SHEETS_ID;
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY;
  if (!sheetId || !clientEmail || !privateKey) return undefined;
  return { sheetId, clientEmail, privateKey, tab: process.env.GOOGLE_SHEETS_TAB || 'Leads' };
}

type LeadSheet = NonNullable<ReturnType<typeof leadSheet>>;

/** Adds one enquiry as a new row. */
export async function saveLeadRow(config: LeadSheet, row: string[]) {
  await ensureTab(config, { header: LEAD_HEADER });
  await appendRow(config, row);
}

/**
 * The self-check: the same steps as saving an enquiry (sign in, open the sheet, find or add the tab), then an edit
 * that changes nothing (the header written over itself), which proves the site may still edit the sheet.
 */
export async function checkLeadSheet(config: LeadSheet) {
  await ensureTab(config, { header: LEAD_HEADER });
  await setHeader(config, LEAD_HEADER);
}
