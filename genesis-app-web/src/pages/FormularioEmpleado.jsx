// src/pages/FormularioEmpleado.jsx
import React, { useEffect, useState } from "react";
import { getListaSucursales } from "../utils/apis/api-app/get";
import DatosEmpleado from "../components/empleados/DatosEmpleado";
import { validarDatosEmpleado } from "../utils/validators/empleado";
import Alerts from "../components/Alerts";
import { unformatTelefonoChile } from "../utils/normalizers/fono";
import { date_fromDisplayToInput } from "../utils/normalizers/fecha";

function FormularioEmpleado() {
  const [sucursales, setSucursales] = useState([]);
  const [sucursal, setSucursal] = useState(null);
  const [alerta, setAlerta] = useState(null);

  // 🟢 Estado BASE del empleado (form)
  const [empleado, setEmpleado] = useState({
    nombre: "",
    ap_paterno: "",
    ap_materno: "",
    direccion: "",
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

  const handleSubmit = (e) => {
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
    };

    if (dataParaValidar.fono && dataParaValidar.fono.trim() !== "") {
      dataParaValidar.fono = unformatTelefonoChile(dataParaValidar.fono);
    }

    if (dataParaValidar.nacimiento) {
      dataParaValidar.nacimiento = date_fromDisplayToInput(dataParaValidar.nacimiento);
    }

    // 🟢 VALIDAR DATOS (el validador maneja campos vacíos con .trim())
    const errores = validarDatosEmpleado(dataParaValidar);
    
    if (Object.keys(errores).length > 0) {
      setAlerta({
        tipo: "danger",
        mensaje: Object.values(errores).join("\n"),
      });
      
      // Scroll hacia arriba para ver la alerta
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // 🔴 Convertir strings vacíos a null DESPUÉS de validar (para enviar a la API)
    let dataParaEnviar = { ...dataParaValidar };
    Object.keys(dataParaEnviar).forEach((key) => {
      if (dataParaEnviar[key] === "" || (typeof dataParaEnviar[key] === 'string' && dataParaEnviar[key].trim() === "")) {
        dataParaEnviar[key] = null;
      }
    });

    // 🟢 SI PASA LA VALIDACIÓN, MOSTRAR DATOS
    alert(
      "✅ Validación exitosa!\n\nEmpleado a guardar:\n\n" +
      JSON.stringify({
        ...empleado,
        fono: dataParaEnviar.fono,
        nacimiento: dataParaEnviar.nacimiento,
        ap_materno: dataParaEnviar.ap_materno,
        mail: dataParaEnviar.mail,
        rut: dataParaEnviar.rut,
      }, null, 2)
    );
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
    </div>
  );
}

export default FormularioEmpleado;
