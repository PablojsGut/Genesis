import { useState } from "react";
import Alerts from "../Alerts.jsx";
import { postCuentaAdmin } from "../../utils/apis/api-app/post.js";

const ID_TIPO_SUPERVISOR = 2;

const FormCrearCuenta = ({ sucursales = [], tiposCuenta = [], onCreado, onCancelar }) => {
  const [alerta,    setAlerta]    = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formData, setFormData] = useState({
    nombre:      "",
    apellido:    "",
    mail:        "",
    id_sucursal: null,
  });

  const tipoSupervisor = tiposCuenta.find((t) => t.id_tipo_cuenta === ID_TIPO_SUPERVISOR);

  const handleGuardar = async () => {
    if (!formData.nombre.trim() || !formData.apellido.trim()) {
      setAlerta({ tipo: "danger", mensaje: "Nombre y apellido son obligatorios" });
      return;
    }
    if (!formData.mail.trim()) {
      setAlerta({ tipo: "danger", mensaje: "El correo es obligatorio" });
      return;
    }

    setGuardando(true);
    setAlerta(null);
    try {
      const nueva = await postCuentaAdmin({
        nombre:         formData.nombre,
        apellido:       formData.apellido,
        mail:           formData.mail,
        id_tipo_cuenta: ID_TIPO_SUPERVISOR,
        sucursales:     formData.id_sucursal ? [formData.id_sucursal] : [],
      });
      onCreado(nueva);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="card shadow-sm mb-4 border-primary">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-person-plus me-2"></i>Nueva Cuenta de Supervisor
        </span>
        <button className="btn btn-sm btn-outline-light" onClick={onCancelar}>
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <div className="card-body">
        {alerta && (
          <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
        )}

        {/* Info del rol */}
        {tipoSupervisor && (
          <div className="alert alert-info py-2 mb-3 d-flex align-items-center">
            <i className="bi bi-info-circle me-2"></i>
            <span>
              Se creará una cuenta de <strong>Supervisor</strong>
              {" — "}${tipoSupervisor.precio.toLocaleString("es-CL")}/mes
            </span>
          </div>
        )}

        {/* Nombre y Apellido */}
        <div className="row mb-3">
          <div className="col-md-6">
            <strong>Nombre: <span className="text-danger">*</span></strong>
            <input
              className="form-control form-control-sm mt-1"
              placeholder="Ej: Ana"
              value={formData.nombre}
              onChange={(e) => setFormData((p) => ({ ...p, nombre: e.target.value }))}
            />
          </div>
          <div className="col-md-6">
            <strong>Apellido: <span className="text-danger">*</span></strong>
            <input
              className="form-control form-control-sm mt-1"
              placeholder="Ej: Pérez"
              value={formData.apellido}
              onChange={(e) => setFormData((p) => ({ ...p, apellido: e.target.value }))}
            />
          </div>
        </div>

        {/* Mail */}
        <div className="mb-3">
          <strong>Correo: <span className="text-danger">*</span></strong>
          <input
            type="email"
            className="form-control form-control-sm mt-1"
            placeholder="ana@ejemplo.cl"
            value={formData.mail}
            onChange={(e) => setFormData((p) => ({ ...p, mail: e.target.value }))}
          />
        </div>

        {/* Sucursal (única) */}
        <div className="mb-4">
          <strong>Sucursal asignada:</strong>
          <div className="d-flex flex-wrap gap-2 mt-2">
            {sucursales.map((s) => {
              const seleccionada = formData.id_sucursal === s.id_sucursal;
              return (
                <button
                  key={s.id_sucursal}
                  type="button"
                  className={`btn btn-sm ${seleccionada ? "btn-primary" : "btn-outline-secondary"}`}
                  style={{ borderLeft: `4px solid ${s.codigo_css || "#ccc"}` }}
                  onClick={() => setFormData((p) => ({ ...p, id_sucursal: s.id_sucursal }))}
                >
                  {seleccionada && <i className="bi bi-check me-1"></i>}
                  {s.nombre}
                </button>
              );
            })}
            {sucursales.length === 0 && (
              <span className="text-muted small">No hay sucursales disponibles</span>
            )}
          </div>
        </div>

        {/* Botones */}
        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={onCancelar}>
            <i className="bi bi-x-circle me-1"></i>Cancelar
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={handleGuardar}
            disabled={guardando}
          >
            <i className="bi bi-person-plus me-1"></i>
            {guardando ? "Creando..." : "Crear Cuenta"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormCrearCuenta;