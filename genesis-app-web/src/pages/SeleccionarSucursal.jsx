// src/pages/SeleccionarSucursal.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSucursalesByCuenta } from "../utils/apis/api-app/get";
import BotonCubo from "../components/BotonCubo";

function SeleccionarSucursal({ modo = "crear" }) {
  const [sucursales, setSucursales] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const cargar = async () => {
      const data = await getSucursalesByCuenta(); // ✅ llamada correcta

      // Ordenamos por id_sucursal
      const ordenadas = [...data].sort(
        (a, b) => Number(a.id_sucursal) - Number(b.id_sucursal)
      );

      setSucursales(ordenadas);
    };
    cargar();
  }, []);

  const irACalendario = (sucursal) => {
    const nombreNormalizado = encodeURIComponent(sucursal.nombre);

    if (modo === "crear") {
      navigate(`/crear+horarios/${nombreNormalizado}`);
    } else if (modo === "libro") {
      navigate(`/horas+libro/${nombreNormalizado}`);
    } else if (modo === "huellero") {
      navigate(`/registrar+horas+huellero/${nombreNormalizado}`);
    } else if (modo === "reglas") {
      const state = { id_sucursal: sucursal.id_sucursal };
      navigate(`/reglas-turno/${nombreNormalizado}`, { state });
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">Selecciona la Sucursal</h3>

      <div className="d-flex flex-wrap gap-3 justify-content-center">
        {sucursales.map((s) => (
          <BotonCubo
            key={s.id_sucursal}
            texto={`${s.nombre}`}
            onClick={() => irACalendario(s)}
          />
        ))}
      </div>
    </div>
  );
}

export default SeleccionarSucursal;
