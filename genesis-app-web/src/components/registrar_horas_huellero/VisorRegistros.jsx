// src/components/registrar_horas_huellero/VisorRegistros.jsx
import React, { useEffect, useMemo, useState } from "react";
import { getRegistrosHuelleroPorRango } from "../../utils/apis/api-app/get";
import mesesJson from "../../assets/meses.json";

function nombreMes(mesKey) {
  const [anio, mes] = mesKey.split("-").map(Number);
  const info = mesesJson.find((m) => m.numero === mes);
  return `${info?.nombre || mes} ${anio}`;
}

function badgeTipo(tipo) {
  switch (tipo) {
    case "ENTRADA": return "bg-success";
    case "SALIDA": return "bg-primary";
    case "SIN_HORARIO": return "bg-warning text-dark";
    case "SIN MARCA": return "bg-danger";
    default: return "bg-secondary";
  }
}

function VisorRegistros({ idSucursal, recargarToken }) {
  const [data, setData] = useState(null);
  const [mesSel, setMesSel] = useState(null);
  const [empSel, setEmpSel] = useState(null);
  const [tablaAbierta, setTablaAbierta] = useState(true);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const { desde, hasta, mesActualKey } = useMemo(() => {
    const hoy = new Date();
    const base = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const ini = new Date(base); ini.setMonth(base.getMonth() - 3);
    const fin = new Date(base); fin.setMonth(base.getMonth() + 3);
    const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    return { desde: fmt(ini), hasta: fmt(fin), mesActualKey: fmt(base) };
  }, []);

  useEffect(() => {
    if (!idSucursal) return;
    const cargar = async () => {
      setCargando(true);
      setError(null);
      try {
        const res = await getRegistrosHuelleroPorRango(idSucursal, desde, hasta);
        setData(res);
        setMesSel(mesActualKey);
        setEmpSel(res.empleados?.[0]?.id_empleado ?? null);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, [idSucursal, desde, hasta, mesActualKey, recargarToken]);

  if (cargando) return <div className="alert alert-info mt-3">Cargando registros...</div>;
  if (error) return <div className="alert alert-danger mt-3">{error}</div>;
  if (!data) return null;

  const empleado = data.empleados.find((e) => e.id_empleado === empSel);
  const datosMes = empleado?.meses?.[mesSel] || { registros: [], horarios: [] };

  const horarioPorFecha = new Map();
  datosMes.horarios.forEach((h) => horarioPorFecha.set(h.fecha, h));
  const registrosPorFecha = new Map();
  datosMes.registros.forEach((r) => {
    const arr = registrosPorFecha.get(r.fecha) || [];
    arr.push(r);
    registrosPorFecha.set(r.fecha, arr);
  });
  const fechas = [...new Set([...horarioPorFecha.keys(), ...registrosPorFecha.keys()])].sort();

  const filas = [];
  for (const fecha of fechas) {
    const h = horarioPorFecha.get(fecha);
    const regs = registrosPorFecha.get(fecha) || [];
    const turno = h ? `${h.hora_entrada} - ${h.hora_salida}` : "—";
    if (regs.length === 0) {
      filas.push({ fecha, turno, hora: "—", tipo: "SIN MARCA", retraso: "—" });
    } else {
      regs.forEach((r) => {
        const retraso = r.retraso && r.retraso !== "00:00:00" ? r.retraso : "—";
        filas.push({ fecha, turno, hora: r.hora, tipo: r.tipo, retraso });
      });
    }
  }

  return (
    <div className="mt-4">
      {/* Navegación de meses */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap">
          {data.meses.map((mk) => (
            <li key={mk} className={`page-item ${mesSel === mk ? "active" : ""}`}>
              <button className="page-link" onClick={() => setMesSel(mk)}>
                {nombreMes(mk)}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Tabs de empleados diferenciados */}
      <div className="bg-light border rounded-3 p-2 my-3">
        <div className="text-muted small text-center mb-2">Empleados</div>
        <ul className="nav nav-pills flex-wrap justify-content-center gap-2 mb-0">
          {data.empleados.map((e) => (
            <li key={e.id_empleado} className="nav-item">
              <button
                className={`nav-link border ${
                  empSel === e.id_empleado ? "active" : "bg-white text-dark"
                }`}
                onClick={() => setEmpSel(e.id_empleado)}
              >
                {e.nombre}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tabla en card colapsable (parte abierta) */}
      {empleado ? (
        <div className="card">
          <div
            className="card-header d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => setTablaAbierta((t) => !t)}
          >
            <span className="fw-semibold">
              {empleado.nombre} — {nombreMes(mesSel)}
            </span>
            <i className={`bi ${tablaAbierta ? "bi-chevron-up" : "bi-chevron-down"}`}></i>
          </div>

          {tablaAbierta && (
            <div className="card-body p-0">
              {filas.length === 0 ? (
                <div className="alert alert-secondary text-center m-3">
                  Sin registros ni horarios en {nombreMes(mesSel)}.
                </div>
              ) : (
                <table className="table table-striped mb-0">
                  <thead>
                    <tr>
                      <th>Fecha</th>
                      <th>Turno esperado</th>
                      <th>Hora marca</th>
                      <th>Tipo</th>
                      <th>Retraso</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filas.map((f, i) => (
                      <tr key={i}>
                        <td>{f.fecha}</td>
                        <td>{f.turno}</td>
                        <td>{f.hora}</td>
                        <td><span className={`badge ${badgeTipo(f.tipo)}`}>{f.tipo}</span></td>
                        <td>{f.retraso}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="alert alert-secondary text-center">No hay empleados en esta sucursal.</div>
      )}
    </div>
  );
}

export default VisorRegistros;