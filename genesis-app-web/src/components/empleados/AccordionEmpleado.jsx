// src/components/empleados/AcordionEmpleado.jsx
import React from "react";
import DatosEmpleado from "./DatosEmpleado";

const EmpleadoAccordion = ({ detalle, sucursalId, idx }) => {
  const empleado = detalle;

  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={`heading-${sucursalId}-${idx}`}>
        <button
          className="accordion-button collapsed d-flex justify-content-between align-items-center"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${sucursalId}-${idx}`}
          aria-expanded="false"
          aria-controls={`collapse-${sucursalId}-${idx}`}
        >
          {/* Nombre Completo */}
          <div>
            <strong>
              {"ID: "}{empleado.id_empleado}
              {"° | "}
              {empleado.nombre} {empleado.ap_paterno}
              {empleado.ap_materno ? ` ${empleado.ap_materno.charAt(0)}.` : ""}
            </strong>
          </div>

        </button>
      </h2>

      <div
        id={`collapse-${sucursalId}-${idx}`}
        className="accordion-collapse collapse"
        aria-labelledby={`heading-${sucursalId}-${idx}`}
        data-bs-parent={`#accordion-${sucursalId}`}
      >
        <div className="accordion-body">
          <DatosEmpleado empleado={empleado} />
        </div>
      </div>
    </div>
  );
};

export default EmpleadoAccordion;
