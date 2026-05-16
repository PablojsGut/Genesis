import React, { useState, useEffect } from "react";
import { postReglasTurno } from "../../utils/apis/api-app/post";
import { patchReglaTurno } from "../../utils/apis/api-app/put";
import { deleteReglaTurno } from "../../utils/apis/api-app/delete";

function DiaReglaCard({ dia, regla, id_sucursal, id_tipo_turno, onRefresh }) {
  const [nombre, setNombre] = useState(regla?.nombre || "");
  const [horaEntrada, setHoraEntrada] = useState(regla?.hora_entrada?.slice(0, 5) || "");
  const [horaSalida, setHoraSalida] = useState(regla?.hora_salida?.slice(0, 5) || "");
  const [editando, setEditando] = useState(!regla);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  // sincroniza con cambios externos (refresh)
  useEffect(() => {
    setNombre(regla?.nombre || "");
    setHoraEntrada(regla?.hora_entrada?.slice(0, 5) || "");
    setHoraSalida(regla?.hora_salida?.slice(0, 5) || "");
    setEditando(!regla);
    setError("");
  }, [regla]);

  const validar = () => {
    if (!nombre.trim()) return "Ingresa un nombre";
    if (nombre.length > 20) return "Máximo 20 caracteres";
    if (!horaEntrada) return "Ingresa hora de entrada";
    if (!horaSalida) return "Ingresa hora de salida";
    if (horaEntrada === horaSalida) return "Las horas no pueden ser iguales";
    return "";
  };

  const handleGuardar = async () => {
    const err = validar();
    if (err) { setError(err); return; }
    setError("");
    setGuardando(true);
    try {
      if (regla) {
        await patchReglaTurno(regla.id_regla, {
          nombre: nombre.trim(),
          hora_entrada: horaEntrada,
          hora_salida: horaSalida,
        });
      } else {
        await postReglasTurno(id_sucursal, id_tipo_turno, [{
          dia_semana: dia.numero,
          nombre: nombre.trim(),
          hora_entrada: horaEntrada,
          hora_salida: horaSalida,
        }]);
      }
      await onRefresh();
    } catch (e) {
      setError(e.message || "Error al guardar");
    } finally {
      setGuardando(false);
    }
  };

  const handleEditar = () => {
    setEditando(true);
    setError("");
  };

  const handleBorrar = async () => {
    if (!regla) return;
    if (!window.confirm(`¿Borrar la regla del ${dia.nombre}?`)) return;
    setGuardando(true);
    try {
      await deleteReglaTurno(regla.id_regla);
      await onRefresh();
    } catch (e) {
      setError(e.message || "Error al borrar");
      setGuardando(false);
    }
  };

  const inputsDisabled = !editando || guardando;

  return (
    <div className="card">
      <div className="card-body py-2 px-3">
        <div className="row g-2 align-items-center">

          <div className="col-md-1 col-2 text-center">
            <span className="badge bg-secondary fs-6 w-100">{dia.abreviacion}</span>
          </div>

          <div className="col-md-3 col-10">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Nombre"
              maxLength={20}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              disabled={inputsDisabled}
            />
          </div>

          <div className="col-md-2 col-6">
            <input
              type="time"
              className="form-control form-control-sm"
              value={horaEntrada}
              onChange={(e) => setHoraEntrada(e.target.value)}
              disabled={inputsDisabled}
            />
          </div>

          <div className="col-md-2 col-6">
            <input
              type="time"
              className="form-control form-control-sm"
              value={horaSalida}
              onChange={(e) => setHoraSalida(e.target.value)}
              disabled={inputsDisabled}
            />
          </div>

          <div className="col-md-4 col-12 d-flex gap-1 justify-content-end">
            <button
              className="btn btn-primary btn-sm"
              onClick={handleGuardar}
              disabled={!editando || guardando}
              title="Guardar"
            >
              <i className="bi bi-check-lg me-1" />Guardar
            </button>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={handleEditar}
              disabled={editando || !regla || guardando}
              title="Editar"
            >
              <i className="bi bi-pencil me-1" />Editar
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleBorrar}
              disabled={!regla || guardando}
              title="Borrar"
            >
              <i className="bi bi-trash me-1" />Borrar
            </button>
          </div>
        </div>

        {error && <div className="text-danger small mt-1">{error}</div>}
      </div>
    </div>
  );
}

export default DiaReglaCard;