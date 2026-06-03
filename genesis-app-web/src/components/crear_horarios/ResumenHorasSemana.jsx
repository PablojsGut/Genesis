import React, { useMemo } from "react";

// "HH:MM:SS" o "HH:MM" → minutos
const toMin = (hora) => {
  if (!hora) return 0;
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

// minutos de un turno, manejando cruce de medianoche
const minutosTurno = (entrada, salida) => {
  let total = toMin(salida) - toMin(entrada);
  if (total < 0) total += 1440;
  return total;
};

const formatear = (min) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
};

/**
 * @param {Array}  horariosSemana  estructura completa (todas las sucursales)
 * @param {string} diaActualISO    fecha del día seleccionado en formato "YYYY-MM-DD"
 */
/**
 * @param {Array}  horariosSemana  estructura completa (todas las sucursales)
 * @param {string} diaActualISO    fecha del día seleccionado "YYYY-MM-DD"
 * @param {number} idSucursal      sucursal seleccionada en pantalla
 */
function ResumenHorasSemana({ horariosSemana, diaActualISO, idSucursal }) {
  const resumen = useMemo(() => {
    // 1) IDs de empleados presentes en el día seleccionado SOLO en la sucursal actual
    const idsDelDia = new Set();
    horariosSemana
      .filter((suc) => suc.id_sucursal === idSucursal)
      .forEach((suc) => {
        suc.horarios?.forEach((d) => {
          if (d.dia === diaActualISO) {
            d.empleados?.forEach((e) => idsDelDia.add(e.id_empleado));
          }
        });
      });

    // 2) Acumular horas de toda la semana (todas las sucursales) de esos empleados
    const acc = {};
    horariosSemana.forEach((suc) => {
      suc.horarios?.forEach((d) => {
        d.empleados?.forEach((e) => {
          if (!idsDelDia.has(e.id_empleado)) return;
          if (!acc[e.id_empleado]) {
            acc[e.id_empleado] = {
              id_empleado: e.id_empleado,
              nombre: e.nombre,
              apodo: e.apodo,
              minutos: 0,
            };
          }
          acc[e.id_empleado].minutos += minutosTurno(e.hora_entrada, e.hora_salida);
        });
      });
    });

    return Object.values(acc).sort((a, b) => b.minutos - a.minutos);
  }, [horariosSemana, diaActualISO, idSucursal]);

  if (resumen.length === 0) {
    return (
      <p className="text-muted small fst-italic mb-0">
        No hay empleados en este día.
      </p>
    );
  }

  return (
    <div className="list-group list-group-flush">
      {resumen.map((emp) => (
        <div
          key={emp.id_empleado}
          className="list-group-item d-flex justify-content-between align-items-center py-2 px-0 bg-transparent border-0 border-bottom"
        >
          <span>
            <i className="bi bi-person-circle me-2 text-secondary" />
            {emp.apodo || emp.nombre}
          </span>
          <span className="badge bg-primary rounded-pill fs-6">
            {formatear(emp.minutos)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default ResumenHorasSemana;