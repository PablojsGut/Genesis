import React, { useState, useEffect } from "react";
import dias from "../../assets/dias.json";

// Calcula total de horas considerando turnos nocturnos (cruce de medianoche)
function calcularTotalHoras(entrada, salida) {
  if (!entrada || !salida) return "";
  const [hE, mE] = entrada.split(":").map(Number);
  const [hS, mS] = salida.split(":").map(Number);
  let totalMin = (hS * 60 + mS) - (hE * 60 + mE);
  if (totalMin < 0) totalMin += 1440; // cruza medianoche
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

function ReglaModal({ regla, tipoTurno, onGuardar, onCerrar, guardando, errorServidor }) {
  const esEdicion = !!regla;

  const [nombre, setNombre] = useState("");
  const [horaEntrada, setHoraEntrada] = useState("");
  const [horaSalida, setHoraSalida] = useState("");
  const [diasSel, setDiasSel] = useState([]); // array de numeros (1-7)
  const [error, setError] = useState("");

  useEffect(() => {
    if (regla) {
      setNombre(regla.nombre || "");
      setHoraEntrada(regla.hora_entrada?.slice(0, 5) || "");
      setHoraSalida(regla.hora_salida?.slice(0, 5) || "");
      // soporta DetalleDia (singular) y DetalleDias (plural)
      const detalle = regla.DetalleDia || regla.DetalleDias || [];
      setDiasSel(detalle.map((d) => d.num));
    } else {
      setNombre("");
      setHoraEntrada("");
      setHoraSalida("");
      setDiasSel([]);
    }
    setError("");
  }, [regla]);

  const toggleDia = (numero) => {
    setDiasSel((prev) =>
      prev.includes(numero) ? prev.filter((n) => n !== numero) : [...prev, numero]
    );
  };

  const validar = () => {
    if (!nombre.trim()) return "Ingresa un nombre";
    if (nombre.length > 20) return "Máximo 20 caracteres";
    if (!horaEntrada) return "Ingresa hora de entrada";
    if (!horaSalida) return "Ingresa hora de salida";
    if (horaEntrada === horaSalida) return "Las horas no pueden ser iguales";
    if (diasSel.length === 0) return "Selecciona al menos un día";
    return "";
  };

  const handleGuardar = () => {
    const err = validar();
    if (err) { setError(err); return; }
    setError("");
    onGuardar({
      nombre: nombre.trim(),
      hora_entrada: horaEntrada,
      hora_salida: horaSalida,
      dias: [...diasSel].sort((a, b) => a - b),
    });
  };

  const total = calcularTotalHoras(horaEntrada, horaSalida);

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onCerrar}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {esEdicion ? "Editar regla" : "Nueva regla"}
              <span className="text-muted fs-6 ms-2">· {tipoTurno.tipo_turno}</span>
            </h5>
            <button type="button" className="btn-close" onClick={onCerrar} />
          </div>

          <div className="modal-body">
            <div className="mb-3">
              <label className="form-label small fw-bold">Nombre</label>
              <input
                type="text"
                className="form-control"
                maxLength={20}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej: T1, Limpieza..."
                disabled={guardando}
              />
            </div>

            <div className="row g-2 mb-3">
              <div className="col-6">
                <label className="form-label small fw-bold">Hora entrada</label>
                <input
                  type="time"
                  className="form-control"
                  value={horaEntrada}
                  onChange={(e) => setHoraEntrada(e.target.value)}
                  disabled={guardando}
                />
              </div>
              <div className="col-6">
                <label className="form-label small fw-bold">Hora salida</label>
                <input
                  type="time"
                  className="form-control"
                  value={horaSalida}
                  onChange={(e) => setHoraSalida(e.target.value)}
                  disabled={guardando}
                />
              </div>
            </div>

            {total && (
              <div className="mb-3 small">
                Total de horas:{" "}
                <span className="badge bg-primary">{total}</span>
              </div>
            )}

            <div className="mb-2">
              <label className="form-label small fw-bold">Días</label>
              <div className="d-flex flex-wrap gap-2">
                {dias.map((d) => {
                  const activo = diasSel.includes(d.numero);
                  return (
                    <button
                      key={d.numero}
                      type="button"
                      className={`btn btn-sm ${activo ? "btn-success" : "btn-outline-secondary"}`}
                      style={{ minWidth: 52 }}
                      onClick={() => toggleDia(d.numero)}
                      disabled={guardando}
                    >
                      {d.abreviacion}
                    </button>
                  );
                })}
              </div>
            </div>

            {(error || errorServidor) && (
              <div className="alert alert-danger py-2 mt-3 mb-0 small">
                {error || errorServidor}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button
              className="btn btn-outline-secondary"
              onClick={onCerrar}
              disabled={guardando}
            >
              Cancelar
            </button>
            <button
              className="btn btn-primary"
              onClick={handleGuardar}
              disabled={guardando}
            >
              {guardando ? (
                <>
                  <span className="spinner-border spinner-border-sm me-1" />
                  Guardando...
                </>
              ) : (
                <>
                  <i className="bi bi-check-lg me-1" />
                  Guardar
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReglaModal;