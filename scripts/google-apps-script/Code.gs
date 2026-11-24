/**
 * NEXOVA AGENCY — GOOGLE SHEETS CMS WEB APP BRIDGE (Code.gs)
 *
 * Setup (30 seconds):
 * 1. Open your Google Sheet: https://docs.google.com/spreadsheets/d/1ssC1FxiTMG-Osd7Jy0Uvia6uzmVA8ewy-oWI7cNyYOg/edit
 * 2. Go to Extensions -> Apps Script
 * 3. Paste this entire file into Code.gs and save.
 * 4. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 5. Copy the Web App URL into .env.local as GOOGLE_APPS_SCRIPT_URL
 *    and make sure SECRET_TOKEN matches GOOGLE_APPS_SCRIPT_SECRET.
 */

const SECRET_TOKEN = 'nexova-sheet-secret-2026';

const TABS = [
  'site_settings',
  'services',
  'projects',
  'process_steps',
  'why_nexova',
  'packages',
  'testimonials',
  'inquiries',
];

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function readSheetAsObjects(ss, tabName) {
  const sheet = ss.getSheetByName(tabName);
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0].map((h) => String(h).trim());
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (row.every((cell) => String(cell).trim() === '')) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = row[idx] !== undefined ? String(row[idx]) : '';
    });
    rows.push(obj);
  }
  return rows;
}

function writeObjectsToSheet(ss, tabName, rows) {
  let sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }
  const existingHeaders =
    sheet.getLastRow() >= 1
      ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map((h) => String(h).trim())
      : [];

  const headers =
    existingHeaders.length > 0
      ? existingHeaders
      : rows.length > 0
        ? Object.keys(rows[0])
        : [];

  if (headers.length === 0) return;

  const matrix = [headers];
  rows.forEach((obj) => {
    matrix.push(headers.map((h) => (obj[h] !== undefined && obj[h] !== null ? String(obj[h]) : '')));
  });

  sheet.clearContents();
  sheet.getRange(1, 1, matrix.length, headers.length).setValues(matrix);
}

function doGet(e) {
  try {
    const token = e && e.parameter ? e.parameter.secret : '';
    if (SECRET_TOKEN && token !== SECRET_TOKEN) {
      return jsonResponse({ ok: false, error: 'Unauthorized' });
    }
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const data = {};
    TABS.forEach((tab) => {
      data[tab] = readSheetAsObjects(ss, tab);
    });
    return jsonResponse({ ok: true, data: data, updatedAt: new Date().toISOString() });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    if (SECRET_TOKEN && body.secret !== SECRET_TOKEN) {
      return jsonResponse({ ok: false, error: 'Unauthorized' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const action = body.action;
    const tab = body.tab;

    if (!TABS.includes(tab)) {
      return jsonResponse({ ok: false, error: 'Invalid tab: ' + tab });
    }

    if (action === 'replace') {
      writeObjectsToSheet(ss, tab, Array.isArray(body.rows) ? body.rows : []);
      return jsonResponse({ ok: true, tab: tab });
    }

    if (action === 'append') {
      const sheet = ss.getSheetByName(tab);
      if (!sheet) return jsonResponse({ ok: false, error: 'Tab not found' });
      const headers = sheet
        .getRange(1, 1, 1, sheet.getLastColumn())
        .getValues()[0]
        .map((h) => String(h).trim());
      const rowObj = body.row || {};
      const values = headers.map((h) => (rowObj[h] !== undefined ? String(rowObj[h]) : ''));
      sheet.appendRow(values);
      return jsonResponse({ ok: true, tab: tab });
    }

    return jsonResponse({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}
