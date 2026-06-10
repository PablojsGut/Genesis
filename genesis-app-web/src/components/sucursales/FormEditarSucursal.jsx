import { useState } from "react";
import Alerts from "../Alerts.jsx";
import PaletaColores from "./PaletaColores.jsx";
import { putSucursal } from "../../utils/apis/api-app/put.js";

const buildLabel = (p) => {
  const linea1 = [p?.street, p?.housenumber].filter(Boolean).join(" ");
  const linea2 = [p?.city, p?.state].filter(Boolean).join(", ");
  return [linea1, linea2].filter(Boolean).join(", ") || p?.name || "Dirección";
};

const FormEditarSucursal = ({ sucursal, colores, onGuardado, onCancelar }) => {
  const [alerta, setAlerta]   = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [nombre, setNombre]             = useState(sucursal.nombre);
  const [idColor, setIdColor]           = useState(
    sucursal.Color ? colores.find((c) => c.codigo_css === sucursal.Color.codigo_css)?.id_color ?? null : null
  );
  const [direccion, setDireccion]       = useState(sucursal.Direccion?.direccion ?? "");
  const [linkMaps, setLinkMaps]         = useState(sucursal.Direccion?.link_maps ?? "");

  const [busqueda, setBusqueda]         = useState("");
  const [resultados, setResultados]     = useState([]);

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
    setDireccion(r.label);
    setLinkMaps(`https://maps.google.com/?q=${r.lat},${r.lng}`);
    setBusqueda("");
    setResultados([]);
  };

  const handleLimpiar = () => {
    setDireccion("");
    setLinkMaps("");
    setBusqueda("");
    setResultados([]);
  };

  const handleGuardar = async () => {
    if (!nombre.trim()) {
      setAlerta({ tipo: "danger", mensaje: "El nombre es obligatorio" });
      return;
    }
    if (!idColor) {
      setAlerta({ tipo: "danger", mensaje: "Debe seleccionar un color" });
      return;
    }

    setGuardando(true);
    setAlerta(null);
    try {
      await putSucursal(sucursal.id_sucursal, {
        nombre,
        id_color: idColor,
        direccion:   direccion || null,
        link_maps:   linkMaps || null,
      });
      onGuardado({
        ...sucursal,
        nombre,
        Color: colores.find((c) => c.id_color === idColor) ?? sucursal.Color,
        Direccion: {
          id_direccion: sucursal.Direccion?.id_direccion ?? null,
          direccion:    direccion || null,
          link_maps:    linkMaps || null,
        },
      });
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="card-body">
      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      {/* Nombre */}
      <div className="mb-3">
        <strong>Nombre: <span className="text-danger">*</span></strong>
        <input
          className="form-control form-control-sm mt-1"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>

      {/* Paleta de colores */}
      <div className="mb-3">
        <PaletaColores
          colores={colores}
          colorSeleccionado={idColor}
          onChange={setIdColor}
        />
      </div>

      {/* Dirección con buscador */}
      <div className="mb-3">
        <strong>Dirección:</strong>
        <div className="position-relative mt-1">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Buscar dirección..."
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

        {direccion && (
          <div className="mt-2">
            <div className="d-flex align-items-start justify-content-between">
              <div>
                <small className="text-muted">Dirección seleccionada:</small>
                <p className="mb-1">{direccion}</p>
                {linkMaps && (
                  <a href={linkMaps} target="_blank" rel="noreferrer" className="small">
                    <i className="bi bi-box-arrow-up-right me-1"></i>Ver en Google Maps
                  </a>
                )}
              </div>
              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={handleLimpiar}
              >
                <i className="bi bi-trash"></i>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Botones */}
      <div className="d-flex justify-content-end gap-2">
        <button className="btn btn-outline-secondary btn-sm" onClick={onCancelar}>
          <i className="bi bi-x-circle me-1"></i> Cancelar
        </button>
        <button
          className="btn btn-outline-success btn-sm"
          onClick={handleGuardar}
          disabled={guardando}
        >
          <i className="bi bi-save me-1"></i> {guardando ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </div>
  );
};

export default FormEditarSucursal;
