"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec2 nc = 2.0 * uv - 1.0;
  vec2 ncenter = 2.0 * uCenter - 1.0;
  nc -= ncenter;
  vec2 s = sign(nc);
  vec2 a = abs(nc);
  a = 0.5 * a + 0.5 * smoothstep(0.25, 0.5, a) * a;
  nc = s * a + ncenter;
  return finish4(tex(nc * 0.5 + 0.5));
}`,
  uniforms: [
    {
      name: "uCenter",
      label: "Center",
      kind: "vec2",
      value: [0.5, 0.5],
      min: 0,
      max: 1,
      step: 0.01,
    },
  ],
};

export default function FilterStretch(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
