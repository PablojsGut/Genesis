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

const calcularResumen = (semanas, horasLibro, horarios, mes, anio, cantHoras) => {
  let totalMin         = 0;
  let totalDomingosMin = 0;
  let totalExtrasMin   = 0;
  let atrasoHorMin     = 0; // minutos por debajo del horario establecido
  let extraHorMin      = 0; // minutos por encima del horario establecido
  let feriadosIrrenMin = 0; // minutos trabajados en feriados irrenunciables
  const limiteMin      = toMin(cantHoras); // 0 si es null (por hora)

  semanas.forEach(semana => {
    let semanaMin = 0;

    semana.dias.forEach((dia, idx) => {
      const [dd, mm, yyyy] = dia.fecha.split("/");
      if (parseInt(mm) !== mes || parseInt(yyyy) !== anio) return;

      const fechaApi  = `${yyyy}-${mm}-${dd}`;
      const registro  = horasLibro.find(r => r.fecha === fechaApi);

      // 🔹 Diferencia respecto al horario establecido (solo días con registro firmado)
      const horario = horarios.find(h => h.fecha === fechaApi);
      if (registro && horario) {
        const diff = toMin(registro.total_hora) - toMin(horario.total_hora);
        if (diff < 0)      atrasoHorMin += -diff;
        else if (diff > 0) extraHorMin  += diff;
      }

      if (!registro?.total_hora) return;

      const min = toMin(registro.total_hora);
      totalMin  += min;
      semanaMin += min;

      if (idx === 6)        totalDomingosMin += min;
      if (dia.isIrrenunciable) feriadosIrrenMin += min;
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
    horasFeriados: formatMin(feriadosIrrenMin),
    atrasoHorario: formatMin(atrasoHorMin),
    extraHorario:  formatMin(extraHorMin),
    hayHorario:    atrasoHorMin > 0 || extraHorMin > 0 || horarios.length > 0,
  };
};

// ── Tarjeta de estadística del resumen ──
function StatCard({ icon, color, label, value }) {
  return (
    <div className="col">
      <div className="card border-0 shadow-sm h-100 rounded-3">
        <div className="card-body d-flex align-items-center gap-3 py-2 px-3">
          <span
            className={`d-inline-flex align-items-center justify-content-center rounded-circle bg-${color}-subtle text-${color} flex-shrink-0`}
            style={{ width: 42, height: 42, fontSize: "1.15rem" }}
          >
            <i className={`bi ${icon}`}></i>
          </span>
          <div className="text-start lh-1">
            <div className="text-muted text-uppercase fw-semibold" style={{ fontSize: ".68rem", letterSpacing: ".04em" }}>
              {label}
            </div>
            <div className="fw-bold fs-5 mt-1 text-dark">{value}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TituloResumen = ({ icon, children }) => (
  <h6 className="text-uppercase text-muted fw-bold mb-2" style={{ fontSize: ".72rem", letterSpacing: ".06em" }}>
    <i className={`bi ${icon} me-1`}></i>{children}
  </h6>
);

function TablasSemanas({ semanas, idEmpleado, horasLibro = [], horarios = [], cantHoras = null, onGuardar, mes, anio }) {
  if (!semanas || semanas.length === 0) {
    return <p className="mt-3">No hay semanas disponibles.</p>;
  }

  const { totalMes, totalDomingos, totalExtras, horasFeriados, atrasoHorario, extraHorario, hayHorario } = calcularResumen(
    semanas, horasLibro, horarios, mes, anio, cantHoras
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
                    horarios={horarios}     // 👈 horario planificado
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
      <div className="mt-4">
        <TituloResumen icon="bi-calendar3">Resumen del mes</TituloResumen>
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-2">
          <StatCard icon="bi-clock-fill"        color="primary" label="Total mes"        value={totalMes} />
          <StatCard icon="bi-calendar-week"     color="info"    label="Domingos"         value={totalDomingos} />
          <StatCard icon="bi-plus-circle-fill"  color="danger"  label="Horas extra"      value={totalExtras} />
          <StatCard icon="bi-star-fill"         color="warning" label="Feriados irren."  value={horasFeriados} />
        </div>
      </div>

      {/* ── Diferencia respecto al horario establecido (mes) ── */}
      {hayHorario && (
        <div className="mt-3">
          <TituloResumen icon="bi-clock-history">Respecto al horario (mes)</TituloResumen>
          <div className="row row-cols-1 row-cols-sm-2 g-2">
            <StatCard icon="bi-arrow-down-circle-fill" color="warning" label="Atraso" value={atrasoHorario} />
            <StatCard icon="bi-arrow-up-circle-fill"   color="success" label="Extra"  value={extraHorario} />
          </div>
        </div>
      )}
    </div>
  );
}

export default TablasSemanas;