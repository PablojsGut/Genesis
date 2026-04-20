import { useEffect, useState } from "react";
import { getCuentasByLocal } from "../utils/apis/api-app/get";
import TablaCuentas from "../components/cuentas/TablaCuentas.jsx";

function GestionCuentas() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await getCuentasByLocal();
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
        Cargando cuentas...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mt-4">
        <p className="text-danger">No se pudieron cargar las cuentas.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Gestión de Cuentas</h3>
        <button className="btn btn-primary btn-sm">
          <i className="bi bi-person-plus me-1"></i> Crear cuenta
        </button>
      </div>

      <TablaCuentas
        miCuenta={data.mi_cuenta}
        cuentas={data.cuentas ?? []}
      />
    </div>
  );
}

export default GestionCuentas;