// src/components/SemanasLista.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { date_toReadable } from "../../utils/normalizers/fecha.js";

function SemanasLista({ semanas }) {
  const navigate = useNavigate();

  const irAVerHorarios = (fechaInicio, fechaFin) => {
    // "23/02/2026" → "23-02-2026"
    const inicio = fechaInicio.replaceAll("/", "-");
    const fin    = fechaFin.replaceAll("/", "-");
    navigate(`/ver+horarios/${inicio}_${fin}`);
  };

  return (
    <ul className="list-group">
      {semanas.map((semana, index) => {
        const fechaInicio = semana[0]?.fecha;
        const fechaFin = semana[semana.length - 1]?.fecha;

        return (
            <li
                key={index}
                className="list-group-item d-flex justify-content-between"
                onClick={() => irAVerHorarios(fechaInicio, fechaFin)}
                style={{ cursor: "pointer" }}
                role="button"
            >
                <strong>{`${index + 1}° Semana:`}</strong> {date_toReadable(fechaInicio)} - {date_toReadable(fechaFin)}
                <span
                  className="icon-link icon-link-hover text-primary"
                  style={{ "--bs-link-hover-color-rgb": "25, 135, 84" }}
                >
                  Ver Horario
                  <i className="bi bi-arrow-right ms-1"></i>
                </span>
            </li>
        );
      })}
    </ul>
  );
}

export default SemanasLista;
