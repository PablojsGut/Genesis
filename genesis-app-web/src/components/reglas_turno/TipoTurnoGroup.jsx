import React, { useState } from "react";
import ReglaCard from "./ReglaCard";
import ReglaModal from "./ReglaModal";
import ConfirmarModal from "./ConfirmarModal";
import { postReglaTurno } from "../../utils/apis/api-app/post";
import { patchReglaTurno } from "../../utils/apis/api-app/put";
import { deleteReglaTurno } from "../../utils/apis/api-app/delete";

function TipoTurnoGroup({ tipoTurno, reglas, id_sucursal, onRefresh }) {
  const [modalAbierto, setModalAbierto] = useState(false);
  const [reglaEditando, setReglaEditando] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState("");

  const [reglaABorrar, setReglaABorrar] = useState(null);
  const [borrando, setBorrando] = useState(false);

  const abrirCrear = () => {
    setReglaEditando(null);
    setErrorServidor("");
    setModalAbierto(true);
  };

  const abrirEditar = (regla) => {
    setReglaEditando(regla);
    setErrorServidor("");
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    if (guardando) return;
    setModalAbierto(false);
    setReglaEditando(null);
    setErrorServidor("");
  };

  const handleGuardar = async (payload) => {
    setGuardando(true);
    setErrorServidor("");
    try {
      if (reglaEditando) {
        await patchReglaTurno(reglaEditando.id_regla, payload);
      } else {
        await postReglaTurno(id_sucursal, tipoTurno.id_tipo_turno, payload);
      }
      setModalAbierto(false);
      setReglaEditando(null);
      await onRefresh();
    } catch (e) {
      setErrorServidor(e.message || "Error al guardar");
    } finally {
      setGuardando(false);
    }
  };

  const confirmarBorrar = async () => {
    if (!reglaABorrar) return;
    setBorrando(true);
    try {
      await deleteReglaTurno(reglaABorrar.id_regla);
      setReglaABorrar(null);
      await onRefresh();
    } catch (e) {
      setErrorServidor(e.message || "Error al borrar");
      setReglaABorrar(null);
    } finally {
      setBorrando(false);
    }
  };

  return (
    <fieldset className="border rounded p-3 mb-4 bg-light">
      <legend className="float-none w-auto px-2 fs-5 fw-bold text-primary">
        {tipoTurno.tipo_turno}
      </legend>

      <div className="d-flex flex-column gap-2">
        {reglas.length > 0 ? (
          reglas.map((r) => (
            <ReglaCard
              key={r.id_regla}
              regla={r}
              onEditar={abrirEditar}
              onBorrar={() => setReglaABorrar(r)}
              borrando={borrando && reglaABorrar?.id_regla === r.id_regla}
            />
          ))
        ) : (
          <p className="text-muted small fst-italic mb-1">
            Sin reglas configuradas para este turno.
          </p>
        )}

        <button
          className="btn btn-outline-primary btn-sm align-self-start mt-1"
          onClick={abrirCrear}
        >
          <i className="bi bi-plus-lg me-1" />
          Agregar regla
        </button>
      </div>

      {modalAbierto && (
        <ReglaModal
          regla={reglaEditando}
          tipoTurno={tipoTurno}
          onGuardar={handleGuardar}
          onCerrar={cerrarModal}
          guardando={guardando}
          errorServidor={errorServidor}
        />
      )}

      {reglaABorrar && (
        <ConfirmarModal
          titulo="Eliminar regla"
          mensaje={`¿Seguro que deseas eliminar la regla "${reglaABorrar.nombre}"? Esta acción no se puede deshacer.`}
          onConfirmar={confirmarBorrar}
          onCancelar={() => !borrando && setReglaABorrar(null)}
          procesando={borrando}
        />
      )}
    </fieldset>
  );
}

export default TipoTurnoGroup;