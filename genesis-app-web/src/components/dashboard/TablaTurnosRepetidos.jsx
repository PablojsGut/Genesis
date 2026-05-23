import React from "react";
import Panel from "./Panel";
import { DIAS } from "./helpers";

function TablaTurnosRepetidos({ data }) {
  const ordenado = [...(data || [])].sort(
    (a, b) => a.dia_semana - b.dia_semana || b.cantidad - a.cantidad
  );

  return (
    <Panel titulo="Turnos repetidos por día (mes actual)">
      {ordenado.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <div className="table-responsive">
          <table className="table table-sm align-middle mb-0">
            <thead>
              <tr>
                <th>Día</th>
                <th>Turno</th>
                <th className="text-end">Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {ordenado.map((r, i) => (
                <tr key={i}>
                  <td>{DIAS[r.dia_semana]}</td>
                  <td>{r.entrada} – {r.salida}</td>
                  <td className="text-end">
                    <span className="badge bg-primary rounded-pill">{r.cantidad}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

export default TablaTurnosRepetidos;