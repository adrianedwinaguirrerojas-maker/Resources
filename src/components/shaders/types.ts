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

export interface ShaderPreset {
  /** Debe definir `vec4 filterPixel(vec2 uv)`. Helpers: tex(), finish(), finish4(), toCircle(), fromCircle(), LUMA, uRes. */
  fragment: string;
  uniforms: UniformDef[];
}

export interface ShaderProps extends Partial<ShaderPreset> {
  /** URL de la imagen. Si se omite se usa una imagen de prueba generada en canvas. */
  src?: string;
  /** Sobrescribe valores de uniforms por nombre. */
  values?: Record<string, UniformValue>;
  /** Muestra el panel de sliders. Por defecto true. */
  controls?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
