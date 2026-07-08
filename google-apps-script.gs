/**
 * SmartPOS — Réception des leads dans Google Sheets
 *
 * INSTALLATION (5 minutes) :
 * 1. Crée un nouveau Google Sheet (sheets.new).
 * 2. Dans le menu, va sur Extensions > Apps Script.
 * 3. Supprime le code par défaut et colle tout le contenu de ce fichier.
 * 4. Clique sur "Déployer" > "Nouveau déploiement".
 *    - Type : "Application Web"
 *    - Exécuter en tant que : "Moi"
 *    - Qui a accès : "Tout le monde" (nécessaire pour recevoir les données du site)
 * 5. Clique sur "Déployer", autorise les permissions demandées.
 * 6. Copie l'URL du Web App généré (se termine par /exec).
 * 7. Colle cette URL dans la constante GOOGLE_SCRIPT_URL de chacune
 *    des 3 pages HTML (angle1, angle2, angle3).
 *
 * Chaque soumission de formulaire créera automatiquement une ligne dans
 * l'onglet "Leads" avec : date, nom, téléphone, type de commerce, ville,
 * et la page d'origine (utile pour savoir quel angle marketing convertit le mieux).
 */

function doPost(e) {
  try {
    const sheetName = 'Leads';
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(sheetName);

    if (!sheet) {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow(['Date', 'Nom', 'Téléphone', 'Type de commerce', 'Ville', 'Page (angle)']);
      sheet.getRange(1, 1, 1, 6).setFontWeight('bold');
    }

    const params = e.parameter || {};

    sheet.appendRow([
      new Date(),
      params.name || '',
      params.phone || '',
      params.biz || '',
      params.city || '',
      params.page || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Optionnel : permet de tester rapidement que le script répond bien
// en ouvrant l'URL du Web App directement dans un navigateur.
function doGet(e) {
  return ContentService.createTextOutput('SmartPOS lead receiver: OK ✅');
}
