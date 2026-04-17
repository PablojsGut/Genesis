// src/components/empleados/DisponibilidadCard.jsx
import React, { useEffect, useMemo, useState } from "react";
import BadgeDisponibilidad from "../BadgeDisponibilidad";
import Alerts from "../Alerts.jsx";
import HistorialDisponibilidadTable from "./HistorialDisponibilidadTable";
import { postHistorialDisponibilidad } from "../../utils/apis/api-app/post.js";
import { deleteHistorialDisponibilidad } from "../../utils/apis/api-app/delete.js";
import { validarDisponibilidad } from "../../utils/validators/disponibilidad.js";
import { date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";

// 👆 getDisponibilidadEmpleadoPorFecha eliminado — ya no se necesita

const DisponibilidadCard = ({ empleado, tiposDisponibilidad = [] }) => {
  const [editando, setEditando] = useState(false);
  const [alerta, setAlerta] = useState(null);
  const [historialOriginal, setHistorialOriginal] = useState([]);
  const [historialEditado, setHistorialEditado] = useState([]);

  // 🔹 Estado actual derivado directo del empleado, sin llamada a la API
  const [estadoActual, setEstadoActual] = useState(
    empleado.estado_disponibilidad ?? "SIN REGISTRO"
  );

  const [formData, setFormData] = useState({
    id_tipo_disponibilidad: "",
    fecha_inicio: "",
    fecha_termino: "",
  });

  const hoy = new Date().toISOString().split("T")[0];

  // 🔹 Normalizar historial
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

  const periodoActual = useMemo(() => {
    if (!historialEditado.length) return null;

    const ordenado = [...historialEditado].sort(
      (a, b) => new Date(b.registro) - new Date(a.registro)
    );

    // Buscar el registro más reciente que tenga fecha_inicio (licencia/vacaciones activa)
    const conPeriodo = ordenado.find(
      (h) => h.fecha_inicio && h.fecha_termino && h.fecha_termino >= hoy
    );

    return conPeriodo ?? null;
  }, [historialEditado, hoy]);

  // 🔹 Inicializar historial
  useEffect(() => {
    if (tiposDisponibilidad.length && empleado.HistorialDisponibilidads) {
      const normalizado = normalizarHistorial(empleado.HistorialDisponibilidads);
      setHistorialOriginal(normalizado);
      setHistorialEditado(normalizado);
    }
  }, [tiposDisponibilidad, empleado.HistorialDisponibilidads]);

  // 🔹 Sincronizar estadoActual si cambia el empleado
  useEffect(() => {
    setEstadoActual(empleado.estado_disponibilidad ?? "SIN REGISTRO");
  }, [empleado.id_empleado]);

  const disponibilidadSeleccionadaObj = tiposDisponibilidad.find(
    (d) => d.tipo_disponibilidad === estadoActual
  );

  const tipoSeleccionadoTexto = tiposDisponibilidad.find(
    (d) => d.id_tipo_disponibilidad === formData.id_tipo_disponibilidad
  )?.tipo_disponibilidad;

  const fechasDeshabilitadas =
    !tipoSeleccionadoTexto ||
    tipoSeleccionadoTexto === "DISPONIBLE" ||
    tipoSeleccionadoTexto === "NO DISPONIBLE";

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

      const tipoTexto =
        tiposDisponibilidad.find(
          (d) => d.id_tipo_disponibilidad === id_tipo_disponibilidad
        )?.tipo_disponibilidad || "—";

      // 🔹 Actualizar estado local sin llamar a la API
      setEstadoActual(tipoTexto);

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

      setFormData({ id_tipo_disponibilidad: "", fecha_inicio: "", fecha_termino: "" });
      setAlerta({ tipo: "success", mensaje: "Disponibilidad registrada correctamente" });
      setEditando(false);
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
    }
  };

  const handleCancelar = () => {
    setFormData({ id_tipo_disponibilidad: "", fecha_inicio: "", fecha_termino: "" });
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

      // 🔹 Recalcular estado desde el historial actualizado sin llamar a la API
      const historialActualizado = historialEditado.filter(
        (h) =>
          !(
            h.id_tipo_disponibilidad === registro.id_tipo_disponibilidad &&
            h.registro === registro.registro
          )
      );

      const ultimoRegistro = [...historialActualizado]
        .filter((h) => h.registro <= hoy)
        .sort((a, b) => (a.registro > b.registro ? -1 : 1))[0];

      setEstadoActual(ultimoRegistro?.disponibilidad ?? "SIN REGISTRO");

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
                fecha_inicio: "",   // 👈 resetear fechas al cambiar tipo
                fecha_termino: "",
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
                    fecha_termino: "", // resetear término si cambia inicio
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
                min={
                  formData.fecha_inicio
                    ? new Date(new Date(formData.fecha_inicio).getTime() + 86400000)
                        .toISOString()
                        .split("T")[0]
                    : hoy
                }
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
              {/* 🔹 Usa estadoActual directo, sin depender de disponibilidadActual */}
              <BadgeDisponibilidad disponibilidad={estadoActual} />
            </div>
            <div className="text-muted small mt-1">
              <div>
                Inicio:{" "}
                {periodoActual?.fecha_inicio
                  ? date_fromInputToDisplay(periodoActual.fecha_inicio)
                  : "—"}
              </div>
              <div>
                Término:{" "}
                {periodoActual?.fecha_termino
                  ? date_fromInputToDisplay(periodoActual.fecha_termino)
                  : "—"}
              </div>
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