// src/components/HorasLibroTabs.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
//import { getListaEmpleados, getSemanasDelMes } from "../../utils/api/get";
//import TablasSemanas from "./TablasSemanas";

function HorasLibroTabs({ semanas }) {
  const { sucursal } = useParams(); // viene de la URL /horas+libro/:sucursal
  const [empleados, setEmpleados] = useState([]);

  useEffect(() => {
    const cargarEmpleados = async () => {
      const lista = await getListaEmpleados();
      const sucursalDecodificada = decodeURIComponent(sucursal);

      // Filtrar empleados de la sucursal seleccionada
      const filtrados = lista.filter(
        (emp) => emp.SUCURSAL === sucursalDecodificada
      );
      setEmpleados(filtrados);
    };

    cargarEmpleados();
  }, [sucursal]);

  if (empleados.length === 0) {
    return <p className="mt-3">No hay empleados en esta sucursal.</p>;
  }

  return (
    <div>
      {/* NAV TABS */}
      <nav>
        <div className="nav nav-tabs" id="nav-tab" role="tablist">
          {empleados.map((emp, index) => (
            <button
              key={emp.ID}
              className={`nav-link ${index === 0 ? "active" : ""}`}
              id={`nav-${emp.ID}-tab`}
              data-bs-toggle="tab"
              data-bs-target={`#nav-${emp.ID}`}
              type="button"
              role="tab"
              aria-controls={`nav-${emp.ID}`}
              aria-selected={index === 0 ? "true" : "false"}
            >
              {emp.EMPLEADO}
            </button>
          ))}
        </div>
      </nav>

      {/* TAB CONTENT */}
      <div className="tab-content" id="nav-tabContent">
        {empleados.map((emp, index) => (
          <div
            key={emp.ID}
            className={`tab-pane fade ${index === 0 ? "show active" : ""}`}
            id={`nav-${emp.ID}`}
            role="tabpanel"
            aria-labelledby={`nav-${emp.ID}-tab`}
            tabIndex="0"
          >
            <div className="mt-3">
              {/* 🔹 Pasamos el empleado al componente */}
              <TablasSemanas semanas={semanas} idEmpleado={emp.ID} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HorasLibroTabs;
