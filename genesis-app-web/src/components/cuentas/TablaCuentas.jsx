import { useState } from "react";
import FilaCuenta from "./FilaCuenta.jsx";

const TablaCuentas = ({ miCuenta, cuentas = [], onCrear }) => {
  const [busqueda, setBusqueda] = useState("");

  const cuentasFiltradas = cuentas.filter((c) => {
    const q = busqueda.toLowerCase();
    return (
      c.nombre.toLowerCase().includes(q) ||
      c.apellido.toLowerCase().includes(q) ||
      c.mail.toLowerCase().includes(q)
    );
  });

  const total = cuentas.length + (miCuenta ? 1 : 0);

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-people me-2"></i>Usuarios
        </span>
        <input
          className="form-control form-control-sm w-auto"
          placeholder="Buscar usuarios..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          style={{ minWidth: 200 }}
        />
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Sucursales</th>
              <th>Rol</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {miCuenta && (
              <>
                <FilaCuenta cuenta={miCuenta} esMia />
                <tr>
                  <td colSpan="5" className="p-0" style={{ borderTop: "2px solid #dee2e6" }} />
                </tr>
              </>
            )}

            {cuentasFiltradas.length > 0 ? (
              cuentasFiltradas.map((c) => (
                <FilaCuenta key={c.id_cuenta} cuenta={c} />
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center text-muted py-4">
                  {busqueda ? "No se encontraron resultados." : "No hay otras cuentas registradas."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="card-footer text-muted small">
        {total} cuenta(s) en total
      </div>
    </div>
  );
};

export default TablaCuentas;