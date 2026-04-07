// src/components/Alerts.jsx
import React from "react";

// Mapeo de íconos según tipo
const iconClasses = {
  danger: "bi-exclamation-triangle-fill",
  warning: "bi-exclamation-circle-fill",
  success: "bi-check-circle-fill"
};

const Alerts = ({ tipo = "danger", mensaje, onClose }) => {
  return (
    <div
      className={`alert alert-${tipo} d-flex align-items-center alert-dismissible fade show`}
      role="alert"
    >
      {(tipo === "danger" || tipo === "warning" || tipo === "success") && (
        <i className={`bi ${iconClasses[tipo]} flex-shrink-0 me-2`} style={{ fontSize: "1.5rem" }}></i>
      )}

      <div className="flex-grow-1">{mensaje}</div>

      <button
        type="button"
        className="btn-close"
        onClick={onClose}
        aria-label="Close"
      ></button>
    </div>
  );
};

export default Alerts;
