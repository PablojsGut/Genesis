// src/components/common/AvisosLaboralesButton.jsx
// Ícono de advertencia que abre (al click) un popover de Bootstrap con la
// lista de avisos laborales de un empleado. Antes duplicado como panel
// hecho a mano (cálculo manual de posición) en ResumenHorasSemana.jsx y
// ReporteHorasTabla.jsx — ahora un solo componente, con posicionamiento
// automático de Bootstrap/Popper.
import React from "react";
import { useBootstrapPopover } from "../../hooks/useBootstrapPopover";

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

function AvisosLaboralesButton({ nombre, avisos }) {
  const content = `
    <div style="max-height:280px;overflow-y:auto">
      ${avisos.map((a) => `
        <div class="mb-2">
          <div class="fw-semibold small">
            <i class="bi bi-exclamation-circle-fill text-warning me-1"></i>${escapeHtml(a.titulo)}
          </div>
          <div class="text-muted" style="font-size:.8rem">${escapeHtml(a.detalle)}</div>
        </div>
      `).join("")}
    </div>
  `;

  const ref = useBootstrapPopover({
    title: nombre,
    content,
    html: true,
    trigger: "click",
    placement: "auto",
  });

  return (
    <button
      ref={ref}
      type="button"
      className="btn btn-link p-0 border-0 lh-1 flex-shrink-0"
    >
      <i className="bi bi-exclamation-triangle-fill text-warning fs-6" />
    </button>
  );
}

export default AvisosLaboralesButton;
