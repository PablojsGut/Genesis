// src/components/BadgeFuncion.jsx
import React from "react";

// 🔹 Función que calcula el color de texto (blanco o negro) según el fondo
const getContraste = (color) => {
  if (!color) return "#fff";

  // Convertir hex a RGB
  let c = color.charAt(0) === "#" ? color.substring(1) : color;
  if (c.length === 3) {
    c = c.split("").map((ch) => ch + ch).join("");
  }

  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);

  // Calcular brillo según fórmula de luminancia perceptual
  const brillo = (r * 299 + g * 587 + b * 114) / 1000;

  // Si es muy claro → texto negro, si es oscuro → texto blanco
  return brillo > 150 ? "#000" : "#fff";
};

const BadgeFuncion = ({ nombre, color = "#6c757d", editable, onDelete }) => {
  const textoColor = getContraste(color);

  return (
    <div className="position-relative me-2 mb-2 d-inline-block">
      <span
        className="badge"
        style={{
          backgroundColor: color,
          color: textoColor,
          padding: "0.6em 0.9em",
          fontSize: "0.875rem",
          borderRadius: "1rem",
          userSelect: "none",
        }}
      >
        {nombre}
      </span>

      {/* Botón para eliminar, solo si editable */}
      {editable && (
        <button
          type="button"
          className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"
          style={{
            width: "18px",
            height: "18px",
            lineHeight: "1",
          }}
          onClick={onDelete}
        >
          <span
            className="text-white fw-bold"
            style={{ fontSize: "10px" }}
          >
            ×
          </span>
        </button>
      )}
    </div>
  );
};

export default BadgeFuncion;
