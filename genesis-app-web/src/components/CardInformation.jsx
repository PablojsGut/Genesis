// src/components/CardInformation.jsx
import React from 'react';

const CardInformation = ({ imagen, texto }) => {
  return (
    <div className="container d-flex shadow rounded overflow-hidden" style={{ maxWidth: '1000px' }}>
      {/* Imagen */}
      <div className="w-50">
        <img
          src={imagen}
          alt="Imagen informativa"
          className="img-fluid h-100 w-100 object-fit-cover"
        />
      </div>

      {/* Texto */}
      <div className="w-50 p-5 d-flex align-items-center bg-white">
        <p className="fs-5">{texto}</p>
      </div>
    </div>
  );
};

export default CardInformation;
