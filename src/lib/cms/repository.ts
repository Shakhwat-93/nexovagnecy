import fs from 'fs/promises';
import path from 'path';
import type { CmsBackendMode, CmsDatabase, CmsResponse, CmsTabName, InquiryItem } from './types';
import { DEFAULT_CMS_DATA } from './defaults';
import {
  appendRowWithAppsScript,
  appendRowWithServiceAccount,
  readAllFromAppsScript,
  readAllFromServiceAccount,
  writeTabWithAppsScript,
  writeTabWithServiceAccount,
} from './google-sheets';

const FALLBACK_PATH = path.join(process.cwd(), 'data', 'cms-fallback.json');

export function detectCmsMode(): CmsBackendMode {
  if (process.env.GOOGLE_APPS_SCRIPT_URL?.trim()) return 'apps-script';
  if (
    process.env.GOOGLE_SHEETS_ID?.trim() &&
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim() &&
    process.env.GOOGLE_PRIVATE_KEY?.trim()
  ) {
    return 'service-account';
  }
  return 'local-json';
}

async function readLocalFallback(): Promise<CmsDatabase> {
  try {
    const raw = await fs.readFile(FALLBACK_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<CmsDatabase>;
    return {
      site_settings: parsed.site_settings ?? DEFAULT_CMS_DATA.site_settings,
      services: parsed.services ?? DEFAULT_CMS_DATA.services,
      projects: parsed.projects ?? DEFAULT_CMS_DATA.projects,
      process_steps: parsed.process_steps ?? DEFAULT_CMS_DATA.process_steps,
      why_nexova: parsed.why_nexova ?? DEFAULT_CMS_DATA.why_nexova,
      packages: parsed.packages ?? DEFAULT_CMS_DATA.packages,
      testimonials: parsed.testimonials ?? DEFAULT_CMS_DATA.testimonials,
      inquiries: parsed.inquiries ?? [],
    };
  } catch {
    return structuredClone(DEFAULT_CMS_DATA);
  }
}

async function writeLocalFallback(data: CmsDatabase): Promise<void> {
  await fs.mkdir(path.dirname(FALLBACK_PATH), { recursive: true });
  await fs.writeFile(FALLBACK_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export function settingsToMap(rows: CmsDatabase['site_settings']): Record<string, string> {
  const map: Record<string, string> = {};
  for (const row of DEFAULT_CMS_DATA.site_settings) {
    map[row.key] = row.value;
  }
  for (const row of rows) {
    if (row.key) map[row.key] = row.value;
  }
  return map;
}

export async function getCmsContent(): Promise<CmsResponse> {
  const mode = detectCmsMode();
  const sheetId = process.env.GOOGLE_SHEETS_ID || '1ssC1FxiTMG-Osd7Jy0Uvia6uzmVA8ewy-oWI7cNyYOg';

  let data: CmsDatabase;
  try {
    if (mode === 'apps-script') {
      data = await readAllFromAppsScript();
    } else if (mode === 'service-account') {
      data = await readAllFromServiceAccount();
    } else {
      data = await readLocalFallback();
    }
  } catch {
    data = await readLocalFallback();
  }

  return {
    data,
    settings: settingsToMap(data.site_settings),
    mode,
    sheetId,
    updatedAt: new Date().toISOString(),
  };
}

export async function replaceCmsTab(
  tab: CmsTabName,
  rows: Record<string, string>[]
): Promise<{ mode: CmsBackendMode }> {
  const mode = detectCmsMode();

  if (mode === 'apps-script') {
    await writeTabWithAppsScript(tab, rows);
  } else if (mode === 'service-account') {
    await writeTabWithServiceAccount(tab, rows);
  }

  // Always keep local JSON mirror in sync during local/node environments
  try {
    const local = await readLocalFallback();
    (local as unknown as Record<string, unknown>)[tab] = rows;
    await writeLocalFallback(local);
  } catch {
    // Ignore read-only filesystem errors on serverless deployments when Google Sheets is active
  }

  return { mode };
}

export async function appendInquiry(
  inquiry: Omit<InquiryItem, 'id' | 'created_at' | 'status'>
): Promise<InquiryItem> {
  const record: InquiryItem = {
    id: `inq-${Date.now().toString(36)}`,
    created_at: new Date().toISOString(),
    name: inquiry.name,
    email: inquiry.email,
    service: inquiry.service,
    budget: inquiry.budget,
    message: inquiry.message,
    status: 'New',
  };

  const mode = detectCmsMode();
  if (mode === 'apps-script') {
    await appendRowWithAppsScript('inquiries', record as unknown as Record<string, string>);
  } else if (mode === 'service-account') {
    await appendRowWithServiceAccount('inquiries', record as unknown as Record<string, string>);
  }

  try {
    const local = await readLocalFallback();
    local.inquiries = [record, ...(local.inquiries ?? [])];
    await writeLocalFallback(local);
  } catch {
    // Read-only FS fallback
  }

  return record;
}
