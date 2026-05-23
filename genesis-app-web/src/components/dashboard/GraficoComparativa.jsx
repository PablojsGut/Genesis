import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Panel from "./Panel";

function GraficoComparativa({ data }) {
  const chartData = (data || []).map(d => ({
    sucursal: d.sucursal,
    "Prom. entrada": d.prom_min_entrada,
    "Prom. salida": d.prom_min_salida,
  }));

  return (
    <Panel titulo="Comparativa entre sucursales (atraso promedio por marca, min)">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="sucursal" />
            <YAxis unit="m" />
            <Tooltip formatter={(v) => `${v} min`} />
            <Legend />
            <Bar dataKey="Prom. entrada" fill="#0d6efd" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Prom. salida" fill="#dc3545" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoComparativa;