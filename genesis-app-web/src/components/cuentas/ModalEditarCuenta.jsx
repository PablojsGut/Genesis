import { useState } from "react";
import Alerts from "../Alerts.jsx";
import { patchSucursalCuenta } from "../../utils/apis/api-app/put.js";

const ModalEditarCuenta = ({ cuenta, sucursales = [], onGuardado, onCancelar }) => {
  const sucursalActualId = cuenta.sucursales?.[0]?.id_sucursal ?? "";

  const [idSucursal, setIdSucursal] = useState(sucursalActualId);
  const [guardando,  setGuardando]  = useState(false);
  const [alerta,     setAlerta]     = useState(null);

  const handleGuardar = async () => {
    if (!idSucursal) {
      setAlerta({ tipo: "danger", mensaje: "Debe seleccionar una sucursal" });
      return;
    }

    const idNum = parseInt(idSucursal, 10);
    if (idNum === sucursalActualId) {
      onCancelar(); // sin cambios, cerrar
      return;
    }

    setGuardando(true);
    setAlerta(null);
    try {
      await patchSucursalCuenta(cuenta.id_cuenta, { id_sucursal: idNum });
      const sucursalNueva = sucursales.find((s) => s.id_sucursal === idNum);
      onGuardado(cuenta.id_cuenta, sucursalNueva);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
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
            <div className="modal-header bg-warning bg-opacity-10">
              <h5 className="modal-title">
                <i className="bi bi-pencil me-2 text-warning"></i>
                Cambiar sucursal
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={onCancelar}
                disabled={guardando}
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

              <p className="text-muted small mb-3">
                Sucursal asignada a <strong>{cuenta.nombre} {cuenta.apellido}</strong>
              </p>

              <div className="mb-2">
                <strong>Sucursal: <span className="text-danger">*</span></strong>
                <select
                  className="form-select form-select-sm mt-1"
                  value={idSucursal}
                  onChange={(e) => setIdSucursal(e.target.value)}
                  disabled={guardando}
                >
                  <option value="">Seleccione una sucursal</option>
                  {sucursales.map((s) => (
                    <option key={s.id_sucursal} value={s.id_sucursal}>
                      {s.nombre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={onCancelar}
                disabled={guardando}
              >
                <i className="bi bi-x-circle me-1"></i> Cancelar
              </button>
              <button
                className="btn btn-warning btn-sm"
                onClick={handleGuardar}
                disabled={guardando}
              >
                <i className="bi bi-save me-1"></i>
                {guardando ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ModalEditarCuenta;