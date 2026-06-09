// src/pages/CalendarioMes.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCalendario } from "../utils/apis/calendario";
import SemanasAccordion from "../components/crear_horarios/SemanasAccordion";
import SemanasLista from "../components/ver_horarios/SemanasLista";
import HorasLibroTabs from "../components/registrar_horas_libro/HorasLibroTabs";
import { getSucursalesByCuenta } from "../utils/apis/api-app/get";

import mesesJson from "../assets/meses.json";

const cacheCalendarios = {};

function CalendarioMes({ modo = "crear" }) {
  const [idSucursal, setIdSucursal] = useState(null);
  const { sucursal } = useParams();
  const navigate = useNavigate();

  const hoy = new Date();
  const hoyBase = new Date(hoy.getFullYear(), hoy.getMonth(), 1);

  const [anio, setAnio] = useState(hoyBase.getFullYear());
  const [mes, setMes] = useState(hoyBase.getMonth() + 1);

  const [semanas, setSemanas] = useState([]);

  // ============================
  // Cargar calendario
  // ============================
  useEffect(() => {

    const cargar = async () => {

      const key = `${anio}-${mes}`;

      // ✔ Ya cargado -> usar cache
      if (cacheCalendarios[key]) {
        setSemanas(cacheCalendarios[key]);
        return;
      }

      const data = await getCalendario(anio, mes);
      if (!data?.semanas) return;

      const semanasTransformadas = data.semanas.map(semana => ({
        num_semana: semana.num_semana,
        fecha_inicio: semana.fecha_inicio,
        fecha_termino: semana.fecha_termino,

        dias: semana.dias.map(d => ({
          texto: `${d.abreviacion} ${String(d.numero).padStart(2,"0")}`,
          fecha: d.fecha,
          esFeriado: d.es_feriado,
          nombreFeriado: d.nombre_feriado,
          isIrrenunciable: d.isIrrenunciable,
          pertenece_mes: d.pertenece_mes,

          // ⭐ IMPORTANTE
          cumpleanios: d.cumpleanios || []
        }))
      }));


      cacheCalendarios[key] = semanasTransformadas;
      setSemanas(semanasTransformadas);
    };

    cargar();

  }, [anio, mes]);

  useEffect(() => {
    const cargarIdSucursal = async () => {
      const lista = await getSucursalesByCuenta(); // ya tienes este import
      const encontrada = lista.find(
        s => s.nombre === decodeURIComponent(sucursal)
      );
      if (encontrada) setIdSucursal(encontrada.id_sucursal);
    };
    cargarIdSucursal();
  }, [sucursal]);


  // ============================
  // Cambiar Mes (RESTRINGIDO)
  // ============================
  const cambiarMes = (fechaNueva) => {

    const diffMeses =
      (fechaNueva.getFullYear() - hoyBase.getFullYear()) * 12 +
      (fechaNueva.getMonth() - hoyBase.getMonth());

    // 🔒 Limite FIJO basado en HOY
    if (diffMeses < -3 || diffMeses > 3) return;

    setMes(fechaNueva.getMonth() + 1);
    setAnio(fechaNueva.getFullYear());
  };

  // ============================
  // Navegación
  // ============================
  const irADetalleDia = (dia) => {
    const fechaURL = dia.fecha.replaceAll("/", "-");

    // Calcular primera y última fecha del grid completo
    const primeraFecha = semanas[0]?.dias[0]?.fecha;
    const ultimaSemana = semanas[semanas.length - 1];
    const ultimaFecha = ultimaSemana?.dias[ultimaSemana.dias.length - 1]?.fecha;

    navigate(
      `/crear+horarios/${sucursal}/turnos/${fechaURL}`,
      {
        state: {
          dia,
          id_sucursal: idSucursal,
          limitesGrid: {
            primeraFecha,
            ultimaFecha
          }
        }
      }
    );
  };

  const irADetalleSemana = (inicio, fin) => {
    navigate(`/ver+horarios/${inicio}_${fin}`);
  };


  // ============================
  // Generar meses visibles
  // ============================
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

  // ============================
  // Título Mes
  // ============================
  const mesTitulo = mesesJson.find(m => m.numero === mes);

  // Calcula inicio y fin del rango visible
  const mesInicio = mesesVisibles[0];
  const mesFin    = mesesVisibles[mesesVisibles.length - 1];

  return (
    <div className="container mt-4">

      <h2 className="text-center">
        {modo === "crear"
          ? decodeURIComponent(sucursal)
          : modo === "libro"
          ? `Horas Libro - ${decodeURIComponent(sucursal)}`
          : "Ver Horarios"}
      </h2>

      {/* ⭐ NOMBRE MES */}
      <h3 className="text-center mb-4">
        {mesTitulo?.nombre} {anio}
      </h3>



      {/* ================= PAGINACIÓN LIMITADA ================= */}
      <nav>
        <ul className="pagination justify-content-center flex-wrap">

          {mesesVisibles.map(({ fecha, nombre, mes:m, anio:a }) => (

            <li
              key={`${a}-${m}`}
              className={`page-item ${mes === m && anio === a ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => cambiarMes(fecha)}
              >
                {nombre}
              </button>
            </li>

          ))}

        </ul>
      </nav>



      {/* ================= CONTENIDO ================= */}
      {modo === "crear" ? (
        <SemanasAccordion semanas={semanas} onClickDia={irADetalleDia} />
      ) : modo === "ver" ? (
        <SemanasLista semanas={semanas} onClickSemana={irADetalleSemana} />
      ) : modo === "libro" ? (
        <HorasLibroTabs
          semanas={semanas}
          mes={mes}
          anio={anio}
          idSucursal={idSucursal}
          mesInicio={mesInicio.mes}
          anioInicio={mesInicio.anio}
          mesFin={mesFin.mes}
          anioFin={mesFin.anio}
        />
      ) : null } 

    </div>
  );
}

export default CalendarioMes;
