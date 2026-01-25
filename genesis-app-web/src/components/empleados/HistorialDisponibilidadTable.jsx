// src/components/empleados/HistorialDisponibilidadTable.jsx
import React, { useMemo, useState } from "react";
import { date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";

const ITEMS_PER_PAGE = 10;

const HistorialDisponibilidadTable = ({ editando, data = [], onDelete }) => {
  /* =========================
     ORDENAR POR FECHA (viejo → nuevo)
  ========================= */
  const orderedData = useMemo(() => {
    return [...data].sort(
      (a, b) =>
        new Date(b.registro || "1900-01-01") -
        new Date(a.registro || "1900-01-01")
    );
  }, [data]);

  /* =========================
     PAGINACIÓN
  ========================= */
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(orderedData.length / ITEMS_PER_PAGE);

  const paginatedData = orderedData.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  /* =========================
     ELIMINAR (mock)
  ========================= */
  const handleDelete = (index) => {
    console.log("Eliminar registro:", orderedData[index]);
  };
  const MAX_VISIBLE_PAGES = 5;

  const startPage = Math.max(
    1,
    page - Math.floor(MAX_VISIBLE_PAGES / 2)
  );

  const endPage = Math.min(
    totalPages,
    startPage + MAX_VISIBLE_PAGES - 1
  );

  const visiblePages = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );

  const oldestRegistro =
    orderedData.length > 0
      ? orderedData[orderedData.length - 1]
      : null;

  return (
    <div className="mt-4">
      <h6 className="fw-bold mb-2">
        <i className="bi bi-clock-history me-2"></i>
        Historial de Disponibilidad
      </h6>

      <table className="table table-striped table-sm">
        <thead>
          <tr>
            <th>Registro</th>
            <th>Disponibilidad</th>
            <th>Inicio</th>
            <th>Término</th>
            {editando && <th className="text-center">Eliminar Registro</th>}
          </tr>
        </thead>

        <tbody>
          {paginatedData.map((row, index) => {
            const globalIndex =
              (page - 1) * ITEMS_PER_PAGE + index;

            const isOldest = oldestRegistro && row === oldestRegistro;

            return (
              <tr key={globalIndex}>
                <td>{date_fromInputToDisplay(row.registro)}</td>
                <td>{row.disponibilidad}</td>
                <td>{date_fromInputToDisplay(row.fecha_inicio)}</td>
                <td>{date_fromInputToDisplay(row.fecha_termino)}</td>

                {editando && (
                  <td className="text-center">
                    {!isOldest && (
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDelete(row)}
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

      {/* PAGINACIÓN */}
      {totalPages > 1 && (
        <nav className="d-flex justify-content-center">
          <ul className="pagination pagination-sm">

            {/* ⏮️ -5 */}
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setPage(Math.max(1, page - 5))}
              >
                «
              </button>
            </li>

            {/* ◀️ -1 */}
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setPage(page - 1)}
              >
                ‹
              </button>
            </li>

            {/* PÁGINAS VISIBLES */}
            {visiblePages.map((p) => (
              <li
                key={p}
                className={`page-item ${page === p ? "active" : ""}`}
              >
                <button
                  className="page-link"
                  onClick={() => setPage(p)}
                >
                  {p}
                </button>
              </li>
            ))}

            {/* ▶️ +1 */}
            <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setPage(page + 1)}
              >
                ›
              </button>
            </li>

            {/* ⏭️ +5 */}
            <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() =>
                  setPage(Math.min(totalPages, page + 5))
                }
              >
                »
              </button>
            </li>

          </ul>
        </nav>
      )}

    </div>
  );
};

export default HistorialDisponibilidadTable;
