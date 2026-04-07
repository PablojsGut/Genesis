// src/pages/TurnosDia.jsx
import React, { useEffect, useState, useCallback } from "react";
import { useLocation, useParams } from "react-router-dom";
import { getHorariosPorFiltro } from "../utils/apis/api-app/get";
import TarjetaTurno from "../components/crear_horarios/TarjetaTurno";

const INTERVALO_MS = 30000;

function TurnosDia() {
  const [turnosPorTipo, setTurnosPorTipo] = useState({});
  const [tiposTurno, setTiposTurno] = useState([]);
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);

  const { fecha, sucursal } = useParams();
  const location = useLocation();
  const dia = location.state?.dia;
  const idSucursal = location.state?.id_sucursal;

  const fechaParaApi = (fechaUrl) => {
    const [dd, mm, yyyy] = fechaUrl.split("-");
    return `${yyyy}-${mm}-${dd}`;
  };

  // ── Función de carga reutilizable ──
  const cargarHorarios = useCallback(async () => {
    if (!idSucursal || !fecha) return;

    try {
      const horarios = await getHorariosPorFiltro(idSucursal, fechaParaApi(fecha));

      setTiposTurno(horarios.map(g => ({
        id_tipo_turno: g.id_tipo_turno,
        tipo_turno:    g.tipo_turno
      })));

      setTurnosPorTipo(prev => {
        const agrupado = {};
        horarios.forEach(grupo => {
          const key = grupo.id_tipo_turno;
          const nuevosDatos = grupo.horarios;

          // 👈 Conserva los null (tarjetas sin guardar) del estado anterior
          const sinGuardar = (prev[key] || []).filter(t => t === null);
          agrupado[key] = [...nuevosDatos, ...sinGuardar];
        });
        return agrupado;
      });

      setUltimaActualizacion(new Date());
    } catch (err) {
      console.error("Error cargando horarios:", err);
    }
  }, [idSucursal, fecha]);

  // ── Carga inicial ──
  useEffect(() => {
    cargarHorarios(true);
  }, [cargarHorarios]);

  // ── Polling cada 30 segundos ──
  useEffect(() => {
    const intervalo = setInterval(() => {
      cargarHorarios(false);
    }, INTERVALO_MS);

    return () => clearInterval(intervalo);
  }, [cargarHorarios]);

  if (!dia) {
    return <h3 className="text-center mt-5">No hay datos del día</h3>;
  }

  const formatearFecha = (fechaStr) => {
    const [dd, mm, yyyy] = fechaStr.split("/");
    const fecha = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
    return fecha.toLocaleDateString("es-ES", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });
  };

  return (
    <div className="container mt-4">

      {/* ⭐ SUCURSAL */}
      <h2 className="text-center">{decodeURIComponent(sucursal)}</h2>

      {/* 🗓 FECHA */}
      <h3 className="text-center">{formatearFecha(dia.fecha)}</h3>

      {/* Última actualización */}
      <div className="text-end mb-3">
        <small className="text-muted">
          <i className="bi bi-arrow-clockwise me-1"></i>
          Actualizado: {ultimaActualizacion?.toLocaleTimeString("es-ES")}
        </small>
      </div>

      {/* ===== Badges Info Día ===== */}
      {(() => {
        const feriado = dia.esFeriado ? dia.nombreFeriado : null;
        const cumpleanios = dia.cumpleanios?.map(c => c.nombre) || [];
        return (
          <div className="text-center mb-3">
            {feriado && (
              <span className="badge bg-warning text-dark ms-2">Feriado: {feriado}</span>
            )}
            {cumpleanios.length > 0 && (
              <span className="badge bg-success ms-2">Cumpleaños: {cumpleanios.join(", ")}</span>
            )}
          </div>
        );
      })()}

      {/* ===== Cards de Turnos ===== */}
      <div className="d-flex flex-column gap-3 mt-4">
        {tiposTurno.length === 0 ? (
          <p className="text-center text-muted">No hay tipos de turno configurados.</p>
        ) : (
          tiposTurno.map((turno, index) => (
            <div className="card shadow-sm" key={turno.id_tipo_turno}>
              <div
                className="card-header text-white"
                style={{ backgroundColor: index % 2 === 0 ? "#0d6efd" : "#6c757d" }}
              >
                {turno.tipo_turno}
              </div>
              <div className="card-body" style={{ minHeight: 150 }}>
                {(turnosPorTipo[turno.id_tipo_turno] || []).map((t, i) => (
                  <TarjetaTurno
                    key={t ? `turno-${t.id_empleado}` : `new-${i}`}
                    numero={i + 1}
                    idSucursal={idSucursal}
                    fecha={fechaParaApi(fecha)}
                    idTipoTurno={turno.id_tipo_turno}
                    turno={t}
                    onGuardar={(data) => {
                      setTurnosPorTipo(prev => ({
                        ...prev,
                        [turno.id_tipo_turno]: prev[turno.id_tipo_turno].map((x, idx) => idx === i ? data : x)
                      }));
                    }}
                    onEliminar={() => {
                      setTurnosPorTipo(prev => ({
                        ...prev,
                        [turno.id_tipo_turno]: prev[turno.id_tipo_turno].filter((_, idx) => idx !== i)
                      }));
                    }}
                  />
                ))}

                <button
                  className="btn btn-outline-primary btn-sm mt-2"
                  onClick={() => {
                    setTurnosPorTipo(prev => ({
                      ...prev,
                      [turno.id_tipo_turno]: [...(prev[turno.id_tipo_turno] || []), null]
                    }));
                  }}
                >
                  <i className="bi bi-plus-circle me-1"></i> Agregar turno
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TurnosDia;