import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Alerts from "../Alerts.jsx";
import FormEditarSucursal from "./FormEditarSucursal.jsx";
import { deleteSucursal } from "../../utils/apis/api-app/delete.js";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const AjustarMapa = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) map.setView([coords.lat, coords.lng], 16);
  }, [coords]);
  return null;
};

const parseCoordsFromLink = (link) => {
  if (!link) return null;
  try {
    const url = new URL(link);
    const q   = url.searchParams.get("q");
    if (!q) return null;
    const [lat, lng] = q.split(",").map(Number);
    if (isNaN(lat) || isNaN(lng)) return null;
    return { lat, lng };
  } catch {
    return null;
  }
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

const TarjetaSucursal = ({ sucursal: sucursalInicial, colores, onEliminado }) => {
  const [sucursal, setSucursal]             = useState(sucursalInicial);
  const [editando, setEditando]             = useState(false);
  const [eliminando, setEliminando]         = useState(false);
  const [borrando, setBorrando]             = useState(false);
  const [alerta, setAlerta]                 = useState(null);
  const [coords, setCoords]                 = useState(null);

  const dir = sucursal.Direccion;

  useEffect(() => {
    let cancelado = false;

    const init = async () => {
      if (dir?.link_maps) {
        const coordsFromLink = parseCoordsFromLink(dir.link_maps);
        if (!cancelado && coordsFromLink) {
          setCoords(coordsFromLink);
          return;
        }
      }

      if (dir?.direccion) {
        const c = await geocodificar(dir.direccion + ", Chile");
        if (!cancelado && c) setCoords(c);
      }
    };

    setCoords(null);
    init();
    return () => (cancelado = true);
  }, [dir?.direccion, dir?.link_maps]);

  const handleGuardado = (sucursalActualizada) => {
    setSucursal(sucursalActualizada);
    setEditando(false);
  };

  const handleConfirmarEliminar = async () => {
    setBorrando(true);
    setAlerta(null);
    try {
      await deleteSucursal(sucursal.id_sucursal);
      onEliminado?.(sucursal.id_sucursal);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setBorrando(false);
    }
  };

  const handleCancelarEliminar = () => {
    setEliminando(false);
    setAlerta(null);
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

        <div className="ms-auto d-flex gap-1">
          {!editando && !eliminando && (
            <>
              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() => setEditando(true)}
              >
                <i className="bi bi-pencil me-1"></i> Editar
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => setEliminando(true)}
              >
                <i className="bi bi-trash me-1"></i> Eliminar
              </button>
            </>
          )}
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
      ) : eliminando ? (
        <div className="card-body">
          {alerta && (
            <Alerts
              tipo={alerta.tipo}
              mensaje={alerta.mensaje}
              onClose={() => setAlerta(null)}
            />
          )}

          {!alerta && (
            <div className="alert alert-warning d-flex align-items-start gap-2 mb-3">
              <i className="bi bi-exclamation-triangle-fill fs-5 mt-1"></i>
              <div>
                <strong>¿Eliminar la sucursal "{sucursal.nombre}"?</strong>
                <div className="small mt-1">
                  Esta acción no se puede deshacer. Se eliminarán también los registros antiguos asociados (horarios anteriores, reglas de turno y nombres de huellero).
                </div>
              </div>
            </div>
          )}

          <div className="d-flex justify-content-end gap-2">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={handleCancelarEliminar}
              disabled={borrando}
            >
              <i className="bi bi-x-circle me-1"></i> {alerta ? "Cerrar" : "Cancelar"}
            </button>
            {!alerta && (
              <button
                className="btn btn-danger btn-sm"
                onClick={handleConfirmarEliminar}
                disabled={borrando}
              >
                <i className="bi bi-trash me-1"></i>
                {borrando ? "Eliminando..." : "Confirmar eliminación"}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="card-body">
          <p className="mb-1">
            <i className="bi bi-geo-alt me-2 text-secondary"></i>
            {dir?.direccion || "Sin dirección registrada."}
          </p>

          {dir?.link_maps && (
            <p className="mb-3">
              <a
                href={dir.link_maps}
                target="_blank"
                rel="noreferrer"
                className="small"
              >
                <i className="bi bi-box-arrow-up-right me-1"></i>
                Ver en Google Maps
              </a>
            </p>
          )}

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
          ) : dir?.direccion ? (
            <div className="text-center text-muted py-3">
              <div className="spinner-border spinner-border-sm me-2" />
              Cargando mapa...
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default TarjetaSucursal;
