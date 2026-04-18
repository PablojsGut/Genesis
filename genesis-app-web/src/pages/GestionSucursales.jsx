import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { getSucursalesByLocal } from "../utils/apis/api-app/get";
import {
  getNombreComuna,
  getRegionPorCodigoComuna,
} from "../utils/apis/regiones_comuna";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

/* ===============================
   AJUSTAR MAPA AL PUNTO
   =============================== */
const AjustarMapa = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) map.setView([coords.lat, coords.lng], 16);
  }, [coords]);
  return null;
};

/* ===============================
   CACHE GEOCODING
   =============================== */
const geocodeCache = new Map();

const geocodificar = async (texto) => {
  if (!texto) return null;
  if (geocodeCache.has(texto)) return geocodeCache.get(texto);
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(texto)}&limit=1&countrycodes=cl`,
      { headers: { "User-Agent": "GenesisApp/1.0 (contacto@genesis.cl)" } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.length) return null;
    const coords = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
    geocodeCache.set(texto, coords);
    return coords;
  } catch {
    return null;
  }
};

/* ===============================
   TARJETA DE SUCURSAL
   =============================== */
const TarjetaSucursal = ({ sucursal }) => {
  const [coords, setCoords]           = useState(null);
  const [nombreComuna, setNombreComuna] = useState("");
  const [direccionTexto, setDireccionTexto] = useState("—");

  const dir = sucursal.Direccion;

  useEffect(() => {
    let cancelado = false;

    const init = async () => {
      if (!dir?.calle || !dir?.id_comuna) return;

      const comuna = await getNombreComuna(dir.id_comuna);
      const region = await getRegionPorCodigoComuna(dir.id_comuna);

      if (cancelado) return;

      setNombreComuna(comuna || "");

      // Armar texto de dirección legible
      let texto = `${dir.calle} ${dir.num || ""}`;
      if (dir.dpto) texto += `, ${dir.dpto}`;
      if (comuna)   texto += `, ${comuna}`;
      setDireccionTexto(texto + ".");

      // Geocodificar
      const query = [dir.calle, dir.num, comuna, region, "Chile"]
        .filter(Boolean)
        .join(", ");
      const c = await geocodificar(query);
      if (!cancelado && c) setCoords(c);
    };

    init();
    return () => (cancelado = true);
  }, [sucursal.id_sucursal]);

  return (
    <div className="card shadow-sm mb-4">
      {/* Header con color de la sucursal */}
      <div
        className="card-header d-flex align-items-center gap-2"
        style={{ borderLeft: `5px solid ${sucursal.Color?.codigo_css || "#ccc"}` }}
      >
        <span
          className="rounded-circle d-inline-block"
          style={{
            width: 14,
            height: 14,
            backgroundColor: sucursal.Color?.codigo_css || "#ccc",
            flexShrink: 0,
          }}
        />
        <strong className="fs-5">{sucursal.nombre}</strong>
        <span className="ms-auto text-muted small">
          <i className="bi bi-tag me-1"></i>
          {sucursal.Color?.nombre ?? "—"}
        </span>
      </div>

      <div className="card-body">
        {/* Dirección texto */}
        <p className="mb-3">
          <i className="bi bi-geo-alt me-2 text-secondary"></i>
          {direccionTexto}
        </p>

        {/* Mapa */}
        {coords ? (
          <div style={{ height: "220px" }}>
            <MapContainer
              center={[coords.lat, coords.lng]}
              zoom={16}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <AjustarMapa coords={coords} />
              <Marker position={[coords.lat, coords.lng]}>
                <Popup>🏢 {sucursal.nombre}</Popup>
              </Marker>
            </MapContainer>
          </div>
        ) : dir?.calle ? (
          <div className="text-center text-muted py-3">
            <div className="spinner-border spinner-border-sm me-2" />
            Cargando mapa...
          </div>
        ) : (
          <p className="text-muted small mb-0">Sin dirección registrada.</p>
        )}
      </div>
    </div>
  );
};

/* ===============================
   PAGE PRINCIPAL
   =============================== */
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
      {/* Título con nombre del local */}
      <p className="text-muted mb-1">
        <i className="bi bi-building me-1"></i>
        {data.nombre_local}
      </p>
      <h3 className="mb-4">Sucursales</h3>

      <div className="row">
        {data.sucursales.map((suc) => (
          <div className="col-md-6 col-lg-4" key={suc.id_sucursal}>
            <TarjetaSucursal sucursal={suc} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default GestionSucursales;