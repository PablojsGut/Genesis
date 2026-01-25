// src/components/empleados/DisponibilidadCard.jsx
import React, { useEffect, useMemo, useState } from "react";
import BadgeDisponibilidad from "../BadgeDisponibilidad";
import Alerts from "../Alerts.jsx";
import HistorialDisponibilidadTable from "./HistorialDisponibilidadTable";
import { getDisponibilidades } from "../../utils/apis/api-app/get.js";
import { validarDisponibilidad } from "../../utils/validators/disponibilidad.js";

const DisponibilidadCard = ({ empleado }) => {
  const [editando, setEditando] = useState(false);
  const [listaDisponibilidades, setListaDisponibilidades] = useState([]);
  const [alerta, setAlerta] = useState(null);

  const buildFormData = () => ({
    disponibilidad:
      empleado.HistorialDisponibilidads?.[0]?.TipoDisponibilidad
        ?.tipo_disponibilidad || "",
    fecha_inicio:
      empleado.HistorialDisponibilidads?.[0]?.fecha_inicio?.split("T")[0] || "",
    fecha_termino:
      empleado.HistorialDisponibilidads?.[0]?.fecha_termino?.split("T")[0] || "",
  });

  const [formData, setFormData] = useState(buildFormData());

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

  const fechasDeshabilitadas =
    formData.disponibilidad === "DISPONIBLE" ||
    formData.disponibilidad === "NO DISPONIBLE";

  useEffect(() => {
    const cargarDisponibilidades = async () => {
      const data = await getDisponibilidades();
      setListaDisponibilidades(data || []);
    };
    cargarDisponibilidades();
  }, []);

  useEffect(() => {
    if (fechasDeshabilitadas) {
      setFormData((prev) => ({
        ...prev,
        fecha_inicio: "",
        fecha_termino: "",
      }));
    }
  }, [formData.disponibilidad]);

  const disponibilidadSeleccionada = useMemo(
    () =>
      listaDisponibilidades.find(
        (d) => d.tipo_disponibilidad === formData.disponibilidad
      ),
    [listaDisponibilidades, formData.disponibilidad]
  );

  const handleGuardar = () => {
    const errores = validarDisponibilidad(formData);

    if (Object.keys(errores).length > 0) {
      setAlerta({
        tipo: "danger",
        mensaje: Object.values(errores).join("\n"),
      });
      return;
    }

    setHistorialOriginal(historialEditado);
    setEditando(false);
    setAlerta({
      tipo: "success",
      mensaje: "Disponibilidad actualizada correctamente",
    });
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
          <i className="bi bi-calendar-check me-2"></i> Disponibilidad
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
        <strong>Disponibilidad:</strong>

        {editando ? (
          <>
            <select
              className="form-select form-select-sm mt-2"
              value={formData.disponibilidad}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  disponibilidad: e.target.value,
                }))
              }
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
                  value={formData.fecha_inicio}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      fecha_inicio: e.target.value,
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
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      fecha_termino: e.target.value,
                    }))
                  }
                  disabled={fechasDeshabilitadas}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="mt-2">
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
        <hr />
        <HistorialDisponibilidadTable
          editando={editando}
          data={historialEditado}
          onDelete={marcarEliminarHistorial}
        />
      </div>
    </div>
  );
};

export default DisponibilidadCard;
