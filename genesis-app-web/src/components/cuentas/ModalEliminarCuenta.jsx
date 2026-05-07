import { useState } from "react";
import Alerts from "../Alerts.jsx";
import { deleteCuenta } from "../../utils/apis/api-app/delete.js";

const ModalEliminarCuenta = ({ cuenta, onEliminado, onCancelar }) => {
  const [borrando, setBorrando] = useState(false);
  const [alerta,   setAlerta]   = useState(null);

  const handleConfirmar = async () => {
    setBorrando(true);
    setAlerta(null);
    try {
      await deleteCuenta(cuenta.id_cuenta);
      onEliminado(cuenta.id_cuenta);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setBorrando(false);
    }
  };

  return (
    <>
      <div className="modal-backdrop fade show" />
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        style={{ overflowY: "auto" }}
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header bg-danger bg-opacity-10">
              <h5 className="modal-title">
                <i className="bi bi-trash me-2 text-danger"></i>
                Eliminar cuenta
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancelar}
                disabled={borrando}
              />
            </div>

            <div className="modal-body">
              {alerta && (
                <Alerts
                  tipo={alerta.tipo}
                  mensaje={alerta.mensaje}
                  onClose={() => setAlerta(null)}
                />
              )}

              {!alerta && (
                <div className="alert alert-warning d-flex align-items-start gap-2 mb-0">
                  <i className="bi bi-exclamation-triangle-fill fs-5 mt-1"></i>
                  <div>
                    <strong>¿Eliminar la cuenta de {cuenta.nombre} {cuenta.apellido}?</strong>
                    <div className="small mt-1">
                      Esta acción no se puede deshacer. Se eliminarán también las asignaciones de sucursales.
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={onCancelar}
                disabled={borrando}
              >
                <i className="bi bi-x-circle me-1"></i> {alerta ? "Cerrar" : "Cancelar"}
              </button>
              {!alerta && (
                <button
                  className="btn btn-danger btn-sm"
                  onClick={handleConfirmar}
                  disabled={borrando}
                >
                  <i className="bi bi-trash me-1"></i>
                  {borrando ? "Eliminando..." : "Confirmar eliminación"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalEliminarCuenta;