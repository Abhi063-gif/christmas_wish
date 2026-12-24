/**
 * Saves every email from the Christmas site as a new row in this Google Sheet.
 * Setup steps are in the project's README.
 */

// Must start with a letter or number, so a cell can never be read as a formula.
var EMAIL = /^[a-z0-9][a-z0-9._%+-]*@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

function doPost(e) {
  var data = (e && e.parameter) || {};
  var email = String(data.email || '').trim().toLowerCase();

  // "website" is a hidden field that only spam bots fill in.
  if (data.website || email.length > 254 || !EMAIL.test(email)) return reply({ ok: false, error: 'invalid' });

  // One at a time, so two people signing up together can't overwrite each other.
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Date', 'Email', 'Source']);
      sheet.setFrozenRows(1);
    }
    var rows = sheet.getLastRow() - 1;
    var saved = rows > 0 ? sheet.getRange(2, 2, rows, 1).getValues() : [];
    var known = saved.some(function (row) { return String(row[0]).toLowerCase() === email; });
    if (!known) sheet.appendRow([new Date(), email, 'Christmas site']);
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

/** Open the web app link in a browser to check it is running. */
function doGet() {
  return reply({ ok: true, message: 'The email list is connected.' });
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
