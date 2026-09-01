import React, { useEffect, useState } from "react";
import contenido from "../../assets/home.json";

const LoginShowcase = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (contenido.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % contenido.length);
    }, 5000);

    return () => clearInterval(interval);
    // Reinicia el temporizador cada vez que cambia el slide (auto o manual),
    // para que un clic en un indicador no se vea "adelantado" por el próximo tick.
  }, [index]);

  if (contenido.length === 0) return null;

  return (
    <div
      className="h-100 position-relative overflow-hidden"
      style={{
        minHeight: "100vh",
      }}
    >
      {/* Imagen */}
      <img
        src={import.meta.env.BASE_URL + contenido[index].imagen.replace(/^\//, "")}
        alt="Informacion"
        className="w-100 h-100 object-fit-cover position-absolute top-0 start-0"
        style={{
          filter: "brightness(0.55)",
          transition: "all 0.8s ease",
        }}
      />

      {/* Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(13,110,253,0.35), rgba(0,0,0,0.6))",
        }}
      ></div>

      {/* Contenido */}
      <div className="position-relative h-100 d-flex align-items-center justify-content-center p-5 text-white">
        <div style={{ maxWidth: "600px" }}>
          <h1
            className="fw-bold mb-4"
            style={{
                fontSize: "3rem",
                lineHeight: "1.1",
            }}
            >
            {contenido[index].titulo}
            </h1>

          <p
            className="fs-5"
            style={{
              lineHeight: "1.8",
            }}
          >
            {contenido[index].texto}
          </p>

          {/* Indicadores */}
          <div className="d-flex gap-2 mt-4">
            {contenido.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ir a la diapositiva ${i + 1}`}
                onClick={() => setIndex(i)}
                style={{
                  width: i === index ? "32px" : "10px",
                  height: "10px",
                  padding: 0,
                  border: "none",
                  borderRadius: "999px",
                  background: i === index ? "white" : "rgba(255,255,255,0.4)",
                  transition: "all .3s ease",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginShowcase;