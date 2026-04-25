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
 * Extrae registros de empleados desde el worksheet
 */
export function extractEmployeeRecords(
  worksheet, startNameCellAddress, employeeBlockHeight,
  startDayColLetter, endDayColLetter, maxEmployeeBlocksToScan
) {
  const employeeRecords = [];

  const nameColLetter = startNameCellAddress.match(/[A-Z]+/)[0];
  let baseRow = parseInt(startNameCellAddress.match(/\d+/)[0]);

  const idColLetter = String.fromCharCode(nameColLetter.charCodeAt(0) - 3);
  const departColLetter = String.fromCharCode(nameColLetter.charCodeAt(0) + 5);

  const startColNum = colLetterToNumber(startDayColLetter);
  const endColNum = colLetterToNumber(endDayColLetter);

  for (let i = 0; i < maxEmployeeBlocksToScan; i++) {
    const currentNameRow = baseRow + (i * employeeBlockHeight);
    const nameCell = worksheet[`${nameColLetter}${currentNameRow}`];
    const employeeName = nameCell ? String(nameCell.v).trim() : undefined;
    if (!employeeName) break;

    const idCell = worksheet[`${idColLetter}${currentNameRow}`];
    const employeeID = idCell ? String(idCell.v).trim() : undefined;

    const departCell = worksheet[`${departColLetter}${currentNameRow}`];
    const employeeDepart = departCell ? String(departCell.v).trim() : undefined;

    const attendance = [];

    const dayNumberRow = currentNameRow + 1;
    const dayNameRow = currentNameRow + 2;
    const hourRow = currentNameRow + 3;

    for (let colNum = startColNum; colNum <= endColNum; colNum++) {
      const colLetter = colNumberToLetter(colNum);
      const dayNumberCell = worksheet[`${colLetter}${dayNumberRow}`];
      const dayNameCell = worksheet[`${colLetter}${dayNameRow}`];
      const hourCell = worksheet[`${colLetter}${hourRow}`];

      const dayNumber = dayNumberCell ? parseInt(dayNumberCell.v) : undefined;
      const dayName = dayNameCell ? String(dayNameCell.v).trim() : undefined;
      const hourValue = hourCell ? String(hourCell.v).trim() : '';

      if (!dayNumber || !dayName) break;

      attendance.push({ numeroDia: dayNumber, nombreDia: dayName, horas: hourValue ? [hourValue] : [] });
    }

    employeeRecords.push({ id: employeeID, nombre: employeeName, departamento: employeeDepart, asistencia: attendance });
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

        if (!worksheet) return reject(new Error("La hoja especificada no se encontró"));

        const dateCell = worksheet[config.dateCellAddress];
        if (!dateCell || !dateCell.v) return reject(new Error("La celda de fechas está vacía o mal formada"));

        const [fechaInicioStr, fechaTerminoStr] = String(dateCell.v).split("~").map(s => s.trim());
        const [year, month] = fechaInicioStr.split("-").map(Number);
        const registro = `${getMonthName(month - 1)} de ${year}`;

        const empleados = extractEmployeeRecords(
          worksheet,
          config.employeeStartNameCellAddress,
          config.employeeBlockHeight,
          config.dayDataStartCol,
          config.dayDataEndCol,
          config.maxEmployeeBlocksToScan
        );

        const outputJson = {
          registro,
          fechaInicio: fechaInicioStr,
          fechaTermino: fechaTerminoStr,
          empleados
        };

        resolve(outputJson);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Error leyendo el archivo"));
    reader.readAsArrayBuffer(file);
  });
}