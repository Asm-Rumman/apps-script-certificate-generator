/**
 * Batch certificate generator: one PDF per row of a Google Sheet, made from a Google Docs template.
 *
 * Setup:
 * 1. Make a Google Doc template containing placeholders such as {{Name}} and {{Course}}.
 * 2. In the Sheet, row 1 holds headers that match the placeholder names (Name, Course, Email ...).
 * 3. Fill in TEMPLATE_DOC_ID and OUTPUT_FOLDER_ID below, then use the "Certificates" menu.
 */
const TEMPLATE_DOC_ID = 'PASTE_TEMPLATE_DOC_ID';
const OUTPUT_FOLDER_ID = 'PASTE_DRIVE_FOLDER_ID';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Certificates')
    .addItem('Generate PDFs for all rows', 'generateCertificates')
    .addToUi();
}

function generateCertificates() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  const statusCol = headers.indexOf('Status') + 1 || headers.length + 1;
  if (headers.indexOf('Status') === -1) sheet.getRange(1, statusCol).setValue('Status');

  const folder = DriveApp.getFolderById(OUTPUT_FOLDER_ID);
  let created = 0;
  for (let r = 1; r < values.length; r++) {
    if (values[r][statusCol - 1] === 'Done') continue; // already generated
    const row = {};
    headers.forEach((h, i) => (row[h] = values[r][i]));
    if (!row[headers[0]]) continue; // skip empty rows
    makeCertificate(row, folder);
    sheet.getRange(r + 1, statusCol).setValue('Done');
    created++;
  }
  SpreadsheetApp.getActive().toast(created + ' certificate(s) created.');
}

/** Copies the template, replaces {{Header}} placeholders, saves a PDF and removes the copy. */
function makeCertificate(row, folder) {
  const copy = DriveApp.getFileById(TEMPLATE_DOC_ID).makeCopy('temp-' + row[Object.keys(row)[0]]);
  const doc = DocumentApp.openById(copy.getId());
  const body = doc.getBody();
  Object.keys(row).forEach((key) => body.replaceText('\\{\\{' + key + '\\}\\}', String(row[key])));
  doc.saveAndClose();
  const pdf = copy.getAs('application/pdf').setName('Certificate - ' + row[Object.keys(row)[0]] + '.pdf');
  folder.createFile(pdf);
  copy.setTrashed(true);
}
