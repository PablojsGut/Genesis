// src/utils/normalizers/txt_huellero.js
//
// Normaliza el .txt que exporta el huellero ("Registros de asistencia_*.txt").
// Es un TSV (separado por tabuladores) con una fila por marca:
//
//   ID.\tNombre\tDepart.\tTiempo\tNúmero de máquina
//   16\tyessica\tLA REINA\t 2026-05-01     00:40:16\t1
//
// Devuelve EXACTAMENTE la misma forma que procesarExcelAJson, para que el
// backend (importar / aplanarMarcasEmpleado) lo consuma sin cambios.
import { getMonthName } from "./excel_huellero";

// Enumera los días contiguos entre dos fechas "YYYY-MM-DD" (ambas inclusive).
// El backend indexa la asistencia por posición (día i = fechaInicio + i), así
// que el array debe cubrir todos los días del rango, incluso los vacíos.
function enumerarDias(desdeISO, hastaISO) {
  const out = [];
  const [ya, ym, yd] = desdeISO.split("-").map(Number);
  const [ha, hm, hd] = hastaISO.split("-").map(Number);
  const cur = new Date(ya, ym - 1, yd);
  const fin = new Date(ha, hm - 1, hd);
  while (cur <= fin) {
    const y = cur.getFullYear();
    const m = String(cur.getMonth() + 1).padStart(2, "0");
    const d = String(cur.getDate()).padStart(2, "0");
    out.push(`${y}-${m}-${d}`);
    cur.setDate(cur.getDate() + 1);
  }
  return out;
}

export async function procesarTxtAJson(file) {
  const text = await file.text();
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  if (lines.length === 0) {
    throw new Error("El archivo .txt está vacío");
  }

  // Saltar el encabezado si la primera línea lo es (contiene "ID" y "Tiempo").
  const primera = lines[0].toLowerCase();
  const startIdx = primera.includes("id") && primera.includes("tiempo") ? 1 : 0;

  // id -> { id, nombre, marcas: Map<fechaISO, Set<"HH:MM">> }
  const empleadosMap = new Map();
  let minFecha = null;
  let maxFecha = null;

  for (let i = startIdx; i < lines.length; i++) {
    const cols = lines[i].split("\t").map((c) => c.trim());
    if (cols.length < 4) continue;

    const id = cols[0];
    const nombre = cols[1];
    const tiempo = cols[3]; // "2026-05-01     00:40:16" (ya sin espacios al borde)
    if (!id || !tiempo) continue;

    // El Tiempo trae fecha y hora separadas por varios espacios.
    const partes = tiempo.split(/\s+/);
    if (partes.length < 2) continue;

    const fechaISO = partes[0];        // "2026-05-01"
    const horaFull = partes[1];        // "00:40:16"
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaISO)) continue;

    // Segundos truncados a HH:MM, igual que la ruta del Excel (parseMarcasDelDia
    // solo acepta HH:MM y el backend guarda los segundos en :00).
    const hhmm = horaFull.slice(0, 5);
    if (!/^\d{2}:\d{2}$/.test(hhmm)) continue;

    let emp = empleadosMap.get(id);
    if (!emp) {
      emp = { id, nombre, marcas: new Map() };
      empleadosMap.set(id, emp);
    } else if (!emp.nombre && nombre) {
      emp.nombre = nombre;
    }

    let setDia = emp.marcas.get(fechaISO);
    if (!setDia) {
      setDia = new Set();
      emp.marcas.set(fechaISO, setDia);
    }
    setDia.add(hhmm); // dedup de marcas repetidas en el mismo minuto

    if (!minFecha || fechaISO < minFecha) minFecha = fechaISO;
    if (!maxFecha || fechaISO > maxFecha) maxFecha = fechaISO;
  }

  if (!minFecha) {
    throw new Error("No se encontraron registros válidos en el archivo .txt");
  }

  const dias = enumerarDias(minFecha, maxFecha);

  const empleados = [...empleadosMap.values()].map((emp) => {
    const asistencia = dias.map((fechaISO) => {
      const setDia = emp.marcas.get(fechaISO);
      // "HH:MM" ordenadas y unidas por salto de línea, como las celdas del Excel.
      const horas = setDia ? [[...setDia].sort().join("\n")] : [];
      return { numeroDia: parseInt(fechaISO.slice(8, 10), 10), horas };
    });
    return { id: emp.id, nombre: emp.nombre, asistencia };
  });

  const [year, month] = minFecha.split("-").map(Number);
  const registro = `${getMonthName(month - 1)} de ${year}`;

  return {
    registro,
    fechaInicio: minFecha,
    fechaTermino: maxFecha,
    empleados,
  };
}
