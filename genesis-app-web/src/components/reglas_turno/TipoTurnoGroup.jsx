import React from "react";
import dias from "../../assets/dias.json";
import DiaReglaCard from "./DiaReglaCard";

function TipoTurnoGroup({ tipoTurno, reglas, id_sucursal, onRefresh }) {
  // mapa dia_semana → regla
  const reglasPorDia = reglas.reduce((acc, r) => {
    acc[r.dia_semana] = r;
    return acc;
  }, {});

  return (
    <fieldset className="border rounded p-3 mb-4 bg-light">
      <legend className="float-none w-auto px-2 fs-5 fw-bold text-primary">
        {tipoTurno.tipo_turno}
      </legend>

      <div className="d-flex flex-column gap-2">
        {dias.map((d) => (
          <DiaReglaCard
            key={d.numero}
            dia={d}
            regla={reglasPorDia[d.numero] || null}
            id_sucursal={id_sucursal}
            id_tipo_turno={tipoTurno.id_tipo_turno}
            onRefresh={onRefresh}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default TipoTurnoGroup;