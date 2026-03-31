// src/pages/SeleccionarSemana.jsx
import React, { useEffect, useState } from "react";
import { getCalendario } from "../utils/apis/calendario";
import SemanasLista from "../components/ver_horarios/SemanasLista";
import mesesJson from "../assets/meses.json";

const cacheCalendarios = {};

function SeleccionarSemana() {
  const hoy = new Date();
  const hoyBase = new Date(hoy.getFullYear(), hoy.getMonth(), 1);

  const [anio, setAnio] = useState(hoyBase.getFullYear());
  const [mes, setMes] = useState(hoyBase.getMonth() + 1);
  const [semanas, setSemanas] = useState([]);

  useEffect(() => {
    const cargar = async () => {
      const key = `${anio}-${mes}`;

      if (cacheCalendarios[key]) {
        setSemanas(cacheCalendarios[key]);
        return;
      }

      const data = await getCalendario(anio, mes);
      if (!data?.semanas) return;

      const semanasTransformadas = data.semanas.map(semana =>
        semana.dias.map(d => ({
          fecha: d.fecha,
          texto: `${d.abreviacion} ${String(d.numero).padStart(2, "0")}`,
          pertenece_mes: d.pertenece_mes
        }))
      );

      cacheCalendarios[key] = semanasTransformadas;
      setSemanas(semanasTransformadas);
    };
    cargar();
  }, [anio, mes]);

  const cambiarMes = (fechaNueva) => {
    const diffMeses =
      (fechaNueva.getFullYear() - hoyBase.getFullYear()) * 12 +
      (fechaNueva.getMonth() - hoyBase.getMonth());
    if (diffMeses < -3 || diffMeses > 3) return;
    setMes(fechaNueva.getMonth() + 1);
    setAnio(fechaNueva.getFullYear());
  };

  const mesesVisibles = [];
  for (let offset = -3; offset <= 3; offset++) {
    const f = new Date(hoyBase);
    f.setMonth(hoyBase.getMonth() + offset);
    const info = mesesJson.find(m => m.numero === f.getMonth() + 1);
    mesesVisibles.push({
      fecha: f,
      nombre: info.nombre,
      mes: f.getMonth() + 1,
      anio: f.getFullYear()
    });
  }

  const mesTitulo = mesesJson.find(m => m.numero === mes);

  return (
    <div className="container mt-4">
      <h2 className="text-center">Ver Horarios</h2>
      <h3 className="text-center mb-4">{mesTitulo?.nombre} {anio}</h3>

      {/* Paginación meses */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap">
          {mesesVisibles.map(({ fecha, nombre, mes: m, anio: a }) => (
            <li
              key={`${a}-${m}`}
              className={`page-item ${mes === m && anio === a ? "active" : ""}`}
            >
              <button className="page-link" onClick={() => cambiarMes(fecha)}>
                {nombre}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <SemanasLista semanas={semanas} />
    </div>
  );
}

export default SeleccionarSemana;