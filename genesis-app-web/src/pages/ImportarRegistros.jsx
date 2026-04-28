// src/pages/ImportarRegistros.jsx
import React, { useState } from "react";
import { procesarExcelAJson } from "../utils/normalizers/excel_huellero";

const CONFIG = {
  sheetNameOrIndex: "Registros de asistencia",
  dateCellAddress: "C2",
  employeeIdStartCellAddress: "C3",      // ID del empleado: C3, C7, C11...
  employeeNameStartCellAddress: "L3",    // Nombre del empleado: L3, L7, L11...
  dayDataStartCol: "A",
  dayDataEndCol: "AE",
  employeeBlockHeight: 4,
  maxEmployeeBlocksToScan: 50
};

function ImportarRegistros() {
  const [jsonData, setJsonData] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError(null);
    setJsonData(null);

    try {
      const resultado = await procesarExcelAJson(file, CONFIG);
      setJsonData(resultado);

      const blob = new Blob(
        [JSON.stringify([resultado], null, 2)],
        { type: "application/json" }
      );
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `informe_asistencia.json`;
      link.click();
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Importar Registros de Excel</h3>
      <input
        type="file"
        accept=".xls,.xlsx"
        className="form-control my-3"
        onChange={handleFileChange}
      />
      {error && <div className="alert alert-danger">{error}</div>}
      {jsonData && (
        <div className="alert alert-success">
          <pre style={{ maxHeight: "400px", overflowY: "auto" }}>
            {JSON.stringify(jsonData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default ImportarRegistros;