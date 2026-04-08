// src/components/registrar_horas_libro/SemanaTabla.jsx
import React, { useState, useEffect } from "react";

const normalizarHora = (hora) => hora?.slice(0, 5) ?? "";

const calcularTotalSemana = (dias) => {
  let totalMin = 0;
  dias.forEach(d => {
    if (d.total_hora) {
      const [h, m] = d.total_hora.split(":").map(Number);
      totalMin += h * 60 + m;
    }
  });
  if (totalMin === 0) return "—";
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${h}h ${m > 0 ? m + "m" : ""}`.trim();
};

function SemanaTabla({ semana, horasLibro = [] }) {

  const [data, setData] = useState([]);

  useEffect(() => {
    if (!semana?.dias) return;

    const nuevaData = semana.dias.map(dia => {
      // Convierte "DD/MM/YYYY" → "YYYY-MM-DD" para comparar con horas_libro
      const [dd, mm, yyyy] = dia.fecha.split("/");
      const fechaApi = `${yyyy}-${mm}-${dd}`;

      const registro = horasLibro.find(r => r.fecha === fechaApi);

      return {
        fecha:       dia.fecha,
        texto:       dia.texto,
        hora_entrada: registro ? normalizarHora(registro.hora_entrada) : null,
        hora_salida:  registro ? normalizarHora(registro.hora_salida)  : null,
        total_hora:   registro?.total_hora ?? null
      };
    });

    setData(nuevaData);
  }, [semana, horasLibro]);

  const totalSemana = calcularTotalSemana(data.filter(d => d.total_hora));

  return (
    <div className="table-responsive mb-4">
      <table className="table table-bordered text-center align-middle">
        <thead className="table-light">
          <tr>
            <th>DÍA</th>
            {data.map(dia => (
              <th key={dia.fecha}>{dia.texto}</th>
            ))}
            <th className="fw-bold">TOTAL SEMANA</th>
          </tr>
        </thead>
        <tbody>

          {/* ENTRADA */}
          <tr>
            <th>ENTRADA</th>
            {data.map(dia => (
              <td key={dia.fecha}>
                {dia.hora_entrada ?? <span className="text-muted">—</span>}
              </td>
            ))}
            <td rowSpan="3" className="fw-bold align-middle fs-6">
              {totalSemana}
            </td>
          </tr>

          {/* SALIDA */}
          <tr>
            <th>SALIDA</th>
            {data.map(dia => (
              <td key={dia.fecha}>
                {dia.hora_salida ?? <span className="text-muted">—</span>}
              </td>
            ))}
          </tr>

          {/* TOTAL */}
          <tr>
            <th>TOTAL</th>
            {data.map(dia => (
              <td key={dia.fecha}>
                {dia.total_hora
                  ? normalizarHora(dia.total_hora)
                  : <span className="text-muted">—</span>
                }
              </td>
            ))}
          </tr>

        </tbody>
      </table>
    </div>
  );
}

export default SemanaTabla;