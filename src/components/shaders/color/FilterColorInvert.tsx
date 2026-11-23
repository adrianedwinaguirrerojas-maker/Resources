"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  return vec4(mix(c.rgb, 1.0 - clamp(c.rgb, 0.0, 1.0), uAmount), c.a);
}`,
  uniforms: [
    {
      name: "uAmount",
      label: "Amount",
      kind: "float",
      value: 1,
      min: 0,
      max: 1,
      step: 0.01,
    },
  ],
};

export default function FilterColorInvert(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
