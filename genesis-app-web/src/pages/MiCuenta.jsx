// src/pages/MiCuenta.jsx
import { useEffect, useState } from "react";
import { getMiCuenta } from "../utils/apis/api-app/get";
import BadgeTipo from "../components/cuentas/BadgeTipo.jsx";
import SucursalesDots from "../components/cuentas/SucursalesDots.jsx";

function MiCuenta() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await getMiCuenta();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  if (loading) {
    return (
      <div className="container mt-4 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando...
      </div>
    );
  }

  const iniciales = `${data?.nombre?.[0] ?? ""}${data?.apellido?.[0] ?? ""}`.toUpperCase();

  return (
    <div className="container mt-4" style={{ maxWidth: 640 }}>
      <h3 className="mb-4">
        <i className="bi bi-person-vcard me-2"></i>Mi Cuenta
      </h3>

      <div className="card shadow-sm">
        <div className="card-body p-4">
          {/* ── Encabezado de perfil ──────────────────────────────── */}
          <div className="d-flex align-items-center gap-3 mb-4">
            <div
              className="rounded-circle bg-primary bg-opacity-10 text-primary fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
              style={{ width: 64, height: 64, fontSize: "1.5rem" }}
            >
              {iniciales}
            </div>
            <div>
              <div className="fs-5 fw-semibold lh-sm">{data?.nombre} {data?.apellido}</div>
              <BadgeTipo tipo={data?.tipo_cuenta} />
            </div>
          </div>

          <hr className="mb-4" />

          {/* ── Detalles de la cuenta ─────────────────────────────── */}
          <dl className="row mb-0 gy-3">
            <dt className="col-4 col-sm-3 text-muted fw-normal">
              <i className="bi bi-envelope me-2"></i>Correo
            </dt>
            <dd className="col-8 col-sm-9 mb-0">{data?.mail}</dd>

            <dt className="col-4 col-sm-3 text-muted fw-normal">
              <i className="bi bi-shop me-2"></i>Local
            </dt>
            <dd className="col-8 col-sm-9 mb-0">{data?.local_nombre ?? "—"}</dd>

            <dt className="col-4 col-sm-3 text-muted fw-normal">
              <i className="bi bi-geo-alt me-2"></i>Sucursales
            </dt>
            <dd className="col-8 col-sm-9 mb-0">
              <SucursalesDots sucursales={data?.sucursales} />
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

export default MiCuenta;
