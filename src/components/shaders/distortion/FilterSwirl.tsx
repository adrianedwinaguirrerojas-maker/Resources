"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec2 p = toCircle(uv, uCenter);
  float d = length(p);
  if (d < uRadius) {
    float pc = (uRadius - d) / uRadius;
    float t = pc * pc * radians(uAngle);
    float s = sin(t), co = cos(t);
    p = vec2(p.x * co - p.y * s, p.x * s + p.y * co);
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
      name: "uAngle",
      label: "Angle (°)",
      kind: "float",
      value: 180,
      min: -720,
      max: 720,
      step: 1,
    },
  ],
};

export default function FilterSwirl(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
