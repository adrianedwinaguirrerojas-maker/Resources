"use client";

import { useEffect, useRef, type ReactNode } from "react";

import gsap from "gsap";

interface GlowSvgProps {
  children: ReactNode;

  /** Activa o desactiva el glow. Por defecto está apagado. */
  enabled?: boolean;

  /**
   * Dónde se pone el resplandor:
   * - "svg" (por defecto): sobre el dibujo SVG. Ideal para íconos sueltos.
   * - "container": sobre todo el contenedor. Ideal cuando el dibujo va dentro de
   *   otro componente (como SvgWrapper) que lo recorta en círculo o con bordes
   *   redondeados: así el brillo sigue la forma final y no se corta.
   */
  target?: "svg" | "container";

  /**
   * Color del resplandor (por ejemplo "#1877f2").
   * Si no lo pones, se toma solo del color principal del dibujo.
   */
  color?: string;

  /**
   * Tamaño actual del dibujo en px. Sirve para que el resplandor
   * crezca o se achique junto con el dibujo.
   */
  size?: number;

  /** Fuerza del brillo. 1 = normal, 0.2 = muy suave, 2 = muy fuerte. */
  intensity?: number;

  /** Si es true, el brillo "respira" (sube y baja). Por defecto queda fijo. */
  pulse?: boolean;

  /** Avisa qué color automático eligió el glow (útil para mostrarlo en un selector). */
  onColorDetected?: (color: string) => void;
}

/** Color de respaldo cuando el dibujo es gris, blanco o negro. */
const FALLBACK_COLOR = "#8b5cf6";

const toHex = (n: number) => n.toString(16).padStart(2, "0");

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** Busca el color más "vivo" (más saturado) dentro del dibujo. */
function detectColor(svg: SVGSVGElement): string {
  const parts = Array.from(
    svg.querySelectorAll("path, circle, rect, ellipse, polygon, line, polyline"),
  ) as SVGElement[];

  let best = FALLBACK_COLOR;
  let bestSaturation = 0.2; // por debajo de esto se considera gris

  parts.forEach((el) => {
    const style = getComputedStyle(el);

    [style.fill, style.stroke].forEach((value) => {
      const match = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!match) return;

      const r = Number(match[1]);
      const g = Number(match[2]);
      const b = Number(match[3]);

      const max = Math.max(r, g, b) / 255;
      const min = Math.min(r, g, b) / 255;
      const saturation = max === 0 ? 0 : (max - min) / max;

      if (saturation > bestSaturation && max > 0.25) {
        bestSaturation = saturation;
        best = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
      }
    });
  });

  return best;
}

export default function GlowSvg({
  children,
  enabled = false,
  target = "svg",
  color,
  size = 96,
  intensity = 1,
  pulse = false,
  onColorDetected,
}: GlowSvgProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Guardamos la función en una ref para no reiniciar el efecto por ella
  const detectedRef = useRef(onColorDetected);
  detectedRef.current = onColorDetected;

  // Sirve para saber si el glow ya estaba encendido. Así, al mover la barra de
  // tamaño o de intensidad, el brillo se ajusta al instante y no "parpadea".
  const glowingRef = useRef(false);

  useEffect(() => {
    if (!enabled) glowingRef.current = false;
  }, [enabled]);

  useEffect(() => {
    const container = containerRef.current;

    if (!enabled || !container) return;

    const svg = container.querySelector("svg");

    if (!svg) return;

    const element: HTMLElement | SVGSVGElement =
      target === "container" ? container : svg;

    const glowColor = color ?? detectColor(svg);

    if (!color) detectedRef.current?.(glowColor);

    // El resplandor crece y se achica junto con el dibujo y con la intensidad
    const k = clamp(size / 96, 0.4, 3) * clamp(intensity, 0.1, 3);

    // Con intensidad alta se suma una capa extra de luz
    const radii = intensity >= 1.5 ? [3, 10, 22] : [3, 10];

    // scale = 0 -> sin brillo, 1 -> brillo normal
    const glow = (scale: number) =>
      radii
        .map((r) => `drop-shadow(0 0 ${r * scale * k}px ${glowColor})`)
        .join(" ");

    const firstTime = !glowingRef.current;
    glowingRef.current = true;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      gsap.killTweensOf(element);

      // Brillo fijo (por defecto, o si la persona prefiere menos movimiento)
      if (!pulse || reduceMotion) {
        if (firstTime && !reduceMotion) {
          gsap.fromTo(
            element,
            { filter: glow(0) },
            { filter: glow(1), duration: 0.6, ease: "power2.out" },
          );
        } else {
          gsap.set(element, { filter: glow(1) });
        }

        return;
      }

      // Brillo que respira: se enciende y luego sube y baja suavemente
      const tl = gsap.timeline();

      if (firstTime) {
        tl.fromTo(
          element,
          { filter: glow(0) },
          { filter: glow(1.4), duration: 0.6, ease: "power2.out" },
        );
      } else {
        tl.set(element, { filter: glow(1.4) });
      }

      tl.to(element, {
        filter: glow(0.55),
        duration: 1.6,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }, containerRef);

    // Al apagar el glow (o cambiar algo) se limpia el efecto
    return () => {
      ctx.revert();
      element.style.filter = "";
    };
  }, [enabled, target, color, size, intensity, pulse]);

  return (
    <div ref={containerRef} style={{ display: "flex", lineHeight: 0 }}>
      {children}
    </div>
  );
}
