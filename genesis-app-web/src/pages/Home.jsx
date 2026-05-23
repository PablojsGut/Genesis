import React, { useEffect, useState } from "react";
import { getDashboard } from "../utils/apis/api-app/get";
import KpiResumen from "../components/dashboard/KpiResumen";
import GraficoAtraso from "../components/dashboard/GraficoAtraso";
import GraficoPuntualidad from "../components/dashboard/GraficoPuntualidad";
import GraficoAusentismo from "../components/dashboard/GraficoAusentismo";
import GraficoCargaFuncion from "../components/dashboard/GraficoCargaFuncion";
import GraficoComparativa from "../components/dashboard/GraficoComparativa";
import TablaTop from "../components/dashboard/TablaTop";
import TablaTurnosRepetidos from "../components/dashboard/TablaTurnosRepetidos";

function Home() {
  const [data, setData] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [sucursalSel, setSucursalSel] = useState(null);

  useEffect(() => {
    (async () => {
      const d = await getDashboard();
      setData(d);
      if (d?.sucursales?.length) setSucursalSel(d.sucursales[0].id_sucursal);
      setCargando(false);
    })();
  }, []);

  if (cargando) {
    return (
      <div className="d-flex align-items-center justify-content-center vh-100">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!data || !data.sucursales?.length) {
    return (
      <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
        <p className="text-muted">No hay datos para mostrar.</p>
      </div>
    );
  }

  const filtra = (arr) => (arr || []).filter(r => r.id_sucursal === sucursalSel);

  return (
    <div className="container-fluid py-4 px-md-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h3 className="mb-0">Panel de control</h3>
        <div className="btn-group">
          {data.sucursales.map(s => (
            <button
              key={s.id_sucursal}
              className={`btn btn-sm ${sucursalSel === s.id_sucursal ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setSucursalSel(s.id_sucursal)}
            >
              {s.nombre}
            </button>
          ))}
        </div>
      </div>

      <KpiResumen
        totalAtraso={filtra(data.total_atraso_sucursal)}
        ausentismo={filtra(data.ausentismo)}
        puntualidad={filtra(data.puntualidad)}
        marcasSinHorario={filtra(data.marcas_sin_horario)}
      />

      <div className="row g-3 mt-1">
        <div className="col-lg-6"><GraficoAtraso data={filtra(data.total_atraso_sucursal)} /></div>
        <div className="col-lg-6"><GraficoPuntualidad data={filtra(data.puntualidad)} /></div>
        <div className="col-lg-6"><GraficoAusentismo data={filtra(data.ausentismo)} /></div>
        <div className="col-lg-6"><GraficoCargaFuncion data={filtra(data.carga_por_funcion)} /></div>
        <div className="col-lg-6"><TablaTop titulo="Top 5 con más atraso" grupos={filtra(data.top_atraso_empleados)} tipo="atraso" /></div>
        <div className="col-lg-6"><TablaTop titulo="Top 5 más puntuales" grupos={filtra(data.top_puntuales)} tipo="puntual" /></div>
        <div className="col-12"><TablaTurnosRepetidos data={filtra(data.turnos_repetidos)} /></div>
        {data.sucursales.length > 1 && (
          <div className="col-12"><GraficoComparativa data={data.comparativa_sucursales} /></div>
        )}
      </div>
    </div>
  );
}

export default Home;