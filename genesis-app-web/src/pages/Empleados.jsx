// src/pages/Empleados.jsx
import React, { useEffect, useState } from "react";
import { getDetalleEmpleados, getCombosEmpleados } from "../utils/apis/api-app/get";
import AccordionEmpleado from "../components/empleados/AccordionEmpleado";

function Empleados() {
  const [sucursales, setSucursales] = useState([]);       // detalle con empleados
  const [sucursalesCbo, setSucursalesCbo] = useState([]); // lista plana para LocalCard
  const [funciones, setFunciones] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [loading, setLoading] = useState(true);
  const [jornadas, setJornadas] = useState([]);

  const sucursalActiva = sucursales.find((s) => s.id_sucursal === activeTab);

  const BANDEJAS = [
    { estado: "ACTIVO", titulo: "Activos", color: "#198754" },
    { estado: "INACTIVO", titulo: "Inactivos", color: "#ffc107" },
    { estado: "DESPEDIDO", titulo: "Despedidos", color: "#dc3545" },
  ];

  const handleEstadoChange = (id_empleado, nuevoEstado) => {
    setSucursales((prev) =>
      prev.map((suc) =>
        suc.id_sucursal !== activeTab
          ? suc
          : {
              ...suc,
              empleados: suc.empleados.map((emp) =>
                emp.id_empleado === id_empleado ? { ...emp, estado: nuevoEstado } : emp
              ),
            }
      )
    );
  };

  useEffect(() => {
    const cargar = async () => {
      try {
        const [data, combos] = await Promise.all([
          getDetalleEmpleados(),
          getCombosEmpleados(),
        ]);

        setSucursales(data);

        // 🔹 Lista plana de sucursales para LocalCard (select de sucursal)
        setSucursalesCbo(combos.sucursales ?? []);
        setJornadas(combos.jornadas ?? []);

        // 🔹 LocalCard espera f.Color.codigo_css — adaptamos la forma
        setFunciones(
          (combos.funciones ?? []).map((f) => ({
            ...f,
            Color: { codigo_css: f.codigo_css },
          }))
        );

        if (data.length > 0) setActiveTab(data[0].id_sucursal);
      } catch (error) {
        console.error("Error al cargar datos:", error);
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, []);

  if (loading) {
    return (
      <div className="container mt-4 text-center text-muted">
        <div className="spinner-border spinner-border-sm me-2" />
        Cargando empleados...
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-3">Empleados por Sucursal</h3>

      <ul className="nav nav-tabs mb-3">
        {sucursales.map((suc) => (
          <li className="nav-item" key={suc.id_sucursal}>
            <button
              className={`nav-link ${activeTab === suc.id_sucursal ? "active" : ""}`}
              onClick={() => setActiveTab(suc.id_sucursal)}
              style={{ borderBottom: `3px solid ${suc.Color?.codigo_css || "#ccc"}` }}
            >
              {suc.nombre} ({suc.empleados_count ?? 0})
            </button>
          </li>
        ))}
      </ul>

      <div key={activeTab}>
        {sucursalActiva?.empleados?.length > 0 ? (
          BANDEJAS.map((bandeja) => {
            const empleadosBandeja = sucursalActiva.empleados.filter(
              (emp) => (emp.estado || "ACTIVO") === bandeja.estado
            );
            const collapseId = `bandeja-${activeTab}-${bandeja.estado}`;

            return (
              <div className="card mb-3" key={bandeja.estado}>
                <div
                  className="card-header d-flex justify-content-between align-items-center"
                  style={{ cursor: "pointer", borderLeft: `5px solid ${bandeja.color}` }}
                  data-bs-toggle="collapse"
                  data-bs-target={`#${collapseId}`}
                  aria-expanded={bandeja.estado === "ACTIVO"}
                >
                  <strong>{bandeja.titulo} ({empleadosBandeja.length})</strong>
                  <i className="bi bi-chevron-down"></i>
                </div>
                <div
                  id={collapseId}
                  className={`collapse ${bandeja.estado === "ACTIVO" ? "show" : ""}`}
                >
                  <div className="card-body">
                    <div className="accordion" id={`accordion-${activeTab}-${bandeja.estado}`}>
                      {empleadosBandeja.length > 0 ? (
                        empleadosBandeja.map((emp, idx) => (
                          <AccordionEmpleado
                            key={`${activeTab}-${emp.id_empleado}`}
                            detalle={emp}
                            sucursal={sucursalActiva}
                            sucursalId={`${activeTab}-${bandeja.estado}`}
                            idx={idx}
                            sucursales={sucursalesCbo}       // 👈 lista plana del combo para LocalCard
                            funciones={funciones}
                            jornadas={jornadas}
                            onEstadoChange={handleEstadoChange}
                          />
                        ))
                      ) : (
                        <p className="text-muted mb-0">No hay empleados en esta bandeja.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-muted">No hay empleados en esta sucursal.</p>
        )}
      </div>
    </div>
  );
}

export default Empleados;