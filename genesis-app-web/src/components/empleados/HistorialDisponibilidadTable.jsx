// src/components/empleados/HistorialDisponibilidadTable.jsx
import React, { useMemo, useState } from "react";
import { date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";

const ITEMS_PER_PAGE = 5;

const HistorialDisponibilidadTable = ({ editando, data, idEmpleado, onDeleted }) => {
  const [page, setPage] = useState(1);

  // 🔹 Ordenar desc — el primero es el más reciente
  const orderedData = useMemo(
    () => [...data].sort((a, b) => new Date(b.registro) - new Date(a.registro)),
    [data]
  );

  const totalPages = Math.ceil(orderedData.length / ITEMS_PER_PAGE);
  const paginatedData = orderedData.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  // 🔹 El último registro es el primero del array ordenado desc
  const ultimoRegistro = orderedData[0];

  // 🔹 Solo se puede eliminar si el último registro NO es DISPONIBLE
  const ultimoEsEliminable =
    ultimoRegistro &&
    ultimoRegistro.disponibilidad !== "DISPONIBLE";

  return (
    <div className="mt-4">
      <h6 className="fw-bold mb-2">
        <i className="bi bi-clock-history me-2"></i>Historial de Disponibilidad
      </h6>

      <table className="table table-striped table-sm">
        <thead>
          <tr>
            <th>Registro</th>
            <th>Disponibilidad</th>
            <th>Inicio</th>
            <th>Término</th>
            {editando && ultimoEsEliminable && <th className="text-center">Eliminar</th>}
          </tr>
        </thead>

        <tbody>
          {paginatedData.map((row) => {
            // 🔹 Solo el registro más reciente puede eliminarse
            const esUltimo = row.__id === ultimoRegistro?.__id;
            const mostrarBoton = editando && ultimoEsEliminable && esUltimo;

            return (
              <tr key={row.__id}>
                <td>{date_fromInputToDisplay(row.registro)}</td>
                <td>{row.disponibilidad}</td>
                <td>{row.fecha_inicio ? date_fromInputToDisplay(row.fecha_inicio) : "—"}</td>
                <td>{row.fecha_termino ? date_fromInputToDisplay(row.fecha_termino) : "—"}</td>

                {editando && ultimoEsEliminable && (
                  <td className="text-center">
                    {mostrarBoton && (
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDeleted(row)}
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

      {/* ====== PAGINACIÓN ====== */}
      {totalPages > 1 && (
        <nav>
          <ul className="pagination pagination-sm justify-content-center mb-0">
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setPage((p) => p - 1)}>
                <i className="bi bi-chevron-left"></i>
              </button>
            </li>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <li key={n} className={`page-item ${page === n ? "active" : ""}`}>
                <button className="page-link" onClick={() => setPage(n)}>
                  {n}
                </button>
              </li>
            ))}

            <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setPage((p) => p + 1)}>
                <i className="bi bi-chevron-right"></i>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default HistorialDisponibilidadTable;