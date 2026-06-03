import React from "react";

function ConfirmarModal({ titulo, mensaje, onConfirmar, onCancelar, procesando }) {
  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onCancelar}
    >
      <div
        className="modal-dialog modal-dialog-centered modal-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              <i className="bi bi-exclamation-triangle-fill text-danger me-2" />
              {titulo}
            </h5>
            <button type="button" className="btn-close" onClick={onCancelar} disabled={procesando} />
          </div>
          <div className="modal-body">
            <p className="mb-0">{mensaje}</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-outline-secondary" onClick={onCancelar} disabled={procesando}>
              Cancelar
            </button>
            <button className="btn btn-danger" onClick={onConfirmar} disabled={procesando}>
              {procesando ? (
                <>
                  <span className="spinner-border spinner-border-sm me-1" />
                  Eliminando...
                </>
              ) : (
                <>
                  <i className="bi bi-trash me-1" />
                  Eliminar
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmarModal;