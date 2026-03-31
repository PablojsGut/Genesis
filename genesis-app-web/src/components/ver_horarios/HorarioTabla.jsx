import React from "react";

const getContrastColor = (hex) => {
  if (!hex) return "#000";
  const h = hex.replace("#", "");
  const r = parseInt(h.substr(0, 2), 16);
  const g = parseInt(h.substr(2, 2), 16);
  const b = parseInt(h.substr(4, 2), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5 ? "#000" : "#fff";
};

const formatHora = (hora) => hora?.slice(0, 5) ?? "";

// Construye pivot: { id_empleado: { displayName, horarios: { "2026-02-23": "11:00 - 18:00" } } }
const buildPivot = (horariosSucursal) => {
  const pivot = {};
  horariosSucursal.forEach(({ dia, empleados }) => {
    empleados.forEach(emp => {
      if (!pivot[emp.id_empleado]) {
        pivot[emp.id_empleado] = {
          id_empleado: emp.id_empleado,
          displayName: emp.apodo || emp.nombre, // 👈 apodo si existe, sino nombre
          horarios: {}
        };
      }
      pivot[emp.id_empleado].horarios[dia] =
        `${formatHora(emp.hora_entrada)} - ${formatHora(emp.hora_salida)}`;
    });
  });
  return Object.values(pivot);
};

function HorarioTabla({ horariosSucursal = [], diasSemana = [], color = "", sucursalNombre = "" }) {
  const empleados = buildPivot(horariosSucursal);

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-sm text-center align-middle">
        <thead>
          <tr>
            <th
              colSpan={diasSemana.length + 1}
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
            {diasSemana.map(d => (
              <th key={d.fecha}>{d.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {empleados.length === 0 ? (
            <tr>
              <td colSpan={diasSemana.length + 1} className="text-muted fst-italic">
                Sin datos de horario para esta semana
              </td>
            </tr>
          ) : (
            empleados.map(emp => (
              <tr key={emp.id_empleado}>
                <td className="text-start fw-semibold">{emp.displayName}</td>
                {diasSemana.map(d => (
                  <td key={d.fecha}>
                    {emp.horarios[d.fecha] ?? (
                      <span className="text-muted small">LIBRE</span>
                    )}
                  </td>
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