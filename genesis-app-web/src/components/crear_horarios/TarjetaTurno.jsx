// src/components/TarjetaTurno.jsx
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { getEmpleadoFiltroTurno, getFunciones, getListaSucursales, getHorariosEmpleadoFecha, getDomingosMesEmpleado } from "../../utils/apis/api-app/get";
import { putHorario } from "../../utils/apis/api-app/put";
import { postHorario } from "../../utils/apis/api-app/post";
import { deleteHorario } from "../../utils/apis/api-app/delete";
import { evaluarAvisosLaborales, esDomingo } from "../../utils/validacionesLaborales";
import Alerts from "../Alerts";
import { useBootstrapPopover } from "../../hooks/useBootstrapPopover";

// ── Helper: convierte "HH:MM" o "HH:MM:SS" a minutos desde medianoche ──
const toMin = (hora) => {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
};

// ── Detecta tipo de conflicto entre dos turnos ──
// Retorna: "overlap" | "consecutive" | null
const detectarConflicto = (entradaA, salidaA, entradaB, salidaB) => {
  let eA = toMin(entradaA), sA = toMin(salidaA);
  let eB = toMin(entradaB), sB = toMin(salidaB);

  // Manejar turno nocturno (salida < entrada → pasa medianoche)
  if (sA <= eA) sA += 1440;
  if (sB <= eB) sB += 1440;

  // Consecutivos exactos (se tocan en el límite)
  if (sA === eB || sB === eA) return "consecutive";

  // Solapamiento
  if (eA < sB && eB < sA) return "overlap";

  return null;
};

const calcularTotalHoras = (entrada, salida) => {
  if (!entrada || !salida) return "—";
  const [hE, mE] = entrada.split(":").map(Number);
  const [hS, mS] = salida.split(":").map(Number);
  let totalMin = (hS * 60 + mS) - (hE * 60 + mE);
  if (totalMin < 0) totalMin += 1440;   // turno nocturno (cruza medianoche)
  if (totalMin === 0) return "—";
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
};

// Helper para limpiar segundos
const normalizarHora = (hora) => hora ? hora.slice(0, 5) : "";

