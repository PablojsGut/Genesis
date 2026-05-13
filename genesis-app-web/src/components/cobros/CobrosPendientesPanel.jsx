import { useState, useEffect } from "react";
import { getCobrosPendientes } from "../../utils/apis/api-app/get";
import { nombreMes, formatearMonto, formatearFecha, diasHasta } from "../../utils/format";

export default function CobrosPendientesPanel() {
  const [data, setData] = useState({ cobros: [], cantidad: 0, total_deuda: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const result = await getCobrosPendientes();
      setData(result);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (data.cantidad === 0) {
    return (
      <div className="alert alert-success d-flex align-items-center">
        <i className="bi bi-check-circle-fill fs-4 me-2"></i>
        <div>
          <strong>Estás al día.</strong> No tienes cobros pendientes.
        </div>
      </div>
    );
  }

  const hayVencidos = data.cobros.some((c) => c.estado === "vencido");

  return (
    <>
      <div className={`card mb-4 ${hayVencidos ? "border-danger" : "border-warning"}`}>
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <small className="text-muted text-uppercase fw-semibold">Total adeudado</small>
              <h2 className={`mb-0 ${hayVencidos ? "text-danger" : "text-warning"}`}>
                {formatearMonto(data.total_deuda)}
              </h2>
            </div>
            <div className="text-end">
              <span className={`badge fs-6 ${hayVencidos ? "bg-danger" : "bg-warning text-dark"}`}>
                {data.cantidad} cobro{data.cantidad !== 1 ? "s" : ""} pendiente{data.cantidad !== 1 ? "s" : ""}
              </span>
              {hayVencidos && (
                <div className="text-danger small mt-1">
                  <i className="bi bi-exclamation-triangle-fill me-1"></i>
                  Tu cuenta podría suspenderse el próximo período
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Período</th>
              <th className="text-end">Subtotal</th>
              <th className="text-end">IVA</th>
              <th className="text-end">Total</th>
              <th>Vence</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {data.cobros.map((c) => {
              const dias = diasHasta(c.fecha_vence);
              return (
                <tr key={c.id_cobro}>
                  <td><strong>{nombreMes(c.mes)}</strong> {c.anio}</td>
                  <td className="text-end">{formatearMonto(c.subtotal)}</td>
                  <td className="text-end text-muted">
                    {formatearMonto(c.iva_monto)}
                    <small className="d-block text-muted">({c.iva_porcentaje}%)</small>
                  </td>
                  <td className="text-end fw-bold">{formatearMonto(c.total_cobro)}</td>
                  <td>
                    {formatearFecha(c.fecha_vence)}
                    {c.estado === "pendiente" && dias !== null && (
                      <small className="d-block text-muted">
                        en {dias} día{dias !== 1 ? "s" : ""}
                      </small>
                    )}
                    {c.estado === "vencido" && dias !== null && (
                      <small className="d-block text-danger">
                        hace {Math.abs(dias)} día{Math.abs(dias) !== 1 ? "s" : ""}
                      </small>
                    )}
                  </td>
                  <td>
                    {c.estado === "vencido" ? (
                      <span className="badge bg-danger">Vencido</span>
                    ) : (
                      <span className="badge bg-warning text-dark">Pendiente</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}