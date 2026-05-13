import { useState } from "react";
import CobrosPendientesPanel from "../components/cobros/CobrosPendientesPanel";
import HistorialCobrosPanel  from "../components/cobros/HistorialCobrosPanel";

export default function Cobros() {
  const [tab, setTab] = useState("pendientes");

  return (
    <div className="container py-4" style={{ marginTop: "70px" }}>
      <div className="d-flex align-items-center mb-4">
        <i className="bi bi-receipt fs-2 text-primary me-2"></i>
        <h2 className="mb-0">Cobros</h2>
      </div>

      <ul className="nav nav-tabs mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${tab === "pendientes" ? "active" : ""}`}
            onClick={() => setTab("pendientes")}
          >
            <i className="bi bi-exclamation-circle me-1"></i>
            Pendientes
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${tab === "historial" ? "active" : ""}`}
            onClick={() => setTab("historial")}
          >
            <i className="bi bi-clock-history me-1"></i>
            Historial
          </button>
        </li>
      </ul>

      {tab === "pendientes" && <CobrosPendientesPanel />}
      {tab === "historial"  && <HistorialCobrosPanel  />}
    </div>
  );
}