import React, { useMemo, useState, useEffect, useRef } from "react";
import { getDomingosMesEmpleado } from "../../utils/apis/api-app/get";
import { getCalendario } from "../../utils/apis/calendario";
import { evaluarAvisosEmpleadoSemana } from "../../utils/validacionesLaborales";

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
function ResumenHorasSemana({ horariosSemana, diaActualISO, idSucursal, reglasLaborales = {} }) {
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

  // ── Avisos laborales por empleado (para el indicador ⚠️) ──
  const [avisosPorEmpleado, setAvisosPorEmpleado] = useState({});
  const [popover, setPopover] = useState(null); // { id, x, y }
  const calCacheRef = useRef({}); // "YYYY-MM" -> Set<"YYYY-MM-DD"> irrenunciables (no cambian)
  const domCacheRef = useRef({}); // "id-anio-mes" -> resumenMes

  useEffect(() => {
    let cancelado = false;
    (async () => {
      if (resumen.length === 0) {
        setAvisosPorEmpleado({});
        return;
      }

      // Meses presentes en la semana visible
      const meses = new Set();
      horariosSemana.forEach((suc) =>
        suc.horarios?.forEach((d) => meses.add(d.dia.slice(0, 7)))
      );

      // 1) Feriados irrenunciables (cache por mes: los feriados no cambian)
      await Promise.all(
        [...meses].map(async (ym) => {
          if (calCacheRef.current[ym]) return;
          const [yy, mm] = ym.split("-").map(Number);
          const set = new Set();
          try {
            const cal = await getCalendario(yy, mm);
            cal?.semanas?.forEach((s) =>
              s.dias?.forEach((dd) => {
                if (dd.isIrrenunciable && dd.fecha) {
                  const [d2, m2, y2] = dd.fecha.split("/");
                  set.add(`${y2}-${m2}-${d2}`);
                }
              })
            );
          } catch (e) {
            console.error("Error cargando calendario:", e);
          }
          calCacheRef.current[ym] = set;
        })
      );
      const fechasIrrenunciables = new Set();
      [...meses].forEach((ym) =>
        calCacheRef.current[ym]?.forEach((f) => fechasIrrenunciables.add(f))
      );

      // 2) Domingos del mes por empleado (regla 3), solo si el rubro lo exige
      const anioRef = Number(diaActualISO.slice(0, 4));
      const mesRef = Number(diaActualISO.slice(5, 7));
      if (reglasLaborales?.requiere_domingos_libres) {
        await Promise.all(
          resumen.map(async (emp) => {
            const key = `${emp.id_empleado}-${anioRef}-${mesRef}`;
            if (domCacheRef.current[key]) return;
            const r = await getDomingosMesEmpleado(emp.id_empleado, anioRef, mesRef);
            if (r) domCacheRef.current[key] = r;
          })
        );
      }

      // 3) Construir avisos por empleado
      const map = {};
      resumen.forEach((emp) => {
        const key = `${emp.id_empleado}-${anioRef}-${mesRef}`;
        const avisos = evaluarAvisosEmpleadoSemana({
          idEmpleado: emp.id_empleado,
          horariosSemana,
          reglasLaborales,
          resumenMes: domCacheRef.current[key] || null,
          fechasIrrenunciables,
        });
        if (avisos.length) map[emp.id_empleado] = avisos;
      });

      if (!cancelado) setAvisosPorEmpleado(map);
    })();
    return () => {
      cancelado = true;
    };
  }, [resumen, horariosSemana, diaActualISO, reglasLaborales]);

  // Cerrar el popover al hacer clic fuera
  useEffect(() => {
    if (!popover) return;
    const cerrar = () => setPopover(null);
    window.addEventListener("click", cerrar);
    return () => window.removeEventListener("click", cerrar);
  }, [popover]);

  const abrirPopover = (e, id) => {
    e.stopPropagation();
    setPopover((prev) => (prev?.id === id ? null : { id, x: e.clientX, y: e.clientY }));
  };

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
    <>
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
              {avisosPorEmpleado[emp.id_empleado]?.length > 0 && (
                <button
                  type="button"
                  className="btn btn-link p-0 border-0 lh-1 flex-shrink-0"
                  title="Ver advertencias laborales"
                  onClick={(e) => abrirPopover(e, emp.id_empleado)}
                >
                  <i className="bi bi-exclamation-triangle-fill text-warning fs-6" />
                </button>
              )}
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

    {popover && (() => {
      const lista = avisosPorEmpleado[popover.id] || [];
      const emp = resumen.find((r) => r.id_empleado === popover.id);

      // Alto y posición: el menor entre ~4 ítems y el espacio disponible en
      // pantalla. Si abajo no cabe y arriba hay más espacio, abre hacia arriba.
      const GAP = 10;            // separación respecto al clic
      const MARGEN = 12;         // aire respecto al borde del viewport
      const ALTO_ENCABEZADO = 46;
      const TOPE_ITEMS_PX = 280; // ~4 ítems
      const vh = window.innerHeight;
      const espacioAbajo = vh - (popover.y + GAP) - MARGEN;
      const espacioArriba = popover.y - GAP - MARGEN;
      const abrirArriba =
        espacioAbajo < ALTO_ENCABEZADO + 120 && espacioArriba > espacioAbajo;
      const espacio = abrirArriba ? espacioArriba : espacioAbajo;
      const altoLista = Math.max(80, Math.min(TOPE_ITEMS_PX, espacio - ALTO_ENCABEZADO));
      const left = Math.max(8, Math.min(popover.x - 150, window.innerWidth - 330));

      return (
        <div
          className="card shadow border-0"
          style={{
            position: "fixed",
            left,
            ...(abrirArriba ? { bottom: vh - (popover.y - GAP) } : { top: popover.y + GAP }),
            zIndex: 9999,
            width: 320,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Encabezado fijo: no scrollea */}
          <div className="card-header py-2 d-flex align-items-center justify-content-between bg-warning-subtle">
            <span className="fw-semibold small text-truncate">
              <i className="bi bi-exclamation-triangle-fill text-warning me-2" />
              {emp?.apodo || emp?.nombre || "Empleado"}
            </span>
            <button
              type="button"
              className="btn-close"
              style={{ fontSize: "0.7rem" }}
              aria-label="Cerrar"
              onClick={() => setPopover(null)}
            />
          </div>
          {/* Solo la lista scrollea */}
          <ul
            className="list-group list-group-flush"
            style={{ overflowY: "auto", maxHeight: altoLista, marginBottom: 0 }}
          >
            {lista.map((a) => (
              <li key={a.id} className="list-group-item py-2">
                <div className="fw-semibold small">
                  <i className="bi bi-exclamation-circle-fill text-warning me-2" />
                  {a.titulo}
                </div>
                <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                  {a.detalle}
                </div>
              </li>
            ))}
          </ul>
        </div>
      );
    })()}
    </>
  );
}

export default ResumenHorasSemana;