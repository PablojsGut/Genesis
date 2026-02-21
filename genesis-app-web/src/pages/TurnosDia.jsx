import React from "react";
import { useLocation, useParams } from "react-router-dom";

function TurnosDia() {

  const { fecha, sucursal } = useParams();   // ⭐ AQUÍ
  const location = useLocation();
  const dia = location.state?.dia;

  if (!dia) {
    return <h3 className="text-center mt-5">No hay datos del día</h3>;
  }

  const formatearFecha = (fechaStr) => {
    const [dd, mm, yyyy] = fechaStr.split("/");

    const fecha = new Date(
      parseInt(yyyy),
      parseInt(mm) - 1,
      parseInt(dd)
    );

    return fecha.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  return (
    <div className="container mt-4">

      {/* ⭐ SUCURSAL */}
      <h2 className="text-center">
        {decodeURIComponent(sucursal)}
      </h2>

      {/* 🗓 FECHA */}
      <h3 className="text-center mb-4">
        {formatearFecha(dia.fecha)}
      </h3>

      {/* ===== Badges Info Día ===== */}
      {(() => {

        const feriado = dia.esFeriado ? dia.nombreFeriado : null;
        const cumpleanios = dia.cumpleanios?.map(c => c.nombre) || [];

        return (
          <div className="text-center mb-3">

            {feriado && (
              <span className="badge bg-warning text-dark ms-2">
                Feriado: {feriado}
              </span>
            )}

            {cumpleanios.length > 0 && (
              <span className="badge bg-success ms-2">
                Cumpleaños: {cumpleanios.join(", ")}
              </span>
            )}

          </div>
        );

      })()}

      <div className="row mt-4">

        {/* 🌅 Turno Mañana */}
        <div className="col-md-6 mb-3">
          <div className="card shadow-sm">
            <div className="card-header bg-primary text-white">
              Turno Mañana
            </div>

            <div className="card-body" style={{ minHeight: 200 }}>
              {/* Aquí irán los turnos */}
            </div>
          </div>
        </div>

        {/* 🌇 Turno Tarde */}
        <div className="col-md-6 mb-3">
          <div className="card shadow-sm">
            <div className="card-header bg-secondary text-white">
              Turno Tarde
            </div>

            <div className="card-body" style={{ minHeight: 200 }}>
              {/* Aquí irán los turnos */}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default TurnosDia;