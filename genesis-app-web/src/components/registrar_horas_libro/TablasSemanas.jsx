// src/components/registrar_horas_libro/TablasSemanas.jsx
import React from "react";
import SemanaTabla from "./SemanaTabla";

function TablasSemanas({ semanas, idEmpleado, horasLibro = [] }) {
  if (!semanas || semanas.length === 0) {
    return <p className="mt-3">No hay semanas disponibles.</p>;
  }

  return (
    <div className="accordion" id="accordionSemanas">
      {semanas.map((semana, index) => {
        const collapseId = `collapseSemana${index}`;
        const headingId = `headingSemana${index}`;
        return (
          <div className="accordion-item" key={index}>
            <h2 className="accordion-header" id={headingId}>
              <button
                className={`accordion-button ${index !== 0 ? "collapsed" : ""}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#${collapseId}`}
                aria-expanded={index === 0 ? "true" : "false"}
                aria-controls={collapseId}
              >
                Semana {index + 1}
              </button>
            </h2>
            <div
              id={collapseId}
              className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
              aria-labelledby={headingId}
            >
              <div className="accordion-body p-0">
                {/* 🔹 Pasamos el idEmpleado a cada semana */}
                <SemanaTabla semana={semana} idEmpleado={idEmpleado} horasLibro={horasLibro} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TablasSemanas;