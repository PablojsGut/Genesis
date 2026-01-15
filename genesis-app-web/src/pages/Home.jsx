// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import CardInformation from '../components/CardInformation';
import contenido from '../assets/home.json'; 


const Home = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Asegurar que el array 'contenido' no esté vacío antes de operar
      if (contenido.length > 0) {
        setIndex((prev) => (prev + 1) % contenido.length);
      }
    }, 30000); // 30 segundos

    return () => clearInterval(interval); // Limpiar intervalo
  }, []);

  // Condición para manejar el caso de que el JSON esté vacío
  if (contenido.length === 0) {
    return (
      <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
        <p>No hay contenido disponible para mostrar.</p>
      </div>
    );
  }

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <CardInformation
        imagen={contenido[index].imagen}
        texto={contenido[index].texto}
      />
    </div>
  );
};

export default Home;