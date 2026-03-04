// src/pages/Empleados.jsx
import React, { useEffect, useState, useCallback } from "react";
import { getSucursalesByCuenta, getDetalleEmpleados } from "../utils/apis/api-app/get";
import AccordionEmpleado from "../components/empleados/AccordionEmpleado";

function Empleados() {
  const [sucursales, setSucursales] = useState([]);
  const [empleadosPorSuc, setEmpleadosPorSuc] = useState({});
  const [activeTab, setActiveTab] = useState(null);

  const sucursalActiva = sucursales.find(
    (s) => s.id_sucursal === activeTab
  );

  // 🔹 Cargar sucursales al iniciar
  useEffect(() => {
    const cargarSucursales = async () => {
      const lista = await getSucursalesByCuenta();
      setSucursales(lista);

      if (lista.length > 0) {
        setActiveTab(lista[0].id_sucursal);
      }
    };

    cargarSucursales();
  }, []);

  // 🔹 Cargar empleados solo la primera vez por sucursal
  const cargarEmpleados = useCallback(
    async (id_sucursal) => {
      if (!id_sucursal) return;

      // 🛑 Ya cargados → no recargar
      if (empleadosPorSuc[id_sucursal]) return;

      try {
        const empleados = await getDetalleEmpleados(id_sucursal);

        setEmpleadosPorSuc((prev) => ({
          ...prev,
          [id_sucursal]: empleados,
        }));
      } catch (error) {
        console.error("Error al cargar empleados:", error);

        setEmpleadosPorSuc((prev) => ({
          ...prev,
          [id_sucursal]: [],
        }));
      }
    },
    [empleadosPorSuc]
  );

  // 🔹 Cargar empleados cuando cambia el tab
  useEffect(() => {
    if (activeTab) cargarEmpleados(activeTab);
  }, [activeTab, cargarEmpleados]);


  return (
    <div className="container mt-4">
      <h3 className="mb-3">Empleados por Sucursal</h3>

      {/* Tabs de sucursales */}
      <ul className="nav nav-tabs mb-3">
        {sucursales.map((suc) => (
          <li className="nav-item" key={suc.id_sucursal}>
            <button
              className={`nav-link ${activeTab === suc.id_sucursal ? "active" : ""}`}
              onClick={() => setActiveTab(suc.id_sucursal)}
              style={{
                borderBottom: `3px solid ${suc.Color?.codigo_css || "#ccc"}`,
              }}
            >
              {suc.nombre} ({suc.empleados_count ?? 0})
            </button>
          </li>
        ))}
      </ul>

      {/* Accordion */}
      <div className="accordion" id={`accordion-${activeTab}`} key={activeTab}>
        {(empleadosPorSuc[activeTab] || []).map((emp, idx) => (
          <AccordionEmpleado
            key={`${activeTab}-${emp.id_empleado}`}
            detalle={emp}
            sucursal={sucursalActiva}
            sucursalId={activeTab}
            idx={idx}
            sucursales={sucursales}
          />
        ))}

        {empleadosPorSuc[activeTab]?.length === 0 && (
          <p>No hay empleados en esta sucursal.</p>
        )}
      </div>
    </div>
  );
}

export default Empleados;
