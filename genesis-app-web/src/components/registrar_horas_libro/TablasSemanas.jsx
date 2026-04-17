// src/components/registrar_horas_libro/TablasSemanas.jsx
import React from "react";
import SemanaTabla from "./SemanaTabla";

// Convierte "HH:MM:SS" o "HH:MM" a minutos
const toMin = (hora) => {
  if (!hora) return 0;
  const partes = hora.split(":").map(Number);
  return partes[0] * 60 + (partes[1] ?? 0);
};

const formatMin = (min) => {
  if (min <= 0) return "—";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
};

const calcularResumen = (semanas, horasLibro, mes, anio, cantHoras) => {
  let totalMin         = 0;
  let totalDomingosMin = 0;
  let totalExtrasMin   = 0;
  const limiteMin      = toMin(cantHoras); // 0 si es null (por hora)

  semanas.forEach(semana => {
    let semanaMin = 0;

    semana.dias.forEach((dia, idx) => {
      const [dd, mm, yyyy] = dia.fecha.split("/");
      if (parseInt(mm) !== mes || parseInt(yyyy) !== anio) return;

      const fechaApi  = `${yyyy}-${mm}-${dd}`;
      const registro  = horasLibro.find(r => r.fecha === fechaApi);
      if (!registro?.total_hora) return;

      const min = toMin(registro.total_hora);
      totalMin  += min;
      semanaMin += min;

      if (idx === 6) totalDomingosMin += min;
    });

    // 🔹 Horas extra de esta semana
    if (limiteMin > 0 && semanaMin > limiteMin) {
      totalExtrasMin += semanaMin - limiteMin;
    }
  });

  return {
    totalMes:      formatMin(totalMin),
    totalDomingos: formatMin(totalDomingosMin),
    totalExtras:   formatMin(totalExtrasMin),
  };
};

function TablasSemanas({ semanas, idEmpleado, horasLibro = [], cantHoras = null, onGuardar, mes, anio }) {
  if (!semanas || semanas.length === 0) {
    return <p className="mt-3">No hay semanas disponibles.</p>;
  }

  const { totalMes, totalDomingos, totalExtras } = calcularResumen(
    semanas, horasLibro, mes, anio, cantHoras
  );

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
                    cantHoras={cantHoras}   // 👈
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
              <th>Total HORAS EXTRA</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="fw-bold fs-6">{totalMes}</td>
              <td className="fw-bold fs-6">{totalDomingos}</td>
              <td className="fw-bold fs-6 text-danger">{totalExtras}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TablasSemanas;