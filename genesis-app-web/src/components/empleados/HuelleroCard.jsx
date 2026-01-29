// src/components/empleados/HuelleroCard.jsx
import React, { useState, useEffect } from "react";

const HuelleroCard = ({ empleado, sucursales = [] }) => {
  const [editando, setEditando] = useState(false);
  const [registrosHuellero, setRegistrosHuellero] = useState([]);

  useEffect(() => {
    setRegistrosHuellero(empleado?.NombreHuelleros || []);
  }, [empleado]);

  const handleCancelar = () => {
    setRegistrosHuellero(empleado?.NombreHuelleros || []);
    setEditando(false);
  };

  const handleGuardar = () => {
    console.log("Guardar huelleros (futuro API):", registrosHuellero);
    setEditando(false);
  };

  const handleChange = (index, field, value) => {
    const copia = [...registrosHuellero];
    copia[index][field] = value;
    setRegistrosHuellero(copia);
  };

  const handleAgregar = () => {
    setRegistrosHuellero([
      ...registrosHuellero,
      {
        id_nombre_huellero: Date.now(),
        id_sucursal: "",
        nombre_empleado: "",
        num: "",
      },
    ]);
  };

  const handleEliminar = (index) => {
    const copia = [...registrosHuellero];
    copia.splice(index, 1);
    setRegistrosHuellero(copia);
  };

  const sucursalesUsadas = registrosHuellero.map(r => r.id_sucursal).filter(Boolean);

  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-fingerprint me-2"></i> Datos Huellero
        </span>

        {!editando ? (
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
        )}
      </div>

      <div className="card-body text-start">
        {registrosHuellero.length === 0 && !editando ? (
          <div className="text-muted">No hay registros de huellero —</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-sm table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: "35%" }}>SUCURSAL</th>
                  <th style={{ width: "35%" }}>NOMBRE</th>
                  <th style={{ width: "15%" }}>N°</th>
                  {editando && <th style={{ width: "15%" }}></th>}
                </tr>
              </thead>
              <tbody>
                {registrosHuellero.map((item, index) => {
                  const opcionesDisponibles = sucursales.filter(
                    s =>
                      !sucursalesUsadas.includes(s.id_sucursal) ||
                      s.id_sucursal === item.id_sucursal
                  );

                  return (
                    <tr key={item.id_nombre_huellero}>
                      <td>
                        {editando ? (
                          <select
                            className="form-select form-select-sm"
                            value={item.id_sucursal || ""}
                            onChange={(e) =>
                              handleChange(index, "id_sucursal", Number(e.target.value))
                            }
                          >
                            <option value="">Seleccione...</option>
                            {opcionesDisponibles.map((suc) => (
                              <option key={suc.id_sucursal} value={suc.id_sucursal}>
                                {suc.nombre}
                              </option>
                            ))}
                          </select>
                        ) : (
                          item.Sucursal?.nombre || "—"
                        )}
                      </td>

                      <td>
                        {editando ? (
                          <input
                            className="form-control form-control-sm"
                            value={item.nombre_empleado || ""}
                            onChange={(e) =>
                              handleChange(index, "nombre_empleado", e.target.value)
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
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleEliminar(index)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}

                {/* FILA AGREGAR */}
                {editando && (
                  <tr>
                    <td colSpan="4">
                      <button
                        className="btn btn-outline-primary btn-sm w-100"
                        onClick={handleAgregar}
                      >
                        <i className="bi bi-plus-lg me-1"></i> Agregar huellero
                      </button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default HuelleroCard;
