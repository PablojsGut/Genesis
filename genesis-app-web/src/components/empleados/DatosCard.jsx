// src/components/empleados/DatosCard.jsx
import React, { useState, useEffect } from "react";
import Alerts from "../Alerts.jsx"; // Ajusta la ruta según tu proyecto
import { date_fromDisplayToInput, date_fromInputToDisplay } from "../../utils/normalizers/fecha.js";
import { unformatTelefonoChile } from "../../utils/normalizers/fono.js";
import { unformatRut } from "../../utils/normalizers/rut.js";
import { validarDatosEmpleado } from "../../utils/validators/empleado.js";
import { putDatosCard } from "../../utils/apis/api-app/put.js";

const DatosCard = ({ empleado, modoFormulario = false, onChange }) => {
  const [editando, setEditando] = useState(modoFormulario);
  const [alerta, setAlerta] = useState(null);

  const [formData, setFormData] = useState({
    nombre: empleado.nombre || "",
    ap_paterno: empleado.ap_paterno || "",
    ap_materno: empleado.ap_materno || "",
    apodo: empleado.apodo || "",
    nacimiento: empleado.nacimiento || "", 
    fono: empleado.fono || "",
    mail: empleado.mail || "",
    rut: empleado.rut || "",
  });

  useEffect(() => {
    setFormData({
      nombre: empleado.nombre || "",
      ap_paterno: empleado.ap_paterno || "",
      ap_materno: empleado.ap_materno || "",
      apodo: empleado.apodo || "",
      nacimiento: empleado.nacimiento || "",
      fono: empleado.fono || "",
      mail: empleado.mail || "",
      rut: empleado.rut || "",
    });
  }, [empleado]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    let val = value;

    if (name === "nacimiento") {
      val = date_fromInputToDisplay(value);
    }

    setFormData((prev) => ({ ...prev, [name]: val }));

    // 🔥 AVISA AL PADRE
    if (modoFormulario && onChange) {
      onChange(name, val);
    }
  };

  const handleCancelar = () => {
    setFormData({
      nombre: empleado.nombre || "",
      ap_paterno: empleado.ap_paterno || "",
      ap_materno: empleado.ap_materno || "",
      apodo: empleado.apodo || "",
      nacimiento: empleado.nacimiento || "",
      fono: empleado.fono || "",
      mail: empleado.mail || "",
      rut: empleado.rut || "",
    });
    setEditando(false);
    setAlerta(null);
  };

  const handleGuardar = async () => {
    if (modoFormulario) return;
  
    // 🟢 Variable para validación
    let dataParaValidar = { ...formData };

    // 🟢 PRIMERO: Normalizar (mantiene strings vacíos)
    if (dataParaValidar.fono) {
      dataParaValidar.fono = unformatTelefonoChile(dataParaValidar.fono);
    }
    if (dataParaValidar.nacimiento) {
      dataParaValidar.nacimiento = date_fromDisplayToInput(dataParaValidar.nacimiento);
    }

    // 🟢 SEGUNDO: Validar (strings vacíos aún presentes)
    const errores = validarDatosEmpleado(dataParaValidar);
    if (Object.keys(errores).length > 0) {
      setAlerta({ tipo: "danger", mensaje: Object.values(errores).join("\n") });
      return;
    }

    try {
      // 🟢 TERCERO: Convertir a null para API
      let dataParaEnviar = { ...dataParaValidar };
      Object.keys(dataParaEnviar).forEach((key) => {
        if (dataParaEnviar[key] === "") {
          dataParaEnviar[key] = null;
        }
      });
      await putDatosCard(empleado.id_empleado, dataParaEnviar);

      setAlerta({
        tipo: "success",
        mensaje: "Datos guardados correctamente",
      });

      setEditando(false);
    } catch (err) {
      setAlerta({
        tipo: "danger",
        mensaje: "Error al guardar los datos: " + err.message,
      });
    }
  };

  return (
    <div className="card shadow-sm mb-4">
      {alerta && (
        <Alerts
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}
      <div className="card-header d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-person-vcard me-2"></i> Datos del Empleado
        </span>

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

      <div className="card-body">
        <div className="row">
          <div className="col-md-6 mb-2">
            <strong>Nombre:</strong>
            {editando ? (
              <>
                <span className="text-danger">*</span>
                <input className="form-control form-control-sm mt-1" name="nombre" value={formData.nombre} onChange={handleChange} />
              </>
            ) : (
              <span> {formData.nombre || "—"} </span>
            )}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Apellido Paterno:</strong>
            {editando ? (
              <>
                <span className="text-danger">*</span>
                <input className="form-control form-control-sm mt-1" name="ap_paterno" value={formData.ap_paterno} onChange={handleChange} />
              </>
            ) : (
              <span> {formData.ap_paterno || "—"} </span>
            )}
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-2">
            <strong>Apellido Materno:</strong>
            {editando ? (
              <input className="form-control form-control-sm mt-1" name="ap_materno" value={formData.ap_materno} onChange={handleChange} />
            ) : (
              <span> {formData.ap_materno || "—"} </span>
            )}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Apodo:</strong>
            {editando ? (
              <input className="form-control form-control-sm mt-1" name="apodo" value={formData.apodo} onChange={handleChange} />
            ) : (
              <span> {formData.apodo || "—"} </span>
            )}
          </div>

          <div className="col-md-6 mb-2">
            <strong>Nacimiento:</strong>
            {editando ? (
              <input type="date" className="form-control form-control-sm mt-1" name="nacimiento" value={date_fromDisplayToInput(formData.nacimiento)} onChange={handleChange} />
            ) : (
              <span> {formData.nacimiento || "—"} </span>
            )}
          </div>
        </div>

        {/* Teléfono y Mail */}
        <div className="row mt-2">
          {/* Teléfono */}
          <div className="col-md-6 mb-2">
            <strong>Teléfono:</strong>
            {editando ? (
              <input
                className="form-control form-control-sm mt-1"
                name="fono"
                value={unformatTelefonoChile(formData.fono)}
                onChange={handleChange}
              />
            ) : (
              <span>
                {formData.fono ? (
                  <a
                    href={`tel:${formData.fono}`}
                    className="icon-link icon-link-hover text-decoration-none"
                  >
                    {formData.fono}
                    <i className="bi bi-telephone-fill ms-1 align-text-top mt-n1"></i>
                  </a>
                ) : (
                  "—"
                )}
              </span>
            )}
          </div>

          {/* Mail */}
          <div className="col-md-6 mb-2">
            <strong>Mail:</strong>
            {editando ? (
              <input
                className="form-control form-control-sm mt-1"
                name="mail"
                value={formData.mail}
                onChange={handleChange}
              />
            ) : (
              <span>
                {formData.mail ? (
                  <a
                    href={`mailto:${formData.mail}`}
                    className="icon-link icon-link-hover text-decoration-none"
                  >
                    {formData.mail}
                    <i className="bi bi-envelope-fill ms-1 align-text-top mt-n1"></i>
                  </a>
                ) : (
                  "—"
                )}
              </span>
            )}
          </div>
        </div>

        {/* RUT como último campo */}
        <div className="row mt-2">
          <div className="col-md-6 mb-2">
            <strong>RUT:</strong>
            {editando ? (
              <input className="form-control form-control-sm mt-1" name="rut" value={unformatRut(formData.rut)} onChange={handleChange} />
            ) : (
              <span>{formData.rut || "—"}</span>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DatosCard;
