// src/components/common/IconoPopover.jsx
// Ícono genérico con popover de Bootstrap (hover/focus). Antes duplicado
// en SemanaTabla.jsx y VisorRegistros.jsx — ahora compartido por ambos.
import React from "react";
import { useBootstrapPopover } from "../../hooks/useBootstrapPopover";

function IconoPopover({ icon, className = "", style = {}, title = "", content, ariaLabel }) {
  const ref = useBootstrapPopover({
    title,
    content,
    html: true,
    trigger: "hover focus",
    placement: "top",
  });

  return (
    <i
      ref={ref}
      className={`bi ${icon} ms-1 ${className}`}
      style={{ cursor: "pointer", ...style }}
      tabIndex={0}
      role="button"
      aria-label={ariaLabel ?? title}
    ></i>
  );
}

export default IconoPopover;
