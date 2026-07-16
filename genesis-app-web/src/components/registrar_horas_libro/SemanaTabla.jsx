// src/components/registrar_horas_libro/SemanaTabla.jsx
import React, { useState, useEffect, useRef } from "react";
import { postHorasLibro } from "../../utils/apis/api-app/post";
import { putHorasLibro }  from "../../utils/apis/api-app/put";
import { deleteHorasLibro } from "../../utils/apis/api-app/delete";
import Alerts from "../Alerts";

const normalizarHora = (hora) => hora?.slice(0, 5) ?? "";

// Formatea minutos a "Xh Ym" (0 → "0h")
const formatDiff = (min) => {
  if (min <= 0) return "0h";
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h > 0 ? h + "h " : ""}${m > 0 ? m + "m" : ""}`.trim() || "0h";
};

// ── Icono genérico con popover (hover/focus) ──
function IconoPopover({ icon, className = "", style = {}, title = "", content, ariaLabel }) {
  const ref     = useRef(null);
  const instRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (instRef.current) {
      try { instRef.current.dispose(); } catch (e) {}
      instRef.current = null;
    }

    if (window.bootstrap && window.bootstrap.Popover) {
      instRef.current = new window.bootstrap.Popover(el, {
        title,
        content,
        html:      true,
        trigger:   "hover focus",
        placement: "top",
        container: "body",
      });
    }

    return () => {
      if (instRef.current) {
        try { instRef.current.dispose(); } catch (e) {}
        instRef.current = null;
      }
    };
  }, [title, content]);

  return (
    <i
      ref={ref}
      className={`bi ${icon} ms-1 ${className}`}
      style={{ cursor: "pointer", ...style }}
      tabIndex={0}
      role="button"
      aria-label={ariaLabel ?? title}
    ></i>
  );
}

// ── Reloj: horario establecido ──
function HorarioIcon({ horario }) {
  const content = `
    <div class="text-start small">
      <div><strong>Entrada:</strong> ${horario.hora_entrada}</div>
      <div><strong>Salida:</strong> ${horario.hora_salida}</div>
      <div><strong>Total:</strong> ${normalizarHora(horario.total_hora)}</div>
    </div>`;
  return (
    <IconoPopover
      icon="bi-clock-history"
      className="text-primary"
      title="Horario establecido"
      content={content}
    />
  );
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

// ── Pastel: cumpleaños del empleado ──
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

const calcularTotalSemana = (dias) => {
  let totalMin = 0;
  dias.forEach(d => {
    if (d.total_hora) {
      const [h, m] = d.total_hora.split(":").map(Number);
      totalMin += h * 60 + m;
    }
  });
  if (totalMin === 0) return "—";
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
};

const toMin = (hora) => {
  if (!hora) return 0;
  const partes = hora.split(":").map(Number);
  return partes[0] * 60 + (partes[1] ?? 0);
};

const calcularTotal = (entrada, salida) => {
  if (!entrada || !salida) return null;
  let diff = toMin(salida) - toMin(entrada);
  if (diff <= 0) diff += 1440; // nocturno
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:00`;
};

