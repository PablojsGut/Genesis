// src/components/empleados/EmpleadoLocal.jsx
import React, { useState, useEffect } from "react";
import BadgeDisponibilidad from "../BadgeDisponibilidad";
import BadgeFuncion from "../BadgeFuncion";
import {
  getFunciones,
  getDisponibilidades,
} from "../../utils/apis/api-app/get.js";

const LocalCard = ({ empleado }) => {
  const [editando, setEditando] = useState(false);
  const [listaFunciones, setListaFunciones] = useState([]);
  const [listaDisponibilidades, setListaDisponibilidades] = useState([]);

  const buildFormData = () => ({
    cotizacion: empleado.cotizacion || false,
    disponibilidad:
      empleado.HistorialDisponibilidads?.[0]?.TipoDisponibilidad
        ?.tipo_disponibilidad || "",
    fecha_inicio:
      empleado.HistorialDisponibilidads?.[0]?.fecha_inicio?.split("T")[0] || "",
    fecha_termino:
      empleado.HistorialDisponibilidads?.[0]?.fecha_termino?.split("T")[0] || "",
    funciones_ids:
      empleado.DetalleFuncions?.map((f) => f.Funcion.id_funcion) || [],
  });

  const [formData, setFormData] = useState(buildFormData());

  /* =========================
     CARGA DE COMBOS
  ========================= */
  useEffect(() => {
    const cargarCombos = async () => {
      try {
        const [funciones, disponibilidades] = await Promise.all([
          getFunciones(),
          getDisponibilidades(),
        ]);
        setListaFunciones(funciones || []);
        setListaDisponibilidades(disponibilidades || []);
      } catch (error) {
        console.error("Error cargando combos:", error);
      }
    };
    cargarCombos();
  }, []);

  /* =========================
     RESET AL CAMBIAR EMPLEADO
  ========================= */
  useEffect(() => {
    setFormData(buildFormData());
    setEditando(false);
  }, [empleado]);

  /* =========================
     HELPERS FUNCIONES
  ========================= */
  const funcionesEmpleado = listaFunciones.filter((f) =>
    formData.funciones_ids.includes(f.id_funcion)
  );

  const funcionesDisponibles = listaFunciones.filter(
    (f) => !formData.funciones_ids.includes(f.id_funcion)
  );

  const agregarFuncion = (id) => {
    setFormData((prev) => ({
      ...prev,
      funciones_ids: [...prev.funciones_ids, Number(id)],
    }));
  };

  const eliminarFuncion = (id) => {
    setFormData((prev) => ({
      ...prev,
      funciones_ids: prev.funciones_ids.filter((f) => f !== id),
    }));
  };

  /* =========================
     HANDLERS
  ========================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancelar = () => {
    setFormData(buildFormData());
    setEditando(false);
  };

  const handleGuardar = () => {
    console.log("DATA LOCAL A GUARDAR:", formData);
    setEditando(false);
  };

  const disponibilidadSeleccionada = listaDisponibilidades.find(
    (d) => d.tipo_disponibilidad === formData.disponibilidad
  );

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-building me-2"></i> Datos de Local
        </span>

        {!editando ? (
          <button
            className="btn btn-outline-warning btn-sm"
            onClick={() => setEditando(true)}
          >
            <i className="bi bi-pencil me-1"></i> Editar
          </button>
        ) : (
          <div>
            <button
              className="btn btn-outline-secondary btn-sm me-2"
              onClick={handleCancelar}
            >
              <i className="bi bi-x-circle me-1"></i> Cancelar
            </button>
            <button
              className="btn btn-outline-success btn-sm"
              onClick={handleGuardar}
            >
              <i className="bi bi-save me-1"></i> Guardar
            </button>
          </div>
        )}
      </div>

      <div className="card-body">
        {/* COTIZACIÓN */}
        <div className="mb-3">
          <strong>Cotización:</strong>{" "}
          {editando ? (
            <button
              type="button"
              className={`btn btn-sm ms-2 ${
                formData.cotizacion ? "btn-success" : "btn-danger"
              }`}
              onClick={() =>
                setFormData((p) => ({ ...p, cotizacion: !p.cotizacion }))
              }
            >
              {formData.cotizacion ? "Sí" : "No"}
            </button>
          ) : (
            <span className="ms-1">
              {formData.cotizacion ? "Sí" : "No"}
            </span>
          )}
        </div>

        <div className="row">
          {/* DISPONIBILIDAD */}
          <div className="col-md-6 mb-3">
            <strong>Disponibilidad:</strong>

            {editando ? (
              <>
                <select
                  className="form-select form-select-sm mt-1"
                  name="disponibilidad"
                  value={formData.disponibilidad}
                  onChange={handleChange}
                >
                  <option value="">Seleccione</option>
                  {listaDisponibilidades.map((d) => (
                    <option
                      key={d.id_tipo_disponibilidad}
                      value={d.tipo_disponibilidad}
                    >
                      {d.tipo_disponibilidad}
                    </option>
                  ))}
                </select>

                <div className="row mt-2">
                  <div className="col-6">
                    <small>Inicio</small>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      name="fecha_inicio"
                      value={formData.fecha_inicio}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="col-6">
                    <small>Término</small>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      name="fecha_termino"
                      value={formData.fecha_termino}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="mt-1">
                  <BadgeDisponibilidad
                    disponibilidad={
                      disponibilidadSeleccionada?.tipo_disponibilidad
                    }
                  />
                </div>
                <div className="text-muted small mt-1">
                  <div>Inicio: {formData.fecha_inicio || "—"}</div>
                  <div>Término: {formData.fecha_termino || "—"}</div>
                </div>
              </>
            )}
          </div>

          {/* FUNCIONES */}
          <div className="col-md-6 mb-3">
            <strong>Funciones:</strong>

            {!editando ? (
              funcionesEmpleado.length > 0 ? (
                <div className="d-flex flex-wrap gap-2 mt-2">
                  {funcionesEmpleado.map((f) => (
                    <BadgeFuncion
                      key={f.id_funcion}
                      nombre={f.nombre}
                      color={f.Color?.codigo_css}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-muted small mt-1">
                  No tiene funciones asignadas.
                </p>
              )
            ) : (
              <div className="d-flex flex-wrap gap-2 mt-2">
                {funcionesEmpleado.map((f) => (
                  <span
                    key={f.id_funcion}
                    className="badge d-flex align-items-center gap-1"
                    style={{
                      backgroundColor: f.Color?.codigo_css || "#6c757d",
                    }}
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
                  <select
                    className="form-select form-select-sm w-auto"
                    onChange={(e) => {
                      if (e.target.value) {
                        agregarFuncion(e.target.value);
                        e.target.value = "";
                      }
                    }}
                  >
                    <option value="">+</option>
                    {funcionesDisponibles.map((f) => (
                      <option key={f.id_funcion} value={f.id_funcion}>
                        {f.nombre}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalCard;
