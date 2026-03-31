// src/components/ver_horarios/ReporteHorasTabla.jsx
import React from "react";
import { sumarHoras } from "../../utils/normalizers/fecha";

// Construye pivot desde dataSucursales
const buildReporte = (dataSucursales) => {
  const mapaEmp = {}; // { id_empleado: { displayName, horas: { nombreSucursal: ["07:00:00", ...] } } }

  dataSucursales.forEach(suc => {
    suc.horarios.forEach(({ empleados }) => {
      empleados.forEach(emp => {
        if (!mapaEmp[emp.id_empleado]) {
          mapaEmp[emp.id_empleado] = {
            id_empleado: emp.id_empleado,
            displayName: emp.apodo || emp.nombre,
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
      horasPorSucursal,
      total:           sumarHoras(todasLasHoras)
    };
  }).sort((a, b) => a.displayName.localeCompare(b.displayName));
};

function ReporteHorasTabla({ dataSucursales = [] }) {
  const reporte    = buildReporte(dataSucursales);
  const sucursales = dataSucursales.map(s => ({ nombre: s.nombre, codigo_css: s.codigo_css }));

  if (reporte.length === 0) {
    return <p className="text-muted fst-italic text-center">Sin datos de horas para esta semana.</p>;
  }

  return (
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
          {reporte.map(row => (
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
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReporteHorasTabla;