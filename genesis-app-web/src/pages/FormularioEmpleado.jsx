// src/pages/FormularioEmpleado.jsx
import React, { useEffect, useState } from "react";
import { getListaSucursales } from "../utils/apis/api-app/get";
import DatosEmpleado from "../components/empleados/DatosEmpleado";
import { validarDatosEmpleado } from "../utils/validators/empleado";
import { validarDireccion } from "../utils/validators/direccion";
import Alerts from "../components/Alerts";
import { unformatTelefonoChile } from "../utils/normalizers/fono";
import { date_fromDisplayToInput } from "../utils/normalizers/fecha";
import { postEmpleadoCompleto } from "../utils/apis/api-app/post";

function FormularioEmpleado() {
  const [sucursales, setSucursales] = useState([]);
  const [sucursal, setSucursal] = useState(null);
  const [alerta, setAlerta] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  // 🟢 Estado BASE del empleado (form)
  const [empleado, setEmpleado] = useState({
    nombre: "",
    ap_paterno: "",
    ap_materno: "",
    fono: "",      // ✅ UNIFICADO
    id_sucursal: "",
    cotizacion: false,
    funciones_ids: [],
    nacimiento: "",
    rut: "",
    mail: "",
    Direccion: {
      calle: "",
      num: "",
      dpto: "",
      id_comuna: "",
    }
  });

  // 🔹 Cargar sucursales
  useEffect(() => {
    const cargar = async () => {
      const lista = await getListaSucursales();
      setSucursales(lista);
    };
    cargar();
  }, []);

  // 🔹 Manejo general de inputs
  const handleChange = (campo, valor) => {
    if (alerta) setAlerta(null);
    if (campo === "direccion") {
      setEmpleado((prev) => ({
        ...prev,
        Direccion: valor,
      }));
    } else {
      setEmpleado((prev) => ({
        ...prev,
        [campo]: valor,
      }));
    }
  };

  // 🔹 Cuando cambia la sucursal
  const handleSucursalChange = (id) => {
    const suc = sucursales.find((s) => s.id_sucursal === id);
    setSucursal(suc);

    setEmpleado((prev) => ({
      ...prev,
      id_sucursal: id,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlerta(null);
    
    // 1️⃣ Preparar datos
    let dataParaValidar = {
      nombre: empleado.nombre,
      ap_paterno: empleado.ap_paterno,
      ap_materno: empleado.ap_materno,
      nacimiento: empleado.nacimiento,
      fono: empleado.fono,
      mail: empleado.mail,
      rut: empleado.rut,
      id_sucursal: empleado.id_sucursal,
    };

    if (dataParaValidar.fono && dataParaValidar.fono.trim() !== "") {
      dataParaValidar.fono = unformatTelefonoChile(dataParaValidar.fono);
    }

    if (dataParaValidar.nacimiento && dataParaValidar.nacimiento.trim() !== "") {
      dataParaValidar.nacimiento = date_fromDisplayToInput(dataParaValidar.nacimiento);
    }

    // 3️⃣ VALIDAR DATOS PERSONALES
    const erroresDatos = validarDatosEmpleado(dataParaValidar);
    
    // 4️⃣ VALIDAR DIRECCIÓN
    const erroresDireccion = validarDireccion(empleado.Direccion);
    
    let erroresSucursal = {};
    if (!empleado.id_sucursal) {
      erroresSucursal.id_sucursal = "Debe seleccionar una sucursal.";
    }

    // 5️⃣ COMBINAR ERRORES
    const todosLosErrores = { 
      ...erroresDatos, 
      ...erroresDireccion,
      ...erroresSucursal
    };
    
    if (Object.keys(todosLosErrores).length > 0) {
      setAlerta({
        tipo: "danger",
        mensaje: Object.values(todosLosErrores).join("\n"),
      });
      
      // Scroll hacia arriba para ver la alerta
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 6️⃣ Convertir strings vacíos a null DESPUÉS de validar
    let dataParaEnviar = { ...dataParaValidar };
    Object.keys(dataParaEnviar).forEach((key) => {
      if (dataParaEnviar[key] === "" || (typeof dataParaEnviar[key] === 'string' && dataParaEnviar[key].trim() === "")) {
        dataParaEnviar[key] = null;
      }
    });

    // 7️⃣ Convertir dirección vacía a null
    let direccionParaEnviar = { ...empleado.Direccion };
    Object.keys(direccionParaEnviar).forEach((key) => {
      if (direccionParaEnviar[key] === "" || (typeof direccionParaEnviar[key] === 'string' && direccionParaEnviar[key].trim() === "")) {
        direccionParaEnviar[key] = null;
      }
    });

    // 8️⃣ Preparar objeto final
    const empleadoFinal = {
      ...empleado,
      nombre: dataParaEnviar.nombre,
      ap_paterno: dataParaEnviar.ap_paterno,
      ap_materno: dataParaEnviar.ap_materno,
      fono: dataParaEnviar.fono,
      nacimiento: dataParaEnviar.nacimiento,
      mail: dataParaEnviar.mail,
      rut: dataParaEnviar.rut,
      Direccion: direccionParaEnviar,
    };

    // 9️⃣ SI PASA LA VALIDACIÓN → ENVIAR A API
    try {
      const payload = {
        rut: empleadoFinal.rut,
        nombre: empleadoFinal.nombre,
        ap_paterno: empleadoFinal.ap_paterno,
        ap_materno: empleadoFinal.ap_materno,
        nacimiento: empleadoFinal.nacimiento,
        fono: empleadoFinal.fono,
        mail: empleadoFinal.mail,
        id_sucursal: empleadoFinal.id_sucursal,
        cotizacion: empleadoFinal.cotizacion,
        direccion: empleadoFinal.Direccion,
        funciones: empleadoFinal.funciones_ids
      };

      const response = await postEmpleadoCompleto(payload);

      setMostrarModal(true);

      // 🔹 Resetear formulario si quieres
      setEmpleado({
        nombre: "",
        ap_paterno: "",
        ap_materno: "",
        fono: "",
        id_sucursal: "",
        cotizacion: false,
        funciones_ids: [],
        nacimiento: "",
        rut: "",
        mail: "",
        Direccion: {
          calle: "",
          num: "",
          dpto: "",
          id_comuna: "",
        }
      });

    } catch (error) {
      setAlerta({
        tipo: "danger",
        mensaje: error.message
      });

      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (  
    
    <div className="container mt-4">
      <h3>Formulario Empleado</h3>
      {alerta && (
        <Alerts
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}
      <form onSubmit={handleSubmit}>

        {/* 👇 REUTILIZAS TODO TU LAYOUT */}
        <DatosEmpleado
          empleado={empleado}
          sucursal={sucursal}
          sucursales={sucursales}
          mostrarExtras={false}
          onChange={handleChange}   // 👈 NUEVO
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
          <button
            className="btn btn-secondary"
            onClick={() => window.location.reload()}
          >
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
