"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import "./templates.css";
import type { TemplateEntry } from "./catalog";

interface TemplateViewerProps {
  template: TemplateEntry;
  onClose: () => void;
}

/**
 * Muestra una plantilla en vivo a pantalla completa.
 * La plantilla hace scroll dentro de este visor (scrollRoot), así que se ve y se mueve
 * igual que una página real, sin afectar al resto de tu sitio.
 */
export default function TemplateViewer({
  template,
  onClose,
}: TemplateViewerProps) {
  const [scrollEl, setScrollEl] = useState<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const Template = template.Component;

  // bloquear el scroll de la página, cerrar con Esc y devolver el foco al cerrar
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus?.({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="tp-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Vista en vivo: ${template.name}`}
    >
      <div className="tp-viewer__bar">
        <span className="tp-viewer__name">{template.name}</span>
        <button
          ref={closeRef}
          type="button"
          className="tp-viewer__close"
          onClick={onClose}
        >
          Cerrar <kbd>Esc</kbd>
        </button>
      </div>

      <div ref={setScrollEl} className="tp-viewer__scroll">
        {scrollEl && (
          <Suspense
            fallback={
              <div className="tp-viewer__loading">Cargando plantilla…</div>
            }
          >
            <Template scrollRoot={scrollEl} />
          </Suspense>
        )}
      </div>
    </div>,
    document.body,
  );
}
