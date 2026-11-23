"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 orig = tex(uv);
  if (uRadius < 0.5) return orig;
  float sigma = max(uRadius * 0.5, 1e-4);
  float denom = 2.0 * sigma * sigma;
  float stride = uRadius / 8.0;
  vec2 px = 1.0 / uRes;
  vec4 acc = vec4(0.0);
  float ws = 0.0;
  for (int i = -8; i <= 8; i++) {
    for (int j = -8; j <= 8; j++) {
      vec2 o = vec2(float(i), float(j)) * stride;
      float w = exp(-dot(o, o) / denom);
      acc += tex(uv + o * px) * w;
      ws += w;
    }
  }
  return vec4(finish(mix(orig, acc / max(ws, 1e-4), clamp(uIntensity, 0.0, 1.0)).rgb), orig.a);
}`,
  uniforms: [
    {
      name: "uRadius",
      label: "Radius (px)",
      kind: "float",
      value: 10,
      min: 0,
      max: 40,
      step: 0.5,
    },
    {
      name: "uIntensity",
      label: "Intensity",
      kind: "float",
      value: 1,
      min: 0,
      max: 1,
      step: 0.01,
    },
  ],
};

export default function FilterGaussianBlur(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
