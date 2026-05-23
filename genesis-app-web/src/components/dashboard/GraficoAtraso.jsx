import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import Panel from "./Panel";
import { labelMes, ordenarMes } from "./helpers";

function GraficoAtraso({ data }) {
  const chartData = [...(data || [])].sort(ordenarMes).map(d => ({
    mes: labelMes(d.anio, d.mes),
    "Atraso entrada": d.min_entrada,
    "Salida anticipada": d.min_salida,
  }));

  return (
    <Panel titulo="Minutos de atraso por mes">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Atraso entrada" stroke="#0d6efd" strokeWidth={2} />
            <Line type="monotone" dataKey="Salida anticipada" stroke="#dc3545" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoAtraso;