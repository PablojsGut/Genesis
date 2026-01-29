// src/components/empleados/HistorialDisponibilidadTable.jsx
import React, { useMemo, useState } from "react";
import { date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";
import { deleteHistorialDisponibilidad } from "../../utils/apis/api-app/delete.js";

const ITEMS_PER_PAGE = 10;

const HistorialDisponibilidadTable = ({ editando, data, idEmpleado, onDeleted }) => {
  const orderedData = useMemo(
    () => [...data].sort((a, b) => new Date(b.registro) - new Date(a.registro)),
    [data]
  );

  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(orderedData.length / ITEMS_PER_PAGE);
  const paginatedData = orderedData.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);
  const oldestRegistroDate = orderedData.at(-1)?.registro;

  return (
    <div className="mt-4">
      <h6 className="fw-bold mb-2"><i className="bi bi-clock-history me-2"></i>Historial de Disponibilidad</h6>

      <table className="table table-striped table-sm">
        <thead>
          <tr>
            <th>Registro</th>
            <th>Disponibilidad</th>
            <th>Inicio</th>
            <th>Término</th>
            {editando && <th className="text-center">Eliminar</th>}
          </tr>
        </thead>

        <tbody>
          {paginatedData.map((row) => {
            const isOldest = row.registro === oldestRegistroDate;

            return (
              <tr key={row.__id}>
                <td>{date_fromInputToDisplay(row.registro)}</td>
                <td>{row.disponibilidad}</td>
                <td>{date_fromInputToDisplay(row.fecha_inicio)}</td>
                <td>{date_fromInputToDisplay(row.fecha_termino)}</td>

                {editando && (
                  <td className="text-center">
                    {!isOldest && (
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDeleted(row)}   // ✅ ahora sí mandamos el registro
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    )}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default HistorialDisponibilidadTable;
