// src/components/empleados/HuelleroCard.jsx
import React, { useState, useEffect, useRef } from "react";
import { createNombreHuellero } from "../../utils/apis/api-app/post";
import { deleteNombreHuellero } from "../../utils/apis/api-app/delete";
import { updateNombreHuellero } from "../../utils/apis/api-app/put";
import { useBootstrapPopover } from "../../hooks/useBootstrapPopover";

// Botón por fila (dentro de un .map()): necesita su propio ref/instancia de popover.
function BotonEliminarRegistro({ onClick, disabled }) {
  const ref = useBootstrapPopover({ content: "Eliminar" });
  return (
    <button ref={ref} className="btn btn-outline-danger btn-sm" onClick={onClick} disabled={disabled}>
      <i className="bi bi-trash"></i>
    </button>
  );
}

const HuelleroCard = ({ empleado, sucursales = [], onActualizar }) => {
  const [editando, setEditando] = useState(false);
  const [registrosHuellero, setRegistrosHuellero] = useState([]);
  const [eliminados, setEliminados] = useState([]);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(null);

  // Snapshot del estado original para diferenciar modificados al guardar
  const originalRef = useRef([]);
  // Contador para IDs temporales de registros nuevos (evita colisiones de Date.now())
  const idTempRef = useRef(0);

  useEffect(() => {
    const inicial = (empleado?.NombreHuelleros || []).map((r) => {
      let id_sucursal = r.id_sucursal ?? r.Sucursal?.id_sucursal;

      // Fallback: si no hay ID, buscar por nombre en el array de sucursales
      if (!id_sucursal && r.Sucursal?.nombre) {
        const match = sucursales.find((s) => s.nombre === r.Sucursal.nombre);
        id_sucursal = match?.id_sucursal;
      }

      return { ...r, id_sucursal: id_sucursal || "" };
    });
    setRegistrosHuellero(inicial);
    originalRef.current = inicial.map((r) => ({ ...r }));
    setEliminados([]);
    setError(null);
  }, [empleado, sucursales]); // ← agregar sucursales

  // ─── Acciones de modo ────────────────────────────────────────
  const handleEditar = () => {
    setEditando(true);
    setError(null);
  };

  const handleCancelar = () => {
    setRegistrosHuellero(originalRef.current.map((r) => ({ ...r })));
    setEliminados([]);
    setError(null);
    setEditando(false);
  };

  // ─── Edición de filas ────────────────────────────────────────
  const handleChange = (index, field, value) => {
    setRegistrosHuellero((prev) =>
      prev.map((r, i) => (i === index ? { ...r, [field]: value } : r))
    );
  };

  const handleAgregar = () => {
    idTempRef.current += 1;
    setRegistrosHuellero([
      ...registrosHuellero,
      {
        id_nombre_huellero: `nuevo-${idTempRef.current}`,
        _isNew: true,
        id_sucursal: "",
        nombre_empleado: "",
        num: "",
      },
    ]);
  };

  const handleEliminar = (index) => {
    const registro = registrosHuellero[index];
    // Si tiene ID real (no es nuevo), guardarlo para borrar en el backend
    if (!registro._isNew) {
      setEliminados((prev) => [...prev, registro.id_nombre_huellero]);
    }
    setRegistrosHuellero((prev) => prev.filter((_, i) => i !== index));
  };

  // ─── Guardado con diff ───────────────────────────────────────
  const fueModificado = (actual) => {
    const original = originalRef.current.find(
      (o) => o.id_nombre_huellero === actual.id_nombre_huellero
    );
    if (!original) return false;
    return (
      Number(original.id_sucursal) !== Number(actual.id_sucursal) ||
      (original.nombre_empleado || "") !== (actual.nombre_empleado || "") ||
      Number(original.num ?? 0) !== Number(actual.num ?? 0)
    );
  };

  const handleGuardar = async () => {
    setError(null);

    // Validación
    for (const r of registrosHuellero) {
      if (!r.id_sucursal) {
        setError("Todos los registros deben tener una sucursal asignada.");
        return;
      }
      if (!r.nombre_empleado?.trim()) {
        setError("Todos los registros deben tener un nombre.");
        return;
      }
      if (r.nombre_empleado.length > 20) {
        setError("El nombre no puede superar los 20 caracteres.");
        return;
      }
    }

    const nuevos = registrosHuellero.filter((r) => r._isNew);
    const modificados = registrosHuellero.filter(
      (r) => !r._isNew && fueModificado(r)
    );

    // Si no hay cambios, salir sin pegar al backend
    if (
      nuevos.length === 0 &&
      modificados.length === 0 &&
      eliminados.length === 0
    ) {
      setEditando(false);
      return;
    }

    setGuardando(true);
      try {
        // 1. Primero eliminar (libera espacio para nuevos registros con la misma sucursal)
        if (eliminados.length > 0) {
          await Promise.all(eliminados.map((id) => deleteNombreHuellero(id)));
        }

        // 2. Luego crear y actualizar en paralelo (entre sí no chocan)
        await Promise.all([
          ...nuevos.map((r) =>
            createNombreHuellero({
              id_empleado: empleado.id_empleado,
              id_sucursal: Number(r.id_sucursal),
              nombre_empleado: r.nombre_empleado.trim(),
              num: r.num !== "" ? Number(r.num) : null,
            })
          ),
          ...modificados.map((r) =>
            updateNombreHuellero(r.id_nombre_huellero, {
              id_sucursal: Number(r.id_sucursal),
              nombre_empleado: r.nombre_empleado.trim(),
              num: r.num !== "" ? Number(r.num) : null,
            })
          ),
        ]);

        setEliminados([]);
        setEditando(false);
        if (onActualizar) await onActualizar();
      } catch (err) {
        setError(err?.message || "Error al guardar los cambios.");
      } finally {
        setGuardando(false);
      }
  };
  // ─── Filtrado de sucursales (descarta las ya usadas) ──────────
  const sucursalesUsadasIds = new Set(
    registrosHuellero
      .map((r) => Number(r.id_sucursal))
      .filter((id) => !isNaN(id) && id > 0)
  );

  const todasUsadas =
    sucursales.length > 0 && sucursalesUsadasIds.size >= sucursales.length;

  const getNombreSucursal = (item) => {
    // 1. Si el registro trae la asociación del backend, usarla
    if (item?.Sucursal?.nombre) return item.Sucursal.nombre;

    // 2. Si no (ej. registro recién creado), buscar por id en sucursales
    const id = Number(item?.id_sucursal);
    if (!id) return "—";
    const suc = sucursales.find((s) => Number(s.id_sucursal) === id);
    return suc?.nombre || "—";
  };

  // ─── Render ──────────────────────────────────────────────────
  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-fingerprint me-2"></i> Datos Huellero
        </span>

        {!editando ? (
          <button
            className="btn btn-outline-warning btn-sm"
            onClick={handleEditar}
          >
            <i className="bi bi-pencil me-1"></i> Editar
          </button>
        ) : (
          <div>
            <button
              className="btn btn-outline-secondary btn-sm me-2"
              onClick={handleCancelar}
              disabled={guardando}
            >
              <i className="bi bi-x-circle me-1"></i> Cancelar
            </button>
            <button
              className="btn btn-outline-success btn-sm"
              onClick={handleGuardar}
              disabled={guardando}
            >
              {guardando ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-1"
                    role="status"
                  />
                  Guardando...
                </>
              ) : (
                <>
                  <i className="bi bi-save me-1"></i> Guardar
                </>
              )}
            </button>
          </div>
        )}
      </div>

      <div className="card-body text-start">
        {error && (
          <div className="alert alert-danger py-2 mb-3" role="alert">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </div>
        )}

        {registrosHuellero.length === 0 && !editando ? (
          <div className="text-muted">No hay registros de huellero —</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-sm table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: "35%", minWidth: 140 }}>SUCURSAL</th>
                  <th style={{ width: "35%", minWidth: 140 }}>NOMBRE</th>
                  <th style={{ width: "15%", minWidth: 70 }}>N°</th>
                  {editando && <th style={{ width: "15%", minWidth: 48 }}></th>}
                </tr>
              </thead>
              <tbody>
                {registrosHuellero.map((item, index) => {
                  const idActual = Number(item.id_sucursal);
                  const opcionesDisponibles = sucursales.filter(
                    (s) =>
                      s.id_sucursal === idActual ||
                      !sucursalesUsadasIds.has(s.id_sucursal)
                  );

                  return (
                    <tr key={item.id_nombre_huellero}>
                      <td>
                        {editando ? (
                          <select
                            className="form-select form-select-sm"
                            value={item.id_sucursal || ""}
                            onChange={(e) =>
                              handleChange(
                                index,
                                "id_sucursal",
                                e.target.value ? Number(e.target.value) : ""
                              )
                            }
                          >
                            <option value="">Seleccione...</option>
                            {opcionesDisponibles.map((suc) => (
                              <option
                                key={suc.id_sucursal}
                                value={suc.id_sucursal}
                              >
                                {suc.nombre}
                              </option>
                            ))}
                          </select>
                        ) : (
                          getNombreSucursal(item)
                        )}
                      </td>

                      <td>
                        {editando ? (
                          <input
                            className="form-control form-control-sm"
                            maxLength={20}
                            value={item.nombre_empleado || ""}
                            onChange={(e) =>
                              handleChange(
                                index,
                                "nombre_empleado",
                                e.target.value
                              )
                            }
                          />
                        ) : (
                          item.nombre_empleado || "—"
                        )}
                      </td>

                      <td>
                        {editando ? (
                          <input
                            type="number"
                            min="0"
                            className="form-control form-control-sm"
                            value={item.num ?? ""}
                            onChange={(e) =>
                              handleChange(index, "num", e.target.value)
                            }
                          />
                        ) : (
                          item.num ?? "—"
                        )}
                      </td>

                      {editando && (
                        <td className="text-center">
                          <BotonEliminarRegistro
                            onClick={() => handleEliminar(index)}
                            disabled={guardando}
                          />
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Botón Agregar — fuera de la tabla, estilo dashed ghost */}
        {editando && (
          <button
            type="button"
            className="btn w-100 mt-3 py-2 d-flex align-items-center justify-content-center gap-2"
            style={{
              border: "2px dashed #adb5bd",
              borderRadius: "0.5rem",
              color: todasUsadas ? "#adb5bd" : "#0d6efd",
              backgroundColor: "transparent",
              transition: "all 0.15s ease-in-out",
              cursor: todasUsadas ? "not-allowed" : "pointer",
            }}
            onMouseEnter={(e) => {
              if (!todasUsadas) {
                e.currentTarget.style.borderColor = "#0d6efd";
                e.currentTarget.style.backgroundColor = "#f0f7ff";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#adb5bd";
              e.currentTarget.style.backgroundColor = "transparent";
            }}
            onClick={handleAgregar}
            disabled={todasUsadas || guardando}
          >
            <i className="bi bi-plus-lg"></i>
            {todasUsadas
              ? "Todas las sucursales ya están asignadas"
              : "Agregar huellero"}
          </button>
        )}
      </div>
    </div>
  );
};

export default HuelleroCard;