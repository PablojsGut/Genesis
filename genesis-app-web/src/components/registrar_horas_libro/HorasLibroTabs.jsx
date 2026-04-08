// src/components/registrar_horas_libro/HorasLibroTabs.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getHorasLibro } from "../../utils/apis/api-app/get";
import TablasSemanas from "./TablasSemanas";

function HorasLibroTabs({ semanas, mes, anio, idSucursal }) {
  const { sucursal } = useParams();
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!mes || !anio || !idSucursal) return;

    const cargar = async () => {
      setLoading(true);
      try {
        const data = await getHorasLibro(mes, anio);

        // Filtrar solo la sucursal actual
        const sucursalData = data.find(s => s.id_sucursal === idSucursal);
        setEmpleados(sucursalData?.empleados || []);
      } catch (err) {
        console.error("Error cargando horas libro:", err);
        setEmpleados([]);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, [mes, anio, idSucursal]);

  if (loading) return <p className="text-center mt-3">Cargando empleados...</p>;

  if (empleados.length === 0) {
    return <p className="text-center text-muted mt-3">No hay empleados en esta sucursal.</p>;
  }

  return (
    <div>
      {/* NAV TABS */}
      <nav>
        <div className="nav nav-tabs flex-wrap" id="nav-tab" role="tablist">
          {empleados.map((emp, index) => (
            <button
              key={emp.id_empleado}
              className={`nav-link ${index === 0 ? "active" : ""}`}
              id={`nav-${emp.id_empleado}-tab`}
              data-bs-toggle="tab"
              data-bs-target={`#nav-${emp.id_empleado}`}
              type="button"
              role="tab"
              aria-controls={`nav-${emp.id_empleado}`}
              aria-selected={index === 0 ? "true" : "false"}
            >
              {emp.apodo || `${emp.nombre} ${emp.ap_paterno.charAt(0)}.`}
            </button>
          ))}
        </div>
      </nav>

      {/* TAB CONTENT */}
      <div className="tab-content" id="nav-tabContent">
        {empleados.map((emp, index) => (
          <div
            key={emp.id_empleado}
            className={`tab-pane fade ${index === 0 ? "show active" : ""}`}
            id={`nav-${emp.id_empleado}`}
            role="tabpanel"
            aria-labelledby={`nav-${emp.id_empleado}-tab`}
            tabIndex="0"
          >
            <div className="mt-3">
              <TablasSemanas
                semanas={semanas}
                idEmpleado={emp.id_empleado}
                horasLibro={emp.horas_libro}   // 👈 pasa los registros directamente
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HorasLibroTabs;