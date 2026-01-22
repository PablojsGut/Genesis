// src/components/empleados/LocalCard.jsx
import React, { useState, useEffect } from "react";
import BadgeDisponibilidad from "../BadgeDisponibilidad";
import AddSelectCircle from "../AddSelectCircle";
import BadgeFuncion from "../BadgeFuncion";
import ToggleSwitch from "../ToggleSwitch";
import Alerts from "../Alerts.jsx";
import HistorialDisponibilidadTable from "./HistorialDisponibilidadTable";
import {
  getFunciones,
  getDisponibilidades,
} from "../../utils/apis/api-app/get.js";
import { postFuncionesEmpleado } from "../../utils/apis/api-app/post.js";
import { putCotizacion } from "../../utils/apis/api-app/put.js";
import { validarDisponibilidad } from "../../utils/validators/disponibilidad.js";

const LocalCard = ({ empleado }) => {
  const [editando, setEditando] = useState(false);
  const [listaFunciones, setListaFunciones] = useState([]);
  const [listaDisponibilidades, setListaDisponibilidades] = useState([]);
  const [alerta, setAlerta] = useState(null);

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

  const initialFormData = React.useMemo(() => buildFormData(), [empleado]);
  const [formData, setFormData] = useState(initialFormData);
  const normalizarHistorial = (historial = []) =>
    historial.map((h, i) => ({
      __id: i + 1,
      registro: h.registro,
      disponibilidad: h.TipoDisponibilidad?.tipo_disponibilidad || "—",
      fecha_inicio: h.fecha_inicio,
      fecha_termino: h.fecha_termino,
    }));

  const [historialOriginal, setHistorialOriginal] = useState(
    normalizarHistorial(empleado.HistorialDisponibilidads)
  );

  const [historialEditado, setHistorialEditado] = useState(
    normalizarHistorial(empleado.HistorialDisponibilidads)
  );

  useEffect(() => {
    setFormData(initialFormData);
    setEditando(false);
  }, [initialFormData]);

  const fechasDeshabilitadas =
    formData.disponibilidad === "DISPONIBLE" ||
    formData.disponibilidad === "NO DISPONIBLE";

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
     HELPERS FUNCIONES
  ========================= */
  const funcionesEmpleado = listaFunciones.filter((f) =>
    formData.funciones_ids.includes(f.id_funcion)
  );

  const funcionesDisponibles = listaFunciones.filter(
    (f) => !formData.funciones_ids.includes(f.id_funcion)
  );

  /* =========================
    SYNC FUNCIONES API
  ========================= */
  const syncFunciones = async (nuevasFunciones) => {
    try {
      await postFuncionesEmpleado(empleado.id_empleado, nuevasFunciones);
    } catch (error) {
      console.error("Error sincronizando funciones:", error);
    }
  };

  const agregarFuncion = async (id) => {
    const nuevasFunciones = [
      ...formData.funciones_ids,
      Number(id),
    ];

    setFormData((prev) => ({
      ...prev,
      funciones_ids: nuevasFunciones,
    }));

    await syncFunciones(nuevasFunciones);
  };

  const eliminarFuncion = async (id) => {
    const nuevasFunciones = formData.funciones_ids.filter(
      (f) => f !== id
    );

    setFormData((prev) => ({
      ...prev,
      funciones_ids: nuevasFunciones,
    }));

    await syncFunciones(nuevasFunciones);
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
    setHistorialEditado(historialOriginal);
    setEditando(false);
    setAlerta(null);
  };
  
  const marcarEliminarHistorial = (registro) => {
    setHistorialEditado((prev) =>
      prev.filter((h) => h.__id !== registro.__id)
    );
  };

  const handleGuardar = async () => {
    const errores = validarDisponibilidad({
      disponibilidad: formData.disponibilidad,
      fecha_inicio: formData.fecha_inicio,
      fecha_termino: formData.fecha_termino,
    });

    if (Object.keys(errores).length > 0) {
      setAlerta({
        tipo: "danger",
        mensaje: Object.values(errores).join("\n"),
      });
      return;
    }

    try {
      await putCotizacion(empleado.id_empleado, {
        cotizacion: formData.cotizacion,
      });

      // 👇 CONFIRMAMOS CAMBIOS
      setHistorialOriginal(historialEditado);

      setAlerta({
        tipo: "success",
        mensaje: "Datos de local guardados correctamente",
      });

      setEditando(false);
    } catch (error) {
      setAlerta({
        tipo: "danger",
        mensaje: "Error al guardar datos de local",
      });
    }
  };

  const disponibilidadSeleccionada = React.useMemo(
    () =>
      listaDisponibilidades.find(
        (d) => d.tipo_disponibilidad === formData.disponibilidad
      ),
    [listaDisponibilidades, formData.disponibilidad]
  );

  useEffect(() => {
    if (fechasDeshabilitadas) {
      setFormData((prev) => ({
        ...prev,
        fecha_inicio: "",
        fecha_termino: "",
      }));
    }
  }, [formData.disponibilidad]);

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="card shadow-sm mb-4">
      {alerta && (
        <Alerts
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}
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
            <ToggleSwitch
              checked={formData.cotizacion}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, cotizacion: value }))
              }
            />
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
                      disabled={fechasDeshabilitadas}
                      min={new Date().toISOString().split("T")[0]}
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
                      disabled={fechasDeshabilitadas}
                      min={formData.fecha_inicio || new Date().toISOString().split("T")[0]}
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
          {/* HISTORIAL DISPONIBILIDAD */}
          <HistorialDisponibilidadTable
            editando={editando}
            data={historialEditado}
            onDelete={marcarEliminarHistorial}
          />
        </div>
      </div>
    </div>
  );
};

export default LocalCard;
