import React from "react";
import Panel from "./Panel";
import { ultimoMes } from "./helpers";

function TablaTop({ titulo, grupos, tipo }) {
  const filas = ultimoMes(grupos)?.top || [];

  return (
    <Panel titulo={titulo}>
      {filas.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <div className="table-responsive">
          <table className="table table-sm align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Empleado</th>
                {tipo === "atraso" ? (
                  <><th className="text-end">Entrada</th><th className="text-end">Salida</th><th className="text-end">Total</th></>
                ) : (
                  <><th className="text-end">Atraso</th><th className="text-end">Marcas</th></>
                )}
              </tr>
            </thead>
            <tbody>
              {filas.map((f, i) => (
                <tr key={f.id_empleado}>
                  <td>{i + 1}</td>
                  <td>{f.empleado}</td>
                  {tipo === "atraso" ? (
                    <>
                      <td className="text-end">{f.min_entrada}m</td>
                      <td className="text-end">{f.min_salida}m</td>
                      <td className="text-end fw-bold text-danger">{f.min_total}m</td>
                    </>
                  ) : (
                    <>
                      <td className="text-end fw-bold text-success">{f.min_atraso}m</td>
                      <td className="text-end">{f.marcas}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

export default TablaTop;