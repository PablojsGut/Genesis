// src/components/empleados/AcordionEmpleado.jsx
import React, { useState, useRef, useEffect } from "react";
import DatosEmpleado from "./DatosEmpleado";
import { putEstadoEmpleado } from "../../utils/apis/api-app/put.js";

const ESTADOS = [
  { valor: "ACTIVO", label: "Marcar como Activo", clase: "btn-outline-success", icono: "bi-person-check" },
  { valor: "INACTIVO", label: "Marcar como Inactivo", clase: "btn-outline-warning", icono: "bi-person-dash" },
  { valor: "DESPEDIDO", label: "Marcar como Despedido", clase: "btn-outline-danger", icono: "bi-person-x" },
];

// Botón de estado con popover de Bootstrap (patrón usado en BotonCubo.jsx / IconoPopover)
function BotonEstado({ icono, clase, label, onClick }) {
  const btnRef = useRef(null);
  const popoverRef = useRef(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;

    if (popoverRef.current) {
      try { popoverRef.current.dispose(); } catch (e) {}
      popoverRef.current = null;
    }

    if (window.bootstrap && window.bootstrap.Popover) {
      popoverRef.current = new window.bootstrap.Popover(el, {
        content: label,
        trigger: "hover focus",
        placement: "top",
        container: "body",
      });
    }

    return () => {
      if (popoverRef.current) {
        try { popoverRef.current.dispose(); } catch (e) {}
        popoverRef.current = null;
      }
    };
  }, [label]);

  return (
    <button
      ref={btnRef}
      type="button"
      className={`btn btn-sm ${clase}`}
      onClick={onClick}
    >
      <i className={`bi ${icono}`}></i>
    </button>
  );
}

const AccordionEmpleado = ({ detalle, sucursal, sucursalId, idx, sucursales, funciones, jornadas, onEstadoChange }) => {
  const [openKey, setOpenKey] = useState(0);
  const [estadoPendiente, setEstadoPendiente] = useState(null);
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState(null);
  const empleado = detalle;

  const handleConfirmarEstado = async () => {
    if (!estadoPendiente) return;
    setProcesando(true);
    setError(null);
    try {
      await putEstadoEmpleado(empleado.id_empleado, estadoPendiente);
      onEstadoChange?.(empleado.id_empleado, estadoPendiente);
      setEstadoPendiente(null);
    } catch (err) {
      setError(err.message || "Error al actualizar el estado");
    } finally {
      setProcesando(false);
    }
  };

  return (
    <div className="accordion-item">
      <h2 className="accordion-header" id={`heading-${sucursalId}-${idx}`}>
        <button
          className="accordion-button collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target={`#collapse-${sucursalId}-${idx}`}
          aria-expanded="false"
          onClick={() => setOpenKey((k) => k + 1)}
        >
          <strong>
            ID: {empleado.id_empleado}° | {empleado.nombre} {empleado.ap_paterno}
            {empleado.ap_materno ? ` ${empleado.ap_materno.charAt(0)}.` : ""}
          </strong>
        </button>
      </h2>

      <div
        id={`collapse-${sucursalId}-${idx}`}
        className="accordion-collapse collapse"
        data-bs-parent={`#accordion-${sucursalId}`}
      >
        <div className="accordion-body">
          <div className="d-flex justify-content-end gap-2 mb-3">
            {ESTADOS.filter((e) => e.valor !== (empleado.estado || "ACTIVO")).map((e) => (
              <BotonEstado
                key={e.valor}
                icono={e.icono}
                clase={e.clase}
                label={e.label}
                onClick={() => {
                  setError(null);
                  setEstadoPendiente(e.valor);
                }}
              />
            ))}
          </div>

          <DatosEmpleado
            key={`${empleado.id_empleado}-${openKey}`}
            empleado={empleado}
            sucursal={sucursal}
            sucursales={sucursales}
            funciones={funciones}
            jornadas={jornadas}
          />
        </div>
      </div>

      {estadoPendiente && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => !procesando && setEstadoPendiente(null)}
        >
          <div
            className="modal-dialog modal-dialog-centered modal-sm"
            onClick={(ev) => ev.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="bi bi-exclamation-triangle-fill text-warning me-2" />
                  Cambiar estado
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setEstadoPendiente(null)}
                  disabled={procesando}
                />
              </div>
              <div className="modal-body">
                <p className="mb-0">
                  ¿Cambiar el estado de <strong>{empleado.nombre} {empleado.ap_paterno}</strong> a{" "}
                  <strong>{estadoPendiente}</strong>?
                </p>
                {error && <div className="alert alert-danger mt-2 mb-0 py-2">{error}</div>}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setEstadoPendiente(null)}
                  disabled={procesando}
                >
                  Cancelar
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleConfirmarEstado}
                  disabled={procesando}
                >
                  {procesando ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-1" />
                      Guardando...
                    </>
                  ) : (
                    "Confirmar"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccordionEmpleado;
