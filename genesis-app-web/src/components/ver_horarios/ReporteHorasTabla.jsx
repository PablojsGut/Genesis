// src/components/ver_horarios/ReporteHorasTabla.jsx
import React, { useState, useEffect, useRef, useMemo } from "react";
import { sumarHoras } from "../../utils/normalizers/fecha";
import { getDomingosMesEmpleado, getReglasLaboralesLocal } from "../../utils/apis/api-app/get";
import { getCalendario } from "../../utils/apis/calendario";
import { evaluarAvisosEmpleadoSemana } from "../../utils/validacionesLaborales";

// "HH:MM:SS" o "HH:MM" → minutos (soporta >24h, ej. "44:00:00")
const toMin = (hora) => {
  if (!hora) return 0;
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

const formatear = (min) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
};

const buildReporte = (dataSucursales) => {
  const mapaEmp = {};

  dataSucursales.forEach(suc => {
    suc.horarios?.forEach(({ empleados }) => {
      empleados?.forEach(emp => {
        if (!mapaEmp[emp.id_empleado]) {
          mapaEmp[emp.id_empleado] = {
            id_empleado:          emp.id_empleado,
            displayName:          emp.apodo || emp.nombre,
            sucursal_base:        emp.nombre_sucursal_base ?? "Sin sucursal",
            jornada:              emp.jornada ?? null,
            cant_horas:           emp.cant_horas ?? null,
            horas: {}
          };
        }
        if (!mapaEmp[emp.id_empleado].horas[suc.nombre]) {
          mapaEmp[emp.id_empleado].horas[suc.nombre] = [];
        }
        mapaEmp[emp.id_empleado].horas[suc.nombre].push(emp.total_hora);
      });
    });
  });

  return Object.values(mapaEmp).map(emp => {
    const horasPorSucursal = {};
    let todasLasHoras = [];

    Object.entries(emp.horas).forEach(([sucNombre, horas]) => {
      horasPorSucursal[sucNombre] = sumarHoras(horas);
      todasLasHoras = todasLasHoras.concat(horas);
    });

    const totalMinutos = todasLasHoras.reduce((acc, h) => acc + toMin(h), 0);
    const topeMin = emp.cant_horas ? toMin(emp.cant_horas) : null;
    const extraMin = (topeMin != null && totalMinutos > topeMin) ? totalMinutos - topeMin : 0;
    const faltanMin = (topeMin != null && totalMinutos < topeMin) ? topeMin - totalMinutos : 0;

    return {
      id_empleado:     emp.id_empleado,
      displayName:     emp.displayName,
      sucursal_base:   emp.sucursal_base,
      jornada:         emp.jornada,
      cant_horas:      emp.cant_horas,
      horasPorSucursal,
      totalMinutos,
      topeMin,
      extraMin,
      faltanMin,
      total:           sumarHoras(todasLasHoras)
    };
  }).sort((a, b) => a.displayName.localeCompare(b.displayName));
};

function ReporteHorasTabla({ dataSucursales = [] }) {
  const reporte = useMemo(() => buildReporte(dataSucursales), [dataSucursales]);
  const sucursales = dataSucursales.map(s => ({ nombre: s.nombre, codigo_css: s.codigo_css }));

  // Obtener tabs únicos (sucursales base con empleados)
  const tabs = useMemo(() => [...new Set(reporte.map(r => r.sucursal_base))].sort(), [reporte]);
  const [tabActivo, setTabActivo] = useState("");

  // Asegurar que haya un tab activo seleccionado por defecto
  useEffect(() => {
    if (tabs.length > 0 && !tabs.includes(tabActivo)) {
      setTabActivo(tabs[0]);
    }
  }, [tabs, tabActivo]);

  // ── Estados y refs para advertencias laborales ──
  const [reglasLaborales, setReglasLaborales] = useState({
    aplica_articulo_38: false,
    requiere_domingos_libres: false,
  });
  const [avisosPorEmpleado, setAvisosPorEmpleado] = useState({});
  const [popover, setPopover] = useState(null); // { id, x, y }
  const calCacheRef = useRef({}); // "YYYY-MM" -> Set<"YYYY-MM-DD"> irrenunciables (no cambian)
  const domCacheRef = useRef({}); // "id-anio-mes" -> resumenMes

  // Cargar reglas laborales globales
  useEffect(() => {
    (async () => {
      try {
        const data = await getReglasLaboralesLocal();
        if (data) setReglasLaborales(data);
      } catch (e) {
        console.error("Error cargando reglas laborales globales:", e);
      }
    })();
  }, []);

  // Calcular avisos laborales de la semana para todos los empleados en el reporte
  useEffect(() => {
    let cancelado = false;
    (async () => {
      if (reporte.length === 0) {
        setAvisosPorEmpleado({});
        return;
      }

      // Meses presentes en la semana visible
      const meses = new Set();
      dataSucursales.forEach((suc) =>
        suc.horarios?.forEach((d) => {
          if (d.dia) meses.add(d.dia.slice(0, 7));
        })
      );

      // 1) Feriados irrenunciables (cache por mes)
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
      let algunDia = null;
      dataSucursales.forEach((suc) => {
        suc.horarios?.forEach((d) => {
          if (d.dia) algunDia = d.dia;
        });
      });

      const anioRef = algunDia ? Number(algunDia.slice(0, 4)) : new Date().getFullYear();
      const mesRef = algunDia ? Number(algunDia.slice(5, 7)) : new Date().getMonth() + 1;

      if (reglasLaborales?.requiere_domingos_libres) {
        await Promise.all(
          reporte.map(async (emp) => {
            const key = `${emp.id_empleado}-${anioRef}-${mesRef}`;
            if (domCacheRef.current[key]) return;
            try {
              const r = await getDomingosMesEmpleado(emp.id_empleado, anioRef, mesRef);
              if (r) domCacheRef.current[key] = r;
            } catch (e) {
              console.error("Error cargando domingos mes:", e);
            }
          })
        );
      }

      // 3) Construir avisos por empleado
      const map = {};
      reporte.forEach((emp) => {
        const key = `${emp.id_empleado}-${anioRef}-${mesRef}`;
        const avisos = evaluarAvisosEmpleadoSemana({
          idEmpleado: emp.id_empleado,
          horariosSemana: dataSucursales,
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
  }, [reporte, dataSucursales, reglasLaborales]);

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

  // Estilo del badge de jornada: gris para "por hora", azul para full/part time
  const badgeJornada = (emp) => {
    const esPorHora = emp.topeMin == null;
    const clase = esPorHora ? "bg-secondary-subtle text-secondary-emphasis"
                            : "bg-primary-subtle text-primary-emphasis";
    const texto = esPorHora
      ? (emp.jornada ? emp.jornada.toUpperCase() : "POR HORA")
      : `${(emp.jornada || "").toUpperCase()} · ${formatear(emp.topeMin)}`;
    return <span className={`badge ${clase} fw-semibold`} style={{ fontSize: "0.72rem" }}>{texto}</span>;
  };

  if (reporte.length === 0) {
    return <p className="text-muted fst-italic text-center">Sin datos de horas para esta semana.</p>;
  }

  const empleadosTab = reporte.filter(r => r.sucursal_base === tabActivo);

  return (
    <div className="d-flex flex-column gap-3">
      {/* Tabs */}
      <ul className="nav nav-tabs border-bottom-0 mb-1">
        {tabs.map(tab => {
          const sucInfo = dataSucursales.find(s => s.nombre === tab);
          return (
            <li className="nav-item" key={tab}>
              <button
                className={`nav-link ${tabActivo === tab ? "active bg-white border-bottom-0 fw-semibold" : "text-muted"}`}
                onClick={() => setTabActivo(tab)}
                style={{
                  borderBottom: tabActivo === tab
                    ? `3px solid ${sucInfo?.codigo_css || "#0d6efd"}`
                    : "3px solid transparent",
                  transition: "all 0.2s ease-in-out"
                }}
              >
                <span
                  className="me-2"
                  style={{
                    display: "inline-block",
                    width: 10, height: 10,
                    borderRadius: "50%",
                    backgroundColor: sucInfo?.codigo_css || "#ccc"
                  }}
                />
                {tab}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Tabla del tab activo con diseño Modern Dashboard (Opciones 2 + 3) */}
      <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0 text-center">
            <thead>
              <tr className="table-dark" style={{ borderBottom: "2px solid #343a40" }}>
                <th className="text-start py-3 ps-4" style={{ minWidth: 200 }}>Empleado</th>
                {sucursales.map(suc => (
                  <th key={suc.nombre} className="py-3">
                    <span
                      className="me-2"
                      style={{
                        display: "inline-block",
                        width: 10, height: 10,
                        borderRadius: "50%",
                        backgroundColor: suc.codigo_css || "#ccc"
                      }}
                    />
                    {suc.nombre}
                  </th>
                ))}
                <th className="text-end pe-4 py-3" style={{ minWidth: 150 }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {empleadosTab.length === 0 ? (
                <tr>
                  <td colSpan={sucursales.length + 2} className="text-muted fst-italic py-4">
                    Sin empleados para esta sucursal.
                  </td>
                </tr>
              ) : (
                empleadosTab.map(row => {
                  const tieneAvisos = avisosPorEmpleado[row.id_empleado]?.length > 0;
                  return (
                    <tr
                      key={row.id_empleado}
                      style={{
                        backgroundColor: tieneAvisos ? "#fff9e6" : undefined,
                        transition: "background-color 0.2s ease-in-out"
                      }}
                    >
                      <td className="text-start py-3 ps-4">
                        <div className="d-flex flex-column align-items-start gap-1">
                          <div className="d-flex align-items-center gap-2">
                            <span className="fw-bold text-dark">{row.displayName}</span>
                            {tieneAvisos && (
                              <button
                                type="button"
                                className="btn btn-link p-0 border-0 lh-1 flex-shrink-0"
                                title="Ver advertencias laborales"
                                onClick={(e) => abrirPopover(e, row.id_empleado)}
                              >
                                <i className="bi bi-exclamation-triangle-fill text-warning fs-6" />
                              </button>
                            )}
                          </div>
                          {badgeJornada(row)}
                        </div>
                      </td>
                      {sucursales.map(suc => (
                        <td key={suc.nombre} className="py-3">
                          {row.horasPorSucursal[suc.nombre] ?? (
                            <span className="text-muted">—</span>
                          )}
                        </td>
                      ))}
                      <td className="text-end pe-4 py-3">
                        <div className="d-flex flex-column align-items-end gap-1">
                          <span className="fw-bold text-primary fs-5" style={{ lineHeight: 1 }}>
                            {row.total}
                          </span>
                          {row.extraMin > 0 && (
                            <span className="badge bg-danger-subtle text-danger-emphasis fw-semibold" style={{ fontSize: "0.72rem" }}>
                              +{formatear(row.extraMin)} extra
                            </span>
                          )}
                          {row.faltanMin > 0 && (
                            <span className="badge bg-warning-subtle text-warning-emphasis fw-semibold" style={{ fontSize: "0.72rem" }}>
                              faltan {formatear(row.faltanMin)}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {popover && (() => {
        const lista = avisosPorEmpleado[popover.id] || [];
        const emp = reporte.find((r) => r.id_empleado === popover.id);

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
                {emp?.displayName || "Empleado"}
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
                <li key={a.id} className="list-group-item py-2 text-start">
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
    </div>
  );
}

export default ReporteHorasTabla;