// src/components/registrar_horas_libro/SemanaTabla.jsx
import React, { useState, useEffect } from "react";
import { postHorasLibro } from "../../utils/apis/api-app/post";
import { putHorasLibro }  from "../../utils/apis/api-app/put";
import { deleteHorasLibro } from "../../utils/apis/api-app/delete";
import Alerts from "../Alerts";

const normalizarHora = (hora) => hora?.slice(0, 5) ?? "";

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

function SemanaTabla({ semana, idEmpleado, horasLibro = [], cantHoras = null, onGuardar }) {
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

      return {
        fecha:        dia.fecha,
        fechaApi,
        texto:        dia.texto,
        mes:          parseInt(mm),
        anio:         parseInt(yyyy),
        hora_entrada: registro ? normalizarHora(registro.hora_entrada) : "",
        hora_salida:  registro ? normalizarHora(registro.hora_salida)  : "",
        total_hora:   registro?.total_hora ?? null,
        existeEnBD:   !!registro
      };
    });

    setData(nuevaData);
  }, [semana, horasLibro, editando]);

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
                <th key={dia.fechaApi}>{dia.texto}</th>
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
                <td key={dia.fechaApi}>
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
                <td key={dia.fechaApi}>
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
                <td key={dia.fechaApi}>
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
    </div>
  );
}

export default SemanaTabla;