import FilaCuenta from "./FilaCuenta.jsx";

const TablaCuentas = ({ miCuenta, cuentas = [], onEditar, onEliminar }) => {
  const total = cuentas.length + (miCuenta ? 1 : 0);

  return (
    <div className="card shadow-sm">
      <div className="card-header">
        <span className="fw-bold">
          <i className="bi bi-people me-2"></i>Usuarios
        </span>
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
              <th className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {miCuenta && (
              <>
                <FilaCuenta cuenta={miCuenta} esMia />
                <tr>
                  <td colSpan="6" className="p-0" style={{ borderTop: "2px solid #dee2e6" }} />
                </tr>
              </>
            )}

            {cuentas.length > 0 ? (
              cuentas.map((c) => (
                <FilaCuenta
                  key={c.id_cuenta}
                  cuenta={c}
                  onEditar={onEditar}
                  onEliminar={onEliminar}
                />
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted py-4">
                  No hay otras cuentas registradas.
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