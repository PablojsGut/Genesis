// src/components/TarjetaTurno.jsx
import React, { useState, useEffect } from "react";
import { getEmpleadoFiltroTurno, getFunciones } from "../../utils/apis/api-app/get";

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

const TarjetaTurno = ({ idSucursal, onGuardar, onEliminar, turno = null }) => {

  const [empleados, setEmpleados] = useState([]);
  const [funciones, setFunciones] = useState([]);
  const [editando, setEditando] = useState(!turno); // si no hay turno, arranca en modo creación

  const [formData, setFormData] = useState({
    id_empleado: turno?.id_empleado ?? "",
    id_funcion:  turno?.id_funcion  ?? "",
    hora_entrada: turno?.hora_entrada ?? "",
    hora_salida:  turno?.hora_salida  ?? "",
  });

  const [snapshot, setSnapshot] = useState(formData); // para cancelar

  // ── Carga de datos ──────────────────────────────
    useEffect(() => {
        const cargar = async () => {
            const [emps, funcs] = await Promise.all([
            getEmpleadoFiltroTurno({ id_sucursal: idSucursal }),
            getFunciones()
            ]);
            setEmpleados(emps || []);
            setFunciones(funcs || []);
        };
        cargar();
    }, [idSucursal]);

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

  const handleGuardar = () => {
    if (!formData.id_empleado || !formData.id_funcion || !formData.hora_entrada || !formData.hora_salida) return;
    onGuardar?.({ ...formData, totalHoras });
    setEditando(false);
  };

  // ── Render ──────────────────────────────────────
  return (
    <div className="card border mb-2 shadow-sm">
      <div className="card-body py-2 px-3">

        <div className="row g-2 align-items-center">

          {/* EMPLEADO */}
          <div className="col-md-3">
            <label className="form-label small mb-0 fw-semibold">Empleado</label>
            {editando ? (
              <select
                className="form-select form-select-sm"
                value={formData.id_empleado}
                onChange={e => handleChange("id_empleado", e.target.value)}
              >
                <option value="">Seleccione</option>
                {empleados.map(e => (
                  <option key={e.id_empleado} value={e.id_empleado}>
                    {e.nombre}
                  </option>
                ))}
              </select>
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
                  onClick={() => onEliminar?.()}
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