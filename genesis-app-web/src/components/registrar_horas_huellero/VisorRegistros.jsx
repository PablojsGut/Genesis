// src/components/registrar_horas_huellero/VisorRegistros.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { getRegistrosHuelleroPorRango } from "../../utils/apis/api-app/get";
import { getCalendario } from "../../utils/apis/calendario";
import mesesJson from "../../assets/meses.json";
import IconoPopover from "../common/IconoPopover";

const DIAS_SEMANA = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

function nombreMes(mesKey) {
  const [anio, mes] = mesKey.split("-").map(Number);
  const info = mesesJson.find((m) => m.numero === mes);
  return `${info?.nombre || mes} ${anio}`;
}

// "2026-04-01" -> "Mié 01 Abr"
function formatearFecha(fechaISO) {
  const [anio, mes, dia] = fechaISO.split("-").map(Number);
  const dt = new Date(anio, mes - 1, dia);
  const abrev = mesesJson.find((m) => m.numero === mes)?.abreviacion || String(mes);
  const mesCap = abrev.charAt(0) + abrev.slice(1).toLowerCase();
  return `${DIAS_SEMANA[dt.getDay()]} ${String(dia).padStart(2, "0")} ${mesCap}`;
}

// "01:30:00" -> "01:30"; conserva "—"
function formatearHora(hora) {
  if (!hora || hora === "—") return "—";
  return hora.slice(0, 5);
}

// minutos -> "1h 30m" (0 o nulo -> "—")
function formatMin(min) {
  if (!min || min <= 0) return "—";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h > 0 ? h + "h " : ""}${m > 0 ? m + "m" : ""}`.trim() || "—";
}

function labelTipo(tipo) {
  switch (tipo) {
    case "ENTRADA": return "Entrada";
    case "SALIDA": return "Salida";
    case "SIN_HORARIO": return "Sin horario";
    case "SIN MARCA": return "Sin marca";
    default: return tipo;
  }
}

function badgeTipo(tipo) {
  switch (tipo) {
    case "ENTRADA": return "bg-success";
    case "SALIDA": return "bg-primary";
    case "SIN_HORARIO": return "bg-warning text-dark";
    case "SIN MARCA": return "bg-danger";
    default: return "bg-secondary";
  }
}

// ── Estrella: feriado irrenunciable ──
function FeriadoIcon({ nombre }) {
  return (
    <IconoPopover
      icon="bi-star-fill"
      className="text-danger"
      title="Feriado irrenunciable"
      content={nombre || "Feriado irrenunciable"}
    />
  );
}

// ── Globo: cumpleaños del empleado ──
function CumpleIcon({ nombre }) {
  return (
    <IconoPopover
      icon="bi-balloon-fill"
      style={{ color: "#d63384" }}
      title="🎂 Cumpleaños"
      content={nombre || "Cumpleaños"}
    />
  );
}

// ── Tarjeta de estadística del resumen ── (patrón de TablasSemanas)
function StatCard({ icon, color, label, value }) {
  return (
    <div className="col">
      <div className="card border-0 shadow-sm h-100 rounded-3">
        <div className="card-body d-flex align-items-center gap-3 py-2 px-3">
          <span
            className={`d-inline-flex align-items-center justify-content-center rounded-circle bg-${color}-subtle text-${color} flex-shrink-0`}
            style={{ width: 42, height: 42, fontSize: "1.15rem" }}
          >
            <i className={`bi ${icon}`}></i>
          </span>
          <div className="text-start lh-1">
            <div className="text-muted text-uppercase fw-semibold" style={{ fontSize: ".68rem", letterSpacing: ".04em" }}>
              {label}
            </div>
            <div className="fw-bold fs-5 mt-1 text-dark">{value}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TituloResumen = ({ icon, children }) => (
  <h6 className="text-uppercase text-muted fw-bold mb-2" style={{ fontSize: ".72rem", letterSpacing: ".06em" }}>
    <i className={`bi ${icon} me-1`}></i>{children}
  </h6>
);

function VisorRegistros({ idSucursal, recargarToken }) {
  const [data, setData] = useState(null);
  const [mesSel, setMesSel] = useState(null);
  const [empSel, setEmpSel] = useState(null);
  const [tablaAbierta, setTablaAbierta] = useState(true);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [calMap, setCalMap] = useState({});
  const calCache = useRef(new Map());

  const { desde, hasta, mesActualKey } = useMemo(() => {
    const hoy = new Date();
    const base = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const ini = new Date(base); ini.setMonth(base.getMonth() - 3);
    const fin = new Date(base); fin.setMonth(base.getMonth() + 3);
    const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    return { desde: fmt(ini), hasta: fmt(fin), mesActualKey: fmt(base) };
  }, []);

  useEffect(() => {
    if (!idSucursal) return;
    const cargar = async () => {
      setCargando(true);
      setError(null);
      try {
        const res = await getRegistrosHuelleroPorRango(idSucursal, desde, hasta);
        setData(res);
        setMesSel(mesActualKey);
        setEmpSel(res.empleados?.[0]?.id_empleado ?? null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, [idSucursal, desde, hasta, mesActualKey, recargarToken]);

  // Calendario del mes seleccionado (feriados irrenunciables + cumpleaños).
  // Se cachea por mes para no reconsultar al alternar pestañas.
  useEffect(() => {
    if (!mesSel) return;
    if (calCache.current.has(mesSel)) {
      setCalMap(calCache.current.get(mesSel));
      return;
    }
    let cancelado = false;
    const cargarCal = async () => {
      const [anio, mes] = mesSel.split("-").map(Number);
      try {
        const cal = await getCalendario(anio, mes);
        const mapa = {};
        (cal?.semanas || []).forEach((sem) => {
          (sem.dias || []).forEach((dia) => {
            const [dd, mm, yyyy] = dia.fecha.split("/");
            mapa[`${yyyy}-${mm}-${dd}`] = {
              isIrrenunciable: !!dia.isIrrenunciable,
              nombreFeriado: dia.nombre_feriado ?? null,
              cumpleanios: dia.cumpleanios || [],
            };
          });
        });
        calCache.current.set(mesSel, mapa);
        if (!cancelado) setCalMap(mapa);
      } catch (e) {
        if (!cancelado) setCalMap({});
      }
    };
    cargarCal();
    return () => { cancelado = true; };
  }, [mesSel]);

  if (cargando) return <div className="alert alert-info mt-3">Cargando registros...</div>;
  if (error) return <div className="alert alert-danger mt-3">{error}</div>;
  if (!data) return null;

  const empleado = data.empleados.find((e) => e.id_empleado === empSel);
  const datosMes = empleado?.meses?.[mesSel] || { registros: [], horarios: [], horariosPrevios: [] };

  const horarioPorFecha = new Map();
  datosMes.horarios.forEach((h) => horarioPorFecha.set(h.fecha, h));
  const registrosPorFecha = new Map();
  datosMes.registros.forEach((r) => {
    const arr = registrosPorFecha.get(r.fecha) || [];
    arr.push(r);
    registrosPorFecha.set(r.fecha, arr);
  });
  const fechas = [...new Set([...horarioPorFecha.keys(), ...registrosPorFecha.keys()])].sort();

  // Ranuras esperadas (entrada/salida) a partir de los horarios del mes.
  // Replica construirRanuras del backend: si la salida no supera a la entrada,
  // el turno cruza medianoche y la salida cae al día siguiente.
  // Incluye horariosPrevios: turnos del último día del mes anterior cuya salida
  // nocturna cae en el día 1 de este mes (solo para emparejar, no generan fila).
  const ranurasEsperadas = [];
  [...datosMes.horarios, ...(datosMes.horariosPrevios || [])].forEach((h) => {
    const tsEntrada = new Date(`${h.fecha}T${h.hora_entrada}`);
    const tsSalida = new Date(`${h.fecha}T${h.hora_salida}`);
    if (tsSalida <= tsEntrada) tsSalida.setDate(tsSalida.getDate() + 1);
    ranurasEsperadas.push({ ts: tsEntrada, tipo: "ENTRADA", hora: h.hora_entrada, fecha: h.fecha, consumida: false });
    ranurasEsperadas.push({ ts: tsSalida, tipo: "SALIDA", hora: h.hora_salida, fecha: h.fecha, consumida: false });
  });

  // Distancia máxima para emparejar una marca real con una ranura esperada.
  // Sin este límite, una marca de un día sin horario propio (p. ej. porque el
  // empleado olvidó marcar la salida un día anterior) podía terminar
  // emparejada con la ranura de otro turno, a días de distancia, generando
  // "horas extra" absurdas.
  const MAX_DIST_MS = 6 * 60 * 60 * 1000; // 6 horas

  // Empareja una marca con la ranura del mismo tipo más cercana (dentro de
  // MAX_DIST_MS) y calcula, a partir de la diferencia con la hora esperada:
  //  - ENTRADA: marca después de lo esperado = retraso; antes = extra.
  //  - SALIDA:  marca después de lo esperado = extra;  antes = retraso.
  const evaluarMarca = (fecha, hora, tipo) => {
    if (tipo !== "ENTRADA" && tipo !== "SALIDA") {
      return { horaEsperada: "—", retrasoMin: 0, extraMin: 0, ranura: null };
    }
    const tsMarca = new Date(`${fecha}T${hora}`);
    let mejor = null;
    let mejorDist = Infinity;
    for (const r of ranurasEsperadas) {
      if (r.tipo !== tipo) continue;
      const dist = Math.abs(r.ts - tsMarca);
      if (dist < mejorDist && dist <= MAX_DIST_MS) { mejorDist = dist; mejor = r; }
    }
    if (!mejor) return { horaEsperada: "—", retrasoMin: 0, extraMin: 0, ranura: null };

    const diffMin = Math.round((tsMarca - mejor.ts) / 60000); // marca - esperada
    let retrasoMin = 0;
    let extraMin = 0;
    if (tipo === "ENTRADA") {
      if (diffMin > 0) retrasoMin = diffMin; else extraMin = -diffMin;
    } else {
      if (diffMin > 0) extraMin = diffMin; else retrasoMin = -diffMin;
    }
    return { horaEsperada: mejor.hora, retrasoMin, extraMin, ranura: mejor };
  };

  // Evalúa todas las marcas reales primero y marca qué ranuras esperadas
  // quedaron cubiertas, para poder detectar más abajo las que no (p. ej. una
  // salida nunca marcada) sin importar el orden de las fechas.
  const evalPorRegistro = new Map();
  datosMes.registros.forEach((r) => {
    const ev = evaluarMarca(r.fecha, r.hora, r.tipo);
    if (ev.ranura) ev.ranura.consumida = true;
    evalPorRegistro.set(r, ev);
  });

  const filas = [];
  for (const fecha of fechas) {
    const h = horarioPorFecha.get(fecha);
    const regs = registrosPorFecha.get(fecha) || [];

    const info = calMap[fecha] || {};
    const cumple = (info.cumpleanios || []).find(
      (c) => Number(c.id_empleado) === Number(empSel)
    ) || null;
    const meta = {
      isIrrenunciable: !!info.isIrrenunciable,
      nombreFeriado: info.nombreFeriado || null,
      cumple,
    };

    const rowsFecha = [];
    regs.forEach((r) => {
      const ev = evalPorRegistro.get(r);
      rowsFecha.push({
        ...meta,
        fecha,
        horaEsperada: ev.horaEsperada,
        hora: r.hora,
        tipo: r.tipo,
        retrasoMin: ev.retrasoMin,
        extraMin: ev.extraMin,
      });
    });

    if (h) {
      // Una fila "Sin marca" por cada ranura esperada de este horario que
      // ninguna marca real haya cubierto (p. ej. una salida nunca marcada).
      const ranuraEntrada = ranurasEsperadas.find((r) => r.tipo === "ENTRADA" && r.fecha === h.fecha);
      const ranuraSalida = ranurasEsperadas.find((r) => r.tipo === "SALIDA" && r.fecha === h.fecha);
      if (ranuraEntrada && !ranuraEntrada.consumida) {
        rowsFecha.push({ ...meta, fecha, horaEsperada: h.hora_entrada, hora: "—", tipo: "SIN MARCA", retrasoMin: 0, extraMin: 0 });
      }
      if (ranuraSalida && !ranuraSalida.consumida) {
        rowsFecha.push({ ...meta, fecha, horaEsperada: h.hora_salida, hora: "—", tipo: "SIN MARCA", retrasoMin: 0, extraMin: 0 });
      }
    } else if (regs.length === 0) {
      rowsFecha.push({ ...meta, fecha, horaEsperada: "—", hora: "—", tipo: "SIN MARCA", retrasoMin: 0, extraMin: 0 });
    }

    rowsFecha.forEach((row, idx) => { row.primeraDeFecha = idx === 0; });
    filas.push(...rowsFecha);
  }

  // ── Resumen del mes (empleado seleccionado) ──
  // Retraso/extra desglosado por tipo de marca (entrada vs salida).
  let retrasoEntradaMin = 0;
  let extraEntradaMin = 0;
  let retrasoSalidaMin = 0;
  let extraSalidaMin = 0;
  let totalMarcas = 0;
  let totalSinMarca = 0;
  filas.forEach((f) => {
    if (f.tipo === "ENTRADA") {
      retrasoEntradaMin += f.retrasoMin;
      extraEntradaMin += f.extraMin;
      totalMarcas += 1;
    } else if (f.tipo === "SALIDA") {
      retrasoSalidaMin += f.retrasoMin;
      extraSalidaMin += f.extraMin;
      totalMarcas += 1;
    } else if (f.tipo === "SIN MARCA") {
      totalSinMarca += 1;
    } else {
      totalMarcas += 1; // SIN_HORARIO
    }
  });

  const feriadosMes = Object.entries(calMap).filter(
    ([fecha, i]) => fecha.startsWith(mesSel) && i.isIrrenunciable
  );
  const cumpleMes = Object.entries(calMap).filter(
    ([fecha, i]) => fecha.startsWith(mesSel) &&
      (i.cumpleanios || []).some((c) => Number(c.id_empleado) === Number(empSel))
  );

  return (
    <div className="mt-4">
      {/* Navegación de meses */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap">
          {data.meses.map((mk) => (
            <li key={mk} className={`page-item ${mesSel === mk ? "active" : ""}`}>
              <button className="page-link" onClick={() => setMesSel(mk)}>
                {nombreMes(mk)}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Tabs de empleados diferenciados */}
      <div className="bg-light border rounded-3 p-2 my-3">
        <div className="text-muted small text-center mb-2">Empleados</div>
        <ul className="nav nav-pills flex-wrap justify-content-center gap-2 mb-0">
          {data.empleados.map((e) => (
            <li key={e.id_empleado} className="nav-item">
              <button
                className={`nav-link border ${
                  empSel === e.id_empleado ? "active" : "bg-white text-dark"
                }`}
                onClick={() => setEmpSel(e.id_empleado)}
              >
                {e.nombre}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tabla en card colapsable (parte abierta) */}
      {empleado ? (
        <div className="card">
          <div
            className="card-header d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => setTablaAbierta((t) => !t)}
          >
            <span className="fw-semibold">
              {empleado.nombre} — {nombreMes(mesSel)}
            </span>
            <i className={`bi ${tablaAbierta ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
          </div>

          {tablaAbierta && (
            <div className="card-body p-0">
              {filas.length === 0 ? (
                <div className="alert alert-secondary text-center m-3">
                  Sin registros ni horarios en {nombreMes(mesSel)}.
                </div>
              ) : (
                <table className="table table-striped mb-0 align-middle">
                  <thead>
                    <tr>
                      <th>Fecha</th>
                      <th>Hora esperada</th>
                      <th>Hora marca</th>
                      <th>Tipo</th>
                      <th>Retraso</th>
                      <th>Extra</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filas.map((f, i) => (
                      <tr key={i} className={f.isIrrenunciable ? "table-warning" : ""}>
                        <td>
                          {f.primeraDeFecha && (
                            <>
                              <span className={f.isIrrenunciable ? "text-danger fw-semibold" : ""}>
                                {formatearFecha(f.fecha)}
                              </span>
                              {f.isIrrenunciable && <FeriadoIcon nombre={f.nombreFeriado} />}
                              {f.cumple && <CumpleIcon nombre={f.cumple.nombre} />}
                            </>
                          )}
                        </td>
                        <td>{formatearHora(f.horaEsperada)}</td>
                        <td>{formatearHora(f.hora)}</td>
                        <td><span className={`badge ${badgeTipo(f.tipo)}`}>{labelTipo(f.tipo)}</span></td>
                        <td className={f.retrasoMin > 0 ? "text-warning fw-semibold" : "text-muted"}>
                          {formatMin(f.retrasoMin)}
                        </td>
                        <td className={f.extraMin > 0 ? "text-success fw-semibold" : "text-muted"}>
                          {formatMin(f.extraMin)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="alert alert-secondary text-center">No hay empleados en esta sucursal.</div>
      )}

      {/* ── Resumen del mes ── */}
      {empleado && filas.length > 0 && (
        <div className="mt-4">
          <TituloResumen icon="bi-bar-chart-line-fill">Resumen del mes</TituloResumen>
          <div className="row row-cols-2 g-2">
            <StatCard icon="bi-fingerprint"   color="primary" label="Marcas"    value={totalMarcas} />
            <StatCard icon="bi-x-circle-fill" color="danger"  label="Sin marca" value={totalSinMarca} />
          </div>

          <div className="mt-3">
            <TituloResumen icon="bi-box-arrow-in-right">Entrada — respecto al horario</TituloResumen>
            <div className="row row-cols-2 g-2">
              <StatCard icon="bi-arrow-down-circle-fill" color="warning" label="Retraso entrada" value={formatMin(retrasoEntradaMin)} />
              <StatCard icon="bi-arrow-up-circle-fill"   color="success" label="Extra entrada"   value={formatMin(extraEntradaMin)} />
            </div>
          </div>

          <div className="mt-3">
            <TituloResumen icon="bi-box-arrow-right">Salida — respecto al horario</TituloResumen>
            <div className="row row-cols-2 g-2">
              <StatCard icon="bi-arrow-down-circle-fill" color="warning" label="Retraso salida" value={formatMin(retrasoSalidaMin)} />
              <StatCard icon="bi-arrow-up-circle-fill"   color="success" label="Extra salida"   value={formatMin(extraSalidaMin)} />
            </div>
          </div>

          {(feriadosMes.length > 0 || cumpleMes.length > 0) && (
            <div className="mt-3">
              <TituloResumen icon="bi-calendar3">Calendario</TituloResumen>
              <div className="row row-cols-2 g-2">
                <StatCard icon="bi-star-fill"    color="warning" label="Feriados irren." value={feriadosMes.length} />
                <StatCard icon="bi-balloon-fill" color="info"    label="Cumpleaños"      value={cumpleMes.length} />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default VisorRegistros;
