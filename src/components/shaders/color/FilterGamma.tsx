"use client";

import BaseShader, { type ShaderPreset, type ShaderProps } from "../BaseShader";

/** Valores por defecto de este filtro (la documentación los usa en sus controles). */
export const preset: ShaderPreset = {
  fragment: `vec4 filterPixel(vec2 uv) {
  vec4 c = tex(uv);
  return vec4(finish(pow(max(c.rgb, 0.0), vec3(uGamma))), c.a);
}`,
  uniforms: [
    {
      name: "uGamma",
      label: "Gamma",
      kind: "float",
      value: 1.8,
      min: 0.2,
      max: 3,
      step: 0.01,
    },
  ],
};

export default function FilterGamma(props: ShaderProps) {
  return <BaseShader {...preset} {...props} />;
}
