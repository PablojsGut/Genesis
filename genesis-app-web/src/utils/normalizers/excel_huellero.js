// src/utils/normalizers/excel_huellero.js
import * as XLSX from "xlsx";

/**
 * Convierte índice de columna a letra (1=A, 2=B...)
 */
export function colNumberToLetter(colNumber) {
  let result = '';
  while (colNumber > 0) {
    const remainder = (colNumber - 1) % 26;
    result = String.fromCharCode('A'.charCodeAt(0) + remainder) + result;
    colNumber = Math.floor((colNumber - 1) / 26);
  }
  return result;
}

/**
 * Convierte letra de columna a número (A=1, B=2...)
 */
export function colLetterToNumber(colLetter) {
  let sum = 0;
  for (let i = 0; i < colLetter.length; i++) {
    sum = sum * 26 + (colLetter.charCodeAt(i) - 'A'.charCodeAt(0) + 1);
  }
  return sum;
}

/**
 * Retorna nombre de mes en español
 */
export function getMonthName(monthIndex) {
  const monthNames = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  return monthNames[monthIndex];
}

/**
 * Extrae una fecha "YYYY-MM-DD" (con cero a la izquierda) desde un texto que
 * puede traer ruido alrededor. Acepta distintos formatos de origen:
 *   - ISO:       "2026-07-01", "2026-7-1", "2026/07/01"
 *   - Día-primero: "01/07/2026", "1-7-2026"  (locale es-CL: DD/MM/YYYY)
 * Desambigua por cuál grupo tiene 4 dígitos (el año). Devuelve null si no
 * encuentra una fecha reconocible o si el mes/día quedan fuera de rango.
 */
export function extraerFechaISO(texto) {
  if (texto === undefined || texto === null) return null;
  const m = String(texto).match(/(\d{1,4})[-/](\d{1,2})[-/](\d{1,4})/);
  if (!m) return null;

  let y, mo, d;
  if (m[1].length === 4) {
    // Año primero → YYYY-MM-DD
    [, y, mo, d] = m;
  } else if (m[3].length === 4) {
    // Año al final → DD/MM/YYYY (día primero, es-CL)
    [, d, mo, y] = m;
  } else {
    return null;
  }

  const nMo = Number(mo);
  const nD = Number(d);
  if (nMo < 1 || nMo > 12 || nD < 1 || nD > 31) return null;

  return `${y}-${String(nMo).padStart(2, "0")}-${String(nD).padStart(2, "0")}`;
}

/**
 * Descompone una dirección de celda (ej: "C3") en { col: "C", row: 3 }
 */
function parseCellAddress(address) {
  if (!address || typeof address !== "string") {
    throw new Error(`Dirección de celda inválida: ${address}`);
  }
  const colMatch = address.match(/[A-Z]+/);
  const rowMatch = address.match(/\d+/);
  if (!colMatch || !rowMatch) {
    throw new Error(`Dirección de celda mal formada: ${address}`);
  }
  return { col: colMatch[0], row: parseInt(rowMatch[0], 10) };
}

/**
 * Lee el valor de una celda como string limpio
 */
function readCellAsString(worksheet, cellAddress) {
  const cell = worksheet[cellAddress];
  if (!cell || cell.v === undefined || cell.v === null) return undefined;
  return String(cell.v).trim();
}

/**
 * Extrae registros de empleados desde el worksheet
 */
export function extractEmployeeRecords(
  worksheet,
  employeeIdStartCellAddress,
  employeeNameStartCellAddress,
  employeeBlockHeight,
  startDayColLetter,
  endDayColLetter,
  maxEmployeeBlocksToScan
) {
  const employeeRecords = [];

  const idAnchor = parseCellAddress(employeeIdStartCellAddress);
  const nameAnchor = parseCellAddress(employeeNameStartCellAddress);

  const startColNum = colLetterToNumber(startDayColLetter);
  const endColNum = colLetterToNumber(endDayColLetter);

  for (let i = 0; i < maxEmployeeBlocksToScan; i++) {
    const offset = i * employeeBlockHeight;

    const idAddress = `${idAnchor.col}${idAnchor.row + offset}`;
    const nameAddress = `${nameAnchor.col}${nameAnchor.row + offset}`;

    const employeeID = readCellAsString(worksheet, idAddress);
    const employeeName = readCellAsString(worksheet, nameAddress);

    // Cortamos si NO hay ID (es el dato canónico que esperas tener)
    if (!employeeID) break;

    // Las filas de días/horas se anclan al bloque del nombre
    const nameRow = nameAnchor.row + offset;
    const dayNumberRow = nameRow + 1;
    const dayNameRow = nameRow + 2;
    const hourRow = nameRow + 3;

    const attendance = [];

    for (let colNum = startColNum; colNum <= endColNum; colNum++) {
      const colLetter = colNumberToLetter(colNum);

      const dayNumberRaw = readCellAsString(worksheet, `${colLetter}${dayNumberRow}`);
      const dayName = readCellAsString(worksheet, `${colLetter}${dayNameRow}`);
      const hourValue = readCellAsString(worksheet, `${colLetter}${hourRow}`) || '';

      const dayNumber = dayNumberRaw ? parseInt(dayNumberRaw, 10) : undefined;

      if (!dayNumber || !dayName) break;

      attendance.push({
        numeroDia: dayNumber,
        nombreDia: dayName,
        horas: hourValue ? [hourValue] : []
      });
    }

    employeeRecords.push({
      id: employeeID,
      nombre: employeeName,
      asistencia: attendance
    });
  }

  return employeeRecords;
}

/**
 * Procesa un archivo Excel y retorna JSON
 */
export async function procesarExcelAJson(file, config) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });

        const worksheet = typeof config.sheetNameOrIndex === "number"
          ? workbook.Sheets[workbook.SheetNames[config.sheetNameOrIndex]]
          : workbook.Sheets[config.sheetNameOrIndex];

        if (!worksheet) {
          return reject(new Error(`La hoja "${config.sheetNameOrIndex}" no se encontró`));
        }

        const dateCell = worksheet[config.dateCellAddress];
        if (!dateCell || dateCell.v === undefined || dateCell.v === null) {
          return reject(new Error(`La celda ${config.dateCellAddress} de fechas está vacía o mal formada`));
        }

        const [ladoInicio, ladoTermino] = String(dateCell.v).split("~");
        const fechaInicioStr = extraerFechaISO(ladoInicio);
        const fechaTerminoStr = extraerFechaISO(ladoTermino);
        if (!fechaInicioStr || !fechaTerminoStr) {
          return reject(new Error(
            `No se pudo leer el rango de fechas de la celda ${config.dateCellAddress} ` +
            `(esperado "YYYY-MM-DD ~ YYYY-MM-DD"). Contenido: "${String(dateCell.v)}"`
          ));
        }
        const [year, month] = fechaInicioStr.split("-").map(Number);
        const registro = `${getMonthName(month - 1)} de ${year}`;

        const empleados = extractEmployeeRecords(
          worksheet,
          config.employeeIdStartCellAddress,
          config.employeeNameStartCellAddress,
          config.employeeBlockHeight,
          config.dayDataStartCol,
          config.dayDataEndCol,
          config.maxEmployeeBlocksToScan
        );

        resolve({
          registro,
          fechaInicio: fechaInicioStr,
          fechaTermino: fechaTerminoStr,
          empleados
        });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Error leyendo el archivo"));
    reader.readAsArrayBuffer(file);
  });
}