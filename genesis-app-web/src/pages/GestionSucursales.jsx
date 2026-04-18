import { useEffect, useState } from "react";
import L from "leaflet";
import { getSucursalesByLocal } from "../utils/apis/api-app/get";
import TarjetaSucursal from "../components/sucursales/TarjetaSucursal.jsx";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function GestionSucursales() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);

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
      <p className="text-muted mb-1">
        <i className="bi bi-building me-1"></i>
        {data.nombre_local}
      </p>
      <h3 className="mb-4">Sucursales</h3>

      <div className="row">
        {data.sucursales.map((suc) => (
          <div className="col-md-6 col-lg-4" key={suc.id_sucursal}>
            <TarjetaSucursal
              sucursal={suc}
              colores={data.colores}  // 👈 paleta completa baja como prop
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GestionSucursales;