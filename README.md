# Apps Script Certificate Generator

Generate a PDF certificate for each Google Sheets row from a Google Docs template.

## Features
- Template is a normal Google Doc with placeholders such as {{Name}} and {{Course}}
- Sheet headers decide which placeholders are filled
- Saves one PDF per row into a Drive folder and marks the row "Done" so it is not generated twice
- Custom "Certificates" menu in the sheet

## Setup
1. Create a Google Doc certificate design with placeholders like {{Name}} and {{Course}}.
2. In a Google Sheet, put matching headers in row 1 (Name, Course ...) and one person per row.
3. Extensions > Apps Script: paste Code.gs and fill in TEMPLATE_DOC_ID and OUTPUT_FOLDER_ID (the long ID in each URL).
4. Reload the sheet and choose Certificates > Generate PDFs for all rows. Approve the permissions on the first run.

## Note
The script was syntax-checked locally only; it needs Google Drive access, so test with two or three rows in your own account first.
