import { useState, useEffect } from "react";
import Alerts from "../Alerts.jsx";
import PaletaColores from "./PaletaColores.jsx";
import { putSucursal } from "../../utils/apis/api-app/put.js";
import {
  getListaRegiones,
  getComunasPorRegion,
  getNombreComuna,
  getRegionPorCodigoComuna,
} from "../../utils/apis/regiones_comuna";

const FormEditarSucursal = ({ sucursal, colores, onGuardado, onCancelar }) => {
  const [alerta, setAlerta]   = useState(null);
  const [guardando, setGuardando] = useState(false);

  const [formData, setFormData] = useState({
    nombre:    sucursal.nombre,
    id_color:  sucursal.Color ? colores.find((c) => c.codigo_css === sucursal.Color.codigo_css)?.id_color ?? null : null,
    calle:     sucursal.Direccion?.calle    ?? "",
    num:       sucursal.Direccion?.num      ?? "",
    dpto:      sucursal.Direccion?.dpto     ?? "",
    id_comuna: sucursal.Direccion?.id_comuna ?? "",
  });

  const [regiones, setRegiones]             = useState([]);
  const [comunas, setComunas]               = useState([]);
  const [regionSeleccionada, setRegion]     = useState("");

  // Cargar regiones y preseleccionar la de la sucursal
  useEffect(() => {
    const init = async () => {
      const regs = await getListaRegiones();
      setRegiones(regs || []);

      if (sucursal.Direccion?.id_comuna) {
        const region = await getRegionPorCodigoComuna(sucursal.Direccion.id_comuna);
        setRegion(region || "");
        const coms = await getComunasPorRegion(region);
        setComunas(coms || []);
      }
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
      await putSucursal(sucursal.id_sucursal, {
        nombre:   formData.nombre,
        id_color: formData.id_color,
        direccion: {
          calle:     formData.calle,
          num:       formData.num,
          dpto:      formData.dpto || null,
          id_comuna: formData.id_comuna,
        },
      });
      onGuardado({
        ...sucursal,
        nombre: formData.nombre,
        Color: colores.find((c) => c.id_color === formData.id_color) ?? sucursal.Color,
        Direccion: {
          calle:     formData.calle,
          num:       formData.num,
          dpto:      formData.dpto || null,
          id_comuna: formData.id_comuna,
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
          value={formData.nombre}
          onChange={(e) => setFormData((p) => ({ ...p, nombre: e.target.value }))}
        />
      </div>

      {/* Paleta de colores */}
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