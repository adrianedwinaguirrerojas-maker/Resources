import type { CSSProperties } from "react";
import type { ShaderPreset, UniformValue } from "../shaders/types";

/**
 * Un loader usa el mismo formato de parámetros que los filtros (UniformDef):
 * float → slider, color → "#rrggbb", vec2 → [x, y].
 *
 * El fragment debe definir `vec4 loaderPixel(vec2 uv)` (uv: 0..1, origen arriba-izquierda).
 * Helpers disponibles: uRes, uTime, uProgress (0..1), hash11/21/22, vnoise, fbm, frontPos(m).
 */
export interface LoaderPreset extends ShaderPreset {
  /** Progreso (0-100) con el que se dibuja la miniatura de la galería. */
  thumbProgress?: number;
  /** Instante (segundos) con el que se dibuja la miniatura. */
  thumbTime?: number;
}

export interface LoaderProps extends Partial<LoaderPreset> {
  /**
   * Progreso controlado, de 0 a 100. Si se omite, el loader avanza solo
   * (modo automático) de 0 a 100 en `duration` segundos.
   */
  progress?: number;
  /** Avance automático cuando no pasas `progress`. Por defecto true. */
  autoPlay?: boolean;
  /** Duración (s) del avance automático de 0 a 100. Por defecto 6. */
  duration?: number;
  /** Reinicia el avance automático al llegar a 100. Por defecto true. */
  loop?: boolean;
  /** Pausa el avance automático (el efecto visual sigue animándose). */
  paused?: boolean;

  /** Texto principal (ej. "Syncing library"). */
  title?: string;
  /** Texto secundario (ej. "Preparing your files"). Pasa "" para ocultarlo. */
  subtitle?: string;
  /** Muestra el porcentaje. Por defecto true. */
  showPercent?: boolean;
  /** Cubre toda la pantalla (pantalla de carga). */
  fullScreen?: boolean;

  /** Sobrescribe valores de uniforms por nombre. */
  values?: Record<string, UniformValue>;

  /** Se llama una vez cuando el progreso llega a 100. */
  onComplete?: () => void;

  className?: string;
  style?: CSSProperties;
}

export type { UniformValue };
