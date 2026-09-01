// src/pages/VerHorarios.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getHorariosSemana } from "../utils/apis/api-app/get";
import HorarioTabla from "../components/ver_horarios/HorarioTabla";
import ReporteHorasTabla from "../components/ver_horarios/ReporteHorasTabla";
import { date_toReadable } from "../utils/normalizers/fecha";
import diasJson from "../assets/dias.json";

// Genera array de 7 días desde fecha inicio "DD-MM-YYYY"
const generarDiasSemana = (fechaInicioStr) => {
  const [dd, mm, yyyy] = fechaInicioStr.split("-");
  const inicio = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
  return diasJson.map((d, i) => {
    const f = new Date(inicio);
    f.setDate(inicio.getDate() + i);
    const y  = f.getFullYear();
    const mo = String(f.getMonth() + 1).padStart(2, "0");
    const dy = String(f.getDate()).padStart(2, "0");
    return {
      fecha: `${y}-${mo}-${dy}`,      // "2026-02-23" → para comparar con API
      label: `${d.abreviacion} ${dy}/${mo}` // "LUN 23/02" → para el header
    };
  });
};

const INTERVALO_MS = 30000; // 30 segundos

function VerHorarios() {
  const { rango } = useParams();
  const [dataSucursales, setDataSucursales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);

  const [fecha_inicio_raw, fecha_fin_raw] = rango.split("_");
  const fecha_inicio_display = fecha_inicio_raw.replaceAll("-", "/");
  const fecha_fin_display    = fecha_fin_raw.replaceAll("-", "/");

  // Convertir "DD-MM-YYYY" → "YYYY-MM-DD" para la API
  const toApiDate = (str) => {
    const [dd, mm, yyyy] = str.split("-");
    return `${yyyy}-${mm}-${dd}`;
  };

  const diasSemana = generarDiasSemana(fecha_inicio_raw);

  const cargarDatos = async (mostrarLoading = false) => {
    if (mostrarLoading) setLoading(true);
    try {
      const data = await getHorariosSemana(
        toApiDate(fecha_inicio_raw),
        toApiDate(fecha_fin_raw)
      );
      // Evita un re-render (y el recálculo de HorarioTabla) si el poll de 30s
      // trajo exactamente los mismos datos que ya estaban en pantalla.
      setDataSucursales(prev => {
        const next = data || [];
        return JSON.stringify(prev) === JSON.stringify(next) ? prev : next;
      });
      setUltimaActualizacion(new Date()); // 👈
    } catch (err) {
      console.error("Error cargando horarios:", err);
    } finally {
      if (mostrarLoading) setLoading(false);
    }
  };

  // Carga inicial
  useEffect(() => {
    cargarDatos(true);
  }, [rango]);

  // Polling cada 30 segundos
  useEffect(() => {
    const intervalo = setInterval(() => {
      cargarDatos(false); // sin loading para no interrumpir la vista
    }, INTERVALO_MS);

    return () => clearInterval(intervalo); // limpia al desmontar
  }, [rango]);

  if (loading) return <p className="text-center mt-5">Cargando...</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-center">Horarios por Sucursal</h2>
      <h5 className="text-center text-muted mb-4">
        {date_toReadable(fecha_inicio_display)} — {date_toReadable(fecha_fin_display)}
      </h5>

      {/* Indicador última actualización */}
      <div className="text-end mb-2">
        <small className="text-muted">
          <i className="bi bi-arrow-clockwise me-1"></i>
          Actualizado: {ultimaActualizacion?.toLocaleTimeString("es-ES")}
        </small>
      </div>

      <div className="accordion" id="accordionSucursales">
        {dataSucursales.map((suc) => (
          <div className="accordion-item" key={suc.id_sucursal}>
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse-${suc.id_sucursal}`}
              >
                <span
                  className="me-2"
                  style={{
                    width: 12, height: 12,
                    borderRadius: "50%",
                    backgroundColor: suc.codigo_css || "#ccc",
                    display: "inline-block"
                  }}
                />
                {suc.nombre}
              </button>
            </h2>
            <div id={`collapse-${suc.id_sucursal}`} className="accordion-collapse collapse">
              <div className="accordion-body p-2">
                <HorarioTabla
                  horariosSucursal={suc.horarios}
                  diasSemana={diasSemana}
                  color={suc.codigo_css}
                  sucursalNombre={suc.nombre}
                  idSucursal={suc.id_sucursal}
                  dataSucursales={dataSucursales}
                  fechaInicio={fecha_inicio_display}
                  fechaFin={fecha_fin_display} 
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-4" />
      <h4 className="text-center mb-3">Resumen de Horas</h4>
      <ReporteHorasTabla dataSucursales={dataSucursales} />
    </div>
  );
}

export default VerHorarios;