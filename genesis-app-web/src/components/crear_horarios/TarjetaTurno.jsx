// src/components/TarjetaTurno.jsx
import React, { useState, useEffect } from "react";
import { getEmpleadoFiltroTurno, getFunciones, getListaSucursales } from "../../utils/apis/api-app/get";
import { putHorario } from "../../utils/apis/api-app/put";
import { postHorario } from "../../utils/apis/api-app/post";
import { deleteHorario } from "../../utils/apis/api-app/delete";

const calcularTotalHoras = (entrada, salida) => {
  if (!entrada || !salida) return "—";
  const [hE, mE] = entrada.split(":").map(Number);
  const [hS, mS] = salida.split(":").map(Number);
  const totalMin = (hS * 60 + mS) - (hE * 60 + mE);
  if (totalMin <= 0) return "—";
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
};

// Helper para limpiar segundos
const normalizarHora = (hora) => hora ? hora.slice(0, 5) : "";

// Agrega numero a las props
const TarjetaTurno = ({ idSucursal, onGuardar, onEliminar, turno = null, numero, fecha, idTipoTurno }) => {

  const [empleados, setEmpleados] = useState([]);
  const [funciones, setFunciones] = useState([]);
  const [sucursales, setSucursales] = useState([]);
  const [editando, setEditando] = useState(!turno); // si no hay turno, arranca en modo creación

  const [formData, setFormData] = useState({
    id_empleado: turno?.id_empleado ?? "",
    id_funcion:  turno?.id_funcion  ?? "",
    hora_entrada: normalizarHora(turno?.hora_entrada), // 👈 "08:00:00" → "08:00"
    hora_salida:  normalizarHora(turno?.hora_salida),  // 👈
  });

  const [snapshot, setSnapshot] = useState(formData); // para cancelar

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
    setFormData(snapshot);
    setEditando(false);
  };

  const handleGuardar = async () => {
    if (!formData.id_empleado || !formData.id_funcion || !formData.hora_entrada || !formData.hora_salida) return;

    // Si es un turno existente → PUT
    if (turno) {
      // ── Turno existente → PUT ──
      try {
        await putHorario({
          id_empleado: turno.id_empleado,
          id_sucursal: Number(idSucursal),
          fecha,
          hora_entrada: formData.hora_entrada,
          hora_salida:  formData.hora_salida,
          id_funcion:   Number(formData.id_funcion),
          ...(Number(formData.id_empleado) !== turno.id_empleado && {
            id_empleado_nuevo: Number(formData.id_empleado)
          })
        });
      } catch (err) {
        console.error("Error al actualizar horario:", err);
        return;
      }
    } else {
      // ── Turno nuevo → POST ──
      try {
        const creado = await postHorario({
          id_empleado:   Number(formData.id_empleado),
          id_sucursal:   Number(idSucursal),
          fecha,
          n_personal:    numero,              // número de tarjeta como n_personal
          hora_entrada:  formData.hora_entrada,
          hora_salida:   formData.hora_salida,
          id_tipo_turno: idTipoTurno,
          id_funcion:    Number(formData.id_funcion)
        });

        // Avisa al padre con el turno recién creado para que actualice su estado
        onGuardar?.({ ...formData, totalHoras, id_empleado: creado.id_empleado });
        setEditando(false);
        return;

      } catch (err) {
        console.error("Error al crear horario:", err);
        return;
      }
    }

    onGuardar?.({ ...formData, totalHoras });
    setEditando(false);
  };

  // ── Render ──────────────────────────────────────
  return (
    <div className="card border mb-2 shadow-sm">
      {/* NÚMERO DE TARJETA */}
      <div className="card-header py-1 px-3 bg-light d-flex align-items-center">
        <span className="fw-semibold small text-muted">
          N° {numero}
        </span>
      </div>
      <div className="card-body py-2 px-3">
        <div className="row g-2 align-items-center">

          {/* EMPLEADO */}
          <div className="col-md-3" style={{ position: "relative" }}>
            <label className="form-label small mb-0 fw-semibold">
              Empleado
              {/* indicador de sucursal filtrada */}
              {sucursalFiltro !== idSucursal && (
                <span
                  className="badge ms-1"
                  style={{
                    fontSize: "0.65rem",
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
              <div className="form-control-plaintext form-control-sm">{nombreEmpleado()}</div>
            )}
          </div>

          {/* FUNCIÓN */}
          <div className="col-md-3">
            <label className="form-label small mb-0 fw-semibold">Función</label>
            {editando ? (
              <select
                className="form-select form-select-sm"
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
              <div className="form-control-plaintext form-control-sm">{nombreFuncion()}</div>
            )}
          </div>

          {/* HORA ENTRADA */}
          <div className="col-md-2">
            <label className="form-label small mb-0 fw-semibold">Entrada</label>
            {editando ? (
              <input
                type="time"
                className="form-control form-control-sm"
                value={formData.hora_entrada}
                onChange={e => handleChange("hora_entrada", e.target.value)}
              />
            ) : (
              <div className="form-control-plaintext form-control-sm">{formData.hora_entrada || "—"}</div>
            )}
          </div>

          {/* HORA SALIDA */}
          <div className="col-md-2">
            <label className="form-label small mb-0 fw-semibold">Salida</label>
            {editando ? (
              <input
                type="time"
                className="form-control form-control-sm"
                value={formData.hora_salida}
                onChange={e => handleChange("hora_salida", e.target.value)}
              />
            ) : (
              <div className="form-control-plaintext form-control-sm">{formData.hora_salida || "—"}</div>
            )}
          </div>

          {/* TOTAL HORAS */}
          <div className="col-md-1">
            <label className="form-label small mb-0 fw-semibold">Total</label>
            <div className="form-control-plaintext form-control-sm fw-bold text-primary">
              {totalHoras}
            </div>
          </div>

          {/* BOTONES */}
          <div className="col-md-1 d-flex gap-1 justify-content-end align-items-end pb-1">
            {editando ? (
              <>
                <button
                  className="btn btn-success btn-sm"
                  title="Guardar"
                  onClick={handleGuardar}
                >
                  <i className="bi bi-check-lg"></i>
                </button>
                <button
                  className="btn btn-secondary btn-sm"
                  title="Cancelar"
                  onClick={handleCancelar}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-outline-warning btn-sm"
                  title="Editar"
                  onClick={handleEditar}
                >
                  <i className="bi bi-pencil"></i>
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  title="Eliminar"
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
    </div>
  );
};

export default TarjetaTurno;