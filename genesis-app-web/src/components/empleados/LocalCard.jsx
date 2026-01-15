// src/components/empleados/EmpleadoLocal.jsx
import React, { useState } from "react";
import BadgeDisponibilidad from "../BadgeDisponibilidad";
import BadgeFuncion from "../BadgeFuncion";

const EmpleadoLocal = ({ empleado }) => {
  const disponibilidad =
    empleado.HistorialDisponibilidads?.[0]?.TipoDisponibilidad?.tipo_disponibilidad ||
    "SIN INFORMACIÓN";

  const fechaInicio = empleado.HistorialDisponibilidads?.[0]?.fecha_inicio || null;
  const fechaTermino = empleado.HistorialDisponibilidads?.[0]?.fecha_termino || null;

  const funciones = empleado.DetalleFuncions || [];

  const direccion = empleado.Direccion
    ? `${empleado.Direccion.calle} ${empleado.Direccion.num || ""} ${
        empleado.Direccion.dpto || ""
      }`
    : "Sin dirección registrada";

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header fw-bold">
        <i className="bi bi-building me-2"></i> Datos de Local
      </div>

      <div className="card-body">
        {/* Cotización */}
        <p>
          <strong>Cotización:</strong>{" "}
          {empleado.cotizacion ? "Sí" : "No"}
        </p>

        {/* Sucursal */}
        <p>
          <strong>Sucursal:</strong>{" "}
          {empleado.Sucursal?.nombre || "—"}
        </p>

        {/* Dirección */}
        <p>
          <strong>Dirección:</strong> {direccion}
        </p>

        {/* Disponibilidad */}
        <p>
          <strong>Disponibilidad:</strong>{" "}
          <BadgeDisponibilidad disponibilidad={disponibilidad} />
        </p>

        {/* Fechas */}
        <div className="ms-2 text-muted small">
          <div><strong>Inicio:</strong> {fechaInicio?.split("T")[0] || "—"}</div>
          <div><strong>Término:</strong> {fechaTermino?.split("T")[0] || "—"}</div>
        </div>

        {/* Funciones */}
        <div className="mt-3">
          <strong>Funciones:</strong>

          {funciones.length === 0 ? (
            <p className="text-muted mt-1">No tiene funciones asignadas.</p>
          ) : (
            <div className="d-flex flex-wrap gap-2 mt-2">
              {funciones.map((f) => (
                <BadgeFuncion
                  key={f.id_funcion}
                  nombre={f.Funcion?.nombre}
                  color={f.Funcion?.Color?.codigo_css}
                />
              ))}
            </div>
          )}
        </div>

        {/* Huellero */}
        <div className="mt-3">
          <strong>Huellero:</strong>{" "}
          {empleado.NombreHuelleros?.[0]?.nombre_empleado ||
            "No registrado"}
        </div>
      </div>
    </div>
  );
};

export default EmpleadoLocal;
