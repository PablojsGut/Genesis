import React from "react";
import { ultimoMes } from "./helpers";

function KpiResumen({ totalAtraso, ausentismo, puntualidad, marcasSinHorario }) {
  const ta = ultimoMes(totalAtraso);
  const au = ultimoMes(ausentismo);
  const pu = ultimoMes(puntualidad);
  const ms = ultimoMes(marcasSinHorario);

  const kpis = [
    { label: "Atraso total (mes)", valor: ta ? `${ta.min_total} min` : "—", icon: "bi-clock-history", color: "text-danger" },
    { label: "Puntualidad", valor: pu ? `${pu.pct_puntualidad}%` : "—", icon: "bi-check-circle", color: "text-success" },
    { label: "Ausencias (mes)", valor: au ? au.ausencias : "—", icon: "bi-person-x", color: "text-warning" },
    { label: "Marcas sin horario", valor: ms ? ms.marcas : "—", icon: "bi-question-circle", color: "text-secondary" },
  ];

  return (
    <div className="row g-3">
      {kpis.map((k, i) => (
        <div className="col-6 col-lg-3" key={i}>
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex align-items-center gap-3">
              <i className={`bi ${k.icon} fs-2 ${k.color}`}></i>
              <div>
                <div className="text-muted small">{k.label}</div>
                <div className="fs-4 fw-bold">{k.valor}</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default KpiResumen;