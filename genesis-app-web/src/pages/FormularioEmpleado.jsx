// src/pages/FormularioEmpleado.jsx
import React, { useEffect, useState } from "react";
import { getListaSucursales } from "../utils/apis/api-app/get";
import DatosEmpleado from "../components/empleados/DatosEmpleado";

function FormularioEmpleado() {
  const [sucursales, setSucursales] = useState([]);
  const [sucursal, setSucursal] = useState(null);

  // 🟢 Estado BASE del empleado (form)
  const [empleado, setEmpleado] = useState({
    nombre: "",
    ap_paterno: "",
    ap_materno: "",
    direccion: "",
    telefono: "",
    id_sucursal: "",
    // agrega aquí los campos que usen tus cards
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
    setEmpleado((prev) => ({
      ...prev,
      [campo]: valor,
    }));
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

  // 🔹 Guardar (ejemplo)
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Empleado a guardar:", empleado);
    // aquí iría tu POST
  };

  return (
    <div className="container mt-4">
      <h3>Nuevo Empleado</h3>

      <form onSubmit={handleSubmit}>

        {/* 👇 REUTILIZAS TODO TU LAYOUT */}
        <DatosEmpleado
          empleado={empleado}
          sucursal={sucursal}
          sucursales={sucursales}
          mostrarExtras={false}
        />

        <button type="submit" className="btn btn-primary mt-3">
          Guardar empleado
        </button>
      </form>
    </div>
  );
}

export default FormularioEmpleado;
