// src/components/empleados/DisponibilidadCard.jsx
import React, { useEffect, useMemo, useState } from "react";
import BadgeDisponibilidad from "../BadgeDisponibilidad";
import Alerts from "../Alerts.jsx";
import HistorialDisponibilidadTable from "./HistorialDisponibilidadTable";
import { getDisponibilidadEmpleadoPorFecha } from "../../utils/apis/api-app/get.js";
import { postHistorialDisponibilidad } from "../../utils/apis/api-app/post.js";
import { deleteHistorialDisponibilidad } from "../../utils/apis/api-app/delete.js";
import { validarDisponibilidad } from "../../utils/validators/disponibilidad.js";
import { date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";

// 👆 getDisponibilidades eliminado — ahora viene como prop

const DisponibilidadCard = ({ empleado, tiposDisponibilidad = [] }) => {
  const [editando, setEditando] = useState(false);
  const [alerta, setAlerta] = useState(null);
  const [disponibilidadActual, setDisponibilidadActual] = useState(null);
  const [historialOriginal, setHistorialOriginal] = useState([]);
  const [historialEditado, setHistorialEditado] = useState([]);

  const [formData, setFormData] = useState({
    id_tipo_disponibilidad: "",
    fecha_inicio: "",
    fecha_termino: "",
  });

  const hoy = new Date().toISOString().split("T")[0];

  // 🔹 Normalizar historial usando tiposDisponibilidad (prop)
  const normalizarHistorial = (historial = []) =>
    historial.map((h, i) => {
      const tipoTexto = h.TipoDisponibilidad?.tipo_disponibilidad || "—";
      const tipoObj = tiposDisponibilidad.find(
        (d) => d.tipo_disponibilidad === tipoTexto
      );
      return {
        __id: i + 1,
        registro: h.registro,
        id_tipo_disponibilidad: tipoObj?.id_tipo_disponibilidad,
        disponibilidad: tipoTexto,
        fecha_inicio: h.fecha_inicio,
        fecha_termino: h.fecha_termino,
      };
    });

  // 🔹 Inicializar historial cuando llega el empleado (tiposDisponibilidad ya disponible)
  useEffect(() => {
    if (tiposDisponibilidad.length && empleado.HistorialDisponibilidads) {
      const normalizado = normalizarHistorial(empleado.HistorialDisponibilidads);
      setHistorialOriginal(normalizado);
      setHistorialEditado(normalizado);
    }
  }, [tiposDisponibilidad, empleado.HistorialDisponibilidads]);

  // 🔹 Cargar disponibilidad actual del empleado para hoy (sigue siendo por empleado)
  useEffect(() => {
    const cargarDisponibilidadActual = async () => {
      try {
        const data = await getDisponibilidadEmpleadoPorFecha(empleado.id_empleado, hoy);
        setDisponibilidadActual(data);
      } catch (err) {
        console.error("Error obteniendo disponibilidad", err);
      }
    };

    if (empleado?.id_empleado) cargarDisponibilidadActual();
  }, [empleado.id_empleado]);

  // 🔹 Sincronizar formData cuando cambia la disponibilidad actual
  useEffect(() => {
    if (disponibilidadActual) {
      setFormData({
        id_tipo_disponibilidad: disponibilidadActual.id_tipo_disponibilidad || "",
        fecha_inicio: disponibilidadActual.fecha_inicio || "",
        fecha_termino: disponibilidadActual.fecha_termino || "",
      });
    }
  }, [disponibilidadActual]);

  const disponibilidadSeleccionadaObj = tiposDisponibilidad.find(
    (d) => d.id_tipo_disponibilidad === formData.id_tipo_disponibilidad
  );

  const fechasDeshabilitadas =
    disponibilidadSeleccionadaObj?.tipo_disponibilidad === "DISPONIBLE" ||
    disponibilidadSeleccionadaObj?.tipo_disponibilidad === "NO DISPONIBLE";

  // 🔹 Limpiar fechas si el tipo seleccionado no las necesita
  useEffect(() => {
    if (fechasDeshabilitadas) {
      setFormData((prev) => ({ ...prev, fecha_inicio: "", fecha_termino: "" }));
    }
  }, [formData.id_tipo_disponibilidad]);

  const disponibilidadSeleccionada = useMemo(
    () =>
      tiposDisponibilidad.find(
        (d) => d.tipo_disponibilidad === disponibilidadActual?.tipo_disponibilidad
      ),
    [tiposDisponibilidad, disponibilidadActual]
  );

  /* ===============================
     HANDLERS
  =============================== */
  const handleGuardar = async () => {
    const tipoSeleccionado = tiposDisponibilidad.find(
      (d) => d.id_tipo_disponibilidad === formData.id_tipo_disponibilidad
    )?.tipo_disponibilidad;

    const errores = validarDisponibilidad({
      disponibilidad: tipoSeleccionado,
      fecha_inicio: formData.fecha_inicio,
      fecha_termino: formData.fecha_termino,
    });

    if (Object.keys(errores).length > 0) {
      setAlerta({ tipo: "danger", mensaje: Object.values(errores).join("\n") });
      return;
    }

    try {
      const id_tipo_disponibilidad = formData.id_tipo_disponibilidad;
      if (!id_tipo_disponibilidad) throw new Error("Tipo de disponibilidad inválido");

      await postHistorialDisponibilidad(
        empleado.id_empleado,
        id_tipo_disponibilidad,
        formData.fecha_inicio || null,
        formData.fecha_termino || null
      );

      const dataActualizada = await getDisponibilidadEmpleadoPorFecha(empleado.id_empleado, hoy);
      setDisponibilidadActual(dataActualizada);

      const tipoTexto =
        tiposDisponibilidad.find((d) => d.id_tipo_disponibilidad === id_tipo_disponibilidad)
          ?.tipo_disponibilidad || "—";

      setHistorialEditado((prev) => [
        ...prev,
        {
          __id: prev.length + 1,
          registro: hoy,
          id_tipo_disponibilidad,
          disponibilidad: tipoTexto,
          fecha_inicio: formData.fecha_inicio,
          fecha_termino: formData.fecha_termino,
        },
      ]);

      setAlerta({ tipo: "success", mensaje: "Disponibilidad registrada correctamente" });
      setEditando(false);
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
    }
  };

  const handleCancelar = () => {
    if (disponibilidadActual) {
      setFormData({
        id_tipo_disponibilidad: disponibilidadActual.id_tipo_disponibilidad || "",
        fecha_inicio: disponibilidadActual.fecha_inicio || "",
        fecha_termino: disponibilidadActual.fecha_termino || "",
      });
    }
    setHistorialEditado(historialOriginal);
    setEditando(false);
    setAlerta(null);
  };

  const marcarEliminarHistorial = async (registro) => {
    try {
      await deleteHistorialDisponibilidad(
        empleado.id_empleado,
        registro.id_tipo_disponibilidad,
        registro.registro
      );

      const filtrar = (prev) =>
        prev.filter(
          (h) =>
            !(
              h.id_tipo_disponibilidad === registro.id_tipo_disponibilidad &&
              h.registro === registro.registro
            )
        );

      setHistorialOriginal(filtrar);
      setHistorialEditado(filtrar);

      const dataActualizada = await getDisponibilidadEmpleadoPorFecha(empleado.id_empleado, hoy);
      setDisponibilidadActual(dataActualizada);

      setEditando(false);
      setAlerta({ tipo: "success", mensaje: "Registro eliminado y cambios guardados" });
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
    }
  };

  /* ===============================
     RENDER
  =============================== */
  return (
    <div className="card shadow-sm mb-4">
      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-calendar-check me-2"></i> Datos de Disponibilidad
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

      <div className="card-body">
        <strong>Disponibilidad:</strong>

        {editando ? (
          <>
            <select
              className="form-select form-select-sm mt-2"
              value={formData.id_tipo_disponibilidad || ""}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  id_tipo_disponibilidad: Number(e.target.value),
                }))
              }
            >
              <option value="">Seleccione</option>
              {tiposDisponibilidad.map((d) => (
                <option key={d.id_tipo_disponibilidad} value={d.id_tipo_disponibilidad}>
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
                  value={formData.fecha_inicio}
                  min={hoy}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      fecha_inicio: e.target.value,
                      fecha_termino: "",
                    }))
                  }
                  disabled={fechasDeshabilitadas}
                />
              </div>
              <div className="col-6">
                <small>Término</small>
                <input
                  type="date"
                  className="form-control form-control-sm"
                  value={formData.fecha_termino}
                  min={formData.fecha_inicio || hoy}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, fecha_termino: e.target.value }))
                  }
                  disabled={fechasDeshabilitadas || !formData.fecha_inicio}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="mt-2">
              <BadgeDisponibilidad disponibilidad={disponibilidadSeleccionada?.tipo_disponibilidad} />
            </div>
            <div className="text-muted small mt-1">
              <div>Inicio: {formData.fecha_inicio ? date_fromInputToDisplay(formData.fecha_inicio) : "—"}</div>
              <div>Término: {formData.fecha_termino ? date_fromInputToDisplay(formData.fecha_termino) : "—"}</div>
            </div>
          </>
        )}

        <hr />

        <HistorialDisponibilidadTable
          editando={editando}
          data={historialEditado}
          idEmpleado={empleado.id_empleado}
          onDeleted={marcarEliminarHistorial}
        />
      </div>
    </div>
  );
};

export default DisponibilidadCard;