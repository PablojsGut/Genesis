import React from "react";

const getContrastColor = (hex) => {
  if (!hex) return "#000";
  const h = hex.replace("#", "");
  const r = parseInt(h.substr(0, 2), 16);
  const g = parseInt(h.substr(2, 2), 16);
  const b = parseInt(h.substr(4, 2), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5 ? "#000" : "#fff";
};

function HorarioTabla({ empleados = [], dias = [], color = "", sucursalNombre = "" }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-sm text-center align-middle">
        <thead>
          <tr>
            <th
              colSpan={dias.length + 1}
              className="fs-6"
              style={{
                backgroundColor: color || "#0d6efd",
                color: getContrastColor(color || "#0d6efd")
              }}
            >
              {sucursalNombre}
            </th>
          </tr>
          <tr className="table-dark">
            <th>Empleado</th>
            {dias.map(dia => (
              <th key={dia}>{dia}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {empleados.length === 0 ? (
            <tr>
              <td colSpan={dias.length + 1} className="text-muted fst-italic">
                Sin datos de horario para esta semana
              </td>
            </tr>
          ) : (
            empleados.map(emp => (
              <tr key={emp.id_empleado}>
                <td className="text-start fw-semibold">{emp.nombre}</td>
                {dias.map(dia => (
                  <td key={dia}>{emp.horarios?.[dia] ?? ""}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default HorarioTabla;