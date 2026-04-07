// src/components/ver_horarios/HorarioTabla.jsx
import React, { useRef } from "react";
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
      if (externa) {
        emp.horarios[dia] = {
          texto: null, colorFuncion: null, otrasSucursales: [],
          sucursalExterna: externa
        };
      }
    });
  });

  return {
    empleados: Object.values(pivot),
    funciones: Object.values(funcionesMap)
  };
};

function HorarioTabla({ horariosSucursal = [], diasSemana = [], color = "", sucursalNombre = "", idSucursal, dataSucursales, fechaInicio, fechaFin }) {
  const { empleados, funciones } = buildPivot(horariosSucursal, idSucursal, dataSucursales);
  const tablaRef = useRef(null);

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

  return (
    <div>
      {/* Botones */}
      <div className="d-flex justify-content-end gap-2 mb-2">
        <button className="btn btn-outline-primary btn-sm" onClick={handleDescargar}>
          <i className="bi bi-download me-1"></i> Descargar
        </button>
        <button className="btn btn-outline-success btn-sm" onClick={handleCompartir}>
          <i className="bi bi-share me-1"></i> Compartir
        </button>
      </div>

      {/* Contenido que se captura */}
      <div ref={tablaRef}>
        <div className="table-responsive">
          <table className="table table-bordered table-sm text-center align-middle mb-1">
            <thead>
              <tr>
                <th
                  colSpan={diasSemana.length + 1}
                  className="fs-6"
                  style={{
                    backgroundColor: color || "#0d6efd",
                    color: getContrastColor(color || "#0d6efd")
                  }}
                >
                  {titulo}
                </th>
              </tr>
              <tr className="table-dark">
                <th>Empleado</th>
                {diasSemana.map(d => (
                  <th key={d.fecha}>{d.abreviacion ?? d.label.split(" ")[0]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {empleados.length === 0 ? (
                <tr>
                  <td colSpan={diasSemana.length + 1} className="text-muted fst-italic">
                    Sin datos de horario para esta semana
                  </td>
                </tr>
              ) : (
                empleados.map(emp => (
                  <tr key={emp.id_empleado}>
                    <td className="text-start fw-semibold">{emp.displayName}</td>
                    {diasSemana.map(d => {
                      const celda = emp.horarios[d.fecha];

                      if (!celda) return (
                        <td key={d.fecha}>
                          <span className="text-muted small">LIBRE</span>
                        </td>
                      );

                      if (celda.sucursalExterna) return (
                        <td
                          key={d.fecha}
                          style={{
                            backgroundColor: celda.sucursalExterna.codigo_css || "#ccc",
                            color: getContrastColor(celda.sucursalExterna.codigo_css || "#ccc"),
                            fontWeight: "bold",
                            fontSize: "0.75rem"
                          }}
                        >
                          {celda.sucursalExterna.nombre}
                        </td>
                      );

                      return (
                        <td key={d.fecha} style={{ position: "relative", minWidth: 90 }}>
                          {celda.colorFuncion && (
                            <span style={{
                              position: "absolute", top: 0, left: 0,
                              width: 0, height: 0, borderStyle: "solid",
                              borderWidth: "12px 12px 0 0",
                              borderColor: `${celda.colorFuncion} transparent transparent transparent`
                            }} />
                          )}
                          {celda.otrasSucursales?.length > 0 && (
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
                          {celda.texto}
                        </td>
                      );
                    })}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Leyenda funciones */}
        {funciones.length > 0 && (
          <div className="d-flex flex-wrap gap-3 mt-1 mb-1">
            {funciones.map(f => (
              <span key={f.nombre} className="d-flex align-items-center gap-1 small">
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
        )}
      </div>
    </div>
  );
}

export default HorarioTabla;