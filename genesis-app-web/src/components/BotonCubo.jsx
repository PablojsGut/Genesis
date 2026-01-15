// src/components/BotnCubo.jsx
import React, { useEffect, useRef } from "react";

function BotonCubo({ texto = "Texto", onClick, popover, color }) {
  const btnRef = useRef(null);
  const popoverInstanceRef = useRef(null);

  useEffect(() => {
    const el = btnRef.current;
    if (!el) return;

    if (popoverInstanceRef.current) {
      try { popoverInstanceRef.current.dispose(); } catch (e) {}
      popoverInstanceRef.current = null;
    }

    if (popover && window.bootstrap && window.bootstrap.Popover) {
      el.setAttribute("data-bs-toggle", "popover");

      popoverInstanceRef.current = new window.bootstrap.Popover(el, {
        content: popover,
        trigger: "hover",
        placement: "top",
        container: "body",
      });
    } else {
      el.removeAttribute("data-bs-toggle");
    }

    return () => {
      if (popoverInstanceRef.current) {
        try { popoverInstanceRef.current.dispose(); } catch (e) {}
        popoverInstanceRef.current = null;
      }
    };
  }, [popover]);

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
