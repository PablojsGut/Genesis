// src/components/empleados/DireccionCard.jsx
import { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import Alerts from "../Alerts.jsx";
import { validarDireccion } from "../../utils/validators/direccion.js";
import {
  getNombreComuna,
  getRegionPorCodigoComuna,
  getListaRegiones,
  getComunasPorRegion,
} from "../../utils/apis/regiones_comuna";
import { putDireccionCard } from "../../utils/apis/api-app/put.js";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});


/* ===============================
   CACHE SIMPLE DE GEOCODING
   =============================== */
const geocodeCache = new Map();

const geocodificar = async (texto) => {
  if (!texto) return null;

  if (geocodeCache.has(texto)) {
    return geocodeCache.get(texto);
  }

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(texto)}`,
      {
        headers: {
          "User-Agent": "GenesisApp/1.0 (contacto@genesis.cl)",
        },
      }
    );

    if (!res.ok) return null;

    const data = await res.json();
    if (!data.length) return null;

    const coords = {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
    };

    geocodeCache.set(texto, coords);
    return coords;
  } catch (err) {
    console.error("Error en geocodificar:", err);
    return null;
  }
};

const DireccionCard = ({ empleado, sucursal, modoFormulario = false, onChange }) => {
  const direccion = empleado?.Direccion || {};
  const [editando, setEditando] = useState(modoFormulario);

  const [coordsEmpleado, setCoordsEmpleado] = useState(null);
  const [coordsSucursal, setCoordsSucursal] = useState(null);

  const [formData, setFormData] = useState({
    calle: "",
    num: "",
    dpto: "",
    id_comuna: "",
  });

  const [regiones, setRegiones] = useState([]);
  const [comunas, setComunas] = useState([]);

  const [regionSeleccionada, setRegionSeleccionada] = useState("");
  const [nombreRegion, setNombreRegion] = useState("");
  const [nombreComuna, setNombreComuna] = useState("");

  const [alerta, setAlerta] = useState(null);

  const mapRef = useRef(null);

  /* ===============================
     INICIALIZAR DESDE EMPLEADO
     =============================== */
  useEffect(() => {
    const init = async () => {
      const regs = await getListaRegiones();
      setRegiones(regs || []);

      // 👉 Si existe dirección previa (modo edición)
      if (direccion?.id_comuna) {
        setFormData({
          calle: direccion.calle || "",
          num: direccion.num || "",
          dpto: direccion.dpto || "",
          id_comuna: direccion.id_comuna,
        });

        const comuna = await getNombreComuna(direccion.id_comuna);
        const region = await getRegionPorCodigoComuna(direccion.id_comuna);

        setNombreComuna(comuna || "");
        setNombreRegion(region || "");
        setRegionSeleccionada(region || "");

        const coms = await getComunasPorRegion(region);
        setComunas(coms || []);
      }
    };

    init();
  }, [empleado]);

  useEffect(() => {
    if (!modoFormulario) setEditando(false);
    setAlerta(null);
  }, [empleado?.id_empleado, modoFormulario]);

  const resetFormDesdeEmpleado = async () => {

    if (!direccion.id_comuna) {
      setFormData({ calle: "", num: "", dpto: "", id_comuna: "" });
      setRegionSeleccionada("");
      setNombreRegion("");
      setNombreComuna("");
      setComunas([]);
      return;
    }

    setFormData({
      calle: direccion.calle || "",
      num: direccion.num || "",
      dpto: direccion.dpto || "",
      id_comuna: direccion.id_comuna,
    });

    const comuna = await getNombreComuna(direccion.id_comuna);
    const region = await getRegionPorCodigoComuna(direccion.id_comuna);

    setNombreComuna(comuna || "");
    setNombreRegion(region || "");
    setRegionSeleccionada(region || "");

    const coms = await getComunasPorRegion(region);
    setComunas(coms || []);
  };

  /* ===============================
     HANDLERS
     =============================== */
  const handleChange = (e) => {
    const { name, value } = e.target;
    const nuevoFormData = { ...formData, [name]: value };
    setFormData(nuevoFormData);
    
    if (modoFormulario && onChange) {
      onChange("direccion", nuevoFormData);
    }
  };

  const handleCancelar = async () => {
    await resetFormDesdeEmpleado();
    setEditando(false);
    setAlerta(null);
  };

  const handleRegionChange = async (e) => {
    const regionNombre = e.target.value;
    setRegionSeleccionada(regionNombre);
    setNombreRegion(regionNombre);
    
    // ✅ Crear nuevo objeto ANTES de setear
    const nuevoFormData = { ...formData, id_comuna: "" };
    setFormData(nuevoFormData);
    setNombreComuna("");

    const coms = await getComunasPorRegion(regionNombre);
    setComunas(coms || []);
    
    // ✅ Sincronizar con el padre usando el nuevo objeto
    if (modoFormulario && onChange) {
      onChange("direccion", nuevoFormData);
    }
  };

  const handleComunaChange = async (e) => {
    const id = e.target.value;
    
    // ✅ Crear nuevo objeto ANTES de setear
    const nuevoFormData = { ...formData, id_comuna: id };
    setFormData(nuevoFormData);
    
    const comuna = await getNombreComuna(id);
    setNombreComuna(comuna || "");
    
    // ✅ Sincronizar con el padre usando el nuevo objeto
    if (modoFormulario && onChange) {
      onChange("direccion", nuevoFormData);
    }
  };

  /* ===============================
     DIRECCIÓN TEXTO
     =============================== */
  const direccionCompleta = () => {
    if (!formData.calle) return "—";
    let texto = `${formData.calle} ${formData.num || ""}`;
    if (formData.dpto) texto += `, ${formData.dpto}`;
    if (nombreComuna) texto += `, ${nombreComuna}`;
    return texto + ".";
  };

  const handleGuardar = async () => {
    if (modoFormulario) return;
    const errores = validarDireccion(formData);
    if (Object.keys(errores).length > 0) {
      setAlerta({
        tipo: "danger",
        mensaje: Object.values(errores).join("\n"),
      });
      return;
    }

    try {
      await putDireccionCard(empleado.id_empleado, {
        calle: formData.calle || null,
        num: formData.num || null,
        dpto: formData.dpto || null,
        id_comuna: formData.id_comuna || null,
      });

      setAlerta({
        tipo: "success",
        mensaje: "Dirección guardada correctamente",
      });

      setEditando(false);
    } catch (err) {
      setAlerta({
        tipo: "danger",
        mensaje: "Error al guardar la dirección",
      });
    }
  };

  /* ===============================
     GEOLOCALIZAR (OPTIMIZADO)
     =============================== */

  useEffect(() => {
    let cancelado = false;

    const buscar = async () => {
      // EMPLEADO
      if (
        !coordsEmpleado &&
        direccion.calle &&
        nombreComuna &&
        nombreRegion
      ) {
        const textoEmp = `${direccion.calle} ${direccion.num || ""}, ${nombreComuna}, ${nombreRegion}, Chile`;
        const c = await geocodificar(textoEmp);
        if (!cancelado && c) setCoordsEmpleado(c);
      }

      // SUCURSAL
      if (
        !coordsSucursal &&
        sucursal?.Direccion?.calle &&
        sucursal?.Direccion?.id_comuna
      ) {
        const comunaSuc = await getNombreComuna(
          sucursal.Direccion.id_comuna
        );
        const regionSuc = await getRegionPorCodigoComuna(
          sucursal.Direccion.id_comuna
        );

        const textoSuc = `${sucursal.Direccion.calle} ${sucursal.Direccion.num || ""}, ${comunaSuc}, ${regionSuc}, Chile`;
        const c = await geocodificar(textoSuc);
        if (!cancelado && c) setCoordsSucursal(c);
      }
    };

    buscar();
    return () => (cancelado = true);
  }, [
    direccion.id_direccion,
    sucursal?.Direccion?.id_direccion,
    nombreComuna,
    nombreRegion,
  ]);

  useEffect(() => {
    if (!mapRef.current) return;

    const puntos = [coordsEmpleado, coordsSucursal].filter(Boolean);
    if (!puntos.length) return;

    const bounds = L.latLngBounds(
      puntos.map((p) => [p.lat, p.lng])
    );

    mapRef.current.fitBounds(bounds, { padding: [40, 40] });
  }, [coordsEmpleado, coordsSucursal]);


  /* ===============================
     RENDER (UI INTACTA)
     =============================== */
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
              onClick={async () => {
                await resetFormDesdeEmpleado();
                setEditando(true);
              }}
            >
              <i className="bi bi-pencil me-1"></i> Editar
            </button>
          ) : (
            <div>
              <button
                className="btn btn-outline-secondary btn-sm me-2"
                onClick={handleCancelar}
              >
                <i className="bi bi-x-circle me-1"></i> Cancelar
              </button>
              <button
                className="btn btn-outline-success btn-sm"
                onClick={handleGuardar}
              >
                <i className="bi bi-save me-1"></i> Guardar
              </button>
            </div>
          )
        )}
      </div>

      <div className="card-body text-start">
        {!editando ? (
          <>
            <p className="mb-0"><strong>Dirección:</strong> {direccionCompleta()}</p>

            {(coordsEmpleado || coordsSucursal) && (
              <div className="mt-3" style={{ height: "300px" }}>
                <MapContainer
                  center={[
                    (coordsEmpleado || coordsSucursal).lat,
                    (coordsEmpleado || coordsSucursal).lng,
                  ]}
                  zoom={16}
                  style={{ height: "100%", width: "100%" }}
                  whenCreated={(map) => (mapRef.current = map)}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                  {coordsEmpleado && (
                    <Marker position={[coordsEmpleado.lat, coordsEmpleado.lng]}>
                      <Popup>📍 Dirección del Empleado</Popup>
                    </Marker>
                  )}

                  {coordsSucursal && (
                    <Marker
                      position={[coordsSucursal.lat, coordsSucursal.lng]}
                      icon={redIcon}
                    >
                      <Popup>🏢 Dirección de la Sucursal</Popup>
                    </Marker>
                  )}
                </MapContainer>
              </div>
            )}
          </>
        ) : (
          <>
            {/* FILA 1 */}
            <div className="row mb-2">
              <div className="col-md-6">
                <strong>Calle:</strong>
                <input
                  className="form-control form-control-sm"
                  name="calle"
                  value={formData.calle}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3">
                <strong>Número:</strong>
                <input
                  className="form-control form-control-sm"
                  name="num"
                  value={formData.num}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3">
                <strong>Dpto.:</strong>
                <input
                  className="form-control form-control-sm"
                  name="dpto"
                  value={formData.dpto}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* FILA 2 */}
            <div className="row">
              <div className="col-md-6">
                <strong>Región:</strong>
                <select
                  className="form-select form-select-sm"
                  value={regionSeleccionada}
                  onChange={handleRegionChange}
                >
                  <option value="">Seleccione región</option>
                  {regiones.map((r) => (
                    <option key={r.region_number} value={r.region}>
                      {r.region_number} - {r.region}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <strong>Comuna:</strong>
                <select
                  className="form-select form-select-sm"
                  value={formData.id_comuna}
                  onChange={handleComunaChange}
                  disabled={!regionSeleccionada}
                >
                  <option value="">Seleccione comuna</option>
                  {comunas.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DireccionCard;

