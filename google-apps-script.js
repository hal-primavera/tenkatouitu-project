/**
 * Google Apps Script for Tenka Touitsu Project
 * 
 * Instructions:
 * 1. Open your Google Sheet.
 * 2. Go to Extensions > Apps Script.
 * 3. Delete any default code and paste this entire script.
 * 4. Save and Click "Deploy" > "New deployment".
 * 5. Select type "Web app".
 * 6. Set "Who has access" to "Anyone".
 * 7. Click "Deploy" and copy the "Web App URL".
 * 8. Use this URL in your script.js file.
 */

function doPost(e) {
    const lock = LockService.getScriptLock();
    lock.tryLock(10000);

    try {
        const doc = SpreadsheetApp.getActiveSpreadsheet();
        const sheet = doc.getActiveSheet();

        // Parse the data
        const data = JSON.parse(e.postData.contents);

        // Add Timestamp
        const timestamp = new Date();

        // Append Row
        // Columns: Timestamp, Name, Email, Prefecture, Role, Pledge
        sheet.appendRow([
            timestamp,
            data.name,
            data.email,
            data.prefecture,
            data.role,
            data.pledge
        ]);

        return ContentService
            .createTextOutput(JSON.stringify({ 'result': 'success' }))
            .setMimeType(ContentService.MimeType.JSON);

    } catch (e) {
        return ContentService
            .createTextOutput(JSON.stringify({ 'result': 'error', 'error': e }))
            .setMimeType(ContentService.MimeType.JSON);

    } finally {
        lock.releaseLock();
    }
}

// Handle CORS for GET requests (optional but good for testing)
function doGet(e) {
    return ContentService
        .createTextOutput(JSON.stringify({ 'result': 'success', 'message': 'GET request received' }))
        .setMimeType(ContentService.MimeType.JSON);
}
