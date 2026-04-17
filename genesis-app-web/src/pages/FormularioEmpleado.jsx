// src/pages/FormularioEmpleado.jsx
import React, { useEffect, useState } from "react";
import { getCombosEmpleados } from "../utils/apis/api-app/get";
import DatosEmpleado from "../components/empleados/DatosEmpleado";
import { validarDatosEmpleado } from "../utils/validators/empleado";
import { validarDireccion } from "../utils/validators/direccion";
import Alerts from "../components/Alerts";
import { unformatTelefonoChile } from "../utils/normalizers/fono";
import { date_fromDisplayToInput } from "../utils/normalizers/fecha";
import { postEmpleadoCompleto } from "../utils/apis/api-app/post";

function FormularioEmpleado() {
  const [sucursales, setSucursales] = useState([]);
  const [funciones, setFunciones] = useState([]);
  const [jornadas, setJornadas] = useState([]);
  const [sucursal, setSucursal] = useState(null);
  const [alerta, setAlerta] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  const [empleado, setEmpleado] = useState({
    nombre: "",
    ap_paterno: "",
    ap_materno: "",
    apodo: "",
    fono: "",
    id_sucursal: "",
    cotizacion: false,
    funciones_ids: [],
    id_jornada: null,
    nacimiento: "",
    rut: "",
    mail: "",
    Direccion: { calle: "", num: "", dpto: "", id_comuna: "" },
  });

  // 🔹 Cargar combos una sola vez
  useEffect(() => {
    const cargar = async () => {
      const combos = await getCombosEmpleados();

      setSucursales(combos.sucursales ?? []);

      setFunciones(
        (combos.funciones ?? []).map((f) => ({
          ...f,
          Color: { codigo_css: f.codigo_css },
        }))
      );

      setJornadas(combos.jornadas ?? []);
    };
    cargar();
  }, []);

  const handleChange = (campo, valor) => {
    if (alerta) setAlerta(null);
    if (campo === "direccion") {
      setEmpleado((prev) => ({ ...prev, Direccion: valor }));
    } else {
      setEmpleado((prev) => ({ ...prev, [campo]: valor }));
    }
  };

  const handleSucursalChange = (id) => {
    const suc = sucursales.find((s) => s.id_sucursal === id);
    setSucursal(suc);
    setEmpleado((prev) => ({ ...prev, id_sucursal: id }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlerta(null);

    // ── Preparar y normalizar ─────────────────────────────────────────
    let dataParaValidar = {
      nombre:      empleado.nombre,
      ap_paterno:  empleado.ap_paterno,
      ap_materno:  empleado.ap_materno,
      nacimiento:  empleado.nacimiento,
      fono:        empleado.fono,
      mail:        empleado.mail,
      rut:         empleado.rut,
      id_sucursal: empleado.id_sucursal,
    };

    if (dataParaValidar.fono?.trim()) {
      dataParaValidar.fono = unformatTelefonoChile(dataParaValidar.fono);
    }
    if (dataParaValidar.nacimiento?.trim()) {
      dataParaValidar.nacimiento = date_fromDisplayToInput(dataParaValidar.nacimiento);
    }

    // ── Validaciones ──────────────────────────────────────────────────
    const erroresDatos     = validarDatosEmpleado(dataParaValidar);
    const erroresDireccion = validarDireccion(empleado.Direccion);

    const erroresExtra = {};
    if (!empleado.id_sucursal) {
      erroresExtra.id_sucursal = "Debe seleccionar una sucursal.";
    }
    if (!empleado.funciones_ids || empleado.funciones_ids.length === 0) {
      erroresExtra.funciones = "Debe asignar al menos una función.";
    }
    if (!empleado.id_jornada) {
      erroresExtra.id_jornada = "Debe seleccionar una jornada.";
    }

    const todosLosErrores = { ...erroresDatos, ...erroresDireccion, ...erroresExtra };

    if (Object.keys(todosLosErrores).length > 0) {
      setAlerta({ tipo: "danger", mensaje: Object.values(todosLosErrores).join("\n") });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // ── Convertir vacíos a null ───────────────────────────────────────
    let dataParaEnviar = { ...dataParaValidar };
    Object.keys(dataParaEnviar).forEach((key) => {
      if (typeof dataParaEnviar[key] === "string" && dataParaEnviar[key].trim() === "") {
        dataParaEnviar[key] = null;
      }
    });

    let direccionParaEnviar = { ...empleado.Direccion };
    Object.keys(direccionParaEnviar).forEach((key) => {
      if (typeof direccionParaEnviar[key] === "string" && direccionParaEnviar[key].trim() === "") {
        direccionParaEnviar[key] = null;
      }
    });

    // ── Enviar ────────────────────────────────────────────────────────
    try {
      await postEmpleadoCompleto({
        rut:         dataParaEnviar.rut,
        nombre:      dataParaEnviar.nombre,
        ap_paterno:  dataParaEnviar.ap_paterno,
        ap_materno:  dataParaEnviar.ap_materno,
        apodo:       empleado.apodo || null,
        nacimiento:  dataParaEnviar.nacimiento,
        fono:        dataParaEnviar.fono,
        mail:        dataParaEnviar.mail,
        id_sucursal: dataParaEnviar.id_sucursal,
        cotizacion:  empleado.cotizacion,
        direccion:   direccionParaEnviar,
        funciones:   empleado.funciones_ids,
        id_jornada:  empleado.id_jornada,   // 👈
      });

      setMostrarModal(true);

      setEmpleado({
        nombre: "", ap_paterno: "", ap_materno: "", apodo: "",
        fono: "", id_sucursal: "", cotizacion: false,
        funciones_ids: [], id_jornada: null,
        nacimiento: "", rut: "", mail: "",
        Direccion: { calle: "", num: "", dpto: "", id_comuna: "" },
      });
    } catch (error) {
      setAlerta({ tipo: "danger", mensaje: error.message });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="container mt-4">
      <h3>Formulario Empleado</h3>

      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      <form onSubmit={handleSubmit}>
        <DatosEmpleado
          empleado={empleado}
          sucursal={sucursal}
          sucursales={sucursales}
          funciones={funciones}
          jornadas={jornadas}
          mostrarExtras={false}
          onChange={handleChange}
          onSucursalChange={handleSucursalChange}
        />

        <button type="submit" className="btn btn-primary mt-3">
          Guardar empleado
        </button>
      </form>

      {mostrarModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">Empleado creado</h5>
              </div>
              <div className="modal-body">
                <p>El empleado fue creado correctamente.</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => window.location.reload()}>
                  Recargar página
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FormularioEmpleado;