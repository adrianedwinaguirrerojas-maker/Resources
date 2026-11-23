"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec2 p = toCircle(uv, uCenter);
  float d = length(p);
  if (d < uRadius) {
    float pc = 1.0 - ((uRadius - d) / uRadius) * uScale;
    p *= pc * pc;
  }
  return finish4(tex(fromCircle(p, uCenter)));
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
    {
      name: "uRadius",
      label: "Radius",
      kind: "float",
      value: 0.5,
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      name: "uScale",
      label: "Scale",
      kind: "float",
      value: 0.6,
      min: -1,
      max: 1,
      step: 0.01,
    },
  ],
};

export default function FilterBulge(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
