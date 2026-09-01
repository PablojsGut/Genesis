// src/components/registrar_horas_libro/HorasLibroTabs.jsx
import React, { useEffect, useState, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import { getHorasLibro } from "../../utils/apis/api-app/get";
import TablasSemanas from "./TablasSemanas";

const INTERVALO_MS = 30000;

function HorasLibroTabs({ semanas, mes, anio, idSucursal, mesInicio, anioInicio, mesFin, anioFin }) {

  const [empleados, setEmpleados] = useState([]);
  const [cacheData, setCacheData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);
  const cargadoRef = useRef(false); // 👈 evita cargas duplicadas

  const cargarDatos = useCallback(async (mostrarLoading = false) => {
    if (!idSucursal || !mesInicio || !anioInicio || !mesFin || !anioFin) return;

    if (mostrarLoading) setLoading(true);
    try {
      const data = await getHorasLibro(mesInicio, anioInicio, mesFin, anioFin);
      // Evita un re-render si el poll de 30s trajo exactamente los mismos datos.
      setCacheData(prev =>
        JSON.stringify(prev) === JSON.stringify(data) ? prev : data
      );
      setUltimaActualizacion(new Date());
      cargadoRef.current = true; // 👈 marca como cargado
    } catch (err) {
      console.error("Error cargando horas libro:", err);
      setCacheData(null);
    } finally {
      if (mostrarLoading) setLoading(false);
    }
  }, [idSucursal, mesInicio, anioInicio, mesFin, anioFin]);

  const semanasFiltradas = semanas.filter(semana =>
    semana.dias.some(d => {
      const [, mm, yyyy] = d.fecha.split("/");
      return parseInt(mm) === mes && parseInt(yyyy) === anio;
    })
  );

  // Función que actualiza cacheData localmente sin llamar a la API
  const handleGuardarHoras = useCallback((idEmpleado, horasActualizadas) => {
    setCacheData(prev => {
      if (!prev) return prev;
      return prev.map(suc => ({
        ...suc,
        empleados: suc.empleados.map(emp => {
          if (emp.id_empleado !== idEmpleado) return emp;

          // Combina: quita los registros del empleado que se editaron y agrega los nuevos
          const fechasActualizadas = horasActualizadas.map(h => h.fecha);
          const horasAntiguas = emp.horas_libro.filter(
            h => !fechasActualizadas.includes(h.fecha)
          );

          return {
            ...emp,
            horas_libro: [...horasAntiguas, ...horasActualizadas]
              .sort((a, b) => a.fecha.localeCompare(b.fecha))
          };
        })
      }));
    });
  }, []);

  // ── Carga inicial: solo si no se ha cargado antes ──
  useEffect(() => {
    if (cargadoRef.current) return; // 👈 ya cargado, no repetir
    cargarDatos(true);
  }, [cargarDatos]);

  // ── Polling: refresca el cache sin mostrar loading ──
  useEffect(() => {
    const intervalo = setInterval(() => {
      cargarDatos(false);
    }, INTERVALO_MS);
    return () => clearInterval(intervalo);
  }, [cargarDatos]);

  // ── Sin filtro por mes → pasa todos los registros ──
  useEffect(() => {
    if (!cacheData || !idSucursal) return;

    const sucursalData = cacheData.find(s => s.id_sucursal === idSucursal);
    if (!sucursalData) {
      setEmpleados([]);
      return;
    }

    setEmpleados(sucursalData.empleados); // 👈 sin filtrar por mes
  }, [cacheData, idSucursal]);

  if (loading) return <p className="text-center mt-3">Cargando empleados...</p>;

  if (empleados.length === 0) {
    return <p className="text-center text-muted mt-3">No hay empleados en esta sucursal.</p>;
  }

  return (
    <div>
      {/* Última actualización */}
      <div className="text-end mb-2">
        <small className="text-muted">
          <i className="bi bi-arrow-clockwise me-1"></i>
          Actualizado: {ultimaActualizacion?.toLocaleTimeString("es-ES")}
        </small>
      </div>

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
                semanas={semanasFiltradas}
                idEmpleado={emp.id_empleado}
                horasLibro={emp.horas_libro}
                horarios={emp.horarios}      // 👈 horario planificado
                cantHoras={emp.cant_horas}   // 👈
                onGuardar={handleGuardarHoras}
                mes={mes}
                anio={anio}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HorasLibroTabs;