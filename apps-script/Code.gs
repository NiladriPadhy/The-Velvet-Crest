/**
 * The Velvet Crest — Enquiry sink (Google Apps Script Web App).
 *
 * Deploy: Extensions ▸ Apps Script, paste this file, set SHEET_ID, then
 *   Deploy ▸ New deployment ▸ Web app
 *     Execute as: Me
 *     Who has access: Anyone
 * Copy the /exec URL into data/site.ts (enquiryEndpoint) or the
 * NEXT_PUBLIC_ENQUIRY_ENDPOINT env var.
 *
 * Contract: specs/001-hotel-website/contracts/enquiry-endpoint.md
 */

const SHEET_ID = '1u7vQYZi_Wivrf1UyjUaW5c04Kn19QSN-gYCU0lS0YDI';
const SHEET_NAME = 'Enquiries';
const MIN_FILL_MS = 2000; // submit time-trap threshold (anti-spam)

const HEADERS = [
  'Submitted At',
  'Name',
  'Phone',
  'Email',
  'Room Type',
  'Preferred Branch',
  'Check-in',
  'Check-out',
  'Guests',
  'Message',
  'Source Page',
  'Status',
  'Notes',
];

function doGet() {
  // Diagnostic health check: confirms WHICH code is actually deployed.
  // `sheetConfigured` is true only when SHEET_ID has been set to a real value,
  // and `sheetIdTail` shows the last 6 chars so you can confirm the right sheet.
  return json_({
    ok: true,
    service: 'velvet-crest-enquiry',
    version: '2026-06-15-2',
    sheetConfigured: SHEET_ID !== 'PUT_YOUR_GOOGLE_SHEET_ID_HERE',
    sheetIdTail: SHEET_ID.slice(-6),
  });
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');

    // Anti-spam: honeypot must be empty; reject too-fast submissions silently.
    if (data.company) return json_({ ok: true });
    if (data._renderedAt && Date.now() - Number(data._renderedAt) < MIN_FILL_MS) {
      return json_({ ok: true });
    }

    // Server-side guard: phone is mandatory.
    if (!data.phone || String(data.phone).trim() === '') {
      return json_({ ok: false, error: 'Phone is required.' });
    }

    const sheet = getSheet_();
    sheet.appendRow([
      new Date().toISOString(),
      data.name || '',
      data.phone || '',
      data.email || '',
      data.roomType || '',
      data.preferredBranch || '',
      data.checkIn || '',
      data.checkOut || '',
      data.guests || '',
      data.message || '',
      data.sourcePage || '',
      'New',
      '',
    ]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
