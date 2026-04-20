import BadgeTipo from "./BadgeTipo.jsx";
import SucursalesDots from "./SucursalesDots.jsx";

const FilaCuenta = ({ cuenta, esMia = false }) => (
  <tr className={esMia ? "table-active fw-semibold" : ""}>
    <td>
      <div className="d-flex align-items-center gap-2">
        {esMia && (
          <span className="badge bg-success me-1" title="Tu cuenta">
            <i className="bi bi-person-fill"></i> Tú
          </span>
        )}
        {cuenta.nombre} {cuenta.apellido}
      </div>
    </td>
    <td className="text-muted small">{cuenta.mail}</td>
    <td><SucursalesDots sucursales={cuenta.sucursales} /></td>
    <td><BadgeTipo tipo={cuenta.tipo_cuenta} /></td>
    <td>
      {cuenta.bloqueada ? (
        <span className="badge bg-danger">
          <i className="bi bi-lock-fill me-1"></i>Bloqueada
        </span>
      ) : cuenta.activada ? (
        <span className="badge bg-success">
          <i className="bi bi-check-circle me-1"></i>Activa
        </span>
      ) : (
        <span className="badge bg-warning text-dark">
          <i className="bi bi-dash-circle me-1"></i>Inactiva
        </span>
      )}
    </td>
  </tr>
);

export default FilaCuenta;