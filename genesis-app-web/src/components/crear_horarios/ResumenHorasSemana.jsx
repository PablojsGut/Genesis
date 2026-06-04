import React, { useMemo } from "react";

// "HH:MM:SS" o "HH:MM" → minutos (soporta >24h, ej. "44:00:00")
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
              jornada: e.jornada ?? null,
              cant_horas: e.cant_horas ?? null, // "44:00:00" o null (por hora)
              minutos: 0,
            };
          }
          acc[e.id_empleado].minutos += minutosTurno(e.hora_entrada, e.hora_salida);
        });
      });
    });

    // 3) Calcular tope y extra por empleado
    return Object.values(acc)
      .map((emp) => {
        const topeMin = emp.cant_horas ? toMin(emp.cant_horas) : null; // null = por hora
        const extraMin =
          topeMin != null && emp.minutos > topeMin ? emp.minutos - topeMin : 0;
        return { ...emp, topeMin, extraMin };
      })
      .sort((a, b) => b.minutos - a.minutos);
  }, [horariosSemana, diaActualISO, idSucursal]);

  if (resumen.length === 0) {
    return (
      <p className="text-muted small fst-italic mb-0">
        No hay empleados en este día.
      </p>
    );
  }

  // Estilo del badge de jornada: gris para "por hora", azul para full/part time
  const badgeJornada = (emp) => {
    const esPorHora = emp.topeMin == null;
    const clase = esPorHora ? "bg-secondary-subtle text-secondary-emphasis"
                            : "bg-primary-subtle text-primary-emphasis";
    const texto = esPorHora
      ? (emp.jornada ? emp.jornada.toUpperCase() : "POR HORA")
      : `${(emp.jornada || "").toUpperCase()} · ${formatear(emp.topeMin)}`;
    return <span className={`badge ${clase} fw-semibold`}>{texto}</span>;
  };

  return (
    <div className="d-flex flex-column">
      {resumen.map((emp) => {
        const tieneExtra = emp.extraMin > 0;
        // bajo tope: solo aplica si tiene jornada con tope (no "por hora")
        const bajoTope = emp.topeMin != null && emp.minutos < emp.topeMin;
        const colorTotal = tieneExtra
          ? "text-danger"
          : bajoTope
          ? "text-warning"
          : "text-primary";
        return (
          <div
            key={emp.id_empleado}
            className="d-flex align-items-center justify-content-between py-2 border-bottom"
          >
            <div className="d-flex align-items-center gap-2" style={{ minWidth: 0 }}>
              <i className="bi bi-person-circle text-secondary fs-5" />
              <span className="text-truncate">{emp.apodo || emp.nombre}</span>
              {badgeJornada(emp)}
            </div>

            <div className="d-flex align-items-center gap-2 flex-shrink-0">
              {tieneExtra && (
                <span className="badge bg-danger-subtle text-danger-emphasis fw-semibold">
                  +{formatear(emp.extraMin)} extra
                </span>
              )}
              {bajoTope && (
                <span className="badge bg-warning-subtle text-warning-emphasis fw-semibold">
                  faltan {formatear(emp.topeMin - emp.minutos)}
                </span>
              )}
              <span
                className={`fw-bold ${colorTotal}`}
                style={{ minWidth: 70, textAlign: "right" }}
              >
                {formatear(emp.minutos)}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ResumenHorasSemana;