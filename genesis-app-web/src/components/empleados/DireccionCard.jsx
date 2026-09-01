import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Alerts from "../Alerts.jsx";
import { putDireccionCard } from "../../utils/apis/api-app/put.js";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl:       "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl:     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const redIcon = new L.Icon({
    iconUrl:     "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
    shadowUrl:   "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize:    [25, 41],
    iconAnchor:  [12, 41],
    popupAnchor: [1, -34],
});

/* ===============================
   Ajustar zoom/bounds desde adentro del mapa
   =============================== */
const AjustarMapa = ({ coordsEmpleado, coordsSucursal }) => {
    const map = useMap();

    useEffect(() => {
        const puntos = [coordsEmpleado, coordsSucursal].filter(Boolean);
        if (!puntos.length) return;

        if (puntos.length === 1) {
            map.setView([puntos[0].lat, puntos[0].lng], 16);
        } else {
            const bounds = L.latLngBounds(puntos.map((p) => [p.lat, p.lng]));
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [coordsEmpleado, coordsSucursal]);

    return null;
};

/* ===============================
   Helpers
   =============================== */
const parseCoords = (link) => {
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

const buildLabel = (p) => {
    const linea1 = [p?.street, p?.housenumber].filter(Boolean).join(" ");
    const linea2 = [p?.city, p?.state].filter(Boolean).join(", ");
    return [linea1, linea2].filter(Boolean).join(", ") || p?.name || "Dirección";
};

/* ===============================
   COMPONENTE
   =============================== */
const DireccionCard = ({ empleado, sucursal, modoFormulario = false, onChange, onSaved }) => {
    const direccionProp = empleado?.Direccion?.direccion ?? "";
    const linkProp      = empleado?.Direccion?.link_maps ?? "";

    const [editando, setEditando] = useState(modoFormulario);
    const [alerta, setAlerta]     = useState(null);

    // 👇 NUEVO: "valor efectivo guardado" — se actualiza al guardar exitoso
    //            y al cambiar de empleado. Es lo que se muestra en modo vista.
    const [savedDireccion, setSavedDireccion] = useState(direccionProp);
    const [savedLink, setSavedLink]           = useState(linkProp);

    // Form en edición
    const [direccionForm, setDireccionForm] = useState(direccionProp);
    const [linkForm, setLinkForm]           = useState(linkProp);

    // Buscador
    const [busqueda, setBusqueda]     = useState("");
    const [resultados, setResultados] = useState([]);

    // Coords sucursal: extraídas directamente de link_maps (la API ya trae las coordenadas)
    const coordsSucursal = parseCoords(sucursal?.Direccion?.link_maps);

    // Coords empleado: derivadas del link
    const coordsEmpleado = parseCoords(editando ? linkForm : savedLink);

    // ── Resetear al cambiar de empleado ──────────────────────────────
    useEffect(() => {
        setSavedDireccion(direccionProp);
        setSavedLink(linkProp);
        setDireccionForm(direccionProp);
        setLinkForm(linkProp);
        if (!modoFormulario) setEditando(false);
        setBusqueda("");
        setResultados([]);
        setAlerta(null);
    }, [empleado?.id_empleado, modoFormulario]);

    // ── Buscador Photon + Nominatim fallback ─────────────────────────
    const buscarDirecciones = async (texto) => {
        setBusqueda(texto);

        if (texto.trim().length < 3) {
            setResultados([]);
            return;
        }

        try {
            // 1. Intentar Photon primero
            const res = await fetch(
                `https://photon.komoot.io/api/?q=${encodeURIComponent(texto + ", Chile")}&limit=5`
            );
            if (res.ok) {
                const data = await res.json();
                if (data.features?.length > 0) {
                    setResultados(
                        data.features.map((f) => ({
                            label: buildLabel(f.properties),
                            lat:   f.geometry.coordinates[1],
                            lng:   f.geometry.coordinates[0],
                        }))
                    );
                    return;
                }
            }

            // 2. Fallback: Nominatim
            const res2 = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(texto + ", Chile")}&limit=5&countrycodes=cl`,
                { headers: { "User-Agent": "GenesisApp/1.0" } }
            );
            if (!res2.ok) return;
            const data2 = await res2.json();
            setResultados(
                data2.map((item) => ({
                    label: item.display_name,
                    lat:   parseFloat(item.lat),
                    lng:   parseFloat(item.lon),
                }))
            );
        } catch (err) {
            console.error(err);
        }
    };

    const seleccionarDireccion = (r) => {
        const link = `https://maps.google.com/?q=${r.lat},${r.lng}`;
        setDireccionForm(r.label);
        setLinkForm(link);
        setBusqueda("");
        setResultados([]);

        if (modoFormulario && onChange) {
            onChange("direccion", r.label);
            onChange("link_maps", link);
        }
    };

    const handleLimpiar = () => {
        setDireccionForm("");
        setLinkForm("");
        setBusqueda("");
        setResultados([]);

        if (modoFormulario && onChange) {
            onChange("direccion", "");
            onChange("link_maps", "");
        }
    };

    const handleCancelar = () => {
        // 👇 NUEVO: restaurar al último valor guardado, no al prop (puede estar stale)
        setDireccionForm(savedDireccion);
        setLinkForm(savedLink);
        setBusqueda("");
        setResultados([]);
        setEditando(false);
        setAlerta(null);
    };

    const handleGuardar = async () => {
        if (modoFormulario) return;
        try {
            const nuevaDireccion = direccionForm || null;
            const nuevoLink      = linkForm      || null;

            const respuesta = await putDireccionCard(empleado.id_empleado, {
                direccion: nuevaDireccion,
                link_maps: nuevoLink,
            });

            setSavedDireccion(nuevaDireccion ?? "");
            setSavedLink(nuevoLink ?? "");

            setAlerta({ tipo: "success", mensaje: "Dirección guardada correctamente" });
            setEditando(false);

            onSaved?.({
                id_empleado:  empleado.id_empleado,
                id_direccion: respuesta?.id_direccion ?? null,
                direccion:    nuevaDireccion,
                link_maps:    nuevoLink,
            });
        } catch {
            setAlerta({ tipo: "danger", mensaje: "Error al guardar la dirección" });
        }
    };

    const centroInicial = coordsSucursal
        ? [coordsSucursal.lat, coordsSucursal.lng]
        : [-33.45, -70.67];

    const mostrarMapa = coordsEmpleado || coordsSucursal;

    return (
        <div className="card mb-4 shadow-sm">
            {!modoFormulario && alerta && (
                <Alerts {...alerta} onClose={() => setAlerta(null)} />
            )}

            <div className="card-header d-flex justify-content-between align-items-center">
                <strong>
                    <i className="bi bi-geo-alt me-2"></i> Datos de Dirección
                </strong>

                {!modoFormulario && (
                    !editando ? (
                        <button
                            className="btn btn-outline-warning btn-sm"
                            onClick={() => setEditando(true)}
                        >
                            <i className="bi bi-pencil me-1"></i> Editar
                        </button>
                    ) : (
                        <div>
                            <button className="btn btn-outline-secondary btn-sm me-2" onClick={handleCancelar}>
                                <i className="bi bi-x-circle me-1"></i> Cancelar
                            </button>
                            <button className="btn btn-outline-success btn-sm" onClick={handleGuardar}>
                                <i className="bi bi-save me-1"></i> Guardar
                            </button>
                        </div>
                    )
                )}
            </div>

            <div className="card-body text-start">
                {editando ? (
                    <>
                        <div className="mb-3 position-relative">
                            <label className="form-label small text-muted mb-1">
                                Buscar dirección
                            </label>
                            <input
                                type="text"
                                className="form-control form-control-sm"
                                placeholder="Calle, número, comuna..."
                                value={busqueda}
                                onChange={(e) => buscarDirecciones(e.target.value)}
                            />
                            {resultados.length > 0 && (
                                <div
                                    className="list-group position-absolute w-100 shadow-sm"
                                    style={{ zIndex: 9999, maxHeight: "220px", overflowY: "auto" }}
                                >
                                    {resultados.map((r, index) => (
                                        <button
                                            key={index}
                                            type="button"
                                            className="list-group-item list-group-item-action"
                                            onClick={() => seleccionarDireccion(r)}
                                        >
                                            {r.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="mb-2">
                            <strong>Dirección seleccionada:</strong>
                            <p className="mb-1">
                                {direccionForm || <span className="text-muted">— ninguna —</span>}
                            </p>
                        </div>

                        {linkForm && (
                            <div className="mb-2">
                                <strong>Link:</strong>{" "}
                                <a href={linkForm} target="_blank" rel="noreferrer" className="small">
                                    {linkForm}
                                </a>
                            </div>
                        )}

                        {direccionForm && (
                            <button
                                type="button"
                                className="btn btn-outline-danger btn-sm"
                                onClick={handleLimpiar}
                            >
                                <i className="bi bi-trash me-1"></i> Quitar dirección
                            </button>
                        )}
                    </>
                ) : (
                    <>
                        <p className="mb-1">
                            <strong>Dirección:</strong>{" "}
                            {savedDireccion || <span className="text-muted">No registrada</span>}
                        </p>
                        {savedLink && (
                            <p className="mb-0">
                                <a
                                    href={savedLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="small"
                                >
                                    <i className="bi bi-box-arrow-up-right me-1"></i>
                                    Ver en Google Maps
                                </a>
                            </p>
                        )}
                    </>
                )}

                {sucursal?.Direccion && (
                    <div className={`mt-2 pt-2 ${!editando ? "border-top" : ""}`}>
                        <small className="text-muted d-block mb-1">
                            <i className="bi bi-building me-1"></i>
                            <strong>Sucursal ({sucursal.nombre}):</strong>
                        </small>
                        <p className="mb-1 small">
                            {sucursal.Direccion.direccion || <span className="text-muted">Sin dirección registrada</span>}
                        </p>
                        {sucursal.Direccion.link_maps && (
                            <p className="mb-0">
                                <a
                                    href={sucursal.Direccion.link_maps}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="small"
                                >
                                    <i className="bi bi-box-arrow-up-right me-1"></i>
                                    Ver en Google Maps
                                </a>
                            </p>
                        )}
                    </div>
                )}

                {mostrarMapa && (
                    <div className="mt-3" style={{ height: "300px" }}>
                        <MapContainer
                            center={centroInicial}
                            zoom={15}
                            style={{ height: "100%", width: "100%" }}
                        >
                            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                            <AjustarMapa
                                coordsEmpleado={coordsEmpleado}
                                coordsSucursal={coordsSucursal}
                            />
                            {coordsEmpleado && (
                                <Marker position={[coordsEmpleado.lat, coordsEmpleado.lng]}>
                                    <Popup>📍 Dirección del Empleado</Popup>
                                </Marker>
                            )}
                            {coordsSucursal && (
                                <Marker position={[coordsSucursal.lat, coordsSucursal.lng]} icon={redIcon}>
                                    <Popup>🏢 Dirección de la Sucursal</Popup>
                                </Marker>
                            )}
                        </MapContainer>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DireccionCard;