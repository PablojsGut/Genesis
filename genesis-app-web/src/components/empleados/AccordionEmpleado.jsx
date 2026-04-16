// src/components/empleados/AcordionEmpleado.jsx
import React, { useState } from "react";
import DatosEmpleado from "./DatosEmpleado";

const AccordionEmpleado = ({ detalle, sucursal, sucursalId, idx, sucursales, funciones, tiposDisponibilidad, jornadas }) => {
  const [openKey, setOpenKey] = useState(0);
  const empleado = detalle;

  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={`heading-${sucursalId}-${idx}`}>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${sucursalId}-${idx}`}
          aria-expanded="false"
          onClick={() => setOpenKey((k) => k + 1)}
        >
          <strong>
            ID: {empleado.id_empleado}° | {empleado.nombre} {empleado.ap_paterno}
            {empleado.ap_materno ? ` ${empleado.ap_materno.charAt(0)}.` : ""}
          </strong>
        </button>
      </h2>

      <div
        id={`collapse-${sucursalId}-${idx}`}
        className="accordion-collapse collapse"
        data-bs-parent={`#accordion-${sucursalId}`}
      >
        <div className="accordion-body">
          <DatosEmpleado
            key={`${empleado.id_empleado}-${openKey}`}
            empleado={empleado}
            sucursal={sucursal}
            sucursales={sucursales}
            funciones={funciones}
            tiposDisponibilidad={tiposDisponibilidad}
            jornadas={jornadas}   // 👈
          />
        </div>
      </div>
    </div>
  );
};

export default AccordionEmpleado;
