// src/pages/SeleccionarSucursal.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSucursalesByCuenta } from "../utils/apis/api-app/get";
import BotonCubo from "../components/BotonCubo";

function SeleccionarSucursal({ modo = "crear" }) {
  const [sucursales, setSucursales] = useState([]);
  const navigate = useNavigate();

  const irACalendario = (sucursal, replace = false) => {
    const nombreNormalizado = encodeURIComponent(sucursal.nombre);
    const opts = { replace };

    if (modo === "crear") {
      navigate(`/crear+horarios/${nombreNormalizado}`, opts);
    } else if (modo === "libro") {
      navigate(`/horas+libro/${nombreNormalizado}`, opts);
    } else if (modo === "huellero") {
      navigate(`/registrar+horas+huellero/${nombreNormalizado}`, opts);
    } else if (modo === "reglas") {
      navigate(`/reglas-turno/${nombreNormalizado}`, {
        state: { id_sucursal: sucursal.id_sucursal },
        replace,
      });
    }
  };

  useEffect(() => {
    const cargar = async () => {
      const data = await getSucursalesByCuenta();
      const ordenadas = [...data].sort(
        (a, b) => Number(a.id_sucursal) - Number(b.id_sucursal)
      );
      setSucursales(ordenadas);

      // Una sola sucursal (supervisor) → saltar directo, sin clic
      if (ordenadas.length === 1) {
        irACalendario(ordenadas[0], true);
      }
    };
    cargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mientras carga (0) o está por redirigir (1), no mostramos la lista
  if (sucursales.length <= 1) {
    return (
      <div className="container mt-4 text-center text-muted">
        Cargando...
      </div>
    );
  }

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