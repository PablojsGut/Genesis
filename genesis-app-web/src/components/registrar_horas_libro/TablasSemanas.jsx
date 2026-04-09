// src/components/registrar_horas_libro/TablasSemanas.jsx
import React from "react";
import SemanaTabla from "./SemanaTabla";

// Días del mes actual en las semanas + si es domingo
const calcularResumen = (semanas, horasLibro, mes, anio) => {
  let totalMin = 0;
  let totalDomingosMin = 0;

  semanas.forEach(semana => {
    semana.dias.forEach((dia, idx) => {
      const [dd, mm, yyyy] = dia.fecha.split("/");
      // Solo días del mes actual
      if (parseInt(mm) !== mes || parseInt(yyyy) !== anio) return;

      const fechaApi = `${yyyy}-${mm}-${dd}`;
      const registro = horasLibro.find(r => r.fecha === fechaApi);
      if (!registro?.total_hora) return;

      const [h, m] = registro.total_hora.split(":").map(Number);
      const min = h * 60 + m;
      totalMin += min;

      // idx 6 = domingo (LUN=0 ... DOM=6)
      if (idx === 6) totalDomingosMin += min;
    });
  });

  const formatMin = (min) => {
    if (min === 0) return "—";
    const h = Math.floor(min / 60);
    const m = min % 60;
    return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
  };

  return {
    totalMes:      formatMin(totalMin),
    totalDomingos: formatMin(totalDomingosMin)
  };
};

function TablasSemanas({ semanas, idEmpleado, horasLibro = [], onGuardar, mes, anio }) {
  if (!semanas || semanas.length === 0) {
    return <p className="mt-3">No hay semanas disponibles.</p>;
  }

  const { totalMes, totalDomingos } = calcularResumen(semanas, horasLibro, mes, anio);

  return (
    <div>
      <div className="accordion" id={`accordionSemanas-${idEmpleado}`}>
        {semanas.map((semana, index) => {
          const collapseId = `collapseSemana${idEmpleado}-${index}`;
          const headingId  = `headingSemana${idEmpleado}-${index}`;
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
                  <SemanaTabla
                    semana={semana}
                    idEmpleado={idEmpleado}
                    horasLibro={horasLibro}
                    onGuardar={onGuardar}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Resumen del mes ── */}
      <div className="mt-3 d-inline-block">
        <table className="table table-bordered table-sm text-center align-middle mb-0">
          <thead className="table-secondary">
            <tr>
              <th>Total MES</th>
              <th>Total DOMINGOS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="fw-bold fs-6">{totalMes}</td>
              <td className="fw-bold fs-6">{totalDomingos}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablasSemanas;