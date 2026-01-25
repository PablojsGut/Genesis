// src/components/empleados/AcordionEmpleado.jsx
import React, { useState } from "react";
import DatosEmpleado from "./DatosEmpleado";

const EmpleadoAccordion = ({ detalle, sucursal, sucursalId, idx, sucursales }) => {
  const [openKey, setOpenKey] = useState(0);
  const empleado = detalle;

  const handleToggle = () => {
    setOpenKey((k) => k + 1); // 👈 fuerza reinicio interno
  };

  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={`heading-${sucursalId}-${idx}`}>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${sucursalId}-${idx}`}
          aria-expanded="false"
          aria-controls={`collapse-${sucursalId}-${idx}`}
          onClick={handleToggle}
        >
          <strong>
            ID: {empleado.id_empleado}° | {empleado.nombre}{" "}
            {empleado.ap_paterno}
            {empleado.ap_materno
              ? ` ${empleado.ap_materno.charAt(0)}.`
              : ""}
          </strong>
        </button>
      </h2>

      <div
        id={`collapse-${sucursalId}-${idx}`}
        className="accordion-collapse collapse"
        data-bs-parent={`#accordion-${sucursalId}`}
      >
        <div className="accordion-body">
          {/* 👇 CLAVE: remount total */}
          <DatosEmpleado
            key={`${empleado.id_empleado}-${openKey}`}
            empleado={empleado}
            sucursal={sucursal}
            sucursales={sucursales}
          />
        </div>
      </div>
    </div>
  );
};

export default EmpleadoAccordion;
