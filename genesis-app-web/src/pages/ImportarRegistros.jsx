// src/pages/ImportarRegistros.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { procesarExcelAJson } from "../utils/normalizers/excel_huellero";
import { procesarTxtAJson } from "../utils/normalizers/txt_huellero";
import { getSucursalesByCuenta } from "../utils/apis/api-app/get";
import { postImportarRegistrosHuellero } from "../utils/apis/api-app/post";
import ModalConfirmarReemplazo from "../components/registrar_horas_huellero/ModalConfirmarReemplazo";
import ResumenImportacion from "../components/registrar_horas_huellero/ResumenImportacion";
import VisorRegistros from "../components/registrar_horas_huellero/VisorRegistros";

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
  const { sucursal } = useParams();
  const [idSucursal, setIdSucursal] = useState(null);
  const [jsonData, setJsonData] = useState(null);
  const [confirmacion, setConfirmacion] = useState(null);
  const [resumen, setResumen] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [recargarToken, setRecargarToken] = useState(0);

  useEffect(() => {
    const cargarIdSucursal = async () => {
      const lista = await getSucursalesByCuenta();
      const encontrada = lista.find((s) => s.nombre === decodeURIComponent(sucursal));
      if (encontrada) setIdSucursal(encontrada.id_sucursal);
      else setError("Sucursal no encontrada.");
    };
    cargarIdSucursal();
  }, [sucursal]);

  const resetEstados = () => {
    setError(null);
    setResumen(null);
    setConfirmacion(null);
    setJsonData(null);
  };

  const handleFileChange = async (e) => {
    if (!idSucursal) return;
    const file = e.target.files[0];
    if (!file) return;

    resetEstados();
    setCargando(true);

    try {
      const esTxt = file.name.toLowerCase().endsWith(".txt");
      const json = esTxt
        ? await procesarTxtAJson(file)
        : await procesarExcelAJson(file, CONFIG);
      setJsonData(json);
      const response = await postImportarRegistrosHuellero(json, idSucursal, false);

      if (response?.requiere_confirmacion) {
        setConfirmacion(response);
      } else {
        setResumen(response);
        setRecargarToken((t) => t + 1); // refresca el visor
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
      const response = await postImportarRegistrosHuellero(jsonData, idSucursal, true);
      setConfirmacion(null);
      setResumen(response);
      setRecargarToken((t) => t + 1); // refresca el visor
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
      <h2 className="text-center">{decodeURIComponent(sucursal)}</h2>
      <h3 className="text-center mb-4">Registros del Huellero</h3>

      <div className="mb-3">
        <label className="form-label">Importar archivo del huellero (Excel o .txt)</label>
        <input
          type="file"
          accept=".xls,.xlsx,.txt"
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

      <hr className="my-4" />

      {/* Visualización: carga al entrar, navega por mes/empleado sin re-consultar */}
      <VisorRegistros idSucursal={idSucursal} recargarToken={recargarToken} />
    </div>
  );
}

export default ImportarRegistros;