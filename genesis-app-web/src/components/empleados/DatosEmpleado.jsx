// src/components/empleados/DatosEmpleado.jsx
import React from "react";
import DatosCard from "./DatosCard";
import DireccionCard from "./DireccionCard";
import LocalCard from "./LocalCard";
import DisponibilidadCard from "./DisponibilidadCard";
import HuelleroCard from "./HuelleroCard";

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
      <HuelleroCard empleado={empleado} sucursales={sucursales} />
    </div>
  );
};

export default DatosEmpleado;
