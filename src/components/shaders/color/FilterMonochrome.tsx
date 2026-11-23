"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  float l = dot(clamp(c.rgb, 0.0, 1.0), LUMA);
  vec3 lo = 2.0 * l * uColor;
  vec3 hi = 1.0 - 2.0 * (1.0 - l) * (1.0 - uColor);
  vec3 mono = mix(lo, hi, step(0.5, l));
  return vec4(finish(mix(c.rgb, mono, uIntensity)), c.a);
}`,
  uniforms: [
    { name: "uColor", label: "Color", kind: "color", value: "#d9a066" },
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

export default function FilterMonochrome(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
