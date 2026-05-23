import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Panel from "./Panel";
import { labelMes, ordenarMes } from "./helpers";

function GraficoAusentismo({ data }) {
  const chartData = [...(data || [])].sort(ordenarMes).map(d => ({
    mes: labelMes(d.anio, d.mes),
    Ausencias: d.ausencias,
  }));

  return (
    <Panel titulo="Ausencias por mes">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="Ausencias" fill="#ffc107" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoAusentismo;