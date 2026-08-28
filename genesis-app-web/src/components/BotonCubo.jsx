// src/components/BotnCubo.jsx
import React from "react";
import { useBootstrapPopover } from "../hooks/useBootstrapPopover";

function BotonCubo({ texto = "Texto", onClick, popover, color }) {
  const btnRef = useBootstrapPopover({ content: popover, trigger: "hover", placement: "top" });

  return (
    <button
      ref={btnRef}
      className="boton-cubo btn btn-primary"
      onClick={onClick}
      style={color ? { backgroundColor: color, borderColor: color } : {}}
    >
      {texto}
    </button>
  );
}

export default BotonCubo;