// Agrega numero a las props
const TarjetaTurno = ({ idSucursal, onGuardar, onEliminar, turno = null, prefillHoras=null, numero, fecha, idTipoTurno, obtenerResumenSemanal, obtenerFechasSemana, diaInfo, reglasLaborales }) => {
  const [empleados, setEmpleados] = useState([]);
  const [funciones, setFunciones] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [editando, setEditando] = useState(!turno); // si no hay turno, arranca en modo creación
  const [alerta, setAlerta] = useState(null);

  const [formData, setFormData] = useState({
    id_empleado: turno?.id_empleado ?? "",
    id_funcion:  turno?.id_funcion  ?? "",
    hora_entrada: normalizarHora(turno?.hora_entrada) || normalizarHora(prefillHoras?.hora_entrada),
    hora_salida:  normalizarHora(turno?.hora_salida)  || normalizarHora(prefillHoras?.hora_salida),
  });

  const [snapshot, setSnapshot] = useState(formData); // para cancelar

  const refGuardar = useBootstrapPopover({ content: "Guardar" });
  const refCancelar = useBootstrapPopover({ content: "Cancelar" });
  const refEditar = useBootstrapPopover({ content: "Editar" });
  const refEliminar = useBootstrapPopover({ content: "Eliminar" });

  const formatearMin = (min) => {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return `${h}h ${String(m).padStart(2, "0")}m`;
  };

  const [avisos, setAvisos] = useState([]);     // avisos laborales no bloqueantes (modal consolidado)
  const [validando, setValidando] = useState(false); // evaluando reglas (fetch en curso)

  // Re-sincroniza el formulario cuando cambian el turno o las horas por defecto
  // (p.ej. al navegar entre días). Solo si no se está editando, para no pisar
  // cambios que el usuario esté escribiendo.
  useEffect(() => {
    if (editando) return;
    const nuevo = {
      id_empleado:  turno?.id_empleado ?? "",
      id_funcion:   turno?.id_funcion  ?? "",
      hora_entrada: normalizarHora(turno?.hora_entrada) || normalizarHora(prefillHoras?.hora_entrada),
      hora_salida:  normalizarHora(turno?.hora_salida)  || normalizarHora(prefillHoras?.hora_salida),
    };
    setFormData(nuevo);
    setSnapshot(nuevo);
  }, [turno?.id_empleado, turno?.id_funcion, turno?.hora_entrada, turno?.hora_salida,
      prefillHoras?.hora_entrada, prefillHoras?.hora_salida]);

  // menú contexto
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPos, setMenuPos]         = useState({ x: 0, y: 0 });
  const [sucursalFiltro, setSucursalFiltro] = useState(
    idSucursal ? Number(idSucursal) : null
  );

  // ── Carga inicial ──────────────────────────────
  useEffect(() => {
    const cargar = async () => {
      const [emps, funcs, sucs] = await Promise.all([
        getEmpleadoFiltroTurno(turno ? {} : { id_sucursal: idSucursal }), // 👈 sin filtro si hay turno
        getFunciones(),
        getListaSucursales()
      ]);
      setEmpleados(emps || []);
      setFunciones(funcs || []);
      setSucursales(sucs || []);
    };
    cargar();
  }, [idSucursal]);

  // ── Recarga empleados cuando cambia función o sucursalFiltro ──
  useEffect(() => {
    if (!editando) return;
    const recargar = async () => {
      const emps = await getEmpleadoFiltroTurno({
        id_sucursal: sucursalFiltro ? Number(sucursalFiltro) : undefined,
        id_funcion:  formData.id_funcion || undefined
      });
      setEmpleados(emps || []);
      setFormData(prev => ({
        ...prev,
        id_empleado: emps.some(e => e.id_empleado === Number(prev.id_empleado))
          ? prev.id_empleado
          : ""
      }));
    };
    recargar();
  }, [formData.id_funcion, sucursalFiltro]);

  // ── Cerrar menú al hacer click fuera ──
  useEffect(() => {
    const cerrar = () => setMenuVisible(false);
    window.addEventListener("click", cerrar);
    return () => window.removeEventListener("click", cerrar);
  }, []);

  // ── Handler contexto ──
  const handleContextMenu = (e) => {
    e.preventDefault();
    setMenuPos({ x: e.clientX, y: e.clientY });
    setMenuVisible(true);
  };

 const seleccionarSucursal = (id) => {
    setSucursalFiltro(id ? Number(id) : null);
    setMenuVisible(false);
  };
  // ── Helpers ─────────────────────────────────────
  const totalHoras = calcularTotalHoras(formData.hora_entrada, formData.hora_salida);

    const nombreEmpleado = () => {
        const emp = empleados.find(e => e.id_empleado === Number(formData.id_empleado));
        return emp?.nombre ?? "—";
    };

  // ── Proyección semanal en vivo (para badge y aviso) ──
  const minutosEsteTurno =
    formData.hora_entrada && formData.hora_salida
      ? (() => {
          let t = toMin(formData.hora_salida) - toMin(formData.hora_entrada);
          if (t < 0) t += 1440;
          return t;
        })()
      : 0;

  const resumenSem = (formData.id_empleado && obtenerResumenSemanal)
    ? obtenerResumenSemanal(formData.id_empleado, {
        excluirFecha: fecha,
        excluirSucursal: Number(idSucursal),
      })
    : { minutos: 0, topeMin: null, jornada: null };

  const proyectadoMin = resumenSem.minutos + minutosEsteTurno;
  const superaTope = resumenSem.topeMin != null && proyectadoMin > resumenSem.topeMin;

  const nombreFuncion = () => {
    const fun = funciones.find(f => f.id_funcion === Number(formData.id_funcion));
    return fun?.nombre ?? "—";
  };

  const handleChange = (campo, valor) => {
    setFormData(prev => ({ ...prev, [campo]: valor }));
  };

  const handleEditar = () => {
    setSnapshot(formData); // guarda estado actual por si cancela
    setEditando(true);
  };

  const handleCancelar = () => {
    // Tarjeta nueva sin guardar (turno == null): cancelar debe quitarla,
    // no dejarla en modo vista vacía obligando a eliminarla a mano.
    if (!turno) {
      onEliminar?.();
      return;
    }
    setFormData(snapshot);
    setEditando(false);
  };

  // "YYYY-MM-DD" desplazada n días (hora local, sin desfase UTC)
  const desplazarFechaISO = (fechaISO, n) => {
    const [y, m, d] = fechaISO.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + n);
    const pad = (x) => String(x).padStart(2, "0");
    return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  };

  // Reúne los datos (con algunos fetch) y evalúa las reglas laborales.
  // Devuelve un arreglo de avisos { id, titulo, detalle } (vacío = todo OK).
  const construirAvisos = async (otrosHorarios) => {
    const idEmp = Number(formData.id_empleado);

    // Turnos contiguos para el descanso entre turnos (cualquier sucursal).
    const fechaAnterior  = desplazarFechaISO(fecha, -1);
    const fechaSiguiente = desplazarFechaISO(fecha, 1);

    // El resumen del mes solo hace falta si el rubro exige domingos libres y
    // el turno cae domingo (única acción que afecta los domingos libres).
    const necesitaMes = reglasLaborales?.requiere_domingos_libres && esDomingo(fecha);

    const [turnosDiaAnterior, turnosDiaSiguiente, resumenMes] = await Promise.all([
      getHorariosEmpleadoFecha(idEmp, fechaAnterior),
      getHorariosEmpleadoFecha(idEmp, fechaSiguiente),
      necesitaMes
        ? getDomingosMesEmpleado(idEmp, Number(fecha.slice(0, 4)), Number(fecha.slice(5, 7)))
        : Promise.resolve(null),
    ]);

    const fechasSemanaEmpleado = obtenerFechasSemana ? obtenerFechasSemana(idEmp) : new Set();

    return evaluarAvisosLaborales({
      nombre: nombreEmpleado(),
      fecha,
      entrada: formData.hora_entrada,
      salida:  formData.hora_salida,
      esEdicion: !!turno,
      idSucursal,
      otrosHorariosDelDia: otrosHorarios || [],
      turnosDiaAnterior:   turnosDiaAnterior || [],
      turnosDiaSiguiente:  turnosDiaSiguiente || [],
      fechasSemanaEmpleado,
      diaInfo: diaInfo || {},
      reglasLaborales: reglasLaborales || {},
      resumenMes,
      jornadaSemanal: resumenSem.topeMin != null
        ? { superaTope, proyectadoMin, topeMin: resumenSem.topeMin }
        : null,
    });
  };

  const handleGuardar = async (forzar = false) => {
    setAlerta(null);

    // ── Validar campos vacíos ── (siempre bloquea)
    if (!formData.id_empleado || !formData.id_funcion || !formData.hora_entrada || !formData.hora_salida) {
      setAlerta({ tipo: "danger", mensaje: "Debes completar todos los campos antes de guardar." });
      return;
    }

    // ── Validar conflictos (TODAS las sucursales, incluyendo la actual) ──
    // El solapamiento SIEMPRE bloquea, incluso al "Guardar de todas formas".
    let otrosHorarios = [];
    try {
      otrosHorarios = await getHorariosEmpleadoFecha(
        Number(formData.id_empleado),
        fecha
      );

      for (const otro of otrosHorarios) {
        // Si es edición del mismo registro, saltar
        if (turno && otro.id_sucursal === Number(idSucursal)) continue;

        const conflicto = detectarConflicto(
          formData.hora_entrada, formData.hora_salida,
          otro.hora_entrada,     otro.hora_salida
        );

        if (conflicto === "overlap") {
          setAlerta({
            tipo: "danger",
            mensaje: `El empleado ya tiene un turno en ${otro.nombre_sucursal} de ${otro.hora_entrada.slice(0,5)} a ${otro.hora_salida.slice(0,5)} que se superpone. No se puede guardar.`
          });
          return;
        }

        if (conflicto === "consecutive") {
          setAlerta({
            tipo: "warning",
            mensaje: `Atención: el empleado ya tiene un turno en ${otro.nombre_sucursal} de ${otro.hora_entrada.slice(0,5)} a ${otro.hora_salida.slice(0,5)} consecutivo a este.`
          });
        }
      }
    } catch (err) {
      console.error("Error validando conflictos:", err);
    }

    // ── Avisos laborales NO bloqueantes (modal consolidado) ──
    // Solo en el primer intento; al confirmar el modal se reintenta con forzar=true.
    if (!forzar) {
      try {
        setValidando(true);
        const nuevosAvisos = await construirAvisos(otrosHorarios);
        if (nuevosAvisos.length > 0) {
          setAvisos(nuevosAvisos);
          return;
        }
      } catch (err) {
        console.error("Error evaluando reglas laborales:", err);
      } finally {
        setValidando(false);
      }
    }

    // ── Guardar ──
    if (turno) {
      try {
        await putHorario({
          id_empleado:  turno.id_empleado,
          id_sucursal:  Number(idSucursal),
          fecha,
          hora_entrada: formData.hora_entrada,
          hora_salida:  formData.hora_salida,
          id_funcion:   Number(formData.id_funcion),
          ...(Number(formData.id_empleado) !== turno.id_empleado && {
            id_empleado_nuevo: Number(formData.id_empleado)
          })
        });
      } catch (err) {
        setAlerta({
          tipo: "danger",
          mensaje: err.message || "Error al actualizar el horario. Intenta nuevamente." // 👈
        });
        return;
      }
    } else {
      try {
        const creado = await postHorario({
          id_empleado:   Number(formData.id_empleado),
          id_sucursal:   Number(idSucursal),
          fecha,
          n_personal:    numero,
          hora_entrada:  formData.hora_entrada,
          hora_salida:   formData.hora_salida,
          id_tipo_turno: idTipoTurno,
          id_funcion:    Number(formData.id_funcion)
        });
        onGuardar?.({ ...formData, totalHoras, id_empleado: creado.id_empleado });
        setEditando(false);
        setAvisos([]);
        return;
      } catch {
        setAlerta({ tipo: "danger", mensaje: "Error al crear el horario. Es posible que el empleado ya tenga un turno asignado para este día en esta sucursal." }); // 👈
        return;
      }
    }

    onGuardar?.({ ...formData, totalHoras });
    setEditando(false);
    setAvisos([]);
  };

  // ── Render ──────────────────────────────────────
  return (
    // padding:0 neutraliza la regla global `.card { padding: 2em }` (App.css),
    // que en la columna estrecha de TurnosDia (1024px) roba demasiado ancho.
    <div className="card border mb-2 shadow-sm" style={{ padding: 0 }}>
      {/* NÚMERO DE TARJETA */}
      <div className="card-header py-1 px-2 bg-light d-flex align-items-center">
        <span className="fw-semibold small text-muted">
          N° {numero}
        </span>
      </div>

      {/* ALERTA */}
      {alerta && (
        <Alerts
          tipo={alerta.tipo}
          mensaje={alerta.mensaje}
          onClose={() => setAlerta(null)}
        />
      )}

      <div className="card-body p-2">
        <div className="d-flex flex-column gap-2 text-start">

          {/* EMPLEADO */}
          <div
            style={{ position: "relative" }}
            className="d-flex align-items-center gap-2"
          >
            <label className="form-label small mb-0 fw-semibold" style={{ minWidth: 64, flexShrink: 0, lineHeight: 1.1 }}>
              Empleado:
              {/* indicador de sucursal filtrada */}
              {sucursalFiltro !== idSucursal && (
                <span
                  className="badge ms-1"
                  style={{
                    fontSize: "0.6rem",
                    whiteSpace: "normal",
                    backgroundColor: sucursalFiltro
                      ? sucursales.find(s => s.id_sucursal === sucursalFiltro)?.codigo_css ?? "#6c757d"
                      : "#6c757d"
                  }}
                >
                  {sucursalFiltro
                    ? sucursales.find(s => s.id_sucursal === sucursalFiltro)?.nombre
                    : "Todas"}
                </span>
              )}
            </label>

            {editando ? (
              <>
                <select
                  className="form-select form-select-sm"
                  style={{ flex: 1, minWidth: 0 }}
                  value={formData.id_empleado}
                  onChange={e => handleChange("id_empleado", e.target.value)}
                  onContextMenu={handleContextMenu}
                  title="Click derecho para filtrar por sucursal"
                >
                  <option value="">Seleccione</option>
                  {empleados.map(e => (
                    <option key={e.id_empleado} value={e.id_empleado}>
                      {e.nombre}
                    </option>
                  ))}
                </select>

                {/* Menú contextual */}
                {menuVisible && (
                  <ul
                    className="list-group shadow"
                    style={{
                      position: "fixed",
                      top: menuPos.y,
                      left: menuPos.x,
                      zIndex: 9999,
                      minWidth: 160,
                      cursor: "pointer"
                    }}
                  >
                    <li
                      className={`list-group-item list-group-item-action small py-1 ${!sucursalFiltro ? "active" : ""}`}
                      onClick={() => seleccionarSucursal(null)}
                    >
                      Todas las sucursales
                    </li>
                    {sucursales.map(s => (
                      <li
                        key={s.id_sucursal}
                        className="list-group-item list-group-item-action small py-1 d-flex align-items-center gap-2"
                        style={{
                          borderLeft: `4px solid ${s.codigo_css || "#ccc"}`,
                          backgroundColor: sucursalFiltro === s.id_sucursal ? s.codigo_css + "33" : "" // 33 = 20% opacidad
                        }}
                        onClick={() => seleccionarSucursal(s.id_sucursal)}
                      >
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: s.codigo_css || "#ccc",
                            flexShrink: 0
                          }}
                        />
                        {s.nombre}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <span className="small text-truncate flex-grow-1">{nombreEmpleado()}</span>
            )}
          </div>

          {/* FUNCIÓN */}
          <div className="d-flex align-items-center gap-2">
            <label className="form-label small mb-0 fw-semibold" style={{ whiteSpace: "nowrap", width: 64, flexShrink: 0 }}>Función:</label>
            {editando ? (
              <select
                className="form-select form-select-sm"
                style={{ flex: 1, minWidth: 0 }}
                value={formData.id_funcion}
                onChange={e => handleChange("id_funcion", e.target.value)}
              >
                <option value="">Seleccione</option>
                {funciones.map(f => (
                  <option key={f.id_funcion} value={f.id_funcion}>
                    {f.nombre}
                  </option>
                ))}
              </select>
            ) : (
              <span className="small text-truncate flex-grow-1">{nombreFuncion()}</span>
            )}
          </div>

          {/* HORA ENTRADA */}
          <div className="d-flex align-items-center gap-2">
            <label className="form-label small mb-0 fw-semibold" style={{ whiteSpace: "nowrap", width: 64, flexShrink: 0 }}>Entrada:</label>
            {editando ? (
              <input
                type="time"
                className="form-control form-control-sm"
                style={{ flex: 1, minWidth: 0 }}
                value={formData.hora_entrada}
                onChange={e => handleChange("hora_entrada", e.target.value)}
              />
            ) : (
              <span className="small">{formData.hora_entrada || "—"}</span>
            )}
          </div>

          {/* HORA SALIDA */}
          <div className="d-flex align-items-center gap-2">
            <label className="form-label small mb-0 fw-semibold" style={{ whiteSpace: "nowrap", width: 64, flexShrink: 0 }}>Salida:</label>
            {editando ? (
              <input
                type="time"
                className="form-control form-control-sm"
                style={{ flex: 1, minWidth: 0 }}
                value={formData.hora_salida}
                onChange={e => handleChange("hora_salida", e.target.value)}
              />
            ) : (
              <span className="small">{formData.hora_salida || "—"}</span>
            )}
          </div>

          {/* TOTAL HORAS */}
          <div className="d-flex align-items-center gap-2">
            <label className="form-label small mb-0 fw-semibold" style={{ whiteSpace: "nowrap", width: 64, flexShrink: 0 }}>Total:</label>
            <span className="small fw-bold text-primary">
              {totalHoras}
            </span>
            {editando && resumenSem.topeMin != null && formData.id_empleado && (
              <span
                className={`badge ${superaTope ? "bg-danger" : "bg-secondary"}`}
                style={{ fontSize: "0.6rem" }}
                title="Acumulado semanal proyectado / tope de jornada"
              >
                {formatearMin(proyectadoMin)} / {formatearMin(resumenSem.topeMin)}
              </span>
            )}
          </div>

          {/* BOTONES */}
          <div className="d-flex gap-1 justify-content-end align-items-center pt-1 mt-1 border-top">
            {editando ? (
              <>
                <button
                  ref={refGuardar}
                  className="btn btn-success btn-sm"
                  onClick={() => handleGuardar()}
                  disabled={validando}
                >
                  {validando
                    ? <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                    : <i className="bi bi-check-lg"></i>}
                </button>
                <button
                  ref={refCancelar}
                  className="btn btn-secondary btn-sm"
                  onClick={handleCancelar}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </>
            ) : (
              <>
                <button
                  ref={refEditar}
                  className="btn btn-outline-warning btn-sm"
                  onClick={handleEditar}
                >
                  <i className="bi bi-pencil"></i>
                </button>
                <button
                  ref={refEliminar}
                  className="btn btn-outline-danger btn-sm"
                  onClick={async () => {
                    // Solo llama a la API si es un turno existente (no uno nuevo sin guardar)
                    if (turno) {
                      try {
                        await deleteHorario(
                          turno.id_empleado,
                          Number(idSucursal),
                          fecha
                        );
                      } catch (err) {
                        console.error("Error al eliminar horario:", err);
                        return;
                      }
                    }
                    onEliminar?.(); // 👈 avisa al padre para quitar la tarjeta del estado
                  }}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </>
            )}
          </div>

        </div>
      </div>
      {avisos.length > 0 && createPortal(
        // Portal a document.body: la tarjeta vive dentro de la columna
        // "Turnos horario" (.groupbox-sticky, position: sticky), que crea su
        // propio stacking context y queda pintada antes que "Detalle horario"
        // en el DOM. Sin el portal, este modal quedaba atrapado detrás de esa
        // columna sin importar el z-index.
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setAvisos([])}
        >
          <div
            className="modal-dialog modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="bi bi-exclamation-triangle-fill text-warning me-2" />
                  Advertencias laborales{avisos.length > 1 ? ` (${avisos.length})` : ""}
                </h5>
                <button type="button" className="btn-close" onClick={() => setAvisos([])} />
              </div>
              <div className="modal-body">
                <p className="mb-2 small text-muted">
                  El turno de <strong>{nombreEmpleado()}</strong> no cumple{" "}
                  {avisos.length === 1 ? "la siguiente regla" : "las siguientes reglas"}.
                  Puedes guardar de todas formas.
                </p>
                <ul className="list-group list-group-flush">
                  {avisos.map((a) => (
                    <li key={a.id} className="list-group-item px-0">
                      <div className="fw-semibold">
                        <i className="bi bi-exclamation-circle-fill text-warning me-2" />
                        {a.titulo}
                      </div>
                      <div className="small text-muted ms-4">{a.detalle}</div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="modal-footer">
                <button className="btn btn-outline-secondary" onClick={() => setAvisos([])}>
                  Cancelar
                </button>
                <button
                  className="btn btn-warning"
                  onClick={() => handleGuardar(true)}
                >
                  Guardar de todas formas
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default TarjetaTurno;