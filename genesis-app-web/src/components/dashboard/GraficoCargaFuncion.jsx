import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import Panel from "./Panel";

function GraficoCargaFuncion({ data }) {
  const chartData = [...(data || [])]
    .sort((a, b) => b.total_horas - a.total_horas)
    .map(d => ({ funcion: d.funcion, Horas: d.total_horas }));

  return (
    <Panel titulo="Carga horaria por función (mes actual)">
      {chartData.length === 0 ? <p className="text-muted mb-0">Sin datos.</p> : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" unit="h" />
            <YAxis type="category" dataKey="funcion" width={90} />
            <Tooltip formatter={(v) => `${v} h`} />
            <Bar dataKey="Horas" fill="#0d6efd" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </Panel>
  );
}

export default GraficoCargaFuncion;