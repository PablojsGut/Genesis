// src/components/registrar_horas_huellero/ResumenImportacion.jsx
import React, { useState } from "react";

// "2026-04-01" -> "01-04-2026"
function formatearFecha(fechaISO) {
  if (!fechaISO || typeof fechaISO !== "string") return fechaISO;
  const [anio, mes, dia] = fechaISO.split("-");
  if (!anio || !mes || !dia) return fechaISO;
  return `${dia}-${mes}-${anio}`;
}

function ResumenImportacion({ resumen }) {
  const [abierto, setAbierto] = useState(true);
  const {
    insertados = 0,
    sin_horario = 0,
    turnos_sin_marca = [],
    empleados_no_registrados = [],
  } = resumen;

  return (
    <div className="card mt-3">
      <div
        className="card-header bg-success text-white d-flex justify-content-between align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => setAbierto((a) => !a)}
      >
        <span>
          <i className="bi bi-check-circle-fill me-2"></i>
          Importación completada
        </span>
        <i className={`bi ${abierto ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
      </div>

      {abierto && (
        <div className="card-body">
          <div className="row text-center mb-3">
            <div className="col">
              <div className="border rounded p-2">
                <div className="fs-4 fw-bold text-success">{insertados}</div>
                <div className="small text-muted">Marcas registradas</div>
              </div>
            </div>
            <div className="col">
              <div className="border rounded p-2">
                <div className="fs-4 fw-bold text-warning">{sin_horario}</div>
                <div className="small text-muted">Sin horario asignado</div>
              </div>
            </div>
            <div className="col">
              <div className="border rounded p-2">
                <div className="fs-4 fw-bold text-warning">{turnos_sin_marca.length}</div>
                <div className="small text-muted">Turnos sin marca</div>
              </div>
            </div>
            <div className="col">
              <div className="border rounded p-2">
                <div className="fs-4 fw-bold text-danger">{empleados_no_registrados.length}</div>
                <div className="small text-muted">Empleados no registrados</div>
              </div>
            </div>
          </div>

          {turnos_sin_marca.length > 0 && (
            <details className="mb-2">
              <summary className="text-secondary" style={{ cursor: "pointer" }}>
                <strong>Turnos sin marca</strong> ({turnos_sin_marca.length})
              </summary>
              <div className="mt-2" style={{ maxHeight: "200px", overflowY: "auto" }}>
                <table className="table table-sm">
                  <thead>
                    <tr><th>Fecha</th><th>ID Empleado</th><th>Falta</th></tr>
                  </thead>
                  <tbody>
                    {turnos_sin_marca.map((t, i) => (
                      <tr key={i}>
                        <td>{formatearFecha(t.fecha)}</td>
                        <td>{t.id_empleado}</td>
                        <td><span className="badge bg-warning text-dark">{t.tipo_ranura_faltante}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          )}

          {empleados_no_registrados.length > 0 && (
            <details>
              <summary className="text-secondary" style={{ cursor: "pointer" }}>
                <strong>Empleados del huellero sin registrar en el sistema</strong>{" "}
                ({empleados_no_registrados.length})
              </summary>
              <div className="mt-2" style={{ maxHeight: "200px", overflowY: "auto" }}>
                <ul className="mb-0">
                  {empleados_no_registrados.map((e, i) => (
                    <li key={i}>
                      <strong>ID {e.id_huellero}</strong> — {e.nombre || "(sin nombre)"}
                    </li>
                  ))}
                </ul>
                <p className="small text-muted mt-2 mb-0">
                  Aparecieron en el archivo pero no están dados de alta en NombreHuellero
                  para esta sucursal. Sus marcas no se importaron.
                </p>
              </div>
            </details>
          )}
        </div>
      )}
    </div>
  );
}

export default ResumenImportacion;