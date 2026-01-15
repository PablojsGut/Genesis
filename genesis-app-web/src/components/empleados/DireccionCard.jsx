import React from "react";

const DireccionCard = ({ empleado }) => {
  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-geo-alt me-2"></i> Datos de Dirección
        </span>
      </div>

      <div className="card-body text-start">
        <div className="row">
          {/* Dirección */}
          <div className="col-md-6 mb-2">
            <p className="mb-1">
              <strong>Dirección:</strong>{" "}
              {empleado.CALLE
                ? `${empleado.CALLE} ${empleado.NUMERO || ""}${
                    empleado.DPTO ? ", Dpto " + empleado.DPTO : ""
                  }`
                : "—"}
            </p>
          </div>

          {/* Comuna */}
          <div className="col-md-6 mb-2">
            <p className="mb-1">
              <strong>Comuna:</strong> {empleado.COMUNA || "—"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DireccionCard;
