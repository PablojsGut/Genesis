import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getListaSucursales } from "../utils/apis/api-app/get";
import HorarioTabla from "../components/ver_horarios/HorarioTabla";
import { date_toReadable } from "../utils/normalizers/fecha";
import diasJson from "../assets/dias.json";

const diasSemana = diasJson.map(d => d.abreviacion); // ["LUN","MAR",...]

function VerHorarios() {
  const { rango } = useParams(); // "DD/MM/YYYY_DD/MM/YYYY"
  const [sucursales, setSucursales] = useState([]);
  const [loading, setLoading] = useState(true);

  const [fecha_inicio_raw, fecha_fin_raw] = rango.split("_");
  // "23-02-2026" → "23/02/2026" para date_toReadable
    const fecha_inicio = fecha_inicio_raw.replaceAll("-", "/");
    const fecha_fin    = fecha_fin_raw.replaceAll("-", "/");

  useEffect(() => {
    const cargar = async () => {
      try {
        const data = await getListaSucursales();
        setSucursales(data || []);
      } catch (err) {
        console.error("Error cargando sucursales:", err);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, []);

  if (loading) return <p className="text-center mt-5">Cargando...</p>;

  return (
    <div className="container mt-4">
      <h2 className="text-center">Horarios por Sucursal</h2>
      <h5 className="text-center text-muted mb-4">
        {date_toReadable(fecha_inicio)} — {date_toReadable(fecha_fin)}
      </h5>

      <div className="accordion" id="accordionSucursales">
        {sucursales.map((suc) => (
          <div className="accordion-item" key={suc.id_sucursal}>
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#collapse-${suc.id_sucursal}`}
              >
                <span
                  className="me-2"
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: suc?.codigo_css || "#ccc",
                    display: "inline-block"
                  }}
                />
                {suc.nombre}
              </button>
            </h2>
            <div
              id={`collapse-${suc.id_sucursal}`}
              className="accordion-collapse collapse"
            >
              <div className="accordion-body p-2">
                <HorarioTabla
                  dias={diasSemana}
                  empleados={[]}           // vacío por ahora
                  color={suc?.codigo_css}
                  sucursalNombre={suc.nombre}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VerHorarios;