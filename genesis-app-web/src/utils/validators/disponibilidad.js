// utils/validators/disponibilidad.js

// Normaliza fecha yyyy-mm-dd a Date sin hora
const parseDate = (dateStr) => {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-");
  return new Date(Number(y), Number(m) - 1, Number(d));
};

export const validarDisponibilidad = ({
  disponibilidad,
  fecha_inicio,
  fecha_termino,
}) => {
  const errores = {};

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const inicio = parseDate(fecha_inicio);
  const termino = parseDate(fecha_termino);

  const requiereFechas =
    disponibilidad === "LICENCIA" ||
    disponibilidad === "VACACIONES";

  /* =========================
     VALIDACIONES GENERALES
  ========================= */

  if (!disponibilidad) {
    errores.disponibilidad = "Debe seleccionar una disponibilidad";
    return errores;
  }

  /* =========================
     DISPONIBILIDADES SIN FECHA
  ========================= */
  if (!requiereFechas) {
    // Si no requiere fechas, no validamos nada más
    return errores;
  }

  /* =========================
     FECHAS OBLIGATORIAS
  ========================= */
  if (!fecha_inicio) {
    errores.fecha_inicio = "Debe seleccionar fecha de inicio";
  }

  if (!fecha_termino) {
    errores.fecha_termino = "Debe seleccionar fecha de término";
  }

  if (errores.fecha_inicio || errores.fecha_termino) {
    return errores;
  }

  /* =========================
     FECHA INICIO >= HOY
  ========================= */
  if (inicio < hoy) {
    errores.fecha_inicio =
      "La fecha de inicio no puede ser anterior a hoy";
  }

  /* =========================
     TERMINO >= INICIO
  ========================= */
  if (termino < inicio) {
    errores.fecha_termino =
      "La fecha de término no puede ser anterior a la fecha de inicio";
  }

  return errores;
};
