// src/components/registrar_horas_huellero/ModalConfirmarReemplazo.jsx
import React from "react";

function ModalConfirmarReemplazo({ fechas = [], onConfirmar, onCancelar, cargando }) {
  const total = fechas.length;
  const fechaInicio = fechas[0];
  const fechaFin = fechas[fechas.length - 1];

  return (
    <>
      <div className="modal show d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                <i className="bi bi-exclamation-triangle-fill text-warning me-2"></i>
                Ya existen registros en este rango
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancelar}
                disabled={cargando}
              ></button>
            </div>
            <div className="modal-body">
              <p>
                Hay registros previos del huellero en <strong>{total}</strong>{" "}
                {total === 1 ? "fecha" : "fechas"} dentro del rango{" "}
                <strong>{fechaInicio}</strong> a <strong>{fechaFin}</strong>.
              </p>
              <p className="mb-2">
                Si continuás, esos registros previos se{" "}
                <strong>eliminarán y se reemplazarán</strong> por los del archivo
                que estás subiendo.
              </p>
              <details>
                <summary className="text-secondary" style={{ cursor: "pointer" }}>
                  Ver fechas afectadas
                </summary>
                <div className="mt-2" style={{ maxHeight: "150px", overflowY: "auto" }}>
                  <ul className="mb-0 small">
                    {fechas.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancelar}
                disabled={cargando}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onConfirmar}
                disabled={cargando}
              >
                {cargando ? "Procesando..." : "Reemplazar registros"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show"></div>
    </>
  );
}

export default ModalConfirmarReemplazo;