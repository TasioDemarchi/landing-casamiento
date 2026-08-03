// Pegar este código en Extensiones > Apps Script del Google Sheet que
// vayas a usar para juntar las respuestas del formulario "Detalles".
// Ver README.md para los pasos completos de deploy.

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var params = e.parameter;

  sheet.appendRow([
    new Date(params.timestamp || new Date()),
    params.nombre || "",
    params.telefono || "",
    params.celiaco === "si" ? "Sí" : "No",
    params.vegano === "si" ? "Sí" : "No",
    params.vegetariano === "si" ? "Sí" : "No",
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ result: "success" })
  ).setMimeType(ContentService.MimeType.JSON);
}
