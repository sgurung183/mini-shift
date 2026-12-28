// Saves Mini shift testers' notes to the sheet this script belongs to. Setup steps: feedback/README.md.
const TAB = 'Feedback';
const MOST_A_DAY = 100;
// The last four columns are for triage and stay empty here.
const COLUMNS = ['time', 'id', 'kind', 'note', 'question', 'door', 'screen', 'page', 'step', 'checked', 'picks', 'version', 'status', 'verdict', 'evidence', 'fix PR'];

function doPost(e) {
  let note;
  try { note = JSON.parse(e.postData.contents); } catch (error) { return answer(false); }
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!secret || !note || note.secret !== secret) return answer(false);

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(8000)) return answer(false);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(TAB) || book.insertSheet(TAB);
    if (!sheet.getLastRow()) sheet.appendRow(COLUMNS);
    const rows = sheet.getLastRow() - 1;
    const seen = rows ? sheet.getRange(2, 1, rows, 2).getValues() : [];
    // A retry of a note that did arrive is not written twice.
    if (seen.some(row => row[1] === note.id)) return answer(true);
    const now = new Date();
    const today = seen.filter(row => row[0] instanceof Date && now - row[0] < 864e5).length;
    if (today >= MOST_A_DAY) return answer(false);
    sheet.appendRow([now].concat(COLUMNS.slice(1, 12).map(name => asText(note[name]))));
    SpreadsheetApp.flush();
    return answer(true);
  } finally {
    lock.releaseLock();
  }
}

// A leading apostrophe keeps text as text, so a note such as =IMPORTDATA(...) can't run as a formula.
function asText(value) {
  return typeof value === 'string' && value ? "'" + value : value;
}

function answer(saved) {
  return ContentService.createTextOutput(JSON.stringify({saved: saved})).setMimeType(ContentService.MimeType.JSON);
}
