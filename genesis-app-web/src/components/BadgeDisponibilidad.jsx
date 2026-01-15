// src/components/BadgeDisponibilidad.jsx
import React from "react";

/**
 * Mapea valores normalizados (trim + lowercase) a clases de bootstrap
 * Añade aquí los casos que uses en tu BD.
 */
const AVAILABILITY_MAP = {
  "disponible": "success",
  "vacaciones": "warning",
  "no disponible": "danger",
  "nodisponible": "danger", // por si viene sin espacio
  "licencia": "info",
  "baja": "danger",
  "media": "warning",
  "alta": "success",
  // agrega más aliases si tu SP devuelve otros textos
};

function BadgeDisponibilidad({ disponibilidad }) {
  const raw = (disponibilidad ?? "").toString().trim().toLowerCase();

  // Normalizar acentos (opcional): convierte "DISPÓNIBLE" -> "disponible"
  const normalize = (s) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // quitar diacríticos
      .replace(/\s+/g, " ")
      .trim();

  const key = normalize(raw);
  const color = AVAILABILITY_MAP[key] || "secondary";

  // Usamos text-bg-* (Bootstrap 5.2+). También añadimos bg-* por compatibilidad.
  const className = `badge text-bg-${color} bg-${color} ms-2`;

  return <span className={className}>{disponibilidad || "Desconocido"}</span>;
}

export default BadgeDisponibilidad;
