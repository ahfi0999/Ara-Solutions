import { createSign } from 'node:crypto';

/**
 * Writes to a Google Sheet as a Google Cloud service account (server only). The sheet must be shared with the
 * service account's email as an Editor. No Google library needed: the account signs a short-lived token request
 * itself, and the token is reused until it expires.
 */

export type SheetConfig = {
  sheetId: string;
  clientEmail: string;
  /** The service account's private key; "\n" escapes (as stored in env files) are turned back into new lines. */
  privateKey: string;
  /** Tab to write to (default Sheet1, Google's name for a new sheet's first tab). */
  tab?: string;
};

const API = 'https://sheets.googleapis.com/v4/spreadsheets';
let cached: { token: string; expires: number } | undefined;

async function accessToken({ clientEmail, privateKey }: SheetConfig) {
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;
  const now = Math.floor(Date.now() / 1000);
  const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${encode({ alg: 'RS256', typ: 'JWT' })}.${encode({
    iss: clientEmail,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign('RSA-SHA256')
    .update(unsigned)
    .sign(privateKey.replace(/\\n/g, '\n'), 'base64url');
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${signature}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`google token responded ${response.status}`);
  const data = (await response.json()) as { access_token: string; expires_in: number };
  cached = { token: data.access_token, expires: Date.now() + data.expires_in * 1000 };
  return cached.token;
}

/** One call to the Sheets API (a GET, or a POST with a body unless `method` says PUT); throws on an error answer. */
async function sheetsApi<T>(config: SheetConfig, path: string, body?: object, method?: 'PUT'): Promise<T> {
  const response = await fetch(`${API}/${config.sheetId}${path}`, {
    method: method ?? (body ? 'POST' : 'GET'),
    headers: {
      Authorization: `Bearer ${await accessToken(config)}`,
      ...(body && { 'Content-Type': 'application/json' }),
    },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`google sheets responded ${response.status}`);
  return (await response.json()) as T;
}

const range = (tab: string, cells: string) => encodeURIComponent(`'${tab}'!${cells}`);

/** Adds one row below the last filled row. Values are stored exactly as given (never run as formulas). */
export async function appendRow(config: SheetConfig, row: string[]) {
  await sheetsApi(
    config,
    `/values/${range(config.tab ?? 'Sheet1', 'A1')}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    { values: [row] },
  );
}

/**
 * Writes `row` over row 1 of the tab (its header). Used by the enquiry self-check: writing the header that is
 * already there changes nothing, yet proves the site can still edit the sheet.
 */
export async function setHeader(config: SheetConfig & { tab: string }, row: string[]) {
  await sheetsApi(config, `/values/${range(config.tab, 'A1')}?valueInputOption=RAW`, { values: [row] }, 'PUT');
}

type TabInfo = { sheetId: number; title: string };
/** A tab as found: its id and title, and whether it already has its look (alternating colours mark that). */
type FoundTab = TabInfo & { styled: boolean };

async function findTab(config: SheetConfig, title: string): Promise<FoundTab | undefined> {
  const data = await sheetsApi<{ sheets?: { properties: TabInfo; bandedRanges?: unknown[] }[] }>(
    config,
    '?fields=sheets(properties(sheetId,title),bandedRanges(bandedRangeId))',
  );
  const sheet = data.sheets?.find((item) => item.properties.title === title);
  return sheet && { ...sheet.properties, styled: Boolean(sheet.bandedRanges?.length) };
}

export type TabSetup = {
  /** The first row, written when the tab is added. */
  header: string[];
  /**
   * Formatting requests for the tab (given its numeric id), sent once: when the tab is added, or to an existing
   * tab that has no alternating colours yet. They must include alternating colours (addBanding), so the look is
   * never applied twice.
   */
  style?: (tabId: number) => object[];
};

// The tabs this server already knows exist: "sheet id/tab name" -> the tab's numeric id (shared while pending).
const tabs = new Map<string, Promise<number>>();

/**
 * Makes sure the config's tab exists, adding it with a frozen header row if it does not, gives it its look, and
 * returns its numeric id (the Sheets API needs it to delete rows).
 */
export function ensureTab(config: SheetConfig & { tab: string }, setup: TabSetup): Promise<number> {
  const key = `${config.sheetId}/${config.tab}`;
  let ready = tabs.get(key);
  if (!ready) {
    ready = (async () => {
      let tab = await findTab(config, config.tab);
      if (!tab) {
        try {
          const added = await sheetsApi<{ replies?: { addSheet?: { properties: TabInfo } }[] }>(
            config,
            ':batchUpdate',
            {
              requests: [
                { addSheet: { properties: { title: config.tab, gridProperties: { frozenRowCount: 1 } } } },
              ],
            },
          );
          const id = added.replies?.[0]?.addSheet?.properties.sheetId;
          if (id === undefined) throw new Error('no tab id returned');
          await appendRow(config, setup.header);
          tab = { sheetId: id, title: config.tab, styled: false };
        } catch (error) {
          // Another server may have just added it.
          tab = await findTab(config, config.tab);
          if (!tab) throw error;
        }
      }
      if (!tab.styled && setup.style) {
        // Looks only: a failure is logged and never stops a row being saved.
        await sheetsApi(config, ':batchUpdate', { requests: setup.style(tab.sheetId) }).catch(
          (error: Error) => console.error(`[sheets] could not format the ${config.tab} tab:`, error.message),
        );
      }
      return tab.sheetId;
    })();
    tabs.set(key, ready);
    ready.catch(() => tabs.delete(key));
  }
  return ready;
}

/**
 * Deletes the rows under the header whose first cell (a "YYYY-MM-DD HH:MM" time) is earlier than `before`.
 * Rows are added in time order, so it stops at the first row that is newer (or not a time). Returns the count.
 */
export async function deleteRowsBefore(config: SheetConfig & { tab: string }, tabId: number, before: string) {
  const data = await sheetsApi<{ values?: string[][] }>(config, `/values/${range(config.tab, 'A2:A')}`);
  let count = 0;
  for (const [cell] of data.values ?? []) {
    if (typeof cell !== 'string' || !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(cell) || cell >= before) break;
    count += 1;
  }
  if (count > 0) {
    await sheetsApi(config, ':batchUpdate', {
      requests: [
        {
          deleteDimension: {
            range: { sheetId: tabId, dimension: 'ROWS', startIndex: 1, endIndex: 1 + count },
          },
        },
      ],
    });
  }
  return count;
}
