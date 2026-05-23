import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Panel from "./Panel";
import { labelMes, ordenarMes } from "./helpers";

function GraficoPuntualidad({ data }) {
  const chartData = [...(data || [])].sort(ordenarMes).map(d => ({
    mes: labelMes(d.anio, d.mes),
    Puntualidad: d.pct_puntualidad,
  }));

  return (
    <Panel titulo="% de puntualidad por mes">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis domain={[0, 100]} unit="%" />
            <Tooltip formatter={(v) => `${v}%`} />
            <Line type="monotone" dataKey="Puntualidad" stroke="#198754" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoPuntualidad;