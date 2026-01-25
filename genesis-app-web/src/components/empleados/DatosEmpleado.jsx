// src/components/empleados/DatosEmpleado.jsx
import React from "react";
import DatosCard from "./DatosCard";
import DireccionCard from "./DireccionCard";
import LocalCard from "./LocalCard";
import DisponibilidadCard from "./DisponibilidadCard";

const DatosEmpleado = ({ empleado, sucursal, sucursales }) => {
  if (!empleado) {
    return <p className="text-muted">No se encontraron datos del empleado.</p>;
  }

  return (
    <div className="container">
      <DatosCard empleado={empleado} />
      <DireccionCard 
        empleado={empleado}
        sucursal={sucursal}
      />
      <LocalCard empleado={empleado} sucursales={sucursales} />
      <DisponibilidadCard empleado={empleado} />

      {/* === CARD: DATOS HUELLERO === */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header d-flex justify-content-between align-items-center">
          <span className="fw-bold">
            <i className="bi bi-fingerprint me-2"></i> Datos Huellero
          </span>
        </div>
        <div className="card-body text-start">
          <div className="row">
            <div className="col-md-6">
              <p>
                <strong>ID Huellero:</strong> {empleado.ID_HUELLERO || "—"}
              </p>
            </div>
            <div className="col-md-6">
              <p>
                <strong>Estado Huella:</strong> {empleado.ESTADO_HUELLA || "—"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatosEmpleado;
