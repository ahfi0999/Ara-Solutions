import { site } from '@/content/site';
import { appendRow, deleteRowsBefore, ensureTab, type SheetConfig } from '@/lib/sheets';

/**
 * Saves Ask ARA conversations (server only): one row per question and answer in a "Chats" tab of the enquiries
 * Google Sheet, which is added on the first chat. GOOGLE_SHEETS_CHAT_ID puts them in a different spreadsheet and
 * GOOGLE_SHEETS_CHAT_TAB names another tab. Rows older than CHAT_KEEP_MONTHS are deleted, as the Privacy Policy
 * promises (checked on the first chat a server answers, then at most once a day).
 */

/** How long chats are kept. The Privacy Policy states the same period: change both together. */
export const CHAT_KEEP_MONTHS = 6;

/** The columns, with their widths in pixels. */
const COLUMNS = [
  ['Time (IST)', 130],
  ['Chat ID', 110],
  ['Page', 230],
  ['Visitor Asked', 320],
  ['Ask ARA Answered', 460],
  ['Phone or Email Shared', 190],
] as const;
const PHONE_COLUMN = 5;

const colour = (hex: string) => ({
  red: parseInt(hex.slice(1, 3), 16) / 255,
  green: parseInt(hex.slice(3, 5), 16) / 255,
  blue: parseInt(hex.slice(5, 7), 16) / 255,
});
const NAVY = colour('#1f2680'); // the logo's blue
const RED = colour('#e5232d'); // the logo's red
const WHITE = colour('#ffffff');

/**
 * The Chats tab's look: a red tab, a navy header with bold white names, set column widths, text that wraps and
 * starts at the top of each row, alternating row colours, a quiet Chat ID, and a green, bold cell wherever a
 * visitor shared a phone number or email, so those leads stand out.
 */
function chatTabStyle(tabId: number) {
  const columns = { sheetId: tabId, startColumnIndex: 0, endColumnIndex: COLUMNS.length };
  return [
    {
      updateSheetProperties: {
        properties: { sheetId: tabId, tabColor: RED, gridProperties: { frozenRowCount: 1 } },
        fields: 'tabColor,gridProperties.frozenRowCount',
      },
    },
    {
      repeatCell: {
        range: { ...columns, startRowIndex: 0, endRowIndex: 1 },
        cell: {
          userEnteredFormat: {
            backgroundColor: NAVY,
            textFormat: { bold: true, fontSize: 11, foregroundColor: WHITE },
            verticalAlignment: 'MIDDLE',
            wrapStrategy: 'WRAP',
          },
        },
        fields: 'userEnteredFormat(backgroundColor,textFormat,verticalAlignment,wrapStrategy)',
      },
    },
    {
      updateDimensionProperties: {
        range: { sheetId: tabId, dimension: 'ROWS', startIndex: 0, endIndex: 1 },
        properties: { pixelSize: 36 },
        fields: 'pixelSize',
      },
    },
    {
      repeatCell: {
        range: { ...columns, startRowIndex: 1 },
        cell: { userEnteredFormat: { verticalAlignment: 'TOP', wrapStrategy: 'WRAP' } },
        fields: 'userEnteredFormat(verticalAlignment,wrapStrategy)',
      },
    },
    {
      repeatCell: {
        range: { sheetId: tabId, startRowIndex: 1, startColumnIndex: 1, endColumnIndex: 2 },
        cell: {
          userEnteredFormat: {
            wrapStrategy: 'CLIP',
            textFormat: { fontSize: 9, foregroundColor: colour('#8a8fa3') },
          },
        },
        fields: 'userEnteredFormat(wrapStrategy,textFormat)',
      },
    },
    ...COLUMNS.map(([, pixelSize], index) => ({
      updateDimensionProperties: {
        range: { sheetId: tabId, dimension: 'COLUMNS', startIndex: index, endIndex: index + 1 },
        properties: { pixelSize },
        fields: 'pixelSize',
      },
    })),
    {
      addBanding: {
        bandedRange: {
          range: columns,
          rowProperties: { headerColor: NAVY, firstBandColor: WHITE, secondBandColor: colour('#f3f4fb') },
        },
      },
    },
    {
      addConditionalFormatRule: {
        index: 0,
        rule: {
          ranges: [
            {
              sheetId: tabId,
              startRowIndex: 1,
              startColumnIndex: PHONE_COLUMN,
              endColumnIndex: PHONE_COLUMN + 1,
            },
          ],
          booleanRule: {
            condition: { type: 'NOT_BLANK' },
            format: {
              backgroundColor: colour('#e6f4ea'),
              textFormat: { bold: true, foregroundColor: colour('#137333') },
            },
          },
        },
      },
    },
  ];
}

function chatSheet(): (SheetConfig & { tab: string }) | null {
  const sheetId = process.env.GOOGLE_SHEETS_CHAT_ID || process.env.GOOGLE_SHEETS_ID;
  const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY;
  if (!sheetId || !clientEmail || !privateKey) return null;
  return { sheetId, clientEmail, privateKey, tab: process.env.GOOGLE_SHEETS_CHAT_TAB || 'Chats' };
}

/** "2026-12-02 16:05", India time. It sorts as text, so the oldest rows are easy to find. */
export const istStamp = (date: Date) =>
  new Date(date.getTime() + 330 * 60_000).toISOString().slice(0, 16).replace('T', ' ');

const OWN_PHONES = new Set(
  [site.phone, site.training.phone].map((phone) => phone.replace(/\D/g, '').slice(-10)),
);

/** Mobile numbers (with or without +91 or 0) and email addresses in what the visitor typed, other than ARA's own. */
export function contactsIn(text: string) {
  const found = new Set<string>();
  for (const [match] of text.matchAll(/\+?\d[\d\s-]{8,16}\d/g)) {
    let digits = match.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    if (/^[6-9]\d{9}$/.test(digits) && !OWN_PHONES.has(digits)) {
      found.add(`+91 ${digits.slice(0, 5)} ${digits.slice(5)}`);
    }
  }
  for (const [match] of text.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)) {
    if (match.toLowerCase() !== site.email) found.add(match);
  }
  return [...found].join(', ');
}

let lastCleanup = 0;

/**
 * Deletes saved chats older than CHAT_KEEP_MONTHS (at most once a day per server). Ask ARA no longer saves new chats
 * (since 17 Dec 2026 a visitor who wants the team uses "Talk to an Advisor", which goes to the CRM), but the chat
 * route still calls this, so the rows saved before then are deleted on time, as the Privacy Policy says.
 */
export async function cleanOldChats() {
  const sheet = chatSheet();
  const now = Date.now();
  if (!sheet || now - lastCleanup < 24 * 60 * 60_000) return;
  lastCleanup = now;
  const tabId = await ensureTab(sheet, { header: COLUMNS.map(([name]) => name), style: chatTabStyle });
  const cutoff = new Date(now);
  cutoff.setMonth(cutoff.getMonth() - CHAT_KEEP_MONTHS);
  await deleteRowsBefore(sheet, tabId, istStamp(cutoff));
}

/** Adds one question and its answer to the Chats tab (nothing happens when the sheet is not configured). Unused now. */
export async function saveChatTurn(turn: { chatId: string; page: string; question: string; answer: string }) {
  const sheet = chatSheet();
  if (!sheet) return;
  const tabId = await ensureTab(sheet, {
    header: COLUMNS.map(([name]) => name),
    style: chatTabStyle,
  });
  const now = new Date();
  await appendRow(sheet, [
    istStamp(now),
    turn.chatId,
    turn.page,
    turn.question,
    turn.answer,
    contactsIn(turn.question),
  ]);
  if (now.getTime() - lastCleanup > 24 * 60 * 60_000) {
    lastCleanup = now.getTime();
    const cutoff = new Date(now);
    cutoff.setMonth(cutoff.getMonth() - CHAT_KEEP_MONTHS);
    await deleteRowsBefore(sheet, tabId, istStamp(cutoff)).catch((error: Error) =>
      console.error('[ask-ara] could not delete old chats:', error.message),
    );
  }
}
