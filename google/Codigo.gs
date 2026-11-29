/**
 * Geomática Verde · Recepción de aportes (Google Apps Script)
 *
 * Qué hace:
 *  - Recibe desde la página una foto y los datos de un foco.
 *  - Guarda la foto en la carpeta de Drive "Geomática Verde - Aportes".
 *  - Agrega una fila en la hoja "Aportes" de esta planilla, ya aprobada (Aprobado = SI).
 *  - Devuelve a la página los aportes con Aprobado = SI. Para ocultar uno, cambiarlo a NO.
 *
 * Cómo se usa: ver google/INSTRUCCIONES.md
 */

const HOJA = 'Aportes';
const CARPETA = 'Geomática Verde - Aportes';
const COLUMNAS = ['Fecha', 'Aprobado', 'Capa', 'Título', 'Descripción', 'Lugar', 'Latitud', 'Longitud', 'Autor', 'Foto (ID)', 'Foto (enlace)'];
const CAPAS = ['res', 'agua', 'verde'];
const APROBAR_AUTOMATICO = true; // false = cada aporte espera aprobación manual
const MAX_FOTO_BYTES = 4 * 1024 * 1024; // 4 MB

function hoja_() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(HOJA);
  if (!h) {
    h = libro.insertSheet(HOJA);
    h.appendRow(COLUMNAS);
    h.setFrozenRows(1);
    h.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold').setBackground('#0b3d47').setFontColor('#ffffff');
    const regla = SpreadsheetApp.newDataValidation().requireValueInList(['NO', 'SI'], true).build();
    h.getRange('B2:B').setDataValidation(regla);
  }
  return h;
}

function carpeta_() {
  const it = DriveApp.getFoldersByName(CARPETA);
  return it.hasNext() ? it.next() : DriveApp.createFolder(CARPETA);
}

function texto_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
}

function respuesta_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** La página envía los aportes con POST (cuerpo JSON). */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    if (d.web) return respuesta_({ ok: true }); // campo trampa contra robots

    const lat = Number(d.lat), lng = Number(d.lng);
    if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
      return respuesta_({ ok: false, error: 'Ubicación inválida' });
    }
    const capa = CAPAS.indexOf(d.capa) >= 0 ? d.capa : 'res';
    const titulo = texto_(d.titulo, 90);
    if (!titulo) return respuesta_({ ok: false, error: 'Falta el título' });

    let fotoId = '', fotoUrl = '';
    if (d.foto) {
      const partes = String(d.foto).split(',');
      const tipo = (partes[0].match(/data:(image\/(?:jpeg|png|webp));base64/) || [])[1];
      if (!tipo) return respuesta_({ ok: false, error: 'Formato de imagen no permitido' });
      const bytes = Utilities.base64Decode(partes[1] || '');
      if (bytes.length > MAX_FOTO_BYTES) return respuesta_({ ok: false, error: 'La foto es demasiado grande' });
      const nombre = Utilities.formatDate(new Date(), 'America/Argentina/Jujuy', 'yyyyMMdd-HHmmss') + '-' + titulo.slice(0, 30).replace(/[^\w-]+/g, '_') + '.jpg';
      const archivo = carpeta_().createFile(Utilities.newBlob(bytes, tipo, nombre));
      archivo.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      fotoId = archivo.getId();
      fotoUrl = archivo.getUrl();
    }

    hoja_().appendRow([new Date(), APROBAR_AUTOMATICO ? 'SI' : 'NO', capa, titulo, texto_(d.descripcion, 600), texto_(d.lugar, 120),
      lat, lng, texto_(d.autor, 80), fotoId, fotoUrl]);
    return respuesta_({ ok: true });
  } catch (err) {
    return respuesta_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

/** La página pide los aportes aprobados con GET. */
function doGet() {
  const filas = hoja_().getDataRange().getValues().slice(1);
  const aportes = filas
    .filter(f => String(f[1]).toUpperCase().replace('Í', 'I') === 'SI')
    .map((f, i) => ({
      fecha: f[0] ? Utilities.formatDate(new Date(f[0]), 'America/Argentina/Jujuy', 'dd/MM/yyyy') : '',
      capa: f[2], titulo: f[3], descripcion: f[4], lugar: f[5],
      lat: Number(f[6]), lng: Number(f[7]), autor: f[8],
      foto: f[9] ? 'https://drive.google.com/thumbnail?id=' + f[9] + '&sz=w1200' : ''
    }));
  return respuesta_({ ok: true, aportes: aportes });
}

/** Ejecutar una vez desde el editor para crear la hoja y la carpeta y autorizar permisos. */
function preparar() {
  hoja_();
  carpeta_();
}
