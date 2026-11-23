import type { CSSProperties, ReactNode } from "react";

export type UniformKind = "float" | "color" | "vec2";

/** float → número, color → "#rrggbb", vec2 → [x, y] */
export type UniformValue = number | string | [number, number];

export interface UniformDef {
  name: string;
  label: string;
  kind: UniformKind;
  value: UniformValue;
  min?: number;
  max?: number;
  step?: number;
}

/**
 * Un fondo es un shader (WebGL) de pantalla completa.
 *
 * El fragment debe definir `vec4 bgPixel(vec2 uv)` (uv: 0..1, origen arriba-izquierda).
 * Helpers disponibles dentro del shader:
 *   uRes      tamaño del canvas en píxeles
 *   uTime     tiempo en segundos
 *   uMouse    posición del mouse (0..1, origen arriba-izquierda), ya suavizada
 *   uPress    1 mientras se mantiene el clic, 0 si no (suavizado)
 *   uActive   1 si el mouse está encima del fondo, 0 si no (suavizado)
 *   uEnergy   0..1, sube cuando mueves el mouse rápido
 *   PX        1 píxel del canvas, en unidades de alto de pantalla
 *   CSSPX     1 píxel CSS, en unidades de alto de pantalla
 *   hash11/21/22, vnoise, fbm, rot, lineMask
 */
export interface BackgroundPreset {
  fragment: string;
  uniforms: UniformDef[];
  /** Instante (segundos) con el que se dibuja la miniatura de la galería. */
  thumbTime?: number;
  /** Posición del mouse (0..1) con la que se dibuja la miniatura. */
  thumbMouse?: [number, number];
}

export interface BackgroundProps extends Partial<BackgroundPreset> {
  /** Sobrescribe valores de uniforms por nombre. */
  values?: Record<string, UniformValue>;
  /** El fondo reacciona al mouse / dedo. Por defecto true. */
  interactive?: boolean;
  /** Cuando el mouse no está encima, un cursor invisible se mueve solo. Por defecto true. */
  autoMove?: boolean;
  /** Congela la animación. */
  paused?: boolean;
  /** Cubre toda la ventana, detrás del contenido de la página (position: fixed). */
  fixed?: boolean;
  /** Contenido que se dibuja encima del fondo. */
  children?: ReactNode;

  className?: string;
  style?: CSSProperties;
}
