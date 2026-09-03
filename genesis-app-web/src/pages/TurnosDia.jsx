// src/pages/TurnosDia.jsx
import React, { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getHorariosPorFiltro, getReglasBySucursal, getReglasLaboralesLocal } from "../utils/apis/api-app/get";
import { getCalendario } from "../utils/apis/calendario";
import TarjetaTurno from "../components/crear_horarios/TarjetaTurno";
import HorarioTabla from "../components/ver_horarios/HorarioTabla";
import { getHorariosSemana } from "../utils/apis/api-app/get";
import ResumenHorasSemana from "../components/crear_horarios/ResumenHorasSemana";
import BotonCubo from "../components/BotonCubo";

const INTERVALO_MS = 30000;

// minutos "HH:MM[:SS]" (soporta >24h como "44:00:00") — funciones puras, sin
// dependencias del componente, para no invalidar los useCallback que las usan.
const _toMin = (hora) => {
  if (!hora) return 0;
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};
const _minTurno = (entrada, salida) => {
  let total = _toMin(salida) - _toMin(entrada);
  if (total < 0) total += 1440;
  return total;
};

function TurnosDia() {
  const [turnosPorTipo, setTurnosPorTipo] = useState({});
  const [tiposTurno, setTiposTurno] = useState([]);
  const [ultimaActualizacion, setUltimaActualizacion] = useState(null);
  const [horariosSemana, setHorariosSemana] = useState([]);
  const [reglasPorTipo, setReglasPorTipo] = useState([]);
  const [reglasLaborales, setReglasLaborales] = useState({
    aplica_articulo_38: false,
    requiere_domingos_libres: false,
  });

  const { fecha, sucursal } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const dia = location.state?.dia;
  const idSucursal = location.state?.id_sucursal;
  const limitesGrid = location.state?.limitesGrid;
  const [diaInfo, setDiaInfo] = useState(dia);
  const [diasSemanaBotones, setDiasSemanaBotones] = useState([]);

  const fechaParaApi = (fechaUrl) => {
    const [dd, mm, yyyy] = fechaUrl.split("-");
    return `${yyyy}-${mm}-${dd}`;
  };

  // Navega a un día concreto de la semana (mismo patrón que CalendarioMes.irADetalleDia)
  const irADia = (diaObj) => {
    const fechaURL = diaObj.fecha.replaceAll("/", "-");
    navigate(
      `/crear+horarios/${sucursal}/turnos/${fechaURL}`,
      {
        state: {
          dia: diaObj,
          id_sucursal: idSucursal,
          limitesGrid
        }
      }
    );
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

  const cargarHorarioSemana = useCallback(async () => {
    try {

      const [dd, mm, yyyy] = fecha.split("-");

      // ⚠️ IMPORTANTE:
      // crear fecha manualmente para evitar problemas UTC
      const fechaActual = new Date(
        parseInt(yyyy),
        parseInt(mm) - 1,
        parseInt(dd)
      );

      const diaSemana = fechaActual.getDay();

      // lunes = inicio semana
      const diferencia = diaSemana === 0
        ? -6
        : 1 - diaSemana;

      const lunes = new Date(fechaActual);

      lunes.setDate(fechaActual.getDate() + diferencia);

      const domingo = new Date(lunes);

      domingo.setDate(lunes.getDate() + 6);

      const format = (f) => {

        const y = f.getFullYear();

        const m = String(f.getMonth() + 1)
          .padStart(2, "0");

        const d = String(f.getDate())
          .padStart(2, "0");

        return `${y}-${m}-${d}`;
      };

      const data = await getHorariosSemana(
        format(lunes),
        format(domingo)
      );

      // Evita un re-render (y el recálculo de HorarioTabla) si el poll de 30s
      // trajo exactamente los mismos datos que ya estaban en pantalla.
      setHorariosSemana(prev => {
        const next = data || [];
        return JSON.stringify(prev) === JSON.stringify(next) ? prev : next;
      });

    } catch (err) {

      console.error(err);

    }

  }, [fecha]);

  // ── Carga inicial ──
  useEffect(() => {
    cargarHorarios(true);
    cargarHorarioSemana();
  }, [cargarHorarios]);

  useEffect(() => {
    if (!idSucursal) return;
    (async () => {
      const data = await getReglasBySucursal(idSucursal);
      setReglasPorTipo(data || []);
    })();
  }, [idSucursal]);

  // ── Flags laborales del local (Artículo 38 / domingos libres) ──
  useEffect(() => {
    (async () => {
      const data = await getReglasLaboralesLocal();
      if (data) setReglasLaborales(data);
    })();
  }, []);

  // ── Cargar info del día (feriado, cumpleaños) ──
  useEffect(() => {
    const cargarInfoDia = async () => {
      if (!fecha) return;
      const [dd, mm, yyyy] = fecha.split("-");
      const data = await getCalendario(parseInt(yyyy), parseInt(mm));
      if (!data?.semanas) return;
      const semana = data.semanas.find(s =>
        s.dias.some(d => d.fecha === `${dd}/${mm}/${yyyy}`)
      );

      // 7 días de la semana actual para el groupbox de navegación
      // (misma transformación que CalendarioMes)
      if (semana) {
        setDiasSemanaBotones(semana.dias.map(d => ({
          texto: `${d.abreviacion} ${String(d.numero).padStart(2, "0")}`,
          fecha: d.fecha,
          esFeriado: d.es_feriado,
          nombreFeriado: d.nombre_feriado,
          isIrrenunciable: d.isIrrenunciable,
          pertenece_mes: d.pertenece_mes,
          cumpleanios: d.cumpleanios || []
        })));
      }

      const diaData = semana?.dias?.find(d => d.fecha === `${dd}/${mm}/${yyyy}`);
      if (diaData) {
        setDiaInfo({
          texto: `${diaData.abreviacion} ${String(diaData.numero).padStart(2, "0")}`,
          fecha: diaData.fecha,
          esFeriado: diaData.es_feriado,
          nombreFeriado: diaData.nombre_feriado,
          isIrrenunciable: diaData.isIrrenunciable,
          pertenece_mes: diaData.pertenece_mes,
          cumpleanios: diaData.cumpleanios || []
        });
      }
    };
    cargarInfoDia();
  }, [fecha]);

  // ── Polling cada 30 segundos ──
  useEffect(() => {
    const intervalo = setInterval(() => {
      cargarHorarios(false);
      cargarHorarioSemana();
    }, INTERVALO_MS);

    return () => clearInterval(intervalo);
  }, [cargarHorarios]);

  // Acumulado semanal del empleado (todas las sucursales) + tope de su jornada.
  // excluirEnFecha/ExcluirEnSucursal permiten descontar el turno que se está
  // editando para no contarlo dos veces.
  // NOTA: definido antes del `if (!dia)` de abajo porque useCallback es un
  // hook y no puede llamarse condicionalmente.
  const obtenerResumenSemanalEmpleado = useCallback((idEmpleado, { excluirFecha = null, excluirSucursal = null } = {}) => {
    let minutos = 0;
    let topeMin = null; // null = por hora (sin tope)
    let jornada = null;

    horariosSemana.forEach((suc) => {
      suc.horarios?.forEach((d) => {
        d.empleados?.forEach((e) => {
          if (e.id_empleado !== Number(idEmpleado)) return;
          // captura jornada/tope (igual para todos sus registros de la semana)
          if (e.cant_horas !== undefined) {
            topeMin = e.cant_horas ? _toMin(e.cant_horas) : null;
          }
          if (e.jornada !== undefined) jornada = e.jornada;
          // descuenta el turno en edición
          if (excluirFecha && d.dia === excluirFecha && suc.id_sucursal === excluirSucursal) return;
          minutos += _minTurno(e.hora_entrada, e.hora_salida);
        });
      });
    });

    return { minutos, topeMin, jornada };
  }, [horariosSemana]);

  // Fechas "YYYY-MM-DD" que el empleado ya tiene trabajadas en la semana visible
  // (todas las sucursales del local). NO incluye el turno que se está creando.
  const obtenerFechasSemanaEmpleado = useCallback((idEmpleado) => {
    const fechas = new Set();
    horariosSemana.forEach((suc) => {
      suc.horarios?.forEach((d) => {
        const trabaja = d.empleados?.some((e) => e.id_empleado === Number(idEmpleado));
        if (trabaja) fechas.add(d.dia); // "YYYY-MM-DD"
      });
    });
    return fechas;
  }, [horariosSemana]);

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

  const obtenerRangoSemana = (fechaStr) => {
    const [dd, mm, yyyy] = fechaStr.split("/");

    const fecha = new Date(
      parseInt(yyyy),
      parseInt(mm) - 1,
      parseInt(dd)
    );

    const diaSemana = fecha.getDay();

    const diferencia = diaSemana === 0
      ? -6
      : 1 - diaSemana;

    const lunes = new Date(fecha);

    lunes.setDate(fecha.getDate() + diferencia);

    const domingo = new Date(lunes);

    domingo.setDate(lunes.getDate() + 6);

    const format = (f) => {

      const d = String(f.getDate())
        .padStart(2, "0");

      const m = String(f.getMonth() + 1)
        .padStart(2, "0");

      const y = f.getFullYear();

      return `${d}/${m}/${y}`;
    };

    return {
      inicio: format(lunes),
      fin: format(domingo)
    };
  };

  const generarDiasSemana = (fechaInicioStr) => {
    const [dd, mm, yyyy] = fechaInicioStr.split("/");

    const inicio = new Date(
      parseInt(yyyy),
      parseInt(mm) - 1,
      parseInt(dd)
    );

    const dias = [
      "LUN",
      "MAR",
      "MIÉ",
      "JUE",
      "VIE",
      "SÁB",
      "DOM"
    ];

    return dias.map((nombre, i) => {

      const f = new Date(inicio);

      f.setDate(inicio.getDate() + i);

      const y = f.getFullYear();

      const mo = String(f.getMonth() + 1)
        .padStart(2, "0");

      const dy = String(f.getDate())
        .padStart(2, "0");

      return {
        fecha: `${y}-${mo}-${dy}`,
        label: `${nombre} ${dy}/${mo}`
      };
    });
  };

  const rangoSemana = obtenerRangoSemana(dia.fecha);
  const diasSemana = generarDiasSemana(rangoSemana.inicio);
  const obtenerDiaSemanaISO = (fechaUrl) => {
    const [dd, mm, yyyy] = fechaUrl.split("-");
    const f = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd));
    const d = f.getDay();        // 0=Dom, 1=Lun, ..., 6=Sab
    return d === 0 ? 7 : d;      // 1=Lun, ..., 7=Dom
  };
  const diaSemanaActual = obtenerDiaSemanaISO(fecha);
  const obtenerHorasPorDefecto = (id_tipo_turno) => {
    const grupo = reglasPorTipo.find(g => g.id_tipo_turno === id_tipo_turno);
    if (!grupo) return null;
    // busca la regla cuyo DetalleDia incluya el día ISO actual
    const regla = grupo.ReglaTurnos?.find(r =>
      (r.DetalleDia || r.DetalleDias || []).some(d => d.num === diaSemanaActual)
    );
    if (!regla) return null;
    return {
      hora_entrada: regla.hora_entrada,
      hora_salida:  regla.hora_salida,
    };
  };

  const diaActualISO = fechaParaApi(fecha); // "YYYY-MM-DD"

  // 🔒 Calcular límites para ocultar fechas (basado en fechas exactas del grid)
  return (
    <div className="mt-4 px-3 px-md-5 pagina-fullbleed">
     <div className="turnos-autoscale">

      <div className="text-center mb-3">
        <h2 className="mb-1">
          {decodeURIComponent(sucursal)}
        </h2>

        <h4 className="text-muted">
          {formatearFecha(dia.fecha)}
        </h4>
      </div>

      {/* Última actualización */}
      <div className="text-end mb-3">
        <small className="text-muted">
          <i className="bi bi-arrow-clockwise me-1"></i>
          Actualizado: {ultimaActualizacion?.toLocaleTimeString("es-ES")}
        </small>
      </div>

      {/* ===== Badges Info Día ===== */}
      {(() => {
        const feriado = diaInfo.esFeriado ? diaInfo.nombreFeriado : null;
        const cumpleanios = diaInfo.cumpleanios?.map(c => c.nombre) || [];
        return (
          <div className="text-center mb-3">
            {feriado && (
              <span
                className={`badge ${diaInfo.isIrrenunciable ? 'bg-danger' : 'bg-warning text-dark'} ms-2`}
                style={{ fontSize: "1rem", padding: "0.5em 0.9em" }}
              >
                {diaInfo.isIrrenunciable && '⚠️ '}Feriado: {feriado}
              </span>
            )}
            {cumpleanios.length > 0 && (
              <span
                className="badge bg-success ms-2"
                style={{ fontSize: "1rem", padding: "0.5em 0.9em" }}
              >
                Cumpleaños: {cumpleanios.join(", ")}
              </span>
            )}
          </div>
        );
      })()}

      {/* ===== Groupbox navegación por semana (botones de día) ===== */}
      <div className="card border-0 shadow rounded-4 overflow-hidden mb-2">
        <div
          className="card-header fw-semibold"
          style={{
            background: "linear-gradient(135deg,#0d6efd,#4b8dff)",
            color: "#fff"
          }}
        >
          <i className="bi bi-calendar3 me-2"></i>
          Semana {rangoSemana.inicio} – {rangoSemana.fin}
        </div>
        <div className="card-body bg-light d-flex gap-2 flex-wrap justify-content-center">
          {diasSemanaBotones.map((d) => {
            let emojis = "";
            if (d.esFeriado) emojis += d.isIrrenunciable ? " ⚠️" : " 🎉";
            if (d.cumpleanios && d.cumpleanios.length > 0) emojis += " 🎂";

            const popoverMsgs = [];
            if (d.esFeriado) {
              popoverMsgs.push(d.isIrrenunciable
                ? `⚠️ Feriado Irrenunciable: ${d.nombreFeriado}`
                : `Feriado: ${d.nombreFeriado}`);
            }
            if (d.cumpleanios && d.cumpleanios.length > 0) {
              popoverMsgs.push(`🎂 Cumpleaños: ${d.cumpleanios.map(c => c.nombre).join(", ")}`);
            }

            const activo = d.fecha === dia.fecha;

            return (
              <BotonCubo
                key={d.fecha}
                texto={d.texto + emojis}
                popover={popoverMsgs.length > 0 ? popoverMsgs.join(" | ") : null}
                color={activo ? "#495057" : undefined}
                onClick={() => irADia(d)}
              />
            );
          })}
        </div>
      </div>

      {/* ===== Layout 2 columnas: Turnos horario (1/3) + Detalle horario (2/3) ===== */}
      {/* Ajustar proporción aquí: col-lg-4/col-lg-8 (1/3-2/3) → col-lg-3/col-lg-9 (1/4-3/4) */}
      <div className="row g-4">

        {/* ===== IZQUIERDA 1/3 — Turnos horario (groupbox nuevo) ===== */}
        <div className="col-lg-4">
          {/* padding:0 anula la regla global `.card { padding: 2em }` (App.css) para ganar ancho */}
          <div className="card border-0 shadow rounded-4 overflow-hidden groupbox-sticky" style={{ padding: 0 }}>
            <div
              className="card-header fw-semibold"
              style={{
                background: "linear-gradient(135deg,#0d6efd,#4b8dff)",
                color: "#fff"
              }}
            >
              Turnos horario
            </div>
            <div className="card-body bg-light">
              {/* maxWidth+auto: mantiene el panel de turnos compacto y centrado.
                  En pantallas anchas (1080p) evita que la columna estire los campos
                  y deje la info pegada a la izquierda con hueco a la derecha; el
                  formulario (label 64px + campo) se ve cómodo a ~330px. */}
              <div className="accordion mx-auto" id="accordionTurnos" style={{ maxWidth: 330 }}>
        {tiposTurno.length === 0 ? (

          <p className="text-center text-muted">
            No hay tipos de turno configurados.
          </p>

        ) : (

          tiposTurno.map((turno, index) => {

            const cantidad =
              (turnosPorTipo[turno.id_tipo_turno] || [])
                .filter(Boolean)
                .length;

            // Tarjeta nueva sin guardar (placeholder null): mientras exista,
            // no se deja agregar otra hasta completar/guardar esa.
            const hayTurnoIncompleto =
              (turnosPorTipo[turno.id_tipo_turno] || []).includes(null);

            return (

              <div
                className="accordion-item border-0 shadow-sm mb-3 rounded-4 overflow-hidden"
                key={turno.id_tipo_turno}
              >

                <h2 className="accordion-header">

                  <button
                    className={`accordion-button fw-semibold ${
                      index !== 0 ? "collapsed" : ""
                    }`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#turnoCollapse${turno.id_tipo_turno}`}
                    style={{
                      background:
                        index % 2 === 0
                          ? "linear-gradient(135deg,#0d6efd,#4b8dff)"
                          : "linear-gradient(135deg,#6c757d,#8b949e)",
                      color: "#fff",
                      boxShadow: "none"
                    }}
                  >

                    <div className="d-flex w-100 justify-content-between align-items-center pe-3">

                      <span>
                        {turno.tipo_turno}
                      </span>

                      <span
                        className="badge rounded-pill bg-light text-dark"
                      >
                        {cantidad} turno{cantidad !== 1 ? "s" : ""}
                      </span>

                    </div>

                  </button>

                </h2>

                <div
                  id={`turnoCollapse${turno.id_tipo_turno}`}
                  className={`accordion-collapse collapse ${
                    index === 0 ? "show" : ""
                  }`}
                  data-bs-parent="#accordionTurnos"
                >

                  <div className="accordion-body bg-light">

                    <div className="d-flex flex-column gap-3">

                      {(turnosPorTipo[turno.id_tipo_turno] || []).map((t, i) => (

                        <div
                          key={t ? `turno-${t.id_empleado}-${fecha}` : `new-${i}`}
                          className="bg-white rounded-4 p-2 shadow-sm border"
                        >

                          <TarjetaTurno
                            numero={i + 1}
                            idSucursal={idSucursal}
                            fecha={fechaParaApi(fecha)}
                            idTipoTurno={turno.id_tipo_turno}
                            turno={t}
                            prefillHoras={t ? null : obtenerHorasPorDefecto(turno.id_tipo_turno)}
                            obtenerResumenSemanal={obtenerResumenSemanalEmpleado}
                            obtenerFechasSemana={obtenerFechasSemanaEmpleado}
                            diaInfo={diaInfo}
                            reglasLaborales={reglasLaborales}
                            onGuardar={(data) => {
                              setTurnosPorTipo(prev => ({
                                ...prev,
                                [turno.id_tipo_turno]:
                                  prev[turno.id_tipo_turno]
                                    .map((x, idx) =>
                                      idx === i ? data : x
                                    )
                              }));
                              // Refresca la grilla semanal (HorarioTabla) al toque, sin
                              // esperar el poll de 30s. No se recarga turnosPorTipo aquí:
                              // reordenaría por n_personal del servidor y remontaría
                              // tarjetas hermanas, perdiendo ediciones en curso.
                              cargarHorarioSemana();
                            }}
                            onEliminar={() => {
                              setTurnosPorTipo(prev => ({
                                ...prev,
                                [turno.id_tipo_turno]:
                                  prev[turno.id_tipo_turno]
                                    .filter((_, idx) => idx !== i)
                              }));
                              cargarHorarioSemana();
                            }}
                          />

                        </div>

                      ))}

                    </div>

                    <button
                      className="btn btn-primary btn-sm mt-4 rounded-pill px-3"
                      disabled={hayTurnoIncompleto}
                      title={hayTurnoIncompleto ? "Completa o cancela el turno pendiente antes de agregar otro" : undefined}
                      onClick={() => {
                        if (hayTurnoIncompleto) return;
                        setTurnosPorTipo(prev => ({
                          ...prev,
                          [turno.id_tipo_turno]: [
                            ...(prev[turno.id_tipo_turno] || []),
                            null
                          ]
                        }));
                      }}
                    >
                      <i className="bi bi-plus-circle me-1"></i>
                      Agregar turno
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
              </div>
            </div>
          </div>
        </div>

        {/* ===== DERECHA 2/3 — Detalle horario (groupbox, sin acordeón) ===== */}
        <div className="col-lg-8">
          {/* padding:0 anula la regla global `.card { padding: 2em }` (App.css) para ganar ancho */}
          <div className="card border-0 shadow rounded-4 overflow-hidden groupbox-sticky" style={{ padding: 0 }}>
            <div
              className="card-header fw-semibold"
              style={{
                background: "linear-gradient(135deg,#212529,#495057)",
                color: "#fff"
              }}
            >
              Detalle horario
            </div>
            <div className="card-body bg-light">
              <div className="card mt-3 border-0 shadow-sm">
                <div className="card-header bg-dark text-white py-2">
                  <i className="bi bi-calendar-week me-2"></i>
                  Vista previa del horario semanal — sucursal {decodeURIComponent(sucursal)}
                </div>
                <div className="card-body py-2">
                    {horariosSemana
                    .filter(s => s.id_sucursal === idSucursal)
                    .map((suc) => (

                      <HorarioTabla
                        key={suc.id_sucursal}
                        horariosSucursal={suc.horarios}
                        diasSemana={diasSemana}
                        color={suc.codigo_css}
                        sucursalNombre={suc.nombre}
                        idSucursal={suc.id_sucursal}
                        dataSucursales={horariosSemana}
                        fechaInicio={rangoSemana.inicio}
                        fechaFin={rangoSemana.fin}
                        mostrarAcciones={false}
                      />
                    ))}
                  </div>
              </div>
              {/* ===== Resumen de horas semanales de los empleados del día ===== */}
              <div className="card mt-4 border-0 shadow-sm">
                <div className="card-header bg-dark text-white py-2">
                  <i className="bi bi-hourglass-split me-2" />
                  Horas semanales — empleados del día {formatearFecha(dia.fecha)}
                </div>
                <div className="card-body py-2">
                  <ResumenHorasSemana
                    horariosSemana={horariosSemana}
                    diaActualISO={diaActualISO}
                    idSucursal={idSucursal}
                    reglasLaborales={reglasLaborales}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
     </div>
    </div>
  );
}

export default TurnosDia;