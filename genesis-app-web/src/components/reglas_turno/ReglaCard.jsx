import React from "react";
import { useBootstrapPopover } from "../../hooks/useBootstrapPopover";

function calcularTotalHoras(entrada, salida) {
  if (!entrada || !salida) return "";
  const [hE, mE] = entrada.split(":").map(Number);
  const [hS, mS] = salida.split(":").map(Number);
  let totalMin = (hS * 60 + mS) - (hE * 60 + mE);
  if (totalMin < 0) totalMin += 1440;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

function ReglaCard({ regla, onEditar, onBorrar, borrando }) {
  const entrada = regla.hora_entrada?.slice(0, 5) || "";
  const salida = regla.hora_salida?.slice(0, 5) || "";
  const total = calcularTotalHoras(entrada, salida);

  const detalle = regla.DetalleDia || regla.DetalleDias || [];
  const diasOrdenados = [...detalle].sort((a, b) => a.num - b.num);

  const refEditar = useBootstrapPopover({ content: "Editar" });
  const refBorrar = useBootstrapPopover({ content: "Borrar" });

  return (
    <div className="card">
      <div className="card-body py-2 px-3">
        <div className="d-flex justify-content-between align-items-start gap-2">
          <div className="flex-grow-1">
            <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
              <span className="fw-bold">{regla.nombre}</span>
              <span className="text-muted small">
                <i className="bi bi-clock me-1" />
                {entrada} – {salida}
              </span>
              <span className="badge bg-primary">{total}</span>
            </div>
            <div className="d-flex flex-wrap gap-1">
              {diasOrdenados.length > 0 ? (
                diasOrdenados.map((d) => (
                  <span key={d.num} className="badge bg-success-subtle text-success-emphasis">
                    {d.DiaSemana?.abreviatura || d.num}
                  </span>
                ))
              ) : (
                <span className="text-muted small fst-italic">Sin días asignados</span>
              )}
            </div>
          </div>

          <div className="d-flex gap-1 flex-shrink-0">
            <button
              ref={refEditar}
              className="btn btn-outline-secondary btn-sm"
              onClick={() => onEditar(regla)}
              disabled={borrando}
            >
              <i className="bi bi-pencil" />
            </button>
            <button
              ref={refBorrar}
              className="btn btn-outline-danger btn-sm"
              onClick={() => onBorrar(regla)}
              disabled={borrando}
            >
              <i className="bi bi-trash" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReglaCard;