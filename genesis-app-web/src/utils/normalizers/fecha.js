// src/utils/normalizer/fecha.js

/**
 * Convierte una fecha desde formato de visualización (dd/mm/yyyy)
 * al formato aceptado por <input type="date"> (yyyy-mm-dd)
 */
export const date_fromDisplayToInput = (fecha) => {
  if (!fecha || typeof fecha !== "string") return "";
  const [d, m, y] = fecha.split("/");
  if (!d || !m || !y) return "";
  return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
};

/**
 * Convierte una fecha desde el formato del input date (yyyy-mm-dd)
 * al formato estándar que devuelve la API (dd/mm/yyyy)
 */
export const date_fromInputToDisplay = (fecha) => {
  if (!fecha || typeof fecha !== "string") return "";
  const [y, m, d] = fecha.split("-");
  if (!d || !m || !y) return "";
  return `${d.padStart(2, "0")}/${m.padStart(2, "0")}/${y}`;
};

/**
 * Convierte "DD/MM/YYYY" → texto legible (ej: "lun. 3 de marzo")
 */
export const date_toReadable = (fechaStr) => {
  if (!fechaStr || typeof fechaStr !== "string") return "";
  const [dd, mm, yyyy] = fechaStr.split("/");
  if (!dd || !mm || !yyyy) return "";
  const fecha = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
  return fecha.toLocaleDateString("es-ES", {
    weekday: "short",
    day: "numeric",
    month: "long"
  });
};

// Suma array de strings "HH:MM:SS" → "HH:MM"
export const sumarHoras = (horas) => {
  const totalMin = horas.reduce((acc, h) => {
    if (!h) return acc;
    const [hh, mm] = h.split(":").map(Number);
    return acc + hh * 60 + mm;
  }, 0);
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};