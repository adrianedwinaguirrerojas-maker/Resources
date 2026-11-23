"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  float span = max(uInMax - uInMin, 1e-4);
  vec3 n = clamp((c.rgb - uInMin) / span, 0.0, 1.0);
  n = pow(n, vec3(1.0 / max(uMidGamma, 1e-4)));
  return vec4(finish(uOutMin + n * (uOutMax - uOutMin)), c.a);
}`,
  uniforms: [
    {
      name: "uInMin",
      label: "Black Input",
      kind: "float",
      value: 0.1,
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      name: "uInMax",
      label: "White Input",
      kind: "float",
      value: 0.9,
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      name: "uOutMin",
      label: "Black Output",
      kind: "float",
      value: 0,
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      name: "uOutMax",
      label: "White Output",
      kind: "float",
      value: 1,
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      name: "uMidGamma",
      label: "Midtone Gamma",
      kind: "float",
      value: 1.2,
      min: 0.2,
      max: 3,
      step: 0.01,
    },
  ],
};

export default function FilterLevels(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
