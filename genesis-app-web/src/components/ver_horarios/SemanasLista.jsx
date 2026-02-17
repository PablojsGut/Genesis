// src/components/SemanasLista.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
//import { formatFecha } from "../../utils/timeUtils";

function SemanasLista({ semanas }) {
  const navigate = useNavigate();

  const irAVerHorarios = (fechaInicio, fechaFin) => {
    navigate(`/ver+horarios/${fechaInicio}_${fechaFin}`);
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
                <strong>{`${index + 1}° Semana:`}</strong> {formatFecha(fechaInicio)} - {formatFecha(fechaFin)}
                <span
              className="icon-link icon-link-hover text-primary"
              style={{ "--bs-link-hover-color-rgb": "25, 135, 84" }}
            >
              Ver Horario
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="bi ms-1"
                viewBox="0 0 16 16"
                width="16"
                height="16"
                aria-hidden="true"
              >
                <path d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
              </svg>
            </span>
            </li>
          
        );
      })}
    </ul>
  );
}

export default SemanasLista;
