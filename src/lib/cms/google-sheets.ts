import crypto from 'crypto';
import type { CmsDatabase, CmsTabName } from './types';
import { TAB_COLUMNS } from './defaults';

const TABS: CmsTabName[] = [
  'site_settings',
  'services',
  'projects',
  'process_steps',
  'why_nexova',
  'packages',
  'testimonials',
  'inquiries',
];

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

async function getServiceAccountToken(): Promise<string> {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const rawKey = process.env.GOOGLE_PRIVATE_KEY;
  if (!email || !rawKey) {
    throw new Error('Missing Google Service Account credentials');
  }
  const privateKey = rawKey.replace(/\\n/g, '\n');
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = base64UrlEncode(
    JSON.stringify({
      iss: email,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    })
  );
  const unsigned = `${header}.${payload}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  const signature = base64UrlEncode(signer.sign(privateKey));
  const jwt = `${unsigned}.${signature}`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
    cache: 'no-store',
  });

  if (!tokenRes.ok) {
    throw new Error(`Google OAuth token error: ${tokenRes.status}`);
  }
  const tokenJson = (await tokenRes.json()) as { access_token: string };
  return tokenJson.access_token;
}

function matrixToObjects<T extends Record<string, string>>(values: string[][]): T[] {
  if (!values || values.length < 2) return [];
  const headers = values[0].map((h) => String(h).trim());
  const rows: T[] = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (!row || row.every((c) => String(c ?? '').trim() === '')) continue;
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = row[idx] !== undefined ? String(row[idx]) : '';
    });
    rows.push(obj as T);
  }
  return rows;
}

export async function readAllFromServiceAccount(): Promise<CmsDatabase> {
  const sheetId = process.env.GOOGLE_SHEETS_ID;
  if (!sheetId) throw new Error('Missing GOOGLE_SHEETS_ID');
  const token = await getServiceAccountToken();
  const ranges = TABS.map((t) => `ranges=${encodeURIComponent(`${t}!A1:Z500`)}`).join('&');
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values:batchGet?${ranges}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    }
  );
  if (!res.ok) {
    throw new Error(`Google Sheets API read failed: ${res.status}`);
  }
  const json = (await res.json()) as { valueRanges: Array<{ values?: string[][] }> };
  const result = {} as Record<CmsTabName, unknown[]>;
  TABS.forEach((tab, idx) => {
    result[tab] = matrixToObjects(json.valueRanges?.[idx]?.values ?? []);
  });
  return result as unknown as CmsDatabase;
}

export async function writeTabWithServiceAccount(
  tab: CmsTabName,
  rows: Record<string, string>[]
): Promise<void> {
  const sheetId = process.env.GOOGLE_SHEETS_ID;
  if (!sheetId) throw new Error('Missing GOOGLE_SHEETS_ID');
  const token = await getServiceAccountToken();
  const headers = TAB_COLUMNS[tab];
  const matrix = [headers, ...rows.map((r) => headers.map((h) => String(r[h] ?? '')))];

  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${encodeURIComponent(`${tab}!A1:Z500`)}:clear`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    }
  );

  const putRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${encodeURIComponent(`${tab}!A1`)}?valueInputOption=USER_ENTERED`,
    {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values: matrix }),
      cache: 'no-store',
    }
  );
  if (!putRes.ok) {
    throw new Error(`Google Sheets API write failed: ${putRes.status}`);
  }
}

export async function appendRowWithServiceAccount(
  tab: CmsTabName,
  row: Record<string, string>
): Promise<void> {
  const sheetId = process.env.GOOGLE_SHEETS_ID;
  if (!sheetId) throw new Error('Missing GOOGLE_SHEETS_ID');
  const token = await getServiceAccountToken();
  const headers = TAB_COLUMNS[tab];
  const values = [headers.map((h) => String(row[h] ?? ''))];
  const res = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${encodeURIComponent(`${tab}!A1`)}:append?valueInputOption=USER_ENTERED`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ values }),
      cache: 'no-store',
    }
  );
  if (!res.ok) {
    throw new Error(`Google Sheets API append failed: ${res.status}`);
  }
}

export async function readAllFromAppsScript(): Promise<CmsDatabase> {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL;
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET ?? '';
  if (!url) throw new Error('Missing GOOGLE_APPS_SCRIPT_URL');
  const sep = url.includes('?') ? '&' : '?';
  const res = await fetch(`${url}${sep}secret=${encodeURIComponent(secret)}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Apps Script read failed: ${res.status}`);
  const json = (await res.json()) as { ok: boolean; data?: CmsDatabase; error?: string };
  if (!json.ok || !json.data) throw new Error(json.error || 'Apps Script invalid response');
  return json.data;
}

export async function writeTabWithAppsScript(
  tab: CmsTabName,
  rows: Record<string, string>[]
): Promise<void> {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL;
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET ?? '';
  if (!url) throw new Error('Missing GOOGLE_APPS_SCRIPT_URL');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, action: 'replace', tab, rows }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Apps Script write failed: ${res.status}`);
  const json = (await res.json()) as { ok: boolean; error?: string };
  if (!json.ok) throw new Error(json.error || 'Apps Script write error');
}

export async function appendRowWithAppsScript(
  tab: CmsTabName,
  row: Record<string, string>
): Promise<void> {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL;
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET ?? '';
  if (!url) throw new Error('Missing GOOGLE_APPS_SCRIPT_URL');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret, action: 'append', tab, row }),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Apps Script append failed: ${res.status}`);
  const json = (await res.json()) as { ok: boolean; error?: string };
  if (!json.ok) throw new Error(json.error || 'Apps Script append error');
}
