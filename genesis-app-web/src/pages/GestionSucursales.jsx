import { useEffect, useState } from "react";
import L from "leaflet";
import { getSucursalesByLocal } from "../utils/apis/api-app/get";
import TarjetaSucursal from "../components/sucursales/TarjetaSucursal.jsx";
import FormCrearSucursal from "../components/sucursales/FormCrearSucursal.jsx";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function GestionSucursales() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [creando, setCreando] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await getSucursalesByLocal();
        setData(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  const handleCreado = (nuevaSucursal) => {
    setData((prev) => ({
      ...prev,
      sucursales: [...prev.sucursales, nuevaSucursal]
        .sort((a, b) => a.nombre.localeCompare(b.nombre)),
    }));
    setCreando(false);
  };

  const handleEliminado = (id_sucursal) => {
    setData((prev) => ({
      ...prev,
      sucursales: prev.sucursales.filter((s) => s.id_sucursal !== id_sucursal),
    }));
  };

  if (loading) {
    return (
      <div className="container mt-4 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando sucursales...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="container mt-4">
        <p className="text-danger">No se pudieron cargar las sucursales.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Cabecera */}
      <p className="text-muted mb-1">
        <i className="bi bi-building me-1"></i>
        {data.nombre_local}
      </p>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Sucursales</h3>
        {!creando && (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setCreando(true)}
          >
            <i className="bi bi-plus-circle me-1"></i> Nueva Sucursal
          </button>
        )}
      </div>

      {/* Formulario de creación */}
      {creando && (
        <FormCrearSucursal
          colores={data.colores}
          onCreado={handleCreado}
          onCancelar={() => setCreando(false)}
        />
      )}

      {/* Lista de sucursales */}
      <div className="row">
        {data.sucursales.map((suc) => (
          <div className="col-md-6 col-lg-4" key={suc.id_sucursal}>
            <TarjetaSucursal
              sucursal={suc}
              colores={data.colores}
              onEliminado={handleEliminado}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GestionSucursales;