"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec2 p = toCircle(uv, uCenter);
  float d = length(p);
  if (d < uRadius) {
    p *= 1.0 + ((uRadius - d) / uRadius) * uScale;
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
      value: 0.8,
      min: 0,
      max: 2,
      step: 0.01,
    },
  ],
};

export default function FilterPinch(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
