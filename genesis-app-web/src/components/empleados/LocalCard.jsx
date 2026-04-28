// src/components/empleados/LocalCard.jsx
import React, { useState, useEffect } from "react";
import BadgeFuncion from "../BadgeFuncion";
import AddSelectCircle from "../AddSelectCircle";
import ToggleSwitch from "../ToggleSwitch";
import Alerts from "../Alerts.jsx";
import { putLocalCard } from "../../utils/apis/api-app/put.js";

// 👆 putCotizacion, putActualizarSucursalEmpleado, postFuncionesEmpleado eliminados
//    todo se manda en una sola llamada con putLocalCard

const LocalCard = ({ empleado, sucursales = [], funciones = [], jornadas = [], modoFormulario = false, onChange, onSucursalChange }) => {
  const [editando, setEditando] = useState(modoFormulario);
  const [alerta, setAlerta] = useState(null);

  const [formData, setFormData] = useState({
    cotizacion:    empleado.cotizacion || false,
    funciones_ids: empleado.DetalleFuncions?.map((f) => f.Funcion.id_funcion) || [],
    id_sucursal:   modoFormulario ? null : empleado.id_sucursal ?? null,
    id_jornada:    empleado.id_jornada ?? null,
  });

  useEffect(() => {
    setFormData({
      cotizacion:    empleado.cotizacion || false,
      funciones_ids: empleado.DetalleFuncions
        ? empleado.DetalleFuncions.map((f) => f.Funcion.id_funcion)
        : empleado.funciones_ids || [],
      id_sucursal:   empleado.id_sucursal ?? null,
      id_jornada:    empleado.id_jornada ?? null,
    });
  }, [empleado, modoFormulario]);

  useEffect(() => {
    if (!modoFormulario) setEditando(false);
  }, [empleado?.id_empleado, modoFormulario]);

  /* =========================
     HELPERS
  ========================= */
  const funcionesEmpleado = funciones.filter((f) =>
    formData.funciones_ids.includes(f.id_funcion)
  );

  const funcionesDisponibles = funciones.filter(
    (f) => !formData.funciones_ids.includes(f.id_funcion)
  );

  const jornadaActual = jornadas.find((j) => j.id_jornada === formData.id_jornada);

  // 🔹 Ya no hay syncFunciones — las funciones se guardan solo al presionar Guardar

  const agregarFuncion = (id) => {
    const nuevasFunciones = [...formData.funciones_ids, Number(id)];
    setFormData((prev) => ({ ...prev, funciones_ids: nuevasFunciones }));
    if (modoFormulario && onChange) onChange("funciones_ids", nuevasFunciones);
  };

  const eliminarFuncion = (id) => {
    const nuevasFunciones = formData.funciones_ids.filter((f) => f !== id);
    setFormData((prev) => ({ ...prev, funciones_ids: nuevasFunciones }));
    if (modoFormulario && onChange) onChange("funciones_ids", nuevasFunciones);
  };

  const handleGuardar = async () => {
    if (modoFormulario) return;

    console.log("📦 Enviando:", {         // 👈
      id_sucursal: Number(formData.id_sucursal),
      cotizacion: formData.cotizacion,
      arreglo_funciones: formData.funciones_ids,
      id_jornada: formData.id_jornada,
    });

    if (!formData.id_sucursal) {
      setAlerta({ tipo: "danger", mensaje: "Debe seleccionar una sucursal" });
      return;
    }
    // Validación mínimo una función
    if (formData.funciones_ids.length === 0) {
      setAlerta({ tipo: "danger", mensaje: "El empleado debe tener al menos una función asignada" });
      return;
    }

    try {
      await putLocalCard(empleado.id_empleado, {
        id_sucursal:      Number(formData.id_sucursal),
        cotizacion:       formData.cotizacion,
        arreglo_funciones: formData.funciones_ids,
        id_jornada:       formData.id_jornada,
      });

      setAlerta({ tipo: "success", mensaje: "Datos de local guardados correctamente" });
      setEditando(false);
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
    }
  };

  const handleCancelar = () => {
    setFormData({
      cotizacion:    empleado.cotizacion || false,
      funciones_ids: empleado.DetalleFuncions?.map((f) => f.Funcion.id_funcion) || [],
      id_sucursal:   modoFormulario ? null : empleado.id_sucursal ?? null,
      id_jornada:    empleado.id_jornada ?? null,
    });
    setEditando(false);
    setAlerta(null);
  };

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="card shadow-sm mb-4">
      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-building me-2"></i> Datos de Local
        </span>

        {!modoFormulario && (
          !editando ? (
            <button className="btn btn-outline-warning btn-sm" onClick={() => setEditando(true)}>
              <i className="bi bi-pencil me-1"></i> Editar
            </button>
          ) : (
            <div>
              <button className="btn btn-outline-secondary btn-sm me-2" onClick={handleCancelar}>
                <i className="bi bi-x-circle me-1"></i> Cancelar
              </button>
              <button className="btn btn-outline-success btn-sm" onClick={handleGuardar}>
                <i className="bi bi-save me-1"></i> Guardar
              </button>
            </div>
          )
        )}
      </div>

      <div className="card-body">
        {/* ====== FILA 1: SUCURSAL + COTIZACIÓN ====== */}
        <div className="row mb-3">
          <div className="col-md-6">
            <strong>Sucursal:</strong>
            {editando ? (
              <>
                <span className="text-danger">*</span>
                <select
                  className="form-select form-select-sm mt-1"
                  value={formData.id_sucursal ?? ""}
                  onChange={(e) => {
                    const id = e.target.value === "" ? null : Number(e.target.value);
                    setFormData((prev) => ({ ...prev, id_sucursal: id }));
                    if (modoFormulario && onSucursalChange && id !== null) onSucursalChange(id);
                  }}
                >
                  {modoFormulario && <option value="">Seleccione sucursal</option>}
                  {sucursales.map((s) => (
                    <option key={s.id_sucursal} value={s.id_sucursal}>
                      {s.nombre}
                    </option>
                  ))}
                </select>
              </>
            ) : (
              <div className="mt-1">
                {sucursales.find((s) => s.id_sucursal === formData.id_sucursal)?.nombre || "—"}
              </div>
            )}
          </div>

          <div className="col-md-6">
            <strong>Cotización:</strong>
            <div className="mt-1">
              {editando ? (
                <ToggleSwitch
                  checked={formData.cotizacion}
                  onChange={(value) => {
                    setFormData((prev) => ({ ...prev, cotizacion: value }));
                    if (modoFormulario && onChange) onChange("cotizacion", value);
                  }}
                />
              ) : (
                <span>{formData.cotizacion ? "Sí" : "No"}</span>
              )}
            </div>
          </div>
        </div>

        <hr />

        {/* ====== FILA 2: JORNADA ====== */}
        <div className="mb-3">
          <strong>Jornada:</strong>
          {modoFormulario && <span className="text-danger">*</span>}
          {editando ? (
            <div className="d-flex flex-wrap gap-2 mt-2">
              {jornadas.map((j) => {
                const seleccionada = formData.id_jornada === j.id_jornada;
                return (
                  <button
                    key={j.id_jornada}
                    type="button"
                    className={`btn btn-sm ${seleccionada ? "btn-primary" : "btn-outline-secondary"}`}
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, id_jornada: j.id_jornada }));
                      if (modoFormulario && onChange) onChange("id_jornada", j.id_jornada);
                    }}
                  >
                    {j.texto}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-1">
              {jornadaActual ? (
                <span className="badge bg-secondary fs-6">{jornadaActual.texto}</span>
              ) : (
                <span className="text-muted">—</span>
              )}
            </div>
          )}
        </div>

        <hr />

        {/* ====== FILA 3: FUNCIONES ====== */}
        <div>
          <strong>Funciones:</strong>
          {modoFormulario && <span className="text-danger">*</span>}
          {!editando ? (
            funcionesEmpleado.length > 0 ? (
              <div className="d-flex flex-wrap gap-2 mt-2">
                {funcionesEmpleado.map((f) => (
                  <BadgeFuncion key={f.id_funcion} nombre={f.nombre} color={f.Color?.codigo_css} />
                ))}
              </div>
            ) : (
              <p className="text-muted small mt-1">No tiene funciones asignadas.</p>
            )
          ) : (
            <div className="d-flex flex-wrap gap-2 mt-2">
              {funcionesEmpleado.map((f) => (
                <span
                  key={f.id_funcion}
                  className="badge d-flex align-items-center gap-1"
                  style={{ backgroundColor: f.Color?.codigo_css || "#6c757d" }}
                >
                  {f.nombre}
                  <i
                    className="bi bi-x ms-1"
                    style={{ cursor: "pointer" }}
                    onClick={() => eliminarFuncion(f.id_funcion)}
                  ></i>
                </span>
              ))}

              {funcionesDisponibles.length > 0 && (
                <AddSelectCircle
                  options={funcionesDisponibles.map((f) => ({
                    value: f.id_funcion,
                    label: f.nombre,
                  }))}
                  onSelect={agregarFuncion}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LocalCard;