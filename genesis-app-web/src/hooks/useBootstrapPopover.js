// src/hooks/useBootstrapPopover.js
// Instancia/destruye un Popover real de Bootstrap (bootstrap.bundle.min.js,
// cargado global vía CDN en index.html) sobre el elemento referenciado.
// Centraliza el patrón useRef+useEffect+dispose repetido antes en
// BotonCubo.jsx, IconoPopover y BotonEstado.
import { useCallback, useEffect, useState } from "react";

export function useBootstrapPopover({
  content,
  title,
  trigger = "hover focus",
  placement = "top",
  html = false,
  container = "body",
} = {}) {
  // Callback ref (en vez de useRef simple): en TarjetaTurno estos botones se
  // intercambian condicionalmente (editando ? Guardar/Cancelar : Editar/Eliminar),
  // y React desmonta el botón anterior sin disparar "blur". Con un ref de objeto
  // el useEffect de abajo nunca se reejecuta en ese desmonte (sus deps no cambian),
  // así que el popover con trigger "focus" quedaba visible y huérfano en <body>
  // hasta que se eliminaba toda la tarjeta. El callback ref sí se invoca con
  // null al desmontar el nodo, lo que dispara el cleanup a tiempo.
  const [el, setEl] = useState(null);
  const ref = useCallback((node) => setEl(node), []);

  useEffect(() => {
    if (!el) return;

    let instance = null;
    if (content && window.bootstrap?.Popover) {
      // Bootstrap valida el tipo de cada opción explícita: si "title" está
      // presente pero es undefined, pisa su default interno y tira
      // "Option title provided type undefined but expected string|element|function".
      // Por eso solo se agrega la clave cuando realmente hay un valor.
      const options = { content, trigger, placement, html, container };
      if (title !== undefined) options.title = title;

      instance = new window.bootstrap.Popover(el, options);
    }

    return () => {
      if (instance) {
        try { instance.dispose(); } catch { /* noop */ }
      }
    };
  }, [el, content, title, trigger, placement, html, container]);

  return ref;
}
