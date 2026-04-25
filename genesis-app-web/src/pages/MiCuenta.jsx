import { useEffect, useState } from "react";
import { getMiCuenta } from "../utils/apis/api-app/get";
import { putMiCuenta } from "../utils/apis/api-app/put";
import Alerts from "../components/Alerts";

function MiCuenta() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [alerta, setAlerta]   = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formDatos, setFormDatos] = useState({ nombre: "", apellido: "" });
  const [formPsw, setFormPsw]     = useState({ psw_actual: "", psw_nueva: "", psw_confirm: "" });
  const [errorPsw, setErrorPsw]   = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await getMiCuenta();
        setData(res);
        setFormDatos({ nombre: res.nombre, apellido: res.apellido });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  const handleGuardarDatos = async (e) => {
    e.preventDefault();
    if (!formDatos.nombre.trim() || !formDatos.apellido.trim()) {
      setAlerta({ tipo: "danger", mensaje: "Nombre y apellido son obligatorios" });
      return;
    }
    setGuardando(true);
    setAlerta(null);
    try {
      await putMiCuenta({ nombre: formDatos.nombre, apellido: formDatos.apellido });
      setAlerta({ tipo: "success", mensaje: "Datos actualizados correctamente" });

      // Actualizar localStorage para que el Navbar refleje el cambio
      const stored = JSON.parse(localStorage.getItem("usuario") || "{}");
      localStorage.setItem("usuario", JSON.stringify({
        ...stored,
        nombre:   formDatos.nombre,
        apellido: formDatos.apellido,
      }));
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
    }
  };

  const handleGuardarPsw = async (e) => {
    e.preventDefault();
    setErrorPsw("");

    if (!formPsw.psw_actual) { setErrorPsw("Ingresa tu contraseña actual"); return; }
    if (!formPsw.psw_nueva)  { setErrorPsw("Ingresa la nueva contraseña");   return; }
    if (formPsw.psw_nueva.length < 8 || formPsw.psw_nueva.length > 15) {
      setErrorPsw("La nueva contraseña debe tener entre 8 y 15 caracteres"); return;
    }
    if (formPsw.psw_nueva !== formPsw.psw_confirm) {
      setErrorPsw("Las contraseñas no coinciden"); return;
    }

    setGuardando(true);
    try {
      await putMiCuenta({ psw_actual: formPsw.psw_actual, psw_nueva: formPsw.psw_nueva });
      setAlerta({ tipo: "success", mensaje: "Contraseña actualizada correctamente" });
      setFormPsw({ psw_actual: "", psw_nueva: "", psw_confirm: "" });
    } catch (err) {
      setErrorPsw(err.message);
    } finally {
      setGuardando(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando...
      </div>
    );
  }

  return (
    <div className="container mt-4" style={{ maxWidth: 600 }}>
      <h3 className="mb-1">
        <i className="bi bi-gear me-2"></i>Mi Cuenta
      </h3>
      <p className="text-muted small mb-4">{data?.mail} — <span className="text-capitalize">{data?.tipo_cuenta}</span></p>

      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      {/* ── Datos personales ─────────────────────────────────────── */}
      <div className="card shadow-sm mb-4">
        <div className="card-header fw-bold">
          <i className="bi bi-person me-2"></i>Datos personales
        </div>
        <div className="card-body">
          <form onSubmit={handleGuardarDatos}>
            <div className="row mb-3">
              <div className="col-md-6">
                <label className="form-label">Nombre</label>
                <input
                  className="form-control"
                  value={formDatos.nombre}
                  onChange={(e) => setFormDatos((p) => ({ ...p, nombre: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Apellido</label>
                <input
                  className="form-control"
                  value={formDatos.apellido}
                  onChange={(e) => setFormDatos((p) => ({ ...p, apellido: e.target.value }))}
                />
              </div>
            </div>
            <div className="d-flex justify-content-end">
              <button className="btn btn-primary btn-sm" disabled={guardando}>
                <i className="bi bi-save me-1"></i>
                {guardando ? "Guardando..." : "Guardar cambios"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ── Cambiar contraseña ───────────────────────────────────── */}
      <div className="card shadow-sm">
        <div className="card-header fw-bold">
          <i className="bi bi-lock me-2"></i>Cambiar contraseña
        </div>
        <div className="card-body">
          {errorPsw && (
            <div className="alert alert-danger py-2">{errorPsw}</div>
          )}
          <form onSubmit={handleGuardarPsw}>
            <div className="mb-3">
              <label className="form-label">Contraseña actual</label>
              <input
                type="password"
                className="form-control"
                value={formPsw.psw_actual}
                onChange={(e) => setFormPsw((p) => ({ ...p, psw_actual: e.target.value }))}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Nueva contraseña</label>
              <input
                type="password"
                className="form-control"
                value={formPsw.psw_nueva}
                onChange={(e) => setFormPsw((p) => ({ ...p, psw_nueva: e.target.value }))}
              />
              <small className="text-muted">Entre 8 y 15 caracteres</small>
            </div>
            <div className="mb-3">
              <label className="form-label">Confirmar nueva contraseña</label>
              <input
                type="password"
                className="form-control"
                value={formPsw.psw_confirm}
                onChange={(e) => setFormPsw((p) => ({ ...p, psw_confirm: e.target.value }))}
              />
            </div>
            <div className="d-flex justify-content-end">
              <button className="btn btn-primary btn-sm" disabled={guardando}>
                <i className="bi bi-shield-lock me-1"></i>
                {guardando ? "Guardando..." : "Cambiar contraseña"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MiCuenta;