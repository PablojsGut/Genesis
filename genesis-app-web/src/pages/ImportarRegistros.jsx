// src/pages/ImportarRegistros.jsx
import React, { useEffect, useMemo, useState } from "react";
import { procesarExcelAJson } from "../utils/normalizers/excel_huellero";
import { getSucursalesByCuenta } from "../utils/apis/api-app/get";
import { postImportarRegistrosHuellero } from "../utils/apis/api-app/post";
import ModalConfirmarReemplazo from "../components/registrar_horas_huellero/ModalConfirmarReemplazo";
import ResumenImportacion from "../components/registrar_horas_huellero/ResumenImportacion";

const CONFIG = {
  sheetNameOrIndex: "Registros de asistencia",
  dateCellAddress: "C2",
  employeeIdStartCellAddress: "C3",
  employeeNameStartCellAddress: "L3",
  dayDataStartCol: "A",
  dayDataEndCol: "AE",
  employeeBlockHeight: 4,
  maxEmployeeBlocksToScan: 50,
};

function ImportarRegistros() {
  // Leer usuario del localStorage
  const usuario = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  }, []);
  const esAdmin = usuario.rol_nombre === "admin";

  const [sucursales, setSucursales] = useState([]);
  const [idSucursal, setIdSucursal] = useState(
    esAdmin ? "" : String(usuario.local || "")
  );
  const [jsonData, setJsonData] = useState(null);
  const [confirmacion, setConfirmacion] = useState(null);
  const [resumen, setResumen] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  // Cargar sucursales solo si es admin
  useEffect(() => {
    if (!esAdmin) return;
    const cargar = async () => {
      try {
        const data = await getSucursalesByCuenta();
        const ordenadas = [...data].sort(
          (a, b) => Number(a.id_sucursal) - Number(b.id_sucursal)
        );
        setSucursales(ordenadas);
      } catch (err) {
        setError("No se pudieron cargar las sucursales.");
      }
    };
    cargar();
  }, [esAdmin]);

  const resetEstados = () => {
    setError(null);
    setResumen(null);
    setConfirmacion(null);
    setJsonData(null);
  };

  const handleFileChange = async (e) => {
    if (!idSucursal) {
      setError("No hay sucursal seleccionada.");
      e.target.value = "";
      return;
    }

    const file = e.target.files[0];
    if (!file) return;

    resetEstados();
    setCargando(true);

    try {
      const json = await procesarExcelAJson(file, CONFIG);
      setJsonData(json);

      const response = await postImportarRegistrosHuellero(
        json,
        Number(idSucursal),
        false
      );

      if (response?.requiere_confirmacion) {
        setConfirmacion(response);
      } else {
        setResumen(response);
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setCargando(false);
      e.target.value = "";
    }
  };

  const handleConfirmarReemplazo = async () => {
    setCargando(true);
    try {
      const response = await postImportarRegistrosHuellero(
        jsonData,
        Number(idSucursal),
        true
      );
      setConfirmacion(null);
      setResumen(response);
    } catch (err) {
      setError(err.message);
      setConfirmacion(null);
    } finally {
      setCargando(false);
    }
  };

  const handleCancelarReemplazo = () => {
    setConfirmacion(null);
    setJsonData(null);
  };

  return (
    <div className="container mt-4">
      <h3>Importar Registros del Huellero</h3>

      <div className="mb-3">
        <label className="form-label">Sucursal</label>
        {esAdmin ? (
          <select
            className="form-select"
            value={idSucursal}
            onChange={(e) => {
              setIdSucursal(e.target.value);
              resetEstados();
            }}
            disabled={cargando}
          >
            <option value="">-- Seleccioná una sucursal --</option>
            {sucursales.map((s) => (
              <option key={s.id_sucursal} value={s.id_sucursal}>
                {s.nombre}
              </option>
            ))}
          </select>
        ) : (
          <div className="form-control bg-light">
            {usuario.local_nombre || "(sin nombre)"}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label className="form-label">Archivo Excel del huellero</label>
        <input
          type="file"
          accept=".xls,.xlsx"
          className="form-control"
          onChange={handleFileChange}
          disabled={!idSucursal || cargando}
        />
      </div>

      {cargando && (
        <div className="alert alert-info">
          <i className="bi bi-hourglass-split me-2"></i>
          Procesando archivo...
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {resumen && <ResumenImportacion resumen={resumen} />}

      {confirmacion && (
        <ModalConfirmarReemplazo
          fechas={confirmacion.fechas_en_conflicto}
          onConfirmar={handleConfirmarReemplazo}
          onCancelar={handleCancelarReemplazo}
          cargando={cargando}
        />
      )}
    </div>
  );
}

export default ImportarRegistros;