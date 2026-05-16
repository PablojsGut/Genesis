import React, { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getReglasBySucursal } from "../utils/apis/api-app/get";
import TipoTurnoGroup from "../components/reglas_turno/TipoTurnoGroup";

function AdministrarReglasTurnos() {
  const { nombreSucursal } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const id_sucursal = state?.id_sucursal;
  const nombre = nombreSucursal ? decodeURIComponent(nombreSucursal) : "";

  const [gruposTipoTurno, setGruposTipoTurno] = useState([]);
  const [cargando, setCargando] = useState(true);

  // refresh / link directo sin state → volver al selector
  useEffect(() => {
    if (!id_sucursal) {
      navigate("/reglas-turno");
    }
  }, [id_sucursal, navigate]);

  const cargarDatos = useCallback(async () => {
    if (!id_sucursal) return;
    setCargando(true);
    const tipos = await getReglasBySucursal(id_sucursal);
    setGruposTipoTurno(tipos);
    setCargando(false);
    }, [id_sucursal]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  if (!id_sucursal) return null;

  if (cargando) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <h3 className="mb-4">
        Administrar Reglas de Turnos —{" "}
        <span className="text-primary">{nombre}</span>
      </h3>

      {gruposTipoTurno.length === 0 ? (
        <div className="alert alert-info">
          No hay reglas de turno cargadas para esta sucursal.
        </div>
      ) : (
        gruposTipoTurno.map((tt) => (
            <TipoTurnoGroup
            key={tt.id_tipo_turno}
            tipoTurno={{ id_tipo_turno: tt.id_tipo_turno, tipo_turno: tt.tipo_turno }}
            reglas={tt.ReglaTurnos || []}
            id_sucursal={id_sucursal}
            onRefresh={cargarDatos}
            />
        ))
      )}
    </div>
  );
}

export default AdministrarReglasTurnos;