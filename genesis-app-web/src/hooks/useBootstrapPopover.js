// src/hooks/useBootstrapPopover.js
// Instancia/destruye un Popover real de Bootstrap (bootstrap.bundle.min.js,
// cargado global vía CDN en index.html) sobre el elemento referenciado.
// Centraliza el patrón useRef+useEffect+dispose repetido antes en
// BotonCubo.jsx, IconoPopover y BotonEstado.
import { useEffect, useRef } from "react";

export function useBootstrapPopover({
  content,
  title,
  trigger = "hover focus",
  placement = "top",
  html = false,
  container = "body",
} = {}) {
  const ref = useRef(null);
  const instanceRef = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (instanceRef.current) {
      try { instanceRef.current.dispose(); } catch { /* noop */ }
      instanceRef.current = null;
    }

    if (content && window.bootstrap?.Popover) {
      // Bootstrap valida el tipo de cada opción explícita: si "title" está
      // presente pero es undefined, pisa su default interno y tira
      // "Option title provided type undefined but expected string|element|function".
      // Por eso solo se agrega la clave cuando realmente hay un valor.
      const options = { content, trigger, placement, html, container };
      if (title !== undefined) options.title = title;

      instanceRef.current = new window.bootstrap.Popover(el, options);
    }

    return () => {
      if (instanceRef.current) {
        try { instanceRef.current.dispose(); } catch { /* noop */ }
        instanceRef.current = null;
      }
    };
  }, [content, title, trigger, placement, html, container]);

  return ref;
}
