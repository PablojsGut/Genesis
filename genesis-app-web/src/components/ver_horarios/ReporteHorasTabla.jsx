// src/components/ver_horarios/ReporteHorasTabla.jsx
import React, { useState } from "react";
import { sumarHoras } from "../../utils/normalizers/fecha";

const buildReporte = (dataSucursales) => {
  const mapaEmp = {};

  dataSucursales.forEach(suc => {
    suc.horarios.forEach(({ empleados }) => {
      empleados.forEach(emp => {
        if (!mapaEmp[emp.id_empleado]) {
          mapaEmp[emp.id_empleado] = {
            id_empleado:          emp.id_empleado,
            displayName:          emp.apodo || emp.nombre,
            sucursal_base:        emp.nombre_sucursal_base ?? "Sin sucursal",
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

    return {
      id_empleado:     emp.id_empleado,
      displayName:     emp.displayName,
      sucursal_base:   emp.sucursal_base,
      horasPorSucursal,
      total:           sumarHoras(todasLasHoras)
    };
  }).sort((a, b) => a.displayName.localeCompare(b.displayName));
};

function ReporteHorasTabla({ dataSucursales = [] }) {
  const reporte    = buildReporte(dataSucursales);
  const sucursales = dataSucursales.map(s => ({ nombre: s.nombre, codigo_css: s.codigo_css }));

  // Obtener tabs únicos (sucursales base con empleados)
  const tabs = [...new Set(reporte.map(r => r.sucursal_base))].sort();
  const [tabActivo, setTabActivo] = useState(tabs[0] ?? "");

  if (reporte.length === 0) {
    return <p className="text-muted fst-italic text-center">Sin datos de horas para esta semana.</p>;
  }

  const empleadosTab = reporte.filter(r => r.sucursal_base === tabActivo);

  return (
    <div>
      {/* Tabs */}
      <ul className="nav nav-tabs mb-3">
        {tabs.map(tab => {
          const sucInfo = dataSucursales.find(s => s.nombre === tab);
          return (
            <li className="nav-item" key={tab}>
              <button
                className={`nav-link ${tabActivo === tab ? "active" : ""}`}
                onClick={() => setTabActivo(tab)}
                style={{
                  borderBottom: tabActivo === tab
                    ? `3px solid ${sucInfo?.codigo_css || "#0d6efd"}`
                    : "3px solid transparent"
                }}
              >
                <span
                  className="me-1"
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

      {/* Tabla del tab activo */}
      <div className="table-responsive">
        <table className="table table-bordered table-sm text-center align-middle">
          <thead>
            <tr className="table-dark">
              <th className="text-start">Empleado</th>
              {sucursales.map(suc => (
                <th key={suc.nombre}>
                  <span
                    className="me-1"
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
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {empleadosTab.length === 0 ? (
              <tr>
                <td colSpan={sucursales.length + 2} className="text-muted fst-italic">
                  Sin empleados para esta sucursal.
                </td>
              </tr>
            ) : (
              empleadosTab.map(row => (
                <tr key={row.id_empleado}>
                  <td className="text-start fw-semibold">{row.displayName}</td>
                  {sucursales.map(suc => (
                    <td key={suc.nombre}>
                      {row.horasPorSucursal[suc.nombre] ?? (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                  ))}
                  <td className="fw-bold text-primary">{row.total}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReporteHorasTabla;