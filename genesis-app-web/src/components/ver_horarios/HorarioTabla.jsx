// src/components/ver_horarios/HorarioTabla.jsx
import React, { useRef, useState, useEffect, useMemo } from "react";
import html2canvas from "html2canvas";

const getContrastColor = (hex) => {
  if (!hex) return "#000";
  const h = hex.replace("#", "");
  const r = parseInt(h.substr(0, 2), 16);
  const g = parseInt(h.substr(2, 2), 16);
  const b = parseInt(h.substr(4, 2), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5 ? "#000" : "#fff";
};

const formatHora = (hora) => hora?.slice(0, 5) ?? "";

// Formatea "DD/MM/YYYY" → "DD/MM"
const formatRango = (fecha) => fecha?.slice(0, 5) ?? "";

const buildPivot = (horariosSucursal, idSucursalActual, dataSucursales) => {
  const pivot = {};
  const funcionesMap = {};
  const sucursalesUsadasMap = {}

  const globalIdx = {};
  if (dataSucursales) {
    dataSucursales.forEach(suc => {
      suc.horarios.forEach(({ dia, empleados }) => {
        empleados.forEach(emp => {
          if (!globalIdx[emp.id_empleado]) globalIdx[emp.id_empleado] = {};
          if (!globalIdx[emp.id_empleado][dia]) globalIdx[emp.id_empleado][dia] = [];
          globalIdx[emp.id_empleado][dia].push({
            id_sucursal: suc.id_sucursal,
            nombre:      suc.nombre,
            codigo_css:  suc.codigo_css
          });
        });
      });
    });
  }

  horariosSucursal.forEach(({ dia, empleados }) => {
    empleados.forEach(emp => {
      if (!pivot[emp.id_empleado]) {
        pivot[emp.id_empleado] = {
          id_empleado: emp.id_empleado,
          displayName: emp.apodo || emp.nombre,
          horarios: {}
        };
      }

      const otrasSucursales = (globalIdx[emp.id_empleado]?.[dia] || [])
        .filter(s => s.id_sucursal !== idSucursalActual);

      otrasSucursales.forEach(s => {
        sucursalesUsadasMap[s.id_sucursal] = s; // 👈
      });

      pivot[emp.id_empleado].horarios[dia] = {
        texto:          `${formatHora(emp.hora_entrada)} - ${formatHora(emp.hora_salida)}`,
        colorFuncion:   emp.Funcion?.codigo_css ?? null,
        otrasSucursales
      };

      if (emp.Funcion) {
        funcionesMap[emp.Funcion.id_funcion] = {
          nombre:     emp.Funcion.nombre_funcion,
          codigo_css: emp.Funcion.codigo_css
        };
      }
    });
  });

  Object.values(pivot).forEach(emp => {
    Object.entries(globalIdx[emp.id_empleado] || {}).forEach(([dia, sucs]) => {
      if (emp.horarios[dia]) return;
      const externa = sucs.find(s => s.id_sucursal !== idSucursalActual);
      if (externa && !emp.horarios[dia]) {
        emp.horarios[dia] = {
          texto: null, colorFuncion: null, otrasSucursales: [],
          sucursalExterna: externa
        };
      }
    });
  });

  return {
    empleados: Object.values(pivot),
    funciones: Object.values(funcionesMap),
    sucursalesUsadas: Object.values(sucursalesUsadasMap) // 👈 faltaba esto
  };
};

function HorarioTabla({
  horariosSucursal = [],
  diasSemana = [],
  color = "",
  sucursalNombre = "",
  idSucursal,
  dataSucursales,
  fechaInicio,
  fechaFin,
  mostrarAcciones = true,
  compacto = false   // 👈 modo denso para columnas estrechas (p.ej. TurnosDia en 1024px)
}) {
  const { empleados, funciones, sucursalesUsadas } = useMemo(
    () => buildPivot(horariosSucursal, idSucursal, dataSucursales),
    [horariosSucursal, idSucursal, dataSucursales]
  );

  // Nadie pasa `compacto` hoy (era solo para TurnosDia en 1024×768) — se
  // activa además solo por ancho de viewport, para que el modo denso ya
  // construido sirva también en celular sin tocar los call sites.
  const [esMobile, setEsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767.98px)").matches
  );
  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767.98px)");
    const onChange = (e) => setEsMobile(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  // ── Tamaños de la tabla según densidad ──
  // En modo compacto se reducen fuentes, paddings y el ancho de la columna
  // "Empleado", y las horas se apilan en 2 líneas, para caber sin scroll
  // horizontal en pantallas pequeñas (1024×768) o en celular.
  const D = (compacto || esMobile)
    ? { tabla: 11, titulo: 12, celda: 11, empCol: 92, padTitulo: "6px 4px",
        padHeadEmp: "4px 4px", padHeadDia: "4px 2px", padCelda: "3px 2px", padEmp: "4px 6px" }
    : { tabla: 13, titulo: 14, celda: 12, empCol: 150, padTitulo: "8px 6px",
        padHeadEmp: "6px 8px", padHeadDia: "6px 4px", padCelda: "6px 4px", padEmp: "6px 8px" };
  const tablaRef = useRef(null);
  const [verFunciones, setVerFunciones] = useState(() => {
    return JSON.parse(localStorage.getItem("horarioFunciones")) ?? true;
  });
  const [verSucursales, setVerSucursales] = useState(() => {
    return JSON.parse(localStorage.getItem("horarioSucursales")) ?? true;
  });
  const titulo = `${sucursalNombre}   ·   Sem. ${formatRango(fechaInicio)} – ${formatRango(fechaFin)}`;

  const handleDescargar = async () => {
    if (!tablaRef.current) return;
    const canvas = await html2canvas(tablaRef.current, { scale: 2 });
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `horario_${sucursalNombre.replace(/\s+/g, "_")}.png`;
    link.click();
  };

  const handleCompartir = async () => {
    if (!tablaRef.current) return;
    const canvas = await html2canvas(tablaRef.current, { scale: 2 });
    const blob = await new Promise(res => canvas.toBlob(res, "image/png"));
    const file = new File([blob], `horario_${sucursalNombre}.png`, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: `Horario ${sucursalNombre}` });
    } else {
      alert("Compartir no está soportado en este navegador.");
    }
  };

  useEffect(() => {
    localStorage.setItem("horarioFunciones", verFunciones);
  }, [verFunciones]);

  useEffect(() => {
    localStorage.setItem("horarioSucursales", verSucursales);
  }, [verSucursales]);

  return (
    <div>
      {/* Botones */}
      {mostrarAcciones && (
        <div className="d-flex justify-content-end gap-2 mb-2">
          <button className="btn btn-outline-primary btn-sm" onClick={handleDescargar}>
            <i className="bi bi-download me-1"></i> Descargar
          </button>

          <button className="btn btn-outline-success btn-sm" onClick={handleCompartir}>
            <i className="bi bi-share me-1"></i> Compartir
          </button>
        </div>
      )}
      <div className="d-flex justify-content-end gap-4 mb-2 align-items-center">
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            checked={verFunciones}
            onChange={() => setVerFunciones(v => !v)}
            id="toggleFunciones"
          />
          <label className="form-check-label" htmlFor="toggleFunciones">
            Funciones
          </label>
        </div>
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            checked={verSucursales}
            onChange={() => setVerSucursales(v => !v)}
            id="toggleSucursales"
          />
          <label className="form-check-label" htmlFor="toggleSucursales">
            Sucursales
          </label>
        </div>
      </div>
      <div ref={tablaRef} style={{ backgroundColor: "#fff", padding: 8 }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{
            width: "100%",
            tableLayout: "fixed",       // 👈 columnas iguales
            borderCollapse: "collapse",
            fontSize: D.tabla
          }}>
            <thead>
              <tr>
                <th
                  colSpan={diasSemana.length + 1}
                  style={{
                    backgroundColor: color || "#0d6efd",
                    color: getContrastColor(color || "#0d6efd"),
                    padding: D.padTitulo,
                    textAlign: "center",
                    border: "1px solid #dee2e6",
                    fontSize: D.titulo,
                    fontWeight: "bold"
                  }}
                >
                  {titulo}
                </th>
              </tr>
              <tr>
                {/* Columna empleado más ancha */}
                <th style={{
                  width: D.empCol,
                  backgroundColor: "#212529",
                  color: "#fff",
                  padding: D.padHeadEmp,
                  textAlign: "left",
                  border: "1px solid #dee2e6",
                  whiteSpace: "nowrap"   // 👈 evita que "Empleado" se parta en dos líneas
                }}>
                  Empleado
                </th>
                {diasSemana.map(d => (
                  <th key={d.fecha} style={{
                    backgroundColor: "#212529",
                    color: "#fff",
                    padding: D.padHeadDia,
                    textAlign: "center",
                    border: "1px solid #dee2e6"
                  }}>
                    {d.label.split(" ")[0]} {/* solo abreviacion */}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {empleados.length === 0 ? (
                <tr>
                  <td
                    colSpan={diasSemana.length + 1}
                    style={{ padding: 8, textAlign: "center", color: "#6c757d", border: "1px solid #dee2e6" }}
                  >
                    Sin datos de horario para esta semana
                  </td>
                </tr>
              ) : (
                empleados.map((emp, empIdx) => (
                  <tr key={emp.id_empleado} style={{ backgroundColor: empIdx % 2 === 0 ? "#fff" : "#f8f9fa" }}>
                    <td style={{
                      padding: D.padEmp,
                      textAlign: "left",
                      fontWeight: "bold",
                      border: "1px solid #dee2e6",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}>
                      {emp.displayName}
                    </td>
                    {diasSemana.map(d => {
                      const celda = emp.horarios[d.fecha];

                      if (!celda) return (
                        <td key={d.fecha} style={{
                          padding: D.padCelda,
                          textAlign: "center",
                          color: "#adb5bd",
                          fontSize: 11,
                          border: "1px solid #dee2e6"
                        }}>
                          LIBRE
                        </td>
                      );

                      if (celda.sucursalExterna && verSucursales) return (
                        <td key={d.fecha} style={{
                          padding: D.padCelda,
                          textAlign: "center",
                          backgroundColor: celda.sucursalExterna.codigo_css || "#ccc",
                          color: getContrastColor(celda.sucursalExterna.codigo_css || "#ccc"),
                          fontWeight: "bold",
                          fontSize: 11,
                          border: "1px solid #dee2e6"
                        }}>
                          {celda.sucursalExterna.nombre}
                        </td>
                      );

                      return (
                        <td key={d.fecha} style={{
                          padding: D.padCelda,
                          textAlign: "center",
                          border: "1px solid #dee2e6",
                          position: "relative"
                        }}>
                          {verFunciones && celda.colorFuncion && (
                            <span style={{
                              position: "absolute", top: 0, left: 0,
                              width: 0, height: 0, borderStyle: "solid",
                              borderWidth: "12px 12px 0 0",
                              borderColor: `${celda.colorFuncion} transparent transparent transparent`
                            }} />
                          )}
                          {verSucursales && celda.otrasSucursales?.length > 0 && (
                            <span style={{ position: "absolute", top: 3, right: 3, display: "flex", gap: 2 }}>
                              {celda.otrasSucursales.map(s => (
                                <span key={s.id_sucursal} title={s.nombre} style={{
                                  width: 8, height: 8, borderRadius: "50%",
                                  backgroundColor: s.codigo_css || "#ccc",
                                  display: "inline-block",
                                  border: "1px solid rgba(0,0,0,0.2)"
                                }} />
                              ))}
                            </span>
                          )}
                          {/* En compacto, apila "HH:MM - HH:MM" en 2 líneas para caber sin scroll.
                              texto puede ser null (celda de sucursal externa con toggle apagado). */}
                          {compacto ? (
                            <span style={{ fontSize: D.celda, lineHeight: 1.15, whiteSpace: "nowrap" }}>
                              {(celda.texto || "").split(" - ").map((h, i) => (
                                <React.Fragment key={i}>
                                  {i > 0 && <br />}
                                  {h}
                                </React.Fragment>
                              ))}
                            </span>
                          ) : (
                            <span style={{ fontSize: D.celda }}>{celda.texto}</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {((verFunciones && funciones.length > 0) || (verSucursales && sucursalesUsadas.length > 0)) && (
          <div style={{ display: "flex", gap: 24, marginTop: 8, flexWrap: "wrap" }}>

            {verFunciones && funciones.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontWeight: "bold", fontSize: 12 }}>Funciones</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {funciones.map(f => (
                    <span key={f.nombre} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}>
                      <span style={{
                        width: 12, height: 12,
                        backgroundColor: f.codigo_css,
                        display: "inline-block",
                        flexShrink: 0,
                        clipPath: "polygon(0 0, 100% 0, 0 100%)"
                      }} />
                      {f.nombre}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {verSucursales && sucursalesUsadas.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontWeight: "bold", fontSize: 12 }}>Locales</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {sucursalesUsadas.map(s => (
                    <span key={s.id_sucursal} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12 }}>
                      <span style={{
                        width: 10, height: 10,
                        borderRadius: "50%",
                        backgroundColor: s.codigo_css || "#ccc",
                        display: "inline-block",
                        border: "1px solid rgba(0,0,0,0.2)",
                        flexShrink: 0
                      }} />
                      {s.nombre}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
}

export default HorarioTabla;