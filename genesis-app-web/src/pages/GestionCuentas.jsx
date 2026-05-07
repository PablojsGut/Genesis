import { useEffect, useState } from "react";
import { getCuentasByLocal } from "../utils/apis/api-app/get";
import TablaCuentas from "../components/cuentas/TablaCuentas.jsx";
import FormCrearCuenta from "../components/cuentas/FormCrearCuenta.jsx";
import ModalEditarCuenta from "../components/cuentas/ModalEditarCuenta.jsx";
import ModalEliminarCuenta from "../components/cuentas/ModalEliminarCuenta.jsx";

function GestionCuentas() {
  const [data, setData]             = useState(null);
  const [loading, setLoading]       = useState(true);
  const [creando, setCreando]       = useState(false);
  const [editando, setEditando]     = useState(null);   // cuenta o null
  const [eliminando, setEliminando] = useState(null);   // cuenta o null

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

  const handleCreado = (nuevaCuenta) => {
    // Enriquecer con sucursales completas para mostrar badges
    const sucursalesCompletas = (nuevaCuenta.sucursales ?? []).map((s) => {
      const suc = data.sucursales_local?.find((sl) => sl.id_sucursal === s.id_sucursal);
      return suc ? { ...s, nombre: suc.nombre, codigo_css: suc.codigo_css } : s;
    });

    setData((prev) => ({
      ...prev,
      cuentas: [...(prev.cuentas ?? []), { ...nuevaCuenta, sucursales: sucursalesCompletas }]
        .sort((a, b) => a.apellido.localeCompare(b.apellido)),
    }));
    setCreando(false);
  };

  const handleSucursalActualizada = (id_cuenta, sucursalNueva) => {
    setData((prev) => ({
      ...prev,
      cuentas: prev.cuentas.map((c) =>
        c.id_cuenta === id_cuenta
          ? {
              ...c,
              sucursales: [{
                id_sucursal: sucursalNueva.id_sucursal,
                nombre:      sucursalNueva.nombre,
                codigo_css:  sucursalNueva.codigo_css,
                registro:    new Date().toISOString(),
              }],
            }
          : c
      ),
    }));
    setEditando(null);
  };

  const handleEliminado = (id_cuenta) => {
    setData((prev) => ({
      ...prev,
      cuentas: prev.cuentas.filter((c) => c.id_cuenta !== id_cuenta),
    }));
    setEliminando(null);
  };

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
        {!creando && (
          <button className="btn btn-primary btn-sm" onClick={() => setCreando(true)}>
            <i className="bi bi-person-plus me-1"></i> Crear cuenta
          </button>
        )}
      </div>

      {creando && (
        <FormCrearCuenta
          sucursales={data.sucursales_local ?? []}
          tiposCuenta={data.tipos_cuenta ?? []}
          onCreado={handleCreado}
          onCancelar={() => setCreando(false)}
        />
      )}

      <TablaCuentas
        miCuenta={data.mi_cuenta}
        cuentas={data.cuentas ?? []}
        onEditar={(cuenta) => setEditando(cuenta)}
        onEliminar={(cuenta) => setEliminando(cuenta)}
      />

      {editando && (
        <ModalEditarCuenta
          cuenta={editando}
          sucursales={data.sucursales_local ?? []}
          onGuardado={handleSucursalActualizada}
          onCancelar={() => setEditando(null)}
        />
      )}

      {eliminando && (
        <ModalEliminarCuenta
          cuenta={eliminando}
          onEliminado={handleEliminado}
          onCancelar={() => setEliminando(null)}
        />
      )}
    </div>
  );
}

export default GestionCuentas;