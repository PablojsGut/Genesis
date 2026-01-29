// src/components/empleados/DatosEmpleado.jsx
import React from "react";
import DatosCard from "./DatosCard";
import DireccionCard from "./DireccionCard";
import LocalCard from "./LocalCard";
import DisponibilidadCard from "./DisponibilidadCard";
import HuelleroCard from "./HuelleroCard";

const DatosEmpleado = ({ 
  empleado, 
  sucursal, 
  sucursales,
  mostrarExtras = true,  // 👈 nueva prop
}) => {
  if (!empleado) {
    return <p className="text-muted">No se encontraron datos del empleado.</p>;
  }

  return (
    <div className="container">
      <DatosCard empleado={empleado} modoFormulario={!mostrarExtras} />
      <DireccionCard empleado={empleado} sucursal={sucursal} modoFormulario={!mostrarExtras} />
      <LocalCard empleado={empleado} sucursales={sucursales} modoFormulario={!mostrarExtras} />

      {/* 👇 Se muestran solo si corresponde */}
      {mostrarExtras && <DisponibilidadCard empleado={empleado} />}
      {mostrarExtras && (
        <HuelleroCard empleado={empleado} sucursales={sucursales} />
      )}
    </div>
  );
};


export default DatosEmpleado;
