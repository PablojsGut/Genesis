import { useState, useEffect, useMemo } from "react";
import { getHistorialCobros } from "../../utils/apis/api-app/get";
import { nombreMes, formatearMonto, formatearFecha } from "../../utils/format";

export default function HistorialCobrosPanel() {
  const [cobros, setCobros]         = useState([]);
  const [loading, setLoading]       = useState(true);
  const [filtroAnio, setFiltroAnio] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      const data = await getHistorialCobros();
      setCobros(data);
      setLoading(false);
    })();
  }, []);

  const aniosDisponibles = useMemo(
    () => [...new Set(cobros.map((c) => c.anio))].sort((a, b) => b - a),
    [cobros]
  );

  const cobrosFiltrados = useMemo(() => {
    return cobros.filter((c) => {
      if (filtroAnio   && c.anio   !== Number(filtroAnio)) return false;
      if (filtroEstado && c.estado !== filtroEstado)       return false;
      return true;
    });
  }, [cobros, filtroAnio, filtroEstado]);

  const totales = useMemo(() => {
    return cobrosFiltrados.reduce(
      (acc, c) => {
        acc.total += Number(c.total_cobro);
        if (c.estado === "pagado") acc.pagado += Number(c.total_cobro);
        return acc;
      },
      { total: 0, pagado: 0 }
    );
  }, [cobrosFiltrados]);

  const badgeEstado = (estado) => {
    if (estado === "pagado")  return <span className="badge bg-success">Pagado</span>;
    if (estado === "vencido") return <span className="badge bg-danger">Vencido</span>;
    return <span className="badge bg-warning text-dark">Pendiente</span>;
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (cobros.length === 0) {
    return (
      <div className="alert alert-info">
        <i className="bi bi-info-circle me-2"></i>
        Aún no hay cobros registrados.
      </div>
    );
  }

  return (
    <>
      {/* Filtros */}
      <div className="row g-2 mb-3">
        <div className="col-md-3">
          <label className="form-label small text-muted mb-1">Año</label>
          <select
            className="form-select"
            value={filtroAnio}
            onChange={(e) => setFiltroAnio(e.target.value)}
          >
            <option value="">Todos los años</option>
            {aniosDisponibles.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label small text-muted mb-1">Estado</label>
          <select
            className="form-select"
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="pagado">Pagado</option>
            <option value="pendiente">Pendiente</option>
            <option value="vencido">Vencido</option>
          </select>
        </div>
        <div className="col-md-6 d-flex align-items-end justify-content-end">
          <small className="text-muted">
            Mostrando {cobrosFiltrados.length} de {cobros.length} cobros — Total {formatearMonto(totales.total)}
          </small>
        </div>
      </div>

      {/* Tabla */}
      <div className="table-responsive">
        <table className="table table-hover align-middle">
          <thead className="table-light">
            <tr>
              <th>Período</th>
              <th>Generado</th>
              <th className="text-end">Subtotal</th>
              <th className="text-end">Desc.</th>
              <th className="text-end">IVA</th>
              <th className="text-end">Total</th>
              <th>Pagado</th>
              <th>Método</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {cobrosFiltrados.map((c) => (
              <tr key={c.id_cobro}>
                <td><strong>{nombreMes(c.mes)}</strong> {c.anio}</td>
                <td>{formatearFecha(c.generado_en)}</td>
                <td className="text-end">{formatearMonto(c.subtotal)}</td>
                <td className="text-end text-muted">
                  {Number(c.descuento) > 0 ? `−${formatearMonto(c.descuento)}` : "—"}
                </td>
                <td className="text-end text-muted">{formatearMonto(c.iva_monto)}</td>
                <td className="text-end fw-bold">{formatearMonto(c.total_cobro)}</td>
                <td>{formatearFecha(c.fecha_pago)}</td>
                <td className="text-capitalize">
                  {c.TipoPago?.tipo_pago ?? <span className="text-muted">—</span>}
                </td>
                <td>{badgeEstado(c.estado)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}