function SemanaTabla({ semana, idEmpleado, horasLibro = [], horarios = [], cantHoras = null, onGuardar }) {
  const [data, setData]           = useState([]);
  const [editando, setEditando]   = useState(false);
  const [snapshot, setSnapshot]   = useState([]);
  const [alerta, setAlerta]       = useState(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!semana?.dias) return;
    if (editando) return;

    const nuevaData = semana.dias.map(dia => {
      const [dd, mm, yyyy] = dia.fecha.split("/");
      const fechaApi = `${yyyy}-${mm}-${dd}`;
      const registro = horasLibro.find(r => r.fecha === fechaApi);
      const horario  = horarios.find(h => h.fecha === fechaApi);
      const cumple   = (dia.cumpleanios || []).find(
        c => Number(c.id_empleado) === Number(idEmpleado)
      ) || null;

      return {
        fecha:           dia.fecha,
        fechaApi,
        texto:           dia.texto,
        mes:             parseInt(mm),
        anio:            parseInt(yyyy),
        hora_entrada:    registro ? normalizarHora(registro.hora_entrada) : "",
        hora_salida:     registro ? normalizarHora(registro.hora_salida)  : "",
        total_hora:      registro?.total_hora ?? null,
        existeEnBD:      !!registro,
        horario:         horario ? {
          hora_entrada: normalizarHora(horario.hora_entrada),
          hora_salida:  normalizarHora(horario.hora_salida),
          total_hora:   horario.total_hora
        } : null,
        isIrrenunciable: !!dia.isIrrenunciable,
        nombreFeriado:   dia.nombreFeriado ?? null,
        cumple
      };
    });

    setData(nuevaData);
  }, [semana, horasLibro, horarios, idEmpleado, editando]);

  // ── Detectar semana con múltiples meses ──
  const mesesEnSemana    = [...new Set(data.map(d => `${d.anio}-${d.mes}`))];
  const esSemanaMultiple = mesesEnSemana.length > 1;

  // ── Totales por mes ──
  const totalesPorMes = {};
  mesesEnSemana.forEach(key => {
    const diasDelMes = data.filter(d => `${d.anio}-${d.mes}` === key && d.total_hora);
    let totalMin = 0;
    diasDelMes.forEach(d => {
      const [h, m] = d.total_hora.split(":").map(Number);
      totalMin += h * 60 + m;
    });
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    totalesPorMes[key] = totalMin > 0 ? `${h}h ${m > 0 ? m + "m" : ""}`.trim() : "—";
  });

  const totalSemana = calcularTotalSemana(data.filter(d => d.total_hora));

  const nombreMes = (key) => {
    const [yyyy, mm] = key.split("-");
    return new Date(parseInt(yyyy), parseInt(mm) - 1, 1)
      .toLocaleDateString("es-ES", { month: "long" })
      .replace(/^\w/, c => c.toUpperCase());
  };

  // ── Horas extra de la semana ──
  const limiteMin   = toMin(cantHoras);
  const totalMinNum = data.reduce((acc, d) => acc + (d.total_hora ? toMin(d.total_hora) : 0), 0);
  const extraMin    = limiteMin > 0 && totalMinNum > limiteMin ? totalMinNum - limiteMin : 0;
  const horasExtra  = extraMin > 0
    ? `${Math.floor(extraMin / 60)}h ${extraMin % 60 > 0 ? (extraMin % 60) + "m" : ""}`.trim()
    : "—";

  // ── Cumplimiento del horario establecido (por día con registro real) ──
  // Se comparan entrada y salida por separado contra el horario, de modo que
  // un atraso en la entrada y un extra en la salida NO se anulen entre sí.
  const diffHorario = (d) => {
    if (!d.horario || !d.existeEnBD || !d.hora_entrada || !d.hora_salida) {
      return { atraso: 0, extra: 0 };
    }
    let atraso = 0; // minutos de atraso (entrada tarde o salida temprana)
    let extra  = 0; // minutos extra (entrada temprana o salida tardía)

    // Entrada: positivo = llegó tarde (atraso); negativo = llegó antes (extra)
    const diffEntrada = toMin(d.hora_entrada) - toMin(d.horario.hora_entrada);
    if (diffEntrada > 0)      atraso += diffEntrada;
    else if (diffEntrada < 0) extra  += -diffEntrada;

    // Salida: positivo = salió después (extra); negativo = salió antes (atraso)
    const diffSalida = toMin(d.hora_salida) - toMin(d.horario.hora_salida);
    if (diffSalida > 0)      extra  += diffSalida;
    else if (diffSalida < 0) atraso += -diffSalida;

    return { atraso, extra };
  };

  // Un día se resalta como incumplido cuando hay atraso (entrada tarde o salida temprana).
  const incumplido = (d) => diffHorario(d).atraso > 0;

  let atrasoMin = 0;   // minutos por debajo del horario
  let extraHorMin = 0; // minutos por encima del horario
  data.forEach(d => {
    const { atraso, extra } = diffHorario(d);
    atrasoMin   += atraso;
    extraHorMin += extra;
  });

  const hayHorario = data.some(d => d.horario);

  // ── Handlers ──
  const handleEditar = () => {
    setSnapshot(data.map(d => ({ ...d })));
    setEditando(true);
    setAlerta(null);
  };

  const handleCancelar = () => {
    setData(snapshot);
    setEditando(false);
    setAlerta(null);
  };

  const handleChange = (fechaApi, campo, valor) => {
    setData(prev => prev.map(d => {
      if (d.fechaApi !== fechaApi) return d;
      const nuevo = { ...d, [campo]: valor };
      nuevo.total_hora = calcularTotal(nuevo.hora_entrada, nuevo.hora_salida);
      return nuevo;
    }));
  };

  const handleGuardar = async () => {
    setGuardando(true);
    setAlerta(null);
    try {
      for (const dia of data) {
        const tieneEntrada = !!dia.hora_entrada;
        const tieneSalida  = !!dia.hora_salida;
        const snap         = snapshot.find(s => s.fechaApi === dia.fechaApi);

        if (!tieneEntrada && !tieneSalida && dia.existeEnBD) {
          await deleteHorasLibro(idEmpleado, dia.fechaApi);
          continue;
        }

        if (!tieneEntrada && !tieneSalida) continue;

        if (tieneEntrada !== tieneSalida) {
          setAlerta({ tipo: "warning", mensaje: `El día ${dia.texto} tiene solo entrada o solo salida.` });
          setGuardando(false);
          return;
        }

        const cambioEntrada = dia.hora_entrada !== snap?.hora_entrada;
        const cambioSalida  = dia.hora_salida  !== snap?.hora_salida;
        if (!cambioEntrada && !cambioSalida) continue;

        if (dia.existeEnBD) {
          await putHorasLibro({
            id_empleado:  idEmpleado,
            fecha:        dia.fechaApi,
            hora_entrada: dia.hora_entrada,
            hora_salida:  dia.hora_salida
          });
        } else {
          await postHorasLibro({
            id_empleado:  idEmpleado,
            fecha:        dia.fechaApi,
            hora_entrada: dia.hora_entrada,
            hora_salida:  dia.hora_salida
          });
        }
      }

      const horasActualizadas = data
        .filter(d => d.hora_entrada && d.hora_salida)
        .map(d => ({
          fecha:        d.fechaApi,
          hora_entrada: d.hora_entrada + ":00",
          hora_salida:  d.hora_salida  + ":00",
          total_hora:   d.total_hora
        }));
      onGuardar?.(idEmpleado, horasActualizadas);

      setAlerta({ tipo: "success", mensaje: "Horas guardadas correctamente." });
      setEditando(false);
    } catch (err) {
      setAlerta({ tipo: "danger", mensaje: "Error al guardar. Intenta nuevamente." });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="mb-4">
      {alerta && (
        <Alerts tipo={alerta.tipo} mensaje={alerta.mensaje} onClose={() => setAlerta(null)} />
      )}

      {/* Botones */}
      <div className="d-flex justify-content-end gap-2 mb-2">
        {!editando ? (
          <button className="btn btn-outline-warning btn-sm" onClick={handleEditar}>
            <i className="bi bi-pencil me-1"></i> Editar
          </button>
        ) : (
          <>
            <button className="btn btn-success btn-sm" onClick={handleGuardar} disabled={guardando}>
              <i className="bi bi-save me-1"></i> {guardando ? "Guardando..." : "Guardar"}
            </button>
            <button className="btn btn-secondary btn-sm" onClick={handleCancelar}>
              <i className="bi bi-x-lg me-1"></i> Cancelar
            </button>
          </>
        )}
      </div>

      <div className="table-responsive">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-light">
            <tr>
              <th>DÍA</th>
              {data.map(dia => (
                <th key={dia.fechaApi} className={dia.isIrrenunciable ? "table-danger" : ""}>
                  {dia.texto}
                  {dia.horario && <HorarioIcon horario={dia.horario} />}
                  {dia.isIrrenunciable && <FeriadoIcon nombre={dia.nombreFeriado} />}
                  {dia.cumple && <CumpleIcon nombre={dia.cumple.nombre} />}
                </th>
              ))}
              {esSemanaMultiple && mesesEnSemana.map(key => (
                <th key={key} className="table-secondary" style={{ fontSize: "0.8rem", minWidth: 80 }}>
                  Total {nombreMes(key)}
                </th>
              ))}
              <th className="fw-bold">TOTAL SEMANA</th>
              {/* 👇 Solo mostrar columna si hay jornada con límite */}
              {limiteMin > 0 && (
                <th className="fw-bold text-danger">HORAS EXTRA</th>
              )}
            </tr>
          </thead>
          <tbody>

            {/* ENTRADA */}
            <tr>
              <th>ENTRADA</th>
              {data.map(dia => (
                <td key={dia.fechaApi} className={incumplido(dia) ? "table-warning" : ""}>
                  {editando ? (
                    <input
                      type="time"
                      className="form-control form-control-sm text-center"
                      value={dia.hora_entrada}
                      onChange={e => handleChange(dia.fechaApi, "hora_entrada", e.target.value)}
                    />
                  ) : (
                    dia.hora_entrada || <span className="text-muted">—</span>
                  )}
                </td>
              ))}
              {esSemanaMultiple && mesesEnSemana.map(key => (
                <td key={key} rowSpan="3" className="fw-bold align-middle table-secondary" style={{ fontSize: "0.85rem" }}>
                  {totalesPorMes[key]}
                </td>
              ))}
              <td rowSpan="3" className="fw-bold align-middle fs-6">{totalSemana}</td>
              {/* 👇 Horas extra con rowSpan 3 */}
              {limiteMin > 0 && (
                <td rowSpan="3" className="fw-bold align-middle fs-6 text-danger">
                  {horasExtra}
                </td>
              )}
            </tr>

            {/* SALIDA */}
            <tr>
              <th>SALIDA</th>
              {data.map(dia => (
                <td key={dia.fechaApi} className={incumplido(dia) ? "table-warning" : ""}>
                  {editando ? (
                    <input
                      type="time"
                      className="form-control form-control-sm text-center"
                      value={dia.hora_salida}
                      onChange={e => handleChange(dia.fechaApi, "hora_salida", e.target.value)}
                    />
                  ) : (
                    dia.hora_salida || <span className="text-muted">—</span>
                  )}
                </td>
              ))}
            </tr>

            {/* TOTAL */}
            <tr>
              <th>TOTAL</th>
              {data.map(dia => (
                <td key={dia.fechaApi} className={incumplido(dia) ? "table-warning" : ""}>
                  {dia.total_hora
                    ? normalizarHora(dia.total_hora)
                    : <span className="text-muted">—</span>
                  }
                </td>
              ))}
            </tr>

          </tbody>
        </table>
      </div>

      {/* ── Diferencia respecto al horario establecido ── */}
      {hayHorario && (
        <div className="d-flex flex-wrap gap-2 align-items-center small">
          <span className="text-muted">
            <i className="bi bi-clock-history me-1"></i>Respecto al horario:
          </span>
          <span className="badge bg-warning text-dark">
            <i className="bi bi-arrow-down-short"></i> Atraso: {formatDiff(atrasoMin)}
          </span>
          <span className="badge bg-success">
            <i className="bi bi-arrow-up-short"></i> Extra: {formatDiff(extraHorMin)}
          </span>
        </div>
      )}
    </div>
  );
}

export default SemanaTabla;