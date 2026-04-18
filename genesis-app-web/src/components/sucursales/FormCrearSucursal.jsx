import { useState, useEffect } from "react";
import Alerts from "../Alerts.jsx";
import PaletaColores from "./PaletaColores.jsx";
import { postSucursal } from "../../utils/apis/api-app/post.js";
import {
  getListaRegiones,
  getComunasPorRegion,
} from "../../utils/apis/regiones_comuna";

const FormCrearSucursal = ({ colores, onCreado, onCancelar }) => {
  const [alerta, setAlerta]       = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formData, setFormData] = useState({
    nombre:    "",
    id_color:  null,
    calle:     "",
    num:       "",
    dpto:      "",
    id_comuna: "",
  });

  const [regiones, setRegiones]         = useState([]);
  const [comunas, setComunas]           = useState([]);
  const [regionSeleccionada, setRegion] = useState("");

  useEffect(() => {
    const init = async () => {
      const regs = await getListaRegiones();
      setRegiones(regs || []);
    };
    init();
  }, []);

  const handleRegionChange = async (e) => {
    const region = e.target.value;
    setRegion(region);
    setFormData((prev) => ({ ...prev, id_comuna: "" }));
    const coms = await getComunasPorRegion(region);
    setComunas(coms || []);
  };

  const handleGuardar = async () => {
    if (!formData.nombre.trim()) {
      setAlerta({ tipo: "danger", mensaje: "El nombre es obligatorio" });
      return;
    }
    if (!formData.id_color) {
      setAlerta({ tipo: "danger", mensaje: "Debe seleccionar un color" });
      return;
    }
    if (!formData.calle || !formData.num || !formData.id_comuna) {
      setAlerta({ tipo: "danger", mensaje: "Calle, número y comuna son obligatorios" });
      return;
    }

    setGuardando(true);
    setAlerta(null);

    try {
      const nueva = await postSucursal({
        nombre:   formData.nombre,
        id_color: formData.id_color,
        direccion: {
          calle:     formData.calle,
          num:       formData.num,
          dpto:      formData.dpto || null,
          id_comuna: formData.id_comuna,
        },
      });

      // Enriquecer con Color completo para que TarjetaSucursal lo muestre sin recargar
      const colorCompleto = colores.find((c) => c.id_color === formData.id_color);
      onCreado({
        ...nueva,
        Color: colorCompleto ?? nueva.Color,
      });
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: err.message });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="card shadow-sm mb-4 border-primary">
      <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-plus-circle me-2"></i> Nueva Sucursal
        </span>
        <button
          className="btn btn-sm btn-outline-light"
          onClick={onCancelar}
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      <div className="card-body">
        {alerta && (
          <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
        )}

        {/* Nombre */}
        <div className="mb-3">
          <strong>Nombre: <span className="text-danger">*</span></strong>
          <input
            className="form-control form-control-sm mt-1"
            placeholder="Ej: San Bernardo"
            value={formData.nombre}
            onChange={(e) => setFormData((p) => ({ ...p, nombre: e.target.value }))}
          />
        </div>

        {/* Paleta */}
        <div className="mb-3">
          <PaletaColores
            colores={colores}
            colorSeleccionado={formData.id_color}
            onChange={(id) => setFormData((p) => ({ ...p, id_color: id }))}
          />
        </div>

        {/* Dirección */}
        <div className="mb-2">
          <strong>Dirección:</strong>
        </div>

        <div className="row mb-2">
          <div className="col-md-6">
            <small>Calle <span className="text-danger">*</span></small>
            <input
              className="form-control form-control-sm"
              value={formData.calle}
              onChange={(e) => setFormData((p) => ({ ...p, calle: e.target.value }))}
            />
          </div>
          <div className="col-md-3">
            <small>Número <span className="text-danger">*</span></small>
            <input
              className="form-control form-control-sm"
              value={formData.num}
              onChange={(e) => setFormData((p) => ({ ...p, num: e.target.value }))}
            />
          </div>
          <div className="col-md-3">
            <small>Dpto.</small>
            <input
              className="form-control form-control-sm"
              value={formData.dpto}
              onChange={(e) => setFormData((p) => ({ ...p, dpto: e.target.value }))}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <small>Región <span className="text-danger">*</span></small>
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
            <small>Comuna <span className="text-danger">*</span></small>
            <select
              className="form-select form-select-sm"
              value={formData.id_comuna}
              onChange={(e) => setFormData((p) => ({ ...p, id_comuna: e.target.value }))}
              disabled={!regionSeleccionada}
            >
              <option value="">Seleccione comuna</option>
              {comunas.map((c) => (
                <option key={c.code} value={c.code}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={onCancelar}>
            <i className="bi bi-x-circle me-1"></i> Cancelar
          </button>
          <button
            className="btn btn-primary btn-sm"
            onClick={handleGuardar}
            disabled={guardando}
          >
            <i className="bi bi-plus-circle me-1"></i>
            {guardando ? "Creando..." : "Crear Sucursal"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormCrearSucursal;