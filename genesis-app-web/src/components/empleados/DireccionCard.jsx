// src/components/empleados/DireccionCard.jsx
import React, { useEffect, useState } from "react";
import Alerts from "../Alerts.jsx";
import { validarDireccion } from "../../utils/validators/direccion.js";
import {
  getNombreComuna,
  getRegionPorCodigoComuna,
  getListaRegiones,
  getComunasPorRegion,
} from "../../utils/apis/regiones_comuna";

const DireccionCard = ({ empleado }) => {
  const direccion = empleado?.Direccion || {};
  const [editando, setEditando] = useState(false);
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

  /* ===============================
     INICIALIZAR TODO DESDE EMPLEADO
     =============================== */
  useEffect(() => {
    const init = async () => {
      if (!direccion.id_comuna) return;

      setFormData({
        calle: direccion.calle || "",
        num: direccion.num || "",
        dpto: direccion.dpto || "",
        id_comuna: direccion.id_comuna,
      });

      // 👇 AMBAS FUNCIONES DEVUELVEN STRING
      const comuna = await getNombreComuna(direccion.id_comuna);
      const region = await getRegionPorCodigoComuna(direccion.id_comuna);

      setNombreComuna(comuna || "");
      setNombreRegion(region || "");
      setRegionSeleccionada(region || "");

      const regs = await getListaRegiones();
      setRegiones(regs || []);

      const coms = await getComunasPorRegion(region);
      setComunas(coms || []);
    };

    init();
  }, [empleado]);

  const resetFormDesdeEmpleado = async () => {
    if (!direccion.id_comuna) {
      setFormData({
        calle: "",
        num: "",
        dpto: "",
        id_comuna: "",
      });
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
    setFormData((p) => ({ ...p, [name]: value }));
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

    // reset comuna
    setFormData((p) => ({ ...p, id_comuna: "" }));
    setNombreComuna("");

    const coms = await getComunasPorRegion(regionNombre);
    setComunas(coms || []);
  };

  const handleComunaChange = async (e) => {
    const id = e.target.value;

    setFormData((p) => ({ ...p, id_comuna: id }));

    const comuna = await getNombreComuna(id);
    setNombreComuna(comuna || "");

  };

  /* ===============================
     DIRECCIÓN FINAL
     =============================== */
  const direccionCompleta = () => {
    if (!formData.calle) return "—";

    let texto = `${formData.calle} ${formData.num || ""}`;

    if (formData.dpto) texto += `, ${formData.dpto}`;
    if (nombreComuna) texto += `, ${nombreComuna}`;
    texto += '.';
    return texto;
  };

  const handleGuardar = async () => {
    const errores = validarDireccion(formData);

    if (Object.keys(errores).length > 0) {
      setAlerta({
        tipo: "danger",
        mensaje: Object.values(errores).join("\n"),
      });
      return;
    }

    // 🚫 no backend aún
    setAlerta({
      tipo: "success",
      mensaje: "Dirección validada correctamente",
    });

    setEditando(false);
  };


  /* ===============================
     RENDER (INTERFAZ INTACTA)
     =============================== */
  return (
    <div className="card mb-4 shadow-sm">
      {alerta && (
        <Alerts
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}
      <div className="card-header d-flex justify-content-between align-items-center">
        <strong>
          <i className="bi bi-geo-alt me-2"></i> Datos de Dirección
        </strong>

        {!editando ? (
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
        )}
      </div>

      <div className="card-body text-start">
        {!editando ? (
          <p className="mb-0">
            <strong>Dirección:</strong> {direccionCompleta()}
          </p>
        ) : (
          <>
            {/* FILA 1 */}
            <div className="row mb-2">
              <div className="col-md-6">
                <input
                  className="form-control form-control-sm"
                  name="calle"
                  value={formData.calle}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3">
                <input
                  className="form-control form-control-sm"
                  name="num"
                  value={formData.num}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-3">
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
