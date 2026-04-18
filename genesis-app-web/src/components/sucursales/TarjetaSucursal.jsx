import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import FormEditarSucursal from "./FormEditarSucursal.jsx";
import {
  getNombreComuna,
  getRegionPorCodigoComuna,
} from "../../utils/apis/regiones_comuna";

const AjustarMapa = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) map.setView([coords.lat, coords.lng], 16);
  }, [coords]);
  return null;
};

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

const TarjetaSucursal = ({ sucursal: sucursalInicial, colores }) => {
  const [sucursal, setSucursal]         = useState(sucursalInicial);
  const [editando, setEditando]         = useState(false);
  const [coords, setCoords]             = useState(null);
  const [direccionTexto, setDireccionTexto] = useState("—");

  const dir = sucursal.Direccion;

  useEffect(() => {
    let cancelado = false;

    const init = async () => {
      if (!dir?.calle || !dir?.id_comuna) return;

      const comuna = await getNombreComuna(dir.id_comuna);
      const region = await getRegionPorCodigoComuna(dir.id_comuna);

      if (cancelado) return;

      let texto = `${dir.calle} ${dir.num || ""}`;
      if (dir.dpto)  texto += `, ${dir.dpto}`;
      if (comuna)    texto += `, ${comuna}`;
      setDireccionTexto(texto + ".");

      const query = [dir.calle, dir.num, comuna, region, "Chile"].filter(Boolean).join(", ");
      const c = await geocodificar(query);
      if (!cancelado && c) setCoords(c);
    };

    setCoords(null);          // resetear mapa al cambiar dirección
    setDireccionTexto("—");
    init();
    return () => (cancelado = true);
  }, [dir?.calle, dir?.num, dir?.dpto, dir?.id_comuna]);

  const handleGuardado = (sucursalActualizada) => {
    setSucursal(sucursalActualizada);
    setEditando(false);
  };

  return (
    <div className="card shadow-sm mb-4">
      {/* Header */}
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

        <div className="ms-auto">
          {!editando ? (
            <button className="btn btn-outline-warning btn-sm" onClick={() => setEditando(true)}>
              <i className="bi bi-pencil me-1"></i> Editar
            </button>
          ) : null}
        </div>
      </div>

      {/* Modo edición */}
      {editando ? (
        <FormEditarSucursal
          sucursal={sucursal}
          colores={colores}
          onGuardado={handleGuardado}
          onCancelar={() => setEditando(false)}
        />
      ) : (
        <div className="card-body">
          <p className="mb-3">
            <i className="bi bi-geo-alt me-2 text-secondary"></i>
            {direccionTexto}
          </p>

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
      )}
    </div>
  );
};

export default TarjetaSucursal